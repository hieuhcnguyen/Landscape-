import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { sortByName } from "@/lib/clientSearch";
import type { ClientListItem } from "@/types/client";
import { getText } from "@/lib/i18n";
import ClientList from "./ClientList";

// Server Component: runs on the server, loads the clients from Supabase,
// then hands them to <ClientList>, which handles searching in the browser.
export default async function ClientsPage() {
  const text = await getText();
  const supabase = await createClient();

  // Like SQL: SELECT id, name, phone, (their properties' addresses)
  //           FROM clients WHERE active = true
  // "properties(address)" works because properties.client_id points at clients.
  const { data, error } = await supabase
    .from("clients")
    .select("id, name, phone, properties(address)")
    .eq("active", true);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-4xl font-bold">{text.clients.title}</h1>
        <Link
          href="/clients/new"
          className="flex min-h-14 items-center rounded-xl border-2 border-green-700 px-4 text-xl font-semibold text-green-800 active:bg-green-50"
        >
          + {text.clients.newClient}
        </Link>
      </div>
      {error ? (
        <p role="alert" className="mt-8 rounded-xl bg-red-100 p-4 text-xl text-red-900">
          {text.clients.loadError}
        </p>
      ) : (
        <ClientList clients={sortByName((data ?? []) as ClientListItem[])} />
      )}
    </>
  );
}
