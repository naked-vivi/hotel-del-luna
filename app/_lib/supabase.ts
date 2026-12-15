import { createClient } from "@supabase/supabase-js";

function requireEnv(value: string | undefined, name: string) {
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export const SUPABASE_URL = requireEnv(process.env.NEXT_PUBLIC_SUPABASE_URL, "NEXT_PUBLIC_SUPABASE_URL");
export const SUPABASE_ANON_KEY = requireEnv(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY, "NEXT_PUBLIC_SUPABASE_ANON_KEY");
const STATELESS_AUTH = { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false };

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: STATELESS_AUTH });

export function createAuthClient() {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: STATELESS_AUTH });
}

export function createUserClient(accessToken: string) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: STATELESS_AUTH,
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}
