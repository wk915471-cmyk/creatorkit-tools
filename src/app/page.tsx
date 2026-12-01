import type { Metadata } from "next";
import Link from "next/link";
import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { SITE, SITE_URL, TOOLS } from "@/lib/site";

const title =
  "CreatorKit Tools — Free YouTube Thumbnail Downloader, Safe-Zone Checker & Bitrate Calculator";
const description =
  "Free creator tools to download YouTube thumbnails in HD or 4K, preview feeds, check TikTok, Shorts, and Reels safe zones, and estimate video bitrate and file size.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE.name,
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Home() {
  return (
    <div>
      <WebApplicationJsonLd
        name={SITE.name}
        url={SITE_URL}
        description={description}
      />
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(34,211,238,0.18),_transparent_55%)]" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            FREE · FAST · 100% IN-BROWSER
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Fast creator tools for YouTubers and video editors.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">
            {SITE.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={TOOLS[0].href}
              className="rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-cyan-300"
            >
              Download a thumbnail
            </Link>
            <Link
              href={TOOLS[1].href}
              className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5"
            >
              Estimate file size
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
          Tools
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {TOOLS.map((tool, index) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group rounded-2xl border border-white/10 bg-zinc-900/70 p-6 transition hover:border-cyan-400/40 hover:bg-zinc-900"
            >
              <span className="text-xs font-mono text-cyan-300">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold text-white group-hover:text-cyan-200">
                {tool.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{tool.description}</p>
              <p className="mt-5 text-sm font-medium text-cyan-300">Open tool →</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-zinc-900/40">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-3">
          {[
            {
              title: "Zero backend cost",
              body: "Every calculator and preview runs in your browser. No accounts, no uploads to our servers, no API bills.",
            },
            {
              title: "Built for CTR and delivery",
              body: "Preview thumbnails for desktop and mobile feeds, then budget bitrate before you render overnight.",
            },
            {
              title: "Dark, high-contrast UI",
              body: "Editors already live in dim suites. The interface stays readable on a phone between takes.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
