import type { Metadata } from "next";
import { LegalLayout } from "@/components/LegalLayout";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} handles data. All tools run in your browser with no backend storage.`,
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="28 November 2026">
      <p>
        {SITE.name} (“we”) provides free, static, client-side utilities for YouTubers and video
        editors. We do not operate user accounts, and we do not run an application database.
      </p>
      <h2>Information we do not collect</h2>
      <p>
        YouTube URLs, video IDs, uploaded 9:16 images, duration, bitrate, and calculator inputs are
        processed in your browser only. Images are read with the File API and are not transmitted to
        us. Thumbnail requests go from your browser directly to YouTube’s public image hosts
        (i.ytimg.com).
      </p>
      <h2>Hosting logs</h2>
      <p>
        If this site is served by a static host (for example Cloudflare Pages, Netlify, or GitHub
        Pages), that host may record standard server logs such as IP address, user agent, and
        requested URL for security and reliability. We do not use those logs to identify you.
      </p>
      <h2>Cookies and ads</h2>
      <p>
        The current build does not set first-party analytics cookies. Reserved “AdSense Banner Space”
        regions may later load Google AdSense. If ads are enabled, Google may use cookies or
        advertising identifiers as described in Google’s policies. We will update this page before
        ads go live.
      </p>
      <h2>Contact</h2>
      <p>
        Questions:{" "}
        <a className="text-cyan-300 underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
    </LegalLayout>
  );
}
