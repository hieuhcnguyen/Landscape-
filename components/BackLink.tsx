import Link from "next/link";

// A big "‹ Back" link for the top of a detail screen.
export default function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="-ml-2 inline-flex min-h-14 items-center px-2 text-xl font-semibold text-green-800"
    >
      <span aria-hidden className="mr-1 text-3xl leading-none">‹</span>
      {label}
    </Link>
  );
}
