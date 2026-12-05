"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { NewClient, NewProperty } from "@/types/client";

// Error keys. The form turns them into words (text.addClient.<key>),
// so errors follow the 🌐 language switch.
export type AddClientError =
  | "nameRequired"
  | "addressRequired"
  | "emailInvalid"
  | "saveFailed"
  | "notLoggedIn";

export type AddClientValues = {
  name: string;
  phone: string;
  address: string;
  email: string;
  notes: string;
  addressNotes: string;
};

export type AddClientState = {
  attempt: number; // goes up on each failed try, so the form redraws with `values`
  values: AddClientValues; // what was typed, so a mistake doesn't wipe the form
  fieldErrors: Partial<Record<"name" | "address" | "email", AddClientError>>;
  formError: AddClientError | null;
};

/** Read one text field from the form, trimmed. */
function field(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

/** "" -> null, so empty optional fields are stored as empty (null) in the database. */
function orNull(value: string): string | null {
  return value === "" ? null : value;
}

export async function addClient(
  prev: AddClientState,
  formData: FormData,
): Promise<AddClientState> {
  const values: AddClientValues = {
    name: field(formData, "name"),
    phone: field(formData, "phone"),
    address: field(formData, "address"),
    email: field(formData, "email"),
    notes: field(formData, "notes"),
    addressNotes: field(formData, "addressNotes"),
  };
  const failed = (
    fieldErrors: AddClientState["fieldErrors"],
    formError: AddClientError | null = null,
  ): AddClientState => ({ attempt: prev.attempt + 1, values, fieldErrors, formError });

  // 1. Check the input. (The browser checks too, but never trust only the browser.)
  const fieldErrors: AddClientState["fieldErrors"] = {};
  if (!values.name) fieldErrors.name = "nameRequired";
  if (!values.address) fieldErrors.address = "addressRequired";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    fieldErrors.email = "emailInvalid";
  }
  if (Object.keys(fieldErrors).length > 0) return failed(fieldErrors);

  // 2. Make sure someone is logged in (RLS would block it anyway; this gives a clear message).
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getClaims();
  if (!auth?.claims) return failed({}, "notLoggedIn");

  // 3. Save the client, and get back the new id.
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
  if (clientError || !client) return failed({}, "saveFailed");

  // 4. Save their first property, linked to the new client.
  const newProperty: NewProperty = {
    client_id: client.id,
    address: values.address,
    notes: orNull(values.addressNotes),
  };
  const { error: propertyError } = await supabase.from("properties").insert(newProperty);
  if (propertyError) {
    // Undo step 3, so we never leave a client with no address behind.
    await supabase.from("clients").delete().eq("id", client.id);
    return failed({}, "saveFailed");
  }

  // 5. Done: show the new client's page, with an "added ✓" message.
  redirect(`/clients/${client.id}?added=1`);
}
