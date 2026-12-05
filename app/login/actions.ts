"use server";

// "use server" = these functions run only on the server. The browser calls
// them through a <form>, but never sees the code inside.

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// We return WHICH error happened, not the words. The login page turns it into
// words in the current language, so the 🌐 button also switches the error.
export type LoginError = "wrongPassword" | "somethingWrong";
export type LoginState = { error: LoginError | null };

export async function login(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "wrongPassword" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    // 400 = bad email/password. Anything else is likely a network/server issue.
    return { error: error.status === 400 ? "wrongPassword" : "somethingWrong" };
  }

  // Logged in. The session is saved in a cookie, so go to the home screen.
  redirect("/");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
