"use client";

// Building blocks shared by every form, so they all look and behave the same:
// big labels, big inputs, big red errors, one big green Save button.

import type { ReactNode } from "react";
import { useText } from "@/components/LanguageProvider";
import type { FormErrorKey } from "@/types/form";

export const inputClass =
  "h-16 w-full rounded-xl border-2 border-gray-800 px-4 text-xl font-normal aria-invalid:border-red-700";

export const textareaClass =
  "w-full rounded-xl border-2 border-gray-800 p-4 text-xl font-normal";

/** A label above an input, with an optional red error under it. */
export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: FormErrorKey;
  children: ReactNode;
}) {
  const text = useText();
  return (
    <label className="flex flex-col gap-2 text-xl font-semibold">
      {label}
      {children}
      {error && <span className="text-lg font-semibold text-red-800">{text.form[error]}</span>}
    </label>
  );
}

/** The "More details" tap-to-open box for optional fields. */
export function MoreDetails({ open, children }: { open: boolean; children: ReactNode }) {
  const text = useText();
  // <details> is a built-in HTML "tap to open" box. No JavaScript needed.
  return (
    <details open={open} className="rounded-xl border-2 border-gray-300">
      <summary className="flex min-h-16 cursor-pointer items-center px-4 text-xl font-semibold">
        {text.form.moreDetails}
      </summary>
      <div className="flex flex-col gap-6 border-t-2 border-gray-300 p-4">{children}</div>
    </details>
  );
}

/** The red message above the Save button, plus the button itself. */
export function SaveButton({
  label,
  pending,
  formError,
}: {
  label: string;
  pending: boolean;
  formError: FormErrorKey | null;
}) {
  const text = useText();
  return (
    <>
      {formError && (
        <p role="alert" className="rounded-xl bg-red-100 p-4 text-xl text-red-900">
          {text.form[formError]}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="h-16 rounded-xl bg-green-700 text-2xl font-bold text-white active:bg-green-800 disabled:opacity-60"
      >
        {pending ? text.form.saving : label}
      </button>
    </>
  );
}
