import { LegalLayout } from "@/components/LegalLayout";
import { createPageMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/site";

export const metadata = createPageMetadata(
  `${SITE.name} Terms of Service`,
  `Read the terms for using ${SITE.name}'s thumbnail, video sizing, and social safe-zone tools.`,
  "/terms",
);

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="28 November 2026">
      <p>
        By using {SITE.name} you agree to these terms. The tools are provided free of charge, “as
        is,” without warranties of merchantability or fitness for a particular purpose.
      </p>
      <h2>Acceptable use</h2>
      <p>
        You may use the Thumbnail Downloader only for videos you own, videos you have permission to
        use, or research that complies with copyright, fair use (Worldwide), or fair dealing (Worldwide). Do not
        use overlays or stills to impersonate platforms or to infringe trademarks.
      </p>
      <h2>No affiliation</h2>
      <p>
        {SITE.name} is not affiliated with, endorsed by, or sponsored by YouTube, Google, TikTok,
        ByteDance, Instagram, or Meta. UI previews are independent mockups for layout checking.
      </p>
      <h2>Estimates</h2>
      <p>
        File-size results are mathematical estimates from the bitrate you enter. Actual encoder
        output varies with VBR, content complexity, and container overhead.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law in England and Wales and in the United States, we are
        not liable for lost footage, missed uploads, or third-party claims arising from your use of
        the tools.
      </p>
      <h2>Contact</h2>
      <p>
        <a className="text-cyan-300 underline" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
      </p>
    </LegalLayout>
  );
}
