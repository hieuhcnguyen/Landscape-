"use client";

// Shown instead of a page if loading it fails (for example, no internet).
// Plain words and a big "Try again" button, and the bottom nav stays put.
// error.tsx must be a Client Component.

import { useText } from "@/components/LanguageProvider";

export default function TabsError({ retry }: { retry: () => void }) {
  const text = useText();

  return (
    <>
      <p role="alert" className="mt-6 rounded-xl bg-red-100 p-4 text-2xl text-red-900">
        {text.errorPage.message}
      </p>
      <button
        type="button"
        onClick={() => retry()} // loads the page again
        className="mt-6 h-16 w-full rounded-xl bg-green-700 text-2xl font-bold text-white active:bg-green-800"
      >
        {text.errorPage.retry}
      </button>
    </>
  );
}
