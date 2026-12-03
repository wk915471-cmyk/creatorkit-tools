import { LegalLayout } from "@/components/LegalLayout";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = createPageMetadata(
  `About ${SITE.name} | Creator Tools`,
  `Meet ${SITE.name}, a set of easy-to-use tools for YouTubers and video editors.`,
  "/about",
);

export default function AboutPage() {
  return (
    <LegalLayout title="About Us" updated="28 November 2026">
      <p>
        {SITE.name} is a small, focused toolkit for people who ship video every week: YouTube
        channel owners, freelance editors, and social teams worldwide.
      </p>
      <h2>Why client-side?</h2>
      <p>
        Thumbnail lookups, bitrate math, and 9:16 overlays do not need your project files on someone
        else’s disk. Running in the browser keeps client work confidential, keeps hosting cheap, and
        keeps the tools fast.
      </p>
      <h2>What we built first</h2>
      <p>
        A YouTube thumbnail downloader with Desktop vs Mobile feed previews, a file size and bitrate
        calculator using YouTube-oriented recommended Mbps, and a safe-zone checker for TikTok,
        Shorts, and Reels.
      </p>
      <h2>Get in touch</h2>
      <p>
        Feature ideas and partnership notes:{" "}
        <a className="text-cyan-300 underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
    </LegalLayout>
  );
}
