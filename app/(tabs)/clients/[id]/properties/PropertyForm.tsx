"use client";

import { useActionState } from "react";
import { saveProperty, type PropertyField } from "./actions";
import { useText } from "@/components/LanguageProvider";
import { Field, SaveButton, inputClass, textareaClass } from "@/components/Form";
import { initialFormState } from "@/lib/forms";

// Used by both "Add address" (no propertyId) and "Edit address".
export default function PropertyForm({
  clientId,
  propertyId = null,
  current = { address: "", notes: "" },
}: {
  clientId: string;
  propertyId?: string | null;
  current?: Record<PropertyField, string>;
}) {
  const text = useText();
  const [state, formAction, pending] = useActionState(
    saveProperty.bind(null, clientId, propertyId),
    initialFormState(current),
  );
  const { values, fieldErrors } = state;

  return (
    <form action={formAction} noValidate className="mt-6 flex flex-col gap-6">
      <div key={state.attempt} className="flex flex-col gap-6">
        <Field label={text.propertyForm.address} error={fieldErrors.address}>
          <input
            name="address"
            required
            autoComplete="off"
            defaultValue={values.address}
            aria-invalid={Boolean(fieldErrors.address)}
            className={inputClass}
          />
        </Field>
        {/* Only 2 fields, so the notes show right away (no "More details"). */}
        <Field label={text.propertyForm.notes}>
          <textarea name="notes" rows={3} defaultValue={values.notes} className={textareaClass} />
        </Field>
      </div>

      <SaveButton
        label={propertyId ? text.propertyForm.saveEdit : text.propertyForm.saveNew}
        pending={pending}
        formError={state.formError}
      />
    </form>
  );
}
