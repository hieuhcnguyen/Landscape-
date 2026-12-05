import Link from "next/link";
import { getText } from "@/lib/i18n";
import { logout } from "@/app/login/actions";

// Big buttons to add things. New Job and New Expense come in Phases 3 and 5.
export default async function AddPage() {
  const text = await getText();

  return (
    <>
      <h1 className="text-4xl font-bold">{text.add.title}</h1>

      <div className="mt-6 flex flex-col gap-4">
        <Link
          href="/clients/new"
          className="flex min-h-24 items-center gap-4 rounded-2xl bg-green-700 px-6 text-3xl font-bold text-white active:bg-green-800"
        >
          <span aria-hidden className="text-4xl">👤</span>
          {text.add.newClient}
        </Link>
      </div>
      <p className="mt-6 text-xl text-gray-700">{text.add.comingSoon}</p>

      {/* Log out is small and tucked away so Dad doesn't tap it by accident. */}
      <form action={logout} className="mt-16 text-center">
        <button type="submit" className="min-h-14 px-4 text-lg text-gray-600 underline">
          {text.logout}
        </button>
      </form>
    </>
  );
}
