"use client";

import { useActionState } from "react";
import { updateClient, type EditClientField } from "./actions";
import { useText } from "@/components/LanguageProvider";
import { Field, MoreDetails, SaveButton, inputClass, textareaClass } from "@/components/Form";
import { initialFormState } from "@/lib/forms";

export default function EditClientForm({
  clientId,
  current,
}: {
  clientId: string;
  current: Record<EditClientField, string>; // the client's details right now
}) {
  const text = useText();
  // .bind(null, clientId) makes a copy of updateClient with clientId already
  // filled in as its first argument. The form fills in the rest.
  const [state, formAction, pending] = useActionState(
    updateClient.bind(null, clientId),
    initialFormState(current),
  );
  const { values, fieldErrors } = state;
  const showMore = Boolean(fieldErrors.email); // open only to show an email error

  return (
    <form action={formAction} noValidate className="mt-6 flex flex-col gap-6">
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
          <Field label={text.clientForm.notes}>
            <textarea name="notes" rows={3} defaultValue={values.notes} className={textareaClass} />
          </Field>
        </MoreDetails>
      </div>

      <SaveButton label={text.editClient.save} pending={pending} formError={state.formError} />
    </form>
  );
}
