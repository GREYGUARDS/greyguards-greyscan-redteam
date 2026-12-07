# Architecture rules

- Reusable character introductions live in a separate static library catalogue and character-page previews, never canonical demo timelines; optional variant keys distinguish multiple clips per stable cast ID without replacing existing introductions; pages match films by the stable cast code (GG01…), not page slugs, and only a non-variant intro replaces the lead still.

- Sandbox character profiles merge the supplied stable cast IDs with existing film stills and newsreaders; selection prefills a host-reviewed unsent studio draft without triggering generation, and reference photos remain review aids until the generator supports image conditioning.

- The read-only Master Inject Sandbox is shared by host library and session dashboards, combining canonical demo scripts with owner-scoped durable inject reads and existing participant media renderers; browsing never generates or sends; only an explicit host "Fire live" on an unsent inject in an active session sends via host_fire_prepared_inject, matching the sandpit shelf.
- Sandbox film downloads prepare a browser File before the download click and resolve private films through existing signed storage access; this preserves mobile user activation without widening access.
- Character showcase engagement graphics are composited into a separate export of existing footage and referenced by the shared catalogue so sandbox playback and downloaded files match without regenerating the performance.
- Recorded radio downloads prepare an audio File before the click in the shared radio player; text-only radio never offers a recording download or triggers generation.
- Public demo playback checkpoints its scenario and progress in sessionStorage, suppresses scroll chaining, and advances canonical scripted injects immediately after decisions; refresh recovery must not restart scoring or trigger AI generation.

- Hosted participant debriefs read durable session decision logs, sent injects and team-keyed responses through existing access controls; shared playbook mapping labels interpretations and never treats host branches as measured causal outcomes.

- Photo generation streams through a host-authorised endpoint and persists completed images in private session-scoped storage; only host-reviewed durable photo references attach to unsent injects, with fictional labels and sent-only participant reads.
- Real-board photo mode snapshots host-recorded session consent on each job and rechecks it before generation or attachment; approved imagery is neutral and permanently labelled, while unapproved jobs use fictional stand-ins.

- Real-company Red Team generation scans a bounded set of GreyScan source feeds server-side, retains citation snapshots, and validates board names and roles against exact excerpts; fictional attack claims remain separate from sourced background and saved sessions retain the research.
- Hosted scenario requests share one builder for named-company research and custom outlines; custom themes use the existing outline API rather than inventing a provider category.

- Host preparation reuses durable exercise sessions in a non-joinable preparing state; completed host-reviewed media is saved as unsent injects and fired through an admin-and-owner-checked RPC so preparation never starts response timers.
- Host direct start reuses the existing session lifecycle, saves the scenario and prepares unsent injects before activating; canonical demos and saved cases can bypass the sandpit without bypassing host review of generated media.
- Private preparation notes live in owner-and-admin-scoped host_session_preparations, not participant-readable session rows; the saved-session library retrieves durable sessions independently of the participant join window.

- Hosted video generation uses server-authorised asynchronous jobs with private storage and durable inject references; this keeps paid generation host-only and playback session-scoped.
- Publish video injects only after host review through the video endpoint; this prevents incomplete footage from starting participant response timers.
- Board-video disclosures are burned into the reviewed clip with a same-origin FFmpeg worker; permanent labelling remains visible outside the app player.
- Hosted social and website artefacts use structured AI output rendered as text, never executable HTML, and are sent through the same session inject feed; this keeps previews safe and delivery consistent.
- Hosted observers join as team_type "observer" with a partial unique index per session/user; blue/red retain one seat per session/type and the response insert policy keeps observers read-only.
- Red team adds text-only injects and fires them via the red_fire_inject RPC; visuals go through red_visual_requests and only the host's reviewed "Return to Red" creates the media inject, so Red never triggers paid generation or unreviewed media.
- Blue vs Red leaderboard scores only fired Red Team injects (Blue earns best response effectiveness, Red the remainder) via one shared scorer so host, Blue and Red always see the same numbers.
- Clients join only the Blue Team by code (enforced server-side); hosts can lock a finished session, which revokes the code and cuts participant read access via is_session_participant.
- Code-only joining uses anonymous auth exclusively for the Red Team participant route; guest profiles never claim brands or host privileges, and seat identity is protected server-side to keep guest access isolated.
- Host AI reaction suggestions read recent team responses server-side via a host-and-owner-checked function and only prefill the Custom draft; nothing is sent without the host.
- Forward Read is fail-closed until provider and gateway diagnostic payload retention are verified off; its prepared request-only context, fresh room agreement, Blue shutdown and host-private transient suggestions avoid durable discussion storage and unreliable cross-worker caches.

- GreyScan live scanning (/, /admin/*) requires a confirmed @greyguards.com email or a named account holder in OPERATOR_EMAILS via RequireAuth operatorOnly; everyone else is sent to the public /demo, keeping paid sources and AI credits staff-only.
- Every backend function that spends AI credits or a paid search key verifies the caller's session with the auth server (shared operator-auth helpers); GreyScan analysis needs an operator or assigned brand, Red Team assessment needs a signed-in account or a seated guest, so a "Bearer" string alone never unlocks paid calls.
- Caller-supplied text reaches AI models only inside a delimited EXERCISE DATA block in the user message; system prompts hold fixed instructions so participant text cannot override them.
- Exercise response results and Blue team scores are set by database triggers (and the assessment function for written responses), never trusted from the browser; joining or listing a session's seats needs its join code unless the caller hosts it or is already seated.
- Host studio media is downloaded with the host's own session via src/lib/privateMedia.ts; backend functions return storage paths, not service-signed links, so access ends when rights are removed.
