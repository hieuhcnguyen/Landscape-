"use server";

import { cookies } from "next/headers";
import { isLang } from "@/lib/text";
import { LANG_COOKIE } from "@/lib/i18n";

// Called by the 🌐 button. Saves the language in a cookie for about a year.
// Setting a cookie in a Server Action makes Next.js redraw the current page,
// so the words switch right away.
// No login check on purpose: the login page needs this button too, and a
// language choice isn't private data.
export async function setLanguage(formData: FormData) {
  const lang = formData.get("lang");
  if (!isLang(lang)) return;

  (await cookies()).set(LANG_COOKIE, lang, {
    path: "/",
    maxAge: 60 * 60 * 24 * 400, // 400 days, the most browsers allow
    sameSite: "lax",
  });
}
