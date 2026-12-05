"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isLoggedIn } from "@/lib/supabase/auth";
import { checkAddress, failedState, hasErrors, orNull, readValues } from "@/lib/forms";
import type { NewProperty } from "@/types/client";
import type { FormState } from "@/types/form";

const FIELDS = ["address", "notes"] as const;
export type PropertyField = (typeof FIELDS)[number];

// One action for both "Add address" (propertyId = null) and "Edit address".
// clientId and propertyId are attached with .bind() in the form.
export async function saveProperty(
  clientId: string,
  propertyId: string | null,
  prev: FormState<PropertyField>,
  formData: FormData,
): Promise<FormState<PropertyField>> {
  const values = readValues(formData, FIELDS);

  const fieldErrors = checkAddress(values);
  if (hasErrors(fieldErrors)) return failedState(prev, values, fieldErrors);

  const supabase = await createClient();
  if (!(await isLoggedIn(supabase))) return failedState(prev, values, {}, "notLoggedIn");

  const row = { address: values.address, notes: orNull(values.notes) };

  if (propertyId === null) {
    // Add a new property for this client.
    const newProperty: NewProperty = { client_id: clientId, ...row };
    const { error } = await supabase.from("properties").insert(newProperty);
    if (error) {
      // 23503 = the client doesn't exist (the foreign key check failed).
      return failedState(prev, values, {}, error.code === "23503" ? "notFound" : "saveFailed");
    }
    redirect(`/clients/${clientId}?done=addressAdded`);
  }

  // Change an existing property. Also matching client_id makes sure this
  // property really belongs to this client.
  const { data, error } = await supabase
    .from("properties")
    .update(row)
    .eq("id", propertyId)
    .eq("client_id", clientId)
    .select("id");
  if (error) return failedState(prev, values, {}, "saveFailed");
  if (data.length === 0) return failedState(prev, values, {}, "notFound");

  redirect(`/clients/${clientId}?done=addressSaved`);
}
