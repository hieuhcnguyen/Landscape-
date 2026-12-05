"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isLoggedIn } from "@/lib/supabase/auth";
import {
  checkAddress,
  checkClientFields,
  failedState,
  hasErrors,
  orNull,
  readValues,
} from "@/lib/forms";
import type { NewClient, NewProperty } from "@/types/client";
import type { FormState } from "@/types/form";

const FIELDS = ["name", "phone", "address", "email", "notes", "addressNotes"] as const;
export type AddClientField = (typeof FIELDS)[number];

// Creates a client and their first property together.
export async function addClient(
  prev: FormState<AddClientField>,
  formData: FormData,
): Promise<FormState<AddClientField>> {
  const values = readValues(formData, FIELDS);

  // 1. Check the input. (The browser checks too, but never trust only the browser.)
  const fieldErrors = { ...checkClientFields(values), ...checkAddress(values) };
  if (hasErrors(fieldErrors)) return failedState(prev, values, fieldErrors);

  const supabase = await createClient();
  if (!(await isLoggedIn(supabase))) return failedState(prev, values, {}, "notLoggedIn");

  // 2. Save the client, and get back the new id.
  const newClient: NewClient = {
    name: values.name,
    phone: orNull(values.phone),
    email: orNull(values.email.toLowerCase()),
    notes: orNull(values.notes),
  };
  const { data: client, error: clientError } = await supabase
    .from("clients")
    .insert(newClient)
    .select("id")
    .single();
  if (clientError || !client) return failedState(prev, values, {}, "saveFailed");

  // 3. Save their first property, linked to the new client.
  const newProperty: NewProperty = {
    client_id: client.id,
    address: values.address,
    notes: orNull(values.addressNotes),
  };
  const { error: propertyError } = await supabase.from("properties").insert(newProperty);
  if (propertyError) {
    // Undo step 2, so we never leave a client with no address behind.
    await supabase.from("clients").delete().eq("id", client.id);
    return failedState(prev, values, {}, "saveFailed");
  }

  // 4. Done: show the new client's page, with a green "Client added ✓".
  redirect(`/clients/${client.id}?done=added`);
}
