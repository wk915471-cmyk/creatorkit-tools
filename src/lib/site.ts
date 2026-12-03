export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://creatorkit-tools-ten.vercel.app";

export const SITE = {
  name: "CreatorKit Tools",
  tagline: "Free creator tools for YouTubers and video editors",
  description:
    "Download YouTube thumbnails, estimate video export sizes, and check social video safe zones. No signup. Your files stay on your device.",
  url: SITE_URL,
  email: "wk915471@gmail.com",
  locale: "en-US",
} as const;

export const TOOLS = [
  {
    slug: "youtube-thumbnail-downloader",
    href: "/tools/youtube-thumbnail-downloader",
    title: "YouTube Thumbnail Downloader & Previewer — Max HD (up to 1280×720)",
    shortTitle: "Thumbnail Downloader",
    description:
      "Paste a YouTube URL to download Max HD thumbnails (up to 1280×720) and preview them in desktop and mobile feeds.",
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
