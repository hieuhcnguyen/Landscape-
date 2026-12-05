"use client";

import { useActionState } from "react";
import { addClient } from "./actions";
import { useText } from "@/components/LanguageProvider";
import { Field, MoreDetails, SaveButton, inputClass, textareaClass } from "@/components/Form";
import { initialFormState } from "@/lib/forms";

const initialState = initialFormState({
  name: "",
  phone: "",
  address: "",
  email: "",
  notes: "",
  addressNotes: "",
});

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
        <Field label={text.clientForm.name} error={fieldErrors.name}>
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

        <Field label={text.clientForm.phone}>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="off"
            defaultValue={values.phone}
            className={inputClass}
          />
        </Field>

        <Field label={text.clientForm.address} error={fieldErrors.address}>
          <input
            name="address"
            required
            autoComplete="off"
            defaultValue={values.address}
            aria-invalid={Boolean(fieldErrors.address)}
            className={inputClass}
          />
        </Field>

        <MoreDetails open={showMore}>
          <Field label={text.clientForm.email} error={fieldErrors.email}>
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
          <Field label={text.clientForm.addressNotes}>
            <textarea
              name="addressNotes"
              rows={2}
              defaultValue={values.addressNotes}
              className={textareaClass}
            />
          </Field>
          <Field label={text.clientForm.notes}>
            <textarea name="notes" rows={3} defaultValue={values.notes} className={textareaClass} />
          </Field>
        </MoreDetails>
      </div>

      {/* The one main action on this screen. */}
      <SaveButton label={text.addClient.save} pending={pending} formError={state.formError} />
    </form>
  );
}
