import type { Metadata } from "next";
import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { ToolShell } from "@/components/ToolShell";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { thumbnailFaqs, thumbnailGuide } from "@/lib/content";
import { SITE, SITE_URL, TOOLS } from "@/lib/site";

const tool = TOOLS[0];
const title =
  "Free YouTube Thumbnail Downloader & Live Feed Previewer (HD / 4K)";
const description =
  "Download YouTube thumbnails in HD or 4K and preview them in desktop and mobile feeds. Paste a video link to find and save available sizes for free.";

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

export default function YouTubeThumbnailPage() {
  return (
    <>
      <WebApplicationJsonLd
        name={title}
        url={new URL(tool.href, SITE_URL).toString()}
        description={description}
      />
      <ToolShell
        eyebrow="YouTube · HD stills"
        title={tool.title}
        description={tool.description}
        guideTitle="How to Use"
        guideBody={thumbnailGuide}
        faqs={thumbnailFaqs}
      >
        <ThumbnailDownloader />
      </ToolShell>
    </>
  );
}
