import "server-only";
import { cookies, headers } from "next/headers";
import { isLang, texts, type Lang, type Text } from "@/lib/text";

// "i18n" is short for "internationalization" (i + 18 letters + n).

export const LANG_COOKIE = "lang";

/**
 * Which language to show for this request:
 * 1. the language picked with the 🌐 button (saved in a cookie), else
 * 2. Vietnamese if the phone itself is set to Vietnamese, else
 * 3. English.
 */
export async function getLang(): Promise<Lang> {
  const saved = (await cookies()).get(LANG_COOKIE)?.value;
  if (isLang(saved)) return saved;

  const phoneLanguages = (await headers()).get("accept-language") ?? "";
  return phoneLanguages.toLowerCase().startsWith("vi") ? "vi" : "en";
}

/** All the words, in this request's language. For server code. */
export async function getText(): Promise<Text> {
  return texts[await getLang()];
}
