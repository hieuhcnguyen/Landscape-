import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { getLang } from "@/lib/i18n";
import { texts } from "@/lib/text";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: texts.en.appName,
  description: "Jobs, clients, and money for a small landscaping business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets us pad around the iPhone home bar
  themeColor: "#ffffff",
};

// The outermost wrapper for every page in the app.
export default async function RootLayout({ children }: LayoutProps<"/">) {
  // Read the language once here and share it with all Client Components.
  const lang = await getLang();

  return (
    <html lang={lang} className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <LanguageProvider lang={lang}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
