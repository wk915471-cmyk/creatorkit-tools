export type ResolutionKey = "720p" | "1080p" | "1440p" | "4k";
export type FpsKey = 24 | 30 | 60;

export const RESOLUTIONS: { key: ResolutionKey; label: string; width: number; height: number }[] = [
  { key: "720p", label: "720p (1280×720)", width: 1280, height: 720 },
  { key: "1080p", label: "1080p (1920×1080)", width: 1920, height: 1080 },
  { key: "1440p", label: "1440p (2560×1440)", width: 2560, height: 1440 },
  { key: "4k", label: "4K UHD (3840×2160)", width: 3840, height: 2160 },
];

export const FPS_OPTIONS: FpsKey[] = [24, 30, 60];

const RECOMMENDED_MBPS: Record<ResolutionKey, Record<FpsKey, number>> = {
  "720p": { 24: 5, 30: 5, 60: 7.5 },
  "1080p": { 24: 8, 30: 8, 60: 12 },
  "1440p": { 24: 16, 30: 16, 60: 24 },
  "4k": { 24: 45, 30: 45, 60: 68 },
};

export function recommendedBitrate(resolution: ResolutionKey, fps: FpsKey): number {
  return RECOMMENDED_MBPS[resolution][fps];
}

export type SizeResult = {
  durationSeconds: number;
  totalBits: number;
  totalBytes: number;
  megaBytes: number;
  gigaBytes: number;
  mebiBytes: number;
  gibiBytes: number;
  videoBits: number;
  audioBits: number;
  totalFrames: number;
  bitsPerPixel: number;
};

export function calculateFileSize(input: {
  minutes: number;
  seconds: number;
  bitrateMbps: number;
  audioKbps: number;
  fps: number;
  width: number;
  height: number;
}): SizeResult {
  const durationSeconds = Math.max(0, input.minutes * 60 + input.seconds);
  const videoBits = Math.max(0, input.bitrateMbps) * 1_000_000 * durationSeconds;
  const audioBits = Math.max(0, input.audioKbps) * 1_000 * durationSeconds;
  const totalBits = videoBits + audioBits;
  const totalBytes = totalBits / 8;
  const pixelsPerSecond = input.width * input.height * Math.max(0, input.fps);
  const bitsPerPixel =
    pixelsPerSecond > 0 && durationSeconds > 0
      ? videoBits / durationSeconds / pixelsPerSecond
      : 0;

  return {
    durationSeconds,
    totalBits,
    totalBytes,
    megaBytes: totalBytes / 1_000_000,
    gigaBytes: totalBytes / 1_000_000_000,
    mebiBytes: totalBytes / (1024 * 1024),
    gibiBytes: totalBytes / (1024 * 1024 * 1024),
    videoBits,
    audioBits,
    totalFrames: durationSeconds * Math.max(0, input.fps),
    bitsPerPixel,
  };
}

export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 MB";
  if (bytes >= 1_000_000_000) return `${(bytes / 1_000_000_000).toFixed(2)} GB`;
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(1)} KB`;
  return `${Math.round(bytes)} B`;
}
