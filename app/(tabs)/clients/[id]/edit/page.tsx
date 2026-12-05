import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getText } from "@/lib/i18n";
import BackLink from "@/components/BackLink";
import EditClientForm from "./EditClientForm";

// /clients/<id>/edit: change a client's name, phone, email, and notes.
// (Addresses are edited one at a time from the client page.)
export default async function EditClientPage({ params }: PageProps<"/clients/[id]/edit">) {
  const text = await getText();
  const { id } = await params;
  const supabase = await createClient();

  const { data: client, error } = await supabase
    .from("clients")
    .select("name, phone, email, notes")
    .eq("id", id)
    .maybeSingle();
  if (!client) {
    if (!error || error.code === "22P02") notFound();
    throw error; // anything else: show Next.js's error screen
  }

  return (
    <>
      <BackLink href={`/clients/${id}`} label={text.form.back} />
      <h1 className="mt-2 text-4xl font-bold">{text.editClient.title}</h1>
      <EditClientForm
        clientId={id}
        // Empty database values (null) become "" for the inputs.
        current={{
          name: client.name,
          phone: client.phone ?? "",
          email: client.email ?? "",
          notes: client.notes ?? "",
        }}
      />
    </>
  );
}
