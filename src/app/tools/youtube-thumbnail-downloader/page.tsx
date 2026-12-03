import { WebApplicationJsonLd } from "@/components/WebApplicationJsonLd";
import { ToolShell } from "@/components/ToolShell";
import { ThumbnailDownloader } from "@/components/tools/ThumbnailDownloader";
import { thumbnailFaqs, thumbnailGuide } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_URL, TOOLS } from "@/lib/site";

const tool = TOOLS[0];
const title =
  "Free YouTube Thumbnail Downloader & Feed Previewer — Max HD (up to 1280×720)";
const description =
  "Download YouTube thumbnails in Max HD (up to 1280×720) and preview them in desktop and mobile feeds. Paste a video link to find and save available sizes for free.";

export const metadata = createPageMetadata(title, description, tool.href);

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
