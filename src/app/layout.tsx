import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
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

        {/* Ko-fi Floating Widget */}
        <Script
          src="https://storage.ko-fi.com/cdn/widget/Widget_2.js"
          strategy="lazyOnload"
          onLoad={() => {
            // @ts-ignore
            if (typeof window !== "undefined" && window.kofiwidget2) {
              // @ts-ignore
              window.kofiwidget2.init(
                "Support me on Ko-fi",
                "#72a4f2",
                "T3V223446A"
              );
              // @ts-ignore
              window.kofiwidget2.draw();
            }
          }}
        />
      </body>
    </html>
  );
}