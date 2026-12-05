import { getLang } from "@/lib/i18n";
import { texts } from "@/lib/text";
import { formatDate } from "@/lib/format";

// Home screen = Today's Jobs (SPEC rule 3). The job list comes in Phase 3.
export default async function TodayPage() {
  const lang = await getLang();
  const text = texts[lang];

  return (
    <>
      <h1 className="text-4xl font-bold">{text.today.title}</h1>
      <p className="mt-1 text-2xl text-gray-700">{formatDate(new Date(), lang)}</p>
      <p className="mt-8 text-xl text-gray-700">{text.today.empty}</p>
    </>
  );
}
