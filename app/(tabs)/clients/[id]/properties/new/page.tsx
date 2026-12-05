import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getText } from "@/lib/i18n";
import BackLink from "@/components/BackLink";
import PropertyForm from "../PropertyForm";

// /clients/<id>/properties/new: add another address for a client.
export default async function NewPropertyPage({
  params,
}: PageProps<"/clients/[id]/properties/new">) {
  const text = await getText();
  const { id } = await params;
  const supabase = await createClient();

  // Load the client's name, to show whose address this is.
  const { data: client, error } = await supabase
    .from("clients")
    .select("name")
    .eq("id", id)
    .maybeSingle();
  if (!client) {
    if (!error || error.code === "22P02") notFound();
    throw error;
  }

  return (
    <>
      <BackLink href={`/clients/${id}`} label={text.form.back} />
      <h1 className="mt-2 text-4xl font-bold">{text.propertyForm.addTitle}</h1>
      <p className="mt-1 text-2xl text-gray-700 break-words">{client.name}</p>
      <PropertyForm clientId={id} />
    </>
  );
}
