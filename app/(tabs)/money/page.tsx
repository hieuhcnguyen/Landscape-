import { text } from "@/lib/text";

// Money owed and Mark Paid come in Phase 4.
export default function MoneyPage() {
  return (
    <>
      <h1 className="text-4xl font-bold">{text.money.title}</h1>
      <p className="mt-8 text-xl text-gray-700">{text.money.empty}</p>
    </>
  );
}
