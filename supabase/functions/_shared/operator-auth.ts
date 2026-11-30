import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const OPERATOR_EMAILS = new Set(["grant@thelondon.team"]);

/** Verifies the caller's session server-side and reports whether they are a GreyScan operator. */
export async function verifyCaller(req: Request): Promise<{ userId: string; isOperator: boolean } | null> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: authHeader } },
  });
  const { data, error } = await client.auth.getUser();
  const user = data?.user;
  if (error || !user || user.is_anonymous) return null;
  const email = (user.email ?? "").toLowerCase();
  const confirmed = Boolean(user.email_confirmed_at);
  const isOperator = confirmed && (email.endsWith("@greyguards.com") || OPERATOR_EMAILS.has(email));
  return { userId: user.id, isOperator };
}

export async function userHasBrand(userId: string, brand: string): Promise<boolean> {
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data } = await admin.from("user_brand_access").select("brand_name").eq("user_id", userId);
  return (data ?? []).some((r: { brand_name: string }) => r.brand_name.trim().toLowerCase() === brand.trim().toLowerCase());
}
