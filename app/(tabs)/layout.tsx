import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BottomNav from "@/components/BottomNav";
import LanguageSwitch from "@/components/LanguageSwitch";

// Wraps the 4 tab pages. The "(tabs)" folder name has parentheses, which means
// it groups pages without adding "/tabs" to the URL.
export default async function TabsLayout({ children }: LayoutProps<"/">) {
  // proxy.ts already redirects logged-out visitors, but we check again here,
  // close to the data. Never rely on only one check for security.
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) {
    redirect("/login");
  }

  return (
    <>
      {/* pb-28 leaves room so the bottom nav never covers content */}
      <main className="flex-1 px-4 pt-3 pb-28 max-w-2xl w-full mx-auto">
        <div className="flex justify-end">
          <LanguageSwitch />
        </div>
        {children}
      </main>
      <BottomNav />
    </>
  );
}
