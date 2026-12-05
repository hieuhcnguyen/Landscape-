// Small helpers for form Server Actions: read fields, check them, report errors.

import type { FormErrorKey, FormState } from "@/types/form";

/** Read the named text fields from a submitted form, trimmed. */
export function readValues<F extends string>(
  formData: FormData,
  names: readonly F[],
): Record<F, string> {
  const values = {} as Record<F, string>;
  for (const name of names) {
    values[name] = String(formData.get(name) ?? "").trim();
  }
  return values;
}

/** A starting state for useActionState, with the fields filled in. */
export function initialFormState<F extends string>(values: Record<F, string>): FormState<F> {
  return { attempt: 0, values, fieldErrors: {}, formError: null };
}

/** The state to send back when saving didn't work. */
export function failedState<F extends string>(
  prev: FormState<F>,
  values: Record<F, string>,
  fieldErrors: FormState<F>["fieldErrors"],
  formError: FormErrorKey | null = null,
): FormState<F> {
  return { attempt: prev.attempt + 1, values, fieldErrors, formError };
}

/** "" -> null, so empty optional fields are stored as empty (null) in the database. */
export function orNull(value: string): string | null {
  return value === "" ? null : value;
}

/** Name is required; email is optional but must look like an email. */
export function checkClientFields(values: { name: string; email: string }) {
  const errors: { name?: FormErrorKey; email?: FormErrorKey } = {};
  if (!values.name) errors.name = "nameRequired";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "emailInvalid";
  }
  return errors;
}

/** Address is required. */
export function checkAddress(values: { address: string }) {
  const errors: { address?: FormErrorKey } = {};
  if (!values.address) errors.address = "addressRequired";
  return errors;
}

export function hasErrors(errors: object): boolean {
  return Object.keys(errors).length > 0;
}
