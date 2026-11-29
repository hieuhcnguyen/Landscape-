import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

// Next.js runs this before every matching request.
// (In Next.js 16 this file is called "proxy"; older tutorials call it "middleware".)
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // Run on every page, except Next.js internal files and images.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
