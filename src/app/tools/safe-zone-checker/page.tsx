import type { Metadata } from "next";
import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { ToolShell } from "@/components/ToolShell";
import { SafeZoneChecker } from "@/components/tools/SafeZoneChecker";
import { safeZoneFaqs, safeZoneGuide } from "@/lib/content";
import { SITE, SITE_URL, TOOLS } from "@/lib/site";

const tool = TOOLS[2];
const title =
  "TikTok, YouTube Shorts & Instagram Reels Safe-Zone Checker (Image & Video)";
const description =
  "Preview images and MP4 videos in TikTok, YouTube Shorts, and Instagram Reels layouts. Check safe zones and framing before you publish, free in your browser.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: tool.href },
  openGraph: {
    type: "website",
    url: new URL(tool.href, SITE_URL).toString(),
    siteName: SITE.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
};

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
