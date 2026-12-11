import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { ToolShell } from "@/components/ToolShell";
import { SafeZoneChecker } from "@/components/tools/SafeZoneChecker";
import { safeZoneFaqs, safeZoneGuide } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_URL, TOOLS } from "@/lib/site";

const tool = TOOLS[2];
const title =
  "Instagram Story Safe Zone & TikTok & Reels Ads Safe Zone Checker";
const description =
  "Check an Instagram Story Safe Zone and TikTok & Reels Ads Safe Zone with image and video overlays. Review framing before publishing, free in your browser.";

export const metadata = createPageMetadata(title, description, tool.href);

export default function SafeZonePage() {
  return (
    <>
      <WebApplicationJsonLd
        name={title}
        url={new URL(tool.href, SITE_URL).toString()}
        description={description}
      />
      <ToolShell
        eyebrow="Shorts · Reels · TikTok"
        title={tool.title}
        description={tool.description}
        guideTitle="How to Use"
        guideBody={safeZoneGuide}
        faqs={safeZoneFaqs}
      >
        <SafeZoneChecker />
      </ToolShell>
    </>
  );
}
