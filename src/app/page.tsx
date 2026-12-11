import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { SITE, SITE_URL, TOOLS } from "@/lib/site";

const title =
  "CreatorKit Tools — Free YouTube Thumbnail Downloader, Safe-Zone Checker & Bitrate Calculator";
const description =
  "Free creator tools to download YouTube thumbnails in Max HD (up to 1280×720), preview feeds, check social video safe zones, and estimate export sizes. No signup; your files stay on your device.";

export const metadata = createPageMetadata(title, description, "/");

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE.name,
        url: SITE_URL,
        description: SITE.description,
      },
      {
        "@type": "SoftwareApplication",
        name: SITE.name,
        url: SITE_URL,
        description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Any",
        browserRequirements: "Requires a modern web browser with JavaScript enabled.",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      },
    ],
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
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
            <Link
              href={TOOLS[2].href}
              className="rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5"
            >
              Check safe zones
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
              title: "Private by design",
              body: "No signup. Your files stay on your device while you preview and plan in your browser.",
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

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Why Creators Use CreatorKit Tools
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-7 text-zinc-300">
            <p>
              Video work is full of small decisions that are easy to postpone: checking whether a
              thumbnail reads on a phone, estimating if a 4K export will fit on a drive, or moving
              captions away from the buttons on a vertical post. CreatorKit brings those checks
              together so you can make them while the edit is still open, rather than discovering a
              problem after upload or delivery.
            </p>
            <p>
              The tools are designed around real production inputs. Preview a YouTube thumbnail
              against desktop and mobile feed layouts, compare bitrate and duration before rendering,
              or place your image or video under familiar TikTok, Shorts, Reels, and Story interface
              elements. These previews are planning aids, not promises about how every device or
              platform version will render your work. Leave breathing room and check the final
              upload on a phone when the details matter.
            </p>
            <p>
              Each tool runs in your browser and avoids asking you to create an account. That makes
              quick checks convenient on a workstation or between shoots, and keeps local media
              previews on your device. The result is a focused kit for independent creators,
              editors, and small teams who want fewer preventable export and layout surprises without
              adding another heavyweight application to their workflow.
            </p>
            <p>
              Use one tool to answer a narrow question, then return to the edit with a concrete next
              step: adjust the crop, change the bitrate budget, or move a title away from interface
              controls. The goal is not to replace your editor or analytics; it is to make routine
              checks quick enough to happen before publishing.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-2xl font-semibold tracking-tight text-white">FAQ</h2>
        <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/50">
          {[
            {
              q: "Are CreatorKit Tools free to use?",
              a: "Yes. The thumbnail, file-size, and safe-zone tools are free to use in your browser, with no account required.",
            },
            {
              q: "Do uploaded images and videos leave my device?",
              a: "The safe-zone checker previews supported media locally in your browser. It does not upload those files to CreatorKit servers.",
            },
            {
              q: "Can I use the tools on a phone?",
              a: "The pages are responsive and can be opened on mobile. For detailed editing and large media files, a desktop browser may be more convenient.",
            },
            {
              q: "Are the social overlays exact copies of each app?",
              a: "No. They are practical visual guides to common interface areas. Platforms change their layouts and test variations, so keep extra margins and review the published result.",
            },
          ].map((item) => (
            <details key={item.q} className="group px-5 py-4">
              <summary className="cursor-pointer list-none text-left text-base font-medium text-white marker:content-none">
                <span className="flex items-start justify-between gap-4">
                  {item.q}
                  <span className="mt-0.5 text-zinc-500 group-open:hidden">+</span>
                  <span className="mt-0.5 hidden text-zinc-500 group-open:inline">−</span>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-7 text-zinc-300">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
