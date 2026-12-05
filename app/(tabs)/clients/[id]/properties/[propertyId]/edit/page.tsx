import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getText } from "@/lib/i18n";
import BackLink from "@/components/BackLink";
import PropertyForm from "../../PropertyForm";

// /clients/<id>/properties/<propertyId>/edit: fix an address or its notes.
export default async function EditPropertyPage({
  params,
}: PageProps<"/clients/[id]/properties/[propertyId]/edit">) {
  const text = await getText();
  const { id, propertyId } = await params;
  const supabase = await createClient();

  // The client's name, plus only the property with this id. The property
  // list comes back empty if that property isn't this client's.
  const { data: client, error } = await supabase
    .from("clients")
    .select("name, properties(address, notes)")
    .eq("id", id)
    .eq("properties.id", propertyId)
    .maybeSingle();
  const property = client?.properties[0];
  if (!client || !property) {
    if (!error || error.code === "22P02") notFound();
    throw error;
  }

  return (
    <>
      <BackLink href={`/clients/${id}`} label={text.form.back} />
      <h1 className="mt-2 text-4xl font-bold">{text.propertyForm.editTitle}</h1>
      <p className="mt-1 text-2xl text-gray-700 break-words">{client.name}</p>
      <PropertyForm
        clientId={id}
        propertyId={propertyId}
        current={{ address: property.address, notes: property.notes ?? "" }}
      />
    </>
  );
}
