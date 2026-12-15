import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | undefined;

function requireEnv(name: "SUPABASE_URL" | "SUPABASE_SECRET_KEY"): string {
  const value = process.env[name];
  if (!value) {
    // Names the missing variable only, never a value.
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

/**
 * Server-only Supabase client using the secret key (PRD SEC1, SEC2).
 * Created lazily so builds don't need the secrets.
 */
export function getDb(): SupabaseClient {
  client ??= createClient(
    requireEnv("SUPABASE_URL"),
    requireEnv("SUPABASE_SECRET_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  return client;
}
