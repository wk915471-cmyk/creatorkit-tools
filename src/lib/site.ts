export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creatorkittools.com";

export const SITE = {
  name: "CreatorKit Tools",
  tagline: "Free browser tools for YouTubers and video editors",
  description:
    "CreatorKit Tools is a fast, privacy-first toolkit for YouTubers and video editors worldwide. Download YouTube thumbnails, estimate video file size from bitrate, and check TikTok, Shorts, and Reels safe zones — 100% in your browser.",
  url: SITE_URL,
  email: "hello@creatorkit.tools",
  locale: "en-US",
} as const;

export const TOOLS = [
  {
    slug: "youtube-thumbnail-downloader",
    href: "/tools/youtube-thumbnail-downloader",
    title: "YouTube Thumbnail Downloader & Previewer",
    shortTitle: "Thumbnail Downloader",
    description:
      "Paste any YouTube URL to extract the video ID, download HD thumbnails, and preview how the art looks in Desktop vs Mobile feeds.",
    keyword: "YouTube thumbnail downloader",
  },
  {
    slug: "video-file-size-calculator",
    href: "/tools/video-file-size-calculator",
    title: "Video File Size & Bitrate Calculator",
    shortTitle: "File Size Calculator",
    description:
      "Enter duration, resolution, FPS, and bitrate to instantly estimate export size in MB or GB before you render.",
    keyword: "video file size calculator",
  },
  {
    slug: "safe-zone-checker",
    href: "/tools/safe-zone-checker",
    title: "Social Media Safe-Zone Checker",
    shortTitle: "Safe-Zone Checker",
    description:
      "Preview images and MP4 videos with TikTok, YouTube Shorts, and Instagram Reels overlays so text and logos stay inside safe zones.",
    keyword: "TikTok safe zone checker",
  },
] as const;
