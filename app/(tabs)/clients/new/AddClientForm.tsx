"use client";

import { useActionState, type ReactNode } from "react";
import { addClient, type AddClientState } from "./actions";
import { useText } from "@/components/LanguageProvider";

const initialState: AddClientState = {
  attempt: 0,
  values: { name: "", phone: "", address: "", email: "", notes: "", addressNotes: "" },
  fieldErrors: {},
  formError: null,
};

const inputClass =
  "h-16 w-full rounded-xl border-2 border-gray-800 px-4 text-xl font-normal aria-invalid:border-red-700";

export default function AddClientForm() {
  const text = useText();
  const [state, formAction, pending] = useActionState(addClient, initialState);
  const { values, fieldErrors } = state;

  // Open "More details" if something is already typed there or it has an error.
  const showMore = Boolean(values.email || values.notes || values.addressNotes || fieldErrors.email);

  // noValidate: skip the browser's small pop-up messages (they use the phone's
  // language). Our own big red messages show instead, in the app's language.
  return (
    <form action={formAction} noValidate className="mt-6 flex flex-col gap-6">
      {/* key={attempt}: after a failed try, redraw the inputs filled with what was typed. */}
      <div key={state.attempt} className="flex flex-col gap-6">
        <Field label={text.addClient.name} error={fieldErrors.name && text.addClient[fieldErrors.name]}>
          <input
            name="name"
            required
            autoComplete="off"
            autoCapitalize="words"
            defaultValue={values.name}
            aria-invalid={Boolean(fieldErrors.name)}
            className={inputClass}
          />
        </Field>

        <Field label={text.addClient.phone}>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            defaultValue={values.phone}
            className={inputClass}
          />
        </Field>

        <Field
          label={text.addClient.address}
          error={fieldErrors.address && text.addClient[fieldErrors.address]}
        >
          <input
            name="address"
            required
            autoComplete="off"
            defaultValue={values.address}
            aria-invalid={Boolean(fieldErrors.address)}
            className={inputClass}
          />
        </Field>

        {/* <details> is a built-in HTML "click to open" box. No JavaScript needed. */}
        <details open={showMore} className="rounded-xl border-2 border-gray-300">
          <summary className="flex min-h-16 cursor-pointer items-center px-4 text-xl font-semibold">
            {text.addClient.moreDetails}
          </summary>
          <div className="flex flex-col gap-6 border-t-2 border-gray-300 p-4">
            <Field
              label={text.addClient.email}
              error={fieldErrors.email && text.addClient[fieldErrors.email]}
            >
              <input
                name="email"
                type="email"
                inputMode="email"
                autoComplete="off"
                defaultValue={values.email}
                aria-invalid={Boolean(fieldErrors.email)}
                className={inputClass}
              />
            </Field>
            <Field label={text.addClient.addressNotes}>
              <textarea
                name="addressNotes"
                rows={2}
                defaultValue={values.addressNotes}
                className="w-full rounded-xl border-2 border-gray-800 p-4 text-xl"
              />
            </Field>
            <Field label={text.addClient.notes}>
              <textarea
                name="notes"
                rows={3}
                defaultValue={values.notes}
                className="w-full rounded-xl border-2 border-gray-800 p-4 text-xl"
              />
            </Field>
          </div>
        </details>
      </div>

      {state.formError && (
        <p role="alert" className="rounded-xl bg-red-100 p-4 text-xl text-red-900">
          {text.addClient[state.formError]}
        </p>
      )}

      {/* The one main action on this screen. */}
      <button
        type="submit"
        disabled={pending}
        className="h-16 rounded-xl bg-green-700 text-2xl font-bold text-white active:bg-green-800 disabled:opacity-60"
      >
        {pending ? text.addClient.saving : text.addClient.save}
      </button>
    </form>
  );
}

// A label above an input, with an optional red error under it.
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-xl font-semibold">
      {label}
      {children}
      {error && <span className="text-lg font-semibold text-red-800">{error}</span>}
    </label>
  );
}
