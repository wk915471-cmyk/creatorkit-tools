"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Platform = "tiktok" | "shorts" | "reels" | "stories";
type MediaType = "image" | "video";
type Framing = "fill" | "fit";

const IMAGE_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "tiktok", label: "TikTok" },
  { id: "shorts", label: "YouTube Shorts" },
  { id: "reels", label: "Instagram Reels" },
  { id: "stories", label: "Instagram Story" },
];

export function SafeZoneChecker() {
  const [src, setSrc] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<MediaType | null>(null);
  const [ratioWarning, setRatioWarning] = useState<string | null>(null);
  const [platform, setPlatform] = useState<Platform>("tiktok");
  const [showSafe, setShowSafe] = useState(true);
  const [framing, setFraming] = useState<Framing>("fill");
  const [zoom, setZoom] = useState(100);
  const [panX, setPanX] = useState(0);
  const activeUrl = useRef<string | null>(null);

  useEffect(() => {
    if (!src) return;
    return () => {
      URL.revokeObjectURL(src);
      if (activeUrl.current === src) activeUrl.current = null;
    };
  }, [src]);

  function updateAspectRatio(url: string, width: number, height: number) {
    if (activeUrl.current !== url || width <= 0 || height <= 0) return;

    const isVertical = width * 16 === height * 9;
    setFraming(isVertical ? "fill" : "fit");
    setRatioWarning(
      isVertical
        ? null
        : `This file is ${width}×${height} (ratio ${(width / height).toFixed(3)}), not 9:16. Fit (Full) is selected to avoid cropping.`,
    );
  }

  function onFile(file: File | undefined) {
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    const isImage =
      IMAGE_TYPES.has(file.type) ||
      (!file.type && ["png", "jpg", "jpeg", "webp"].includes(extension ?? ""));
    const isVideo =
      file.type.startsWith("video/") ||
      (!file.type && ["mp4", "webm", "mov"].includes(extension ?? ""));

    if (!isImage && !isVideo) {
      setRatioWarning("Please upload a PNG, JPG, WebP, MP4, WebM, or MOV file.");
      return;
    }

    const url = URL.createObjectURL(file);
    activeUrl.current = url;
    setSrc(url);
    setMediaType(isImage ? "image" : "video");
    setFileName(file.name);
    setRatioWarning(null);
    setFraming("fit");
    setZoom(100);
    setPanX(0);
  }

  function clearMedia() {
    activeUrl.current = null;
    setSrc(null);
    setMediaType(null);
    setFileName(null);
    setRatioWarning(null);
    setFraming("fill");
    setZoom(100);
    setPanX(0);
  }

  const overlay = useMemo(() => {
    if (platform === "tiktok") return <TikTokOverlay />;
    if (platform === "shorts") return <ShortsOverlay />;
    if (platform === "reels") return <ReelsOverlay />;
    return <StoryOverlay />;
  }, [platform]);

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <label className="block flex-1">
          <span className="text-sm font-medium text-zinc-200">Upload an image or video</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,video/mp4,video/webm,video/quicktime,video/*"
            onChange={(e) => onFile(e.target.files?.[0])}
            className="mt-1.5 block w-full text-sm text-zinc-300 file:mr-3 file:rounded-lg file:border-0 file:bg-cyan-400 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-zinc-950"
          />
        </label>
        {src && (
          <button
            type="button"
            onClick={clearMedia}
            className="h-10 rounded-xl border border-white/15 px-4 text-sm text-zinc-200 hover:bg-white/5"
          >
            Clear media
          </button>
        )}
      </div>
      {fileName && <p className="mt-2 text-xs text-zinc-500">{fileName} — processed only in this browser.</p>}
      {ratioWarning && <p className="mt-2 text-sm text-amber-300">{ratioWarning}</p>}

      <div className="mt-6 flex flex-wrap gap-2">
        {PLATFORMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setPlatform(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              platform === item.id
                ? "bg-white text-zinc-950"
                : "bg-white/5 text-zinc-300 hover:bg-white/10"
            }`}
          >
            {item.label}
          </button>
        ))}
        <label className="ml-auto flex items-center gap-2 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={showSafe}
            onChange={(e) => setShowSafe(e.target.checked)}
            className="accent-cyan-400"
          />
          Show safe rectangle
        </label>
      </div>

      <div className="mx-auto mt-6 max-w-xl space-y-4">
        <div>
          <span className="mb-2 block text-sm font-medium text-zinc-200">Framing</span>
          <div className="flex flex-wrap gap-2">
            {([
              ["fill", "Fill (Crop)"],
              ["fit", "Fit (Full)"],
            ] as const).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={framing === value}
                onClick={() => setFraming(value)}
                className={`rounded-lg px-4 py-2 text-sm font-medium ${
                  framing === value
                    ? "bg-cyan-400 text-zinc-950"
                    : "border border-white/15 bg-white/5 text-zinc-300 hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <label className="block text-sm text-zinc-300">
            <span className="mb-2 flex justify-between">
              <span>Zoom</span>
              <span className="text-zinc-500">{zoom}%</span>
            </span>
            <input
              type="range"
              min="50"
              max="160"
              value={zoom}
              disabled={!src}
              onChange={(event) => setZoom(Number(event.target.value))}
              className="w-full accent-cyan-400 disabled:opacity-40"
            />
          </label>
          <label className="block text-sm text-zinc-300">
            <span className="mb-2 flex justify-between">
              <span>Horizontal Pan X</span>
              <span className="text-zinc-500">{panX}px</span>
            </span>
            <input
              type="range"
              min="-120"
              max="120"
              value={panX}
              disabled={!src}
              onChange={(event) => setPanX(Number(event.target.value))}
              className="w-full accent-cyan-400 disabled:opacity-40"
            />
          </label>
          <button
            type="button"
            disabled={!src}
            onClick={() => {
              setZoom(100);
              setPanX(0);
            }}
            className="h-10 rounded-xl border border-white/15 px-4 text-sm text-zinc-200 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <div className="relative aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-[28px] border border-white/15 bg-zinc-950 shadow-[0_0_0_8px_#111]">
          {src && mediaType === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={src}
              alt="Uploaded media preview"
              onLoad={(event) =>
                updateAspectRatio(src, event.currentTarget.naturalWidth, event.currentTarget.naturalHeight)
              }
              onError={() => setRatioWarning("This image could not be loaded. Please try another file.")}
              className={`absolute inset-0 h-full w-full ${
                framing === "fill" ? "object-cover" : "object-contain"
              }`}
              style={{ transform: `translateX(${panX}px) scale(${zoom / 100})` }}
            />
          ) : src && mediaType === "video" ? (
            <video
              src={src}
              controls
              autoPlay
              loop
              muted
              playsInline
              onLoadedMetadata={(event) =>
                updateAspectRatio(src, event.currentTarget.videoWidth, event.currentTarget.videoHeight)
              }
              onError={() => setRatioWarning("This video could not be loaded. Please try another file.")}
              className={`absolute inset-0 h-full w-full ${
                framing === "fill" ? "object-cover" : "object-contain"
              }`}
              style={{ transform: `translateX(${panX}px) scale(${zoom / 100})` }}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center px-8 text-center text-sm text-zinc-500">
              Upload a PNG, JPG, WebP, MP4, WebM, or MOV file to preview it here.
            </div>
          )}

          {showSafe && (
            <div className="pointer-events-none absolute inset-[12%_8%_22%_8%] rounded-md border-2 border-dashed border-cyan-300/80" />
          )}

          <div className="pointer-events-none absolute inset-0">{overlay}</div>
        </div>
      </div>
    </section>
  );
}

function TikTokOverlay() {
  return (
    <>
      <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-4 pt-3 text-[11px] font-medium text-white">
        <span>Following</span>
        <span className="text-white">For You</span>
        <span className="opacity-80">⌕</span>
      </div>
      <div className="absolute bottom-28 right-3 flex flex-col items-center gap-5 text-white">
        <RailIcon emoji="☺" label="" />
        <RailIcon emoji="♥" label="328K" />
        <RailIcon emoji="💬" label="4121" />
        <RailIcon emoji="⚑" label="19K" />
        <RailIcon emoji="➤" label="Share" />
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white border-t-transparent bg-zinc-800" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-16 text-white">
        <p className="text-sm font-semibold">@creatorkit</p>
        <p className="mt-1 line-clamp-2 text-xs text-white/90">
          Caption sits here — keep hooks above this band so TikTok type does not cover yours.
        </p>
        <p className="mt-2 text-[11px] text-white/70">♪ Original sound — CreatorKit Tools</p>
        <div className="mt-3 flex justify-around text-[10px] text-white/80">
          <span>Home</span>
          <span>Friends</span>
          <span className="rounded border border-white px-2">+</span>
          <span>Inbox</span>
          <span>Profile</span>
        </div>
      </div>
    </>
  );
}

function ShortsOverlay() {
  return (
    <>
      <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-3 pt-3 text-white">
        <span className="text-sm font-semibold">Shorts</span>
        <div className="flex gap-3 text-lg">
          <span>⌕</span>
          <span>📷</span>
        </div>
      </div>
      <div className="absolute bottom-24 right-3 flex flex-col items-center gap-5 text-white">
        <RailIcon emoji="👍" label="24K" />
        <RailIcon emoji="👎" label="" />
        <RailIcon emoji="💬" label="910" />
        <RailIcon emoji="➤" label="Share" />
        <RailIcon emoji="↻" label="Remix" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-4 pb-5 pt-16 text-white">
        <p className="line-clamp-2 pr-14 text-sm font-medium">
          Video title overlays the lower third on Shorts
        </p>
        <div className="mt-3 flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-red-500" />
          <span className="text-xs">@channel</span>
          <span className="rounded bg-red-600 px-2 py-0.5 text-[10px] font-bold">Subscribe</span>
        </div>
      </div>
    </>
  );
}

function ReelsOverlay() {
  return (
    <>
      <div className="absolute left-0 right-0 top-0 flex items-center justify-between px-4 pt-3 text-white">
        <span className="text-base font-semibold">Reels</span>
        <span>📷</span>
      </div>
      <div className="absolute bottom-24 right-3 flex flex-col items-center gap-5 text-white">
        <RailIcon emoji="♥" label="88.2K" />
        <RailIcon emoji="💬" label="1,204" />
        <RailIcon emoji="➤" label="" />
        <RailIcon emoji="…" label="" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-5 pt-16 text-white">
        <p className="text-sm font-semibold">creatorkit</p>
        <p className="mt-1 line-clamp-2 pr-12 text-xs text-white/90">
          Reels captions and audio credits occupy this lower band.
        </p>
        <p className="mt-2 text-[11px] text-white/70">♪ Audio · Original audio</p>
      </div>
    </>
  );
}

function StoryOverlay() {
  return (
    <>
      <div className="absolute left-0 right-0 top-0 flex items-center gap-1 px-3 pt-3">
        {[0, 1, 2].map((item) => (
          <span key={item} className="h-0.5 flex-1 rounded bg-white/70" />
        ))}
      </div>
      <div className="absolute left-3 top-7 flex items-center gap-2 text-white">
        <span className="h-8 w-8 rounded-full border border-white/80 bg-gradient-to-br from-amber-300 to-fuchsia-500" />
        <span className="text-xs font-semibold">yourstory</span>
        <span className="text-[10px] text-white/70">12h</span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 flex items-center gap-2 px-3 pb-4 text-white">
        <span className="flex-1 rounded-full border border-white/80 px-3 py-2 text-xs">
          Reply to story...
        </span>
        <span className="text-xl">♡</span>
        <span className="text-lg">➤</span>
      </div>
    </>
  );
}

function RailIcon({ emoji, label }: { emoji: string; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className="grid h-10 w-10 place-items-center rounded-full bg-black/35 text-lg drop-shadow">
        {emoji}
      </span>
      {label ? <span className="text-[10px] font-medium drop-shadow">{label}</span> : null}
    </div>
  );
}
