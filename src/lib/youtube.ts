const ID_RE = /^[a-zA-Z0-9_-]{11}$/;

export type ThumbnailQuality = {
  key: "max" | "hq720" | "sd" | "hq" | "mq" | "default";
  label: string;
  filenameSuffix: string;
  typicalSize: string;
  isHd?: boolean;
  is4kAttempt?: boolean;
};

export const THUMBNAIL_QUALITIES: ThumbnailQuality[] = [
  {
    key: "max",
    label: "4K / Max resolution",
    filenameSuffix: "maxres",
    typicalSize: "1280×720 (highest public still)",
    isHd: true,
    is4kAttempt: true,
  },
  {
    key: "hq720",
    label: "HD 720p",
    filenameSuffix: "hd",
    typicalSize: "1280×720",
    isHd: true,
  },
  {
    key: "sd",
    label: "SD 640×480",
    filenameSuffix: "sd",
    typicalSize: "640×480",
  },
  {
    key: "hq",
    label: "HQ 480×360",
    filenameSuffix: "hq",
    typicalSize: "480×360",
  },
  {
    key: "mq",
    label: "MQ 320×180",
    filenameSuffix: "mq",
    typicalSize: "320×180",
  },
  {
    key: "default",
    label: "Default 120×90",
    filenameSuffix: "default",
    typicalSize: "120×90",
  },
];

const FILE_BY_KEY: Record<ThumbnailQuality["key"], string> = {
  max: "maxresdefault.jpg",
  hq720: "hq720.jpg",
  sd: "sddefault.jpg",
  hq: "hqdefault.jpg",
  mq: "mqdefault.jpg",
  default: "default.jpg",
};

export function extractYouTubeVideoId(raw: string): string | null {
  const input = raw.trim();
  if (!input) return null;
  if (ID_RE.test(input)) return input;

  const withProtocol = /^https?:\/\//i.test(input) ? input : `https://${input}`;

  try {
    const url = new URL(withProtocol);
    const host = url.hostname.replace(/^www\./i, "").toLowerCase();

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0]?.split("?")[0];
      if (id && ID_RE.test(id)) return id;
    }

    const youtubeHosts = [
      "youtube.com",
      "m.youtube.com",
      "music.youtube.com",
      "youtube-nocookie.com",
    ];

    if (youtubeHosts.includes(host)) {
      const v = url.searchParams.get("v");
      if (v && ID_RE.test(v)) return v;

      const parts = url.pathname.split("/").filter(Boolean);
      const markers = new Set(["shorts", "embed", "live", "v", "watch", "e"]);
      for (let i = 0; i < parts.length; i += 1) {
        const next = parts[i + 1];
        if (markers.has(parts[i]) && next) {
          const candidate = next.slice(0, 11);
          if (ID_RE.test(candidate)) return candidate;
        }
      }
    }
  } catch {
    // Fall through to regex scan.
  }

  const patterns = [
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /[?&]v=([a-zA-Z0-9_-]{11})/,
  ];

  for (const pattern of patterns) {
    const match = input.match(pattern);
    if (match?.[1]) return match[1];
  }

  return null;
}

export function thumbnailUrl(videoId: string, quality: ThumbnailQuality["key"]): string {
  return `https://i.ytimg.com/vi/${videoId}/${FILE_BY_KEY[quality]}`;
}

export function watchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export async function downloadRemoteFile(url: string, filename: string): Promise<void> {
  const response = await fetch(url, { mode: "cors", cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Thumbnail download failed (HTTP ${response.status}).`);
  }

  const objectUrl = URL.createObjectURL(await response.blob());
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  try {
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
}

export function isPlaceholderThumb(img: HTMLImageElement): boolean {
  return img.naturalWidth <= 120 && img.naturalHeight <= 90;
}
