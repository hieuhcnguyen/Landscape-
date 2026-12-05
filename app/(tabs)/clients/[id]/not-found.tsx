import { getText } from "@/lib/i18n";
import BackLink from "@/components/BackLink";

// Shown when notFound() is called on the client page (wrong or deleted client).
// It keeps the bottom nav, so Dad is never stuck.
export default async function ClientNotFound() {
  const text = await getText();

  return (
    <>
      <BackLink href="/clients" label={text.client.back} />
      <p className="mt-6 text-2xl">{text.client.notFound}</p>
    </>
  );
}
