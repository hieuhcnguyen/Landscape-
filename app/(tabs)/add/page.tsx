import { getText } from "@/lib/i18n";
import { logout } from "@/app/login/actions";

// The big "New Client / New Job / New Expense" buttons come in Phases 2–5.
export default async function AddPage() {
  const text = await getText();

  return (
    <>
      <h1 className="text-4xl font-bold">{text.add.title}</h1>
      <p className="mt-8 text-xl text-gray-700">{text.add.empty}</p>

      {/* Log out is small and tucked away so Dad doesn't tap it by accident. */}
      <form action={logout} className="mt-16 text-center">
        <button type="submit" className="min-h-14 px-4 text-lg text-gray-600 underline">
          {text.logout}
        </button>
      </form>
    </>
  );
}
