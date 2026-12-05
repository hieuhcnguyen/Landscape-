import { getText } from "@/lib/i18n";
import BackLink from "@/components/BackLink";
import AddClientForm from "./AddClientForm";

// /clients/new. Next.js picks this folder over [id] because "new" is an exact match.
// Reached from the Clients tab and from the ➕ Add tab.
export default async function NewClientPage() {
  const text = await getText();

  return (
    <>
      <BackLink href="/clients" label={text.addClient.back} />
      <h1 className="mt-2 text-4xl font-bold">{text.addClient.title}</h1>
      <AddClientForm />
    </>
  );
}
