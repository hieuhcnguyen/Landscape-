import "server-only";
import type { createClient } from "@/lib/supabase/server";

type Supabase = Awaited<ReturnType<typeof createClient>>;

/**
 * Is someone logged in? Every Server Action that changes data checks this.
 * (RLS in the database blocks logged-out users anyway; this gives a clear message.)
 */
export async function isLoggedIn(supabase: Supabase): Promise<boolean> {
  const { data } = await supabase.auth.getClaims();
  return Boolean(data?.claims);
}
