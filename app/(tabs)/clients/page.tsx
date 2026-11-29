import { text } from "@/lib/text";

// Client list and search come in Phase 2.
export default function ClientsPage() {
  return (
    <>
      <h1 className="text-4xl font-bold">{text.clients.title}</h1>
      <p className="mt-8 text-xl text-gray-700">{text.clients.empty}</p>
    </>
  );
}
