import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { text } from "@/lib/text";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: text.appName,
  description: "Jobs, clients, and money for a small landscaping business",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // lets us pad around the iPhone home bar
  themeColor: "#ffffff",
};

// The outermost wrapper for every page in the app.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
