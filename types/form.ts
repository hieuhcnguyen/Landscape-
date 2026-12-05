// Shapes shared by every form that saves through a Server Action.

/**
 * Which error happened. Each key has words in text.form.<key> (lib/text.ts),
 * so errors follow the 🌐 language switch.
 */
export type FormErrorKey =
  | "nameRequired"
  | "addressRequired"
  | "emailInvalid"
  | "saveFailed"
  | "notLoggedIn"
  | "notFound";

/**
 * What a form's Server Action sends back after a failed try.
 * `F` is the list of field names, e.g. "name" | "phone".
 */
export type FormState<F extends string> = {
  attempt: number; // goes up on each failed try, so the form redraws with `values`
  values: Record<F, string>; // what was typed, so a mistake doesn't wipe the form
  fieldErrors: Partial<Record<F, FormErrorKey>>; // red message under a field
  formError: FormErrorKey | null; // red message above the Save button
};
