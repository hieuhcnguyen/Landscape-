"use client";

import { setLanguage } from "@/app/actions/language";
import { useLang, useText } from "@/components/LanguageProvider";

// The 🌐 button. It shows the OTHER language ("Tiếng Việt" while in English,
// "English" while in Vietnamese), so each person can find their own language.
export default function LanguageSwitch() {
  const lang = useLang();
  const text = useText();

  return (
    <form action={setLanguage}>
      <input type="hidden" name="lang" value={lang === "en" ? "vi" : "en"} />
      <button
        type="submit"
        aria-label={text.language.switchLabel}
        className="flex min-h-14 items-center gap-2 rounded-full border-2 border-gray-400 px-4 text-lg font-semibold active:bg-gray-100"
      >
        <span aria-hidden>🌐</span>
        {text.language.switchTo}
      </button>
    </form>
  );
}
