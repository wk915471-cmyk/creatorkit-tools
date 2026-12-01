import type { Metadata } from "next";
import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { ToolShell } from "@/components/ToolShell";
import { BitrateCalculator } from "@/components/tools/BitrateCalculator";
import { bitrateFaqs, bitrateGuide } from "@/lib/content";
import { SITE, SITE_URL, TOOLS } from "@/lib/site";

const tool = TOOLS[1];
const title =
  "Video File Size & Bitrate Calculator for YouTube & Video Editors";
const description =
  "Estimate video export size from duration, resolution, frame rate, and bitrate. Plan YouTube uploads and editing exports with this free calculator.";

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

export default function BitratePage() {
  return (
    <>
      <WebApplicationJsonLd
        name={title}
        url={new URL(tool.href, SITE_URL).toString()}
        description={description}
      />
      <ToolShell
        eyebrow="Export planning"
        title={tool.title}
        description={tool.description}
        guideTitle="How to Use"
        guideBody={bitrateGuide}
        faqs={bitrateFaqs}
      >
        <BitrateCalculator />
      </ToolShell>
    </>
  );
}
