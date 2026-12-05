"use client";

// Runs in the browser so the list filters instantly as Dad types,
// without waiting for the server after every letter.

import { useState } from "react";
import Link from "next/link";
import type { ClientListItem } from "@/types/client";
import { clientMatches, firstLetter } from "@/lib/clientSearch";
import { useText } from "@/components/LanguageProvider";

export default function ClientList({ clients }: { clients: ClientListItem[] }) {
  const text = useText();
  const [query, setQuery] = useState("");

  // Already sorted A–Z by the page, so filtering keeps the order.
  const shown = clients.filter((c) => clientMatches(c, query));

  return (
    <>
      <div className="relative mt-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={text.clients.searchPlaceholder}
          aria-label={text.clients.searchLabel}
          autoComplete="off"
          enterKeyHint="search"
          className="h-16 w-full rounded-xl border-2 border-gray-800 pl-4 pr-16 text-xl [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={text.clients.clearSearch}
            className="absolute right-1 top-1 flex h-14 w-14 items-center justify-center text-3xl text-gray-700"
          >
            ✕
          </button>
        )}
      </div>

      {clients.length === 0 ? (
        <p className="mt-8 text-xl text-gray-700">{text.clients.noClients}</p>
      ) : shown.length === 0 ? (
        <p className="mt-8 text-xl text-gray-700">{text.clients.noMatch}</p>
      ) : (
        <ul className="mt-4">
          {shown.map((client, i) => {
            const letter = firstLetter(client.name);
            // Show a letter heading when the letter changes: A, B, C…
            const newLetter = i === 0 || letter !== firstLetter(shown[i - 1].name);
            const address = client.properties[0]?.address;

            return (
              <li key={client.id}>
                {newLetter && (
                  <h2 className="mt-4 border-b-2 border-gray-300 px-1 pb-1 text-lg font-bold text-gray-600">
                    {letter}
                  </h2>
                )}
                <Link
                  href={`/clients/${client.id}`}
                  className="flex min-h-20 items-center justify-between gap-3 border-b border-gray-200 px-1 py-3 active:bg-green-50"
                >
                  <span className="min-w-0">
                    <span className="block text-2xl font-semibold">{client.name}</span>
                    {address && (
                      <span className="block truncate text-lg text-gray-700">{address}</span>
                    )}
                  </span>
                  <span aria-hidden className="text-3xl text-gray-400">
                    ›
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
