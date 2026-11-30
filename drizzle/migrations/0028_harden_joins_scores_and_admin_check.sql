-- 1. is_admin: a signed-in caller may only check their own account; server-side callers are unaffected.
CREATE OR REPLACE FUNCTION public.is_admin(_uid uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT (auth.uid() IS NULL OR _uid = auth.uid()) AND EXISTS (
    SELECT 1 FROM auth.users u
    JOIN public.app_admins a ON lower(a.email) = lower(u.email)
    WHERE u.id = _uid
      AND u.email_confirmed_at IS NOT NULL
      AND lower(split_part(u.email, '@', 2)) = 'greyguards.com'
  );
$function$;

-- 2. Team slots: only with the join code, or for the host or an existing seat holder.
DROP FUNCTION IF EXISTS public.list_session_team_slots(uuid);
CREATE FUNCTION public.list_session_team_slots(_session_id uuid, _code text DEFAULT NULL)
 RETURNS TABLE(team_type text, team_name text, is_connected boolean)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT t.team_type, t.team_name, COALESCE(t.is_connected, false) AS is_connected
  FROM public.exercise_teams t
  JOIN public.exercise_sessions s ON s.id = t.session_id
  WHERE t.session_id = _session_id
    AND s.status IN ('waiting','active')
    AND s.created_at > now() - interval '24 hours'
    AND auth.uid() IS NOT NULL
    AND (
      s.session_code = upper(coalesce(_code, ''))
      OR s.created_by_user_id = auth.uid()
      OR EXISTS (SELECT 1 FROM public.exercise_teams m WHERE m.session_id = _session_id AND m.user_id = auth.uid())
    );
$function$;
REVOKE ALL ON FUNCTION public.list_session_team_slots(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_session_team_slots(uuid, text) TO authenticated, service_role;

-- 3. Joining: the caller must present the session's join code unless they host it or already hold a seat.
DROP FUNCTION IF EXISTS public.join_exercise_team(uuid, text, text);
CREATE FUNCTION public.join_exercise_team(_session_id uuid, _team_type text, _team_name text, _code text DEFAULT NULL)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE _uid uuid:=auth.uid(); _team_id uuid; _occupant uuid;
BEGIN
IF _uid IS NULL THEN RAISE EXCEPTION 'auth required'; END IF;
IF _team_type NOT IN ('blue','red','observer') THEN RAISE EXCEPTION 'invalid team type'; END IF;
IF _team_type <> 'blue' AND NOT public.is_admin(_uid) THEN RAISE EXCEPTION 'participants may only join the Blue Team'; END IF;
PERFORM 1 FROM public.exercise_sessions WHERE id=_session_id AND status IN ('waiting','active','paused') AND coalesce(opened_at,started_at,created_at)>now()-interval '24 hours' FOR UPDATE;
IF NOT FOUND THEN RAISE EXCEPTION 'session not joinable'; END IF;
IF NOT (
  EXISTS (SELECT 1 FROM public.exercise_sessions WHERE id=_session_id AND (created_by_user_id=_uid OR session_code=upper(coalesce(_code,''))))
  OR EXISTS (SELECT 1 FROM public.exercise_teams WHERE session_id=_session_id AND user_id=_uid)
) THEN RAISE EXCEPTION 'Enter the session code to join'; END IF;
IF _team_type='observer' THEN SELECT id,user_id INTO _team_id,_occupant FROM public.exercise_teams WHERE session_id=_session_id AND team_type='observer' AND user_id=_uid LIMIT 1;
ELSE SELECT id,user_id INTO _team_id,_occupant FROM public.exercise_teams WHERE session_id=_session_id AND team_type=_team_type LIMIT 1; END IF;
IF _team_id IS NOT NULL AND _occupant IS NOT NULL AND _occupant <> _uid THEN RAISE EXCEPTION 'This team already has a participant'; END IF;
IF _team_id IS NULL THEN INSERT INTO public.exercise_teams(session_id,team_type,team_name,is_connected,user_id) VALUES (_session_id,_team_type,left(_team_name,100),true,_uid) RETURNING id INTO _team_id;
ELSE UPDATE public.exercise_teams SET is_connected=true,team_name=left(_team_name,100),user_id=_uid WHERE id=_team_id; END IF;
RETURN _team_id;
END $function$;
REVOKE ALL ON FUNCTION public.join_exercise_team(uuid, text, text, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.join_exercise_team(uuid, text, text, text) TO authenticated, service_role;

-- 4. Responses: results are set by the server, never by the participant's browser.
CREATE OR REPLACE FUNCTION public.score_exercise_response()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE i public.exercise_injects; opts jsonb; eff numeric; typ text; txt text;
BEGIN
  -- Server-side writers (the assessment function) have already scored the response.
  IF auth.uid() IS NULL THEN RETURN NEW; END IF;
  SELECT * INTO i FROM public.exercise_injects WHERE id = NEW.inject_id AND session_id = NEW.session_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'Inject not found in this session'; END IF;
  IF EXISTS (SELECT 1 FROM public.exercise_responses r WHERE r.team_id = NEW.team_id AND r.inject_id = NEW.inject_id) THEN
    RAISE EXCEPTION 'This inject already has a response';
  END IF;
  NEW.response_time_seconds := greatest(0, extract(epoch FROM now() - coalesce(i.sent_at, now())));
  IF NEW.response_type = 'custom' THEN
    txt := left(coalesce(NEW.custom_response, NEW.response_label, ''), 2000);
    NEW.custom_response := txt;
    NEW.response_label := left(txt, 50);
    eff := least(85, 50
      + CASE WHEN lower(txt) ~ '(statement|media|respond|clarify|evidence|fact|truth|investigate)' THEN 15 ELSE 0 END
      + least(20, length(txt) / 10.0));
  ELSE
    IF i.artefact->>'kind' = 'demo' AND jsonb_typeof(i.artefact->'inject'->'responseOptions') = 'array'
       AND jsonb_array_length(i.artefact->'inject'->'responseOptions') > 0 THEN
      opts := i.artefact->'inject'->'responseOptions';
      SELECT (o->>'effectiveness')::numeric, o->>'type' INTO eff, typ
      FROM jsonb_array_elements(opts) o WHERE o->>'label' = NEW.response_label LIMIT 1;
    ELSE
      SELECT d.eff, d.typ INTO eff, typ FROM (VALUES
        ('Issue denial statement', 60::numeric, 'statement', NULL),
        ('Monitor & gather intel', 70, 'internal_action', NULL),
        ('Truth-sandwich holding line', 80, 'statement', NULL),
        ('Contact editor', 75, 'media_outreach', 'news_article'),
        ('DM the influencer', 80, 'social_response', 'influencer')
      ) AS d(label, eff, typ, only_for)
      WHERE d.label = NEW.response_label AND (d.only_for IS NULL OR d.only_for = i.inject_type) LIMIT 1;
    END IF;
    IF eff IS NULL THEN RAISE EXCEPTION 'Choose one of the listed responses'; END IF;
    NEW.response_type := coalesce(typ, NEW.response_type);
    NEW.custom_response := NULL;
  END IF;
  NEW.effectiveness := round(least(100, greatest(0, eff)));
  NEW.was_correct := NEW.effectiveness >= 65;
  RETURN NEW;
END $function$;
REVOKE ALL ON FUNCTION public.score_exercise_response() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS score_exercise_response ON public.exercise_responses;
CREATE TRIGGER score_exercise_response BEFORE INSERT ON public.exercise_responses
  FOR EACH ROW EXECUTE FUNCTION public.score_exercise_response();

-- 5. Team scores: derived from recorded responses; only the host may set them directly.
CREATE OR REPLACE FUNCTION public.derive_team_scores()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE ev record; nc numeric := 50; rd numeric := 20; total int := 0; correct int := 0;
BEGIN
  IF auth.uid() IS NULL OR public.is_session_host(NEW.session_id, auth.uid()) THEN RETURN NEW; END IF;
  IF NEW.team_type <> 'blue' THEN
    NEW.narrative_control := OLD.narrative_control; NEW.reputation_damage := OLD.reputation_damage;
    NEW.decisions_correct := OLD.decisions_correct; NEW.decisions_total := OLD.decisions_total;
    RETURN NEW;
  END IF;
  FOR ev IN
    SELECT 0 AS kind, i.sent_at AS ts, coalesce(i.is_aggressive, false) AS flag, 0::numeric AS eff, NULL::text AS rtype, false AS high_risk
      FROM public.exercise_injects i WHERE i.session_id = NEW.session_id AND i.is_sent
    UNION ALL
    SELECT 1, r.created_at, r.was_correct, r.effectiveness::numeric, r.response_type,
      EXISTS (SELECT 1 FROM public.exercise_injects ri, jsonb_array_elements(
                CASE WHEN jsonb_typeof(ri.artefact->'inject'->'responseOptions') = 'array' THEN ri.artefact->'inject'->'responseOptions' ELSE '[]'::jsonb END) o
              WHERE ri.id = r.inject_id AND o->>'label' = r.response_label AND o->>'riskLevel' = 'high')
      FROM public.exercise_responses r WHERE r.team_id = NEW.id
    ORDER BY 2 NULLS FIRST, 1
  LOOP
    IF ev.kind = 0 THEN
      IF ev.flag THEN rd := least(100, rd + 5); nc := greatest(0, nc - 5); END IF;
    ELSE
      total := total + 1;
      IF ev.flag THEN
        correct := correct + 1;
        nc := least(100, nc + ev.eff / 10); rd := greatest(0, rd - ev.eff / 15);
      ELSIF ev.rtype = 'custom' THEN
        nc := greatest(0, nc - 3);
      ELSE
        nc := greatest(0, nc - 5);
        IF ev.high_risk THEN rd := least(100, rd + 10); END IF;
      END IF;
    END IF;
  END LOOP;
  NEW.narrative_control := round(nc); NEW.reputation_damage := round(rd);
  NEW.decisions_correct := correct; NEW.decisions_total := total;
  RETURN NEW;
END $function$;
REVOKE ALL ON FUNCTION public.derive_team_scores() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS derive_team_scores ON public.exercise_teams;
CREATE TRIGGER derive_team_scores BEFORE UPDATE ON public.exercise_teams
  FOR EACH ROW EXECUTE FUNCTION public.derive_team_scores();