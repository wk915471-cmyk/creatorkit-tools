import { LegalLayout } from "@/components/LegalLayout";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = createPageMetadata(
  `${SITE.name} Privacy Policy`,
  `Learn how ${SITE.name} handles browser data, hosting logs, cookies, and ads.`,
  "/privacy",
);

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" updated="3 December 2026">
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
        This site is hosted on Vercel, which may record standard server logs such as IP address,
        user agent, and requested URL to operate, secure, and troubleshoot the service.
      </p>
      <h2>Cookies and ads</h2>
      <p>
        The current build does not set first-party analytics cookies. No ads are currently shown on
        this site. If Google AdSense is enabled in the future, Google and third-party vendors may
        use cookies to serve ads based on your prior visits to this site or other websites. You can
        opt out of personalized advertising through Google Ads Settings. You can also manage
        cookies in your browser settings; disabling cookies may affect ad personalization.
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
