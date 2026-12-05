"use client";

// Client Components can't read cookies on the server, so the root layout
// reads the language once and shares it with them through React "context"
// (a value every component inside the provider can read, no prop passing).

import { createContext, useContext, type ReactNode } from "react";
import { texts, type Lang, type Text } from "@/lib/text";

const LangContext = createContext<Lang>("en");

export function LanguageProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LangContext value={lang}>{children}</LangContext>;
}

/** The current language: "en" or "vi". */
export function useLang(): Lang {
  return useContext(LangContext);
}

/** All the words, in the current language. For Client Components. */
export function useText(): Text {
  return texts[useLang()];
}
