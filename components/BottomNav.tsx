"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useText } from "@/components/LanguageProvider";
import type { Text } from "@/lib/text";

// The 4 tabs at the bottom of every screen (SPEC rule 4).
const TABS: { href: string; icon: string; label: keyof Text["nav"] }[] = [
  { href: "/", icon: "📅", label: "today" },
  { href: "/clients", icon: "👤", label: "clients" },
  { href: "/money", icon: "💵", label: "money" },
  { href: "/add", icon: "➕", label: "add" },
];

export default function BottomNav() {
  const pathname = usePathname();
  const text = useText();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-10 border-t-2 border-gray-300 bg-white"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="grid grid-cols-4">
        {TABS.map((tab) => {
          // "/" must match exactly; other tabs also match their sub-pages.
          const active =
            tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);

          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex h-20 flex-col items-center justify-center gap-1 text-lg font-semibold ${
                  active ? "bg-green-100 text-green-900" : "text-gray-700"
                }`}
              >
                <span aria-hidden className="text-3xl leading-none">
                  {tab.icon}
                </span>
                {text.nav[tab.label]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
