import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// Creates a Supabase client for server code (Server Components, Server Actions,
// Route Handlers). It reads and writes the login session from cookies.
// Make a new one for each request; don't share it between requests.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Server Components can't set cookies. That's fine: proxy.ts
            // refreshes the session cookie on every request anyway.
          }
        },
      },
    },
  );
}
