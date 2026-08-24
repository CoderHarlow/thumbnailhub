import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { KofiWidget } from "@/components/KofiWidget";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OmniUKit - Creator Tools & Utilities",
  description:
    "All-in-one YouTube creator suite: MP3/MP4 conversion, HD thumbnail downloads, tag extraction, title optimization, and performance tracking.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} min-h-screen bg-slate-950 text-slate-100 antialiased selection:bg-coral-500 selection:text-white`}
      >
        {children}
        <KofiWidget />
      </body>
    </html>
  );
}