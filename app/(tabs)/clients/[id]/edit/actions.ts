"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isLoggedIn } from "@/lib/supabase/auth";
import { checkClientFields, failedState, hasErrors, orNull, readValues } from "@/lib/forms";
import type { FormState } from "@/types/form";

const FIELDS = ["name", "phone", "email", "notes"] as const;
export type EditClientField = (typeof FIELDS)[number];

// Saves changes to a client. `clientId` is attached with .bind() in the form,
// so this function knows which client to update.
export async function updateClient(
  clientId: string,
  prev: FormState<EditClientField>,
  formData: FormData,
): Promise<FormState<EditClientField>> {
  const values = readValues(formData, FIELDS);

  const fieldErrors = checkClientFields(values);
  if (hasErrors(fieldErrors)) return failedState(prev, values, fieldErrors);

  const supabase = await createClient();
  if (!(await isLoggedIn(supabase))) return failedState(prev, values, {}, "notLoggedIn");

  // Like SQL: UPDATE clients SET ... WHERE id = clientId, then return the id
  // so we can tell if a row was really there.
  const { data, error } = await supabase
    .from("clients")
    .update({
      name: values.name,
      phone: orNull(values.phone),
      email: orNull(values.email.toLowerCase()),
      notes: orNull(values.notes),
    })
    .eq("id", clientId)
    .select("id");

  if (error) return failedState(prev, values, {}, "saveFailed");
  if (data.length === 0) return failedState(prev, values, {}, "notFound");

  redirect(`/clients/${clientId}?done=saved`);
}
