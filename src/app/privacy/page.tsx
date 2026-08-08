"use client";

import Link from "next/link";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Footer } from "@/components/Footer";

export default function PrivacyPolicyPage() {
  const EMAIL = "dexharlow@gmail.com";

  return (
    <>
      <AmbientBackground />

      <main className="mx-auto max-w-3xl px-6 py-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/50 px-4 py-2 text-xs font-semibold text-slate-700 backdrop-blur-md transition hover:bg-white dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          ← Back to OmniUKit
        </Link>

        <article className="mt-8 rounded-3xl border border-slate-200 bg-white/60 p-8 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/60 sm:p-10">
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">
            Last Updated: August 2026
          </p>

          <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            <section>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                1. Overview
              </h2>
              <p className="mt-2">
                Welcome to <strong>OmniUKit</strong>. We respect your privacy and are committed to protecting any information generated during your use of our creator utilities, including our thumbnail downloader, MP3/MP4 conversion tool, tag extractor, title optimizer, and performance inspector.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                2. Data Collection & Processing
              </h2>
              <p className="mt-2">
                OmniUKit is designed to operate with minimal data collection:
              </p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-500 dark:text-slate-400">
                <li>
                  <strong>URL Inputs:</strong> YouTube URLs submitted into our tools are processed in real-time to fetch video metadata, thumbnails, tags, or media streams. We do not store or track your search history.
                </li>
                <li>
                  <strong>Local Storage:</strong> Temporary preferences (such as support modal interactions) are stored locally in your browser.
                </li>
                <li>
                  <strong>No Account Required:</strong> OmniUKit does not require user accounts, logins, or password creation.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                3. Third-Party Services & APIs
              </h2>
              <p className="mt-2">
                OmniUKit interacts with official APIs and public endpoints (such as YouTube API Services) to fetch publicly available metadata. By using these tools, you agree to adhere to standard YouTube Terms of Service and Google Privacy Policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                4. Cookies & Analytics
              </h2>
              <p className="mt-2">
                We do not use invasive tracking cookies or personal profiling tools. Standard web server logs may temporarily record anonymous technical data (e.g., browser type, IP address) solely for network security and maintaining server stability.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                5. Contact & Support
              </h2>
              <p className="mt-2">
                If you have questions regarding this Privacy Policy or OmniUKit&apos;s practices, feel free to reach out via email:
              </p>
              <a
                href={`mailto:${EMAIL}`}
                className="mt-2 inline-block font-mono text-xs font-bold text-coral-500 hover:underline"
              >
                {EMAIL}
              </a>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </>
  );
}