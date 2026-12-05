import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { telHref, mapsHref } from "@/lib/links";
import { getText } from "@/lib/i18n";
import type { ClientWithProperties } from "@/types/client";
import type { Text } from "@/lib/text";
import BackLink from "@/components/BackLink";

// The folder name "[id]" means this page handles /clients/<anything>.
// Next.js passes that <anything> to us as params.id.
export default async function ClientDetailPage({
  params,
  searchParams,
}: PageProps<"/clients/[id]">) {
  const text = await getText();
  const { id } = await params;
  // After a form saves, it sends us here with ?done=added (or saved, ...)
  // so we can show a green "Client added ✓"-style message.
  const done = (await searchParams).done;
  const doneMessage = typeof done === "string" && done in text.client.done
    ? text.client.done[done as keyof Text["client"]["done"]]
    : null;
  const supabase = await createClient();

  // One client, plus all their properties (oldest first).
  const { data, error } = await supabase
    .from("clients")
    .select("*, properties(*)")
    .eq("id", id)
    .order("created_at", { referencedTable: "properties" })
    .maybeSingle(); // returns null instead of an error when there's no match

  // 22P02 = "that's not a valid id" (someone typed a wrong URL).
  if ((error && error.code === "22P02") || (!error && !data)) {
    notFound();
  }
  if (error) {
    return (
      <>
        <BackLink href="/clients" label={text.client.back} />
        <p role="alert" className="mt-6 rounded-xl bg-red-100 p-4 text-xl text-red-900">
          {text.client.loadError}
        </p>
      </>
    );
  }

  const client = data as ClientWithProperties;
  const callHref = telHref(client.phone);

  return (
    <>
      {doneMessage && (
        <p role="status" className="mb-4 rounded-xl bg-green-100 p-4 text-2xl font-bold text-green-900">
          {doneMessage}
        </p>
      )}
      <div className="flex items-center justify-between gap-3">
        <BackLink href="/clients" label={text.client.back} />
        <Link
          href={`/clients/${client.id}/edit`}
          className="flex min-h-14 items-center gap-2 rounded-xl border-2 border-gray-400 px-4 text-xl font-semibold active:bg-gray-100"
        >
          <span aria-hidden>✏️</span>
          {text.client.edit}
        </Link>
      </div>
      <h1 className="mt-2 text-4xl font-bold break-words">{client.name}</h1>

      {/* The one main action on this screen: call the client. */}
      {callHref ? (
        <a
          href={callHref}
          className="mt-6 flex min-h-16 items-center justify-center gap-3 rounded-xl bg-green-700 px-4 text-2xl font-bold text-white active:bg-green-800"
        >
          <span aria-hidden>📞</span>
          {text.client.call} {client.phone}
        </a>
      ) : (
        <p className="mt-6 text-xl text-gray-700">{text.client.noPhone}</p>
      )}

      <Section title={text.client.addresses}>
        {client.properties.length === 0 ? (
          <p className="text-xl text-gray-700">{text.client.noAddresses}</p>
        ) : (
          <ul className="flex flex-col gap-4">
            {client.properties.map((property) => (
              <li key={property.id} className="rounded-xl border-2 border-gray-300">
                <a
                  href={mapsHref(property.address)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-16 items-center gap-3 p-4 active:bg-green-50"
                >
                  <span aria-hidden className="text-3xl">📍</span>
                  <span className="min-w-0">
                    <span className="block text-xl font-semibold text-blue-800 underline break-words">
                      {property.address}
                    </span>
                    <span className="block text-lg text-gray-600">{text.client.openMap}</span>
                  </span>
                </a>
                {/* Gate code, dog, etc. Yellow so it stands out. */}
                {property.notes && (
                  <p className="border-t-2 border-gray-300 bg-yellow-50 p-4 text-xl whitespace-pre-line">
                    {property.notes}
                  </p>
                )}
                <Link
                  href={`/clients/${client.id}/properties/${property.id}/edit`}
                  className="flex min-h-14 items-center gap-2 border-t-2 border-gray-300 px-4 text-lg font-semibold text-gray-700 active:bg-gray-100"
                >
                  <span aria-hidden>✏️</span>
                  {text.client.editAddress}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <Link
          href={`/clients/${client.id}/properties/new`}
          className="mt-4 flex min-h-14 items-center justify-center rounded-xl border-2 border-green-700 px-4 text-xl font-semibold text-green-800 active:bg-green-50"
        >
          + {text.client.addAddress}
        </Link>
      </Section>

      {client.notes && (
        <Section title={text.client.notes}>
          <p className="text-xl whitespace-pre-line">{client.notes}</p>
        </Section>
      )}

      {/* Filled in by Phase 3 (jobs) and Phase 4 (money). */}
      <Section title={text.client.upcomingJobs}>
        <p className="text-xl text-gray-700">{text.client.upcomingJobsSoon}</p>
      </Section>
      <Section title={text.client.moneyOwed}>
        <p className="text-xl text-gray-700">{text.client.moneyOwedSoon}</p>
      </Section>
    </>
  );
}

// A heading plus its content. Only used on this page, so it lives here.
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
