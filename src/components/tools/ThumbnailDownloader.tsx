"use client";

import { useMemo, useState } from "react";
import {
  THUMBNAIL_QUALITIES,
  downloadRemoteFile,
  extractYouTubeVideoId,
  isPlaceholderThumb,
  thumbnailUrl,
  watchUrl,
  type ThumbnailQuality,
} from "@/lib/youtube";

type LoadedMap = Record<string, { ok: boolean; width: number; height: number }>;

export function ThumbnailDownloader() {
  const [input, setInput] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState<LoadedMap>({});
  const [busy, setBusy] = useState<string | null>(null);

  const videoId = useMemo(() => extractYouTubeVideoId(submitted), [submitted]);

  function handlePreview(event: React.FormEvent) {
    event.preventDefault();
    const id = extractYouTubeVideoId(input);
    if (!id) {
      setError("Paste a valid YouTube URL or 11-character video ID.");
      setSubmitted("");
      setLoaded({});
      return;
    }
    setError(null);
    setLoaded({});
    setSubmitted(input.trim());
  }

  async function handleDownload(quality: ThumbnailQuality) {
    if (!videoId) return;
    const url = thumbnailUrl(videoId, quality.key);
    const filename = `youtube-${videoId}-${quality.filenameSuffix}.jpg`;
    setBusy(quality.key);
    setDownloadError(null);
    try {
      await downloadRemoteFile(url, filename);
    } catch (downloadError) {
      setDownloadError(
        downloadError instanceof Error
          ? downloadError.message
          : "The thumbnail could not be downloaded. Please try again.",
      );
    } finally {
      setBusy(null);
    }
  }

  const hdOk = videoId ? loaded.max?.ok || loaded.hq720?.ok : false;
  const heroSrc = videoId
    ? loaded.max?.ok
      ? thumbnailUrl(videoId, "max")
      : loaded.hq720?.ok
        ? thumbnailUrl(videoId, "hq720")
        : thumbnailUrl(videoId, "hq")
    : null;

  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-8">
      <form onSubmit={handlePreview} className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="yt-url">
          YouTube URL
        </label>
        <input
          id="yt-url"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste a YouTube video link (e.g., https://youtube.com...)"
          className="h-12 flex-1 rounded-xl border border-white/10 bg-zinc-950 px-4 text-sm text-white outline-none ring-cyan-400/40 placeholder:text-zinc-500 focus:ring-2"
        />
        <button
          type="submit"
          className="h-12 rounded-xl bg-cyan-400 px-6 text-sm font-semibold text-zinc-950 hover:bg-cyan-300"
        >
          Preview
        </button>
      </form>
      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
      {downloadError && <p className="mt-3 text-sm text-rose-400">{downloadError}</p>}

      {videoId && (
        <div className="mt-8 space-y-8">
          <div className="flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="rounded-md bg-white/5 px-2 py-1 font-mono text-cyan-200">
              ID: {videoId}
            </span>
            <a
              href={watchUrl(videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 underline-offset-2 hover:text-white hover:underline"
            >
              Open on YouTube
            </a>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => handleDownload(THUMBNAIL_QUALITIES[1])}
              className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 disabled:opacity-50"
            >
              {busy === "hq720" ? "Saving…" : "Download HD"}
            </button>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => handleDownload(THUMBNAIL_QUALITIES[0])}
              className="rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {busy === "max" ? "Saving…" : "Download Max HD (up to 1280×720)"}
            </button>
            {!hdOk && loaded.max && (
              <p className="self-center text-xs text-amber-300">
                Max-res still is not published for this video; try HQ below.
              </p>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <FeedPreview
              label="Desktop feed"
              variant="desktop"
              src={heroSrc}
              videoId={videoId}
            />
            <FeedPreview
              label="Mobile feed"
              variant="mobile"
              src={heroSrc}
              videoId={videoId}
            />
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
              All available sizes
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {THUMBNAIL_QUALITIES.map((quality) => {
                const src = thumbnailUrl(videoId, quality.key);
                const meta = loaded[quality.key];
                return (
                  <figure
                    key={quality.key}
                    className="overflow-hidden rounded-xl border border-white/10 bg-zinc-950"
                  >
                    {/* Hidden loaders detect 120×90 placeholders */}
                    <img
                      src={src}
                      alt=""
                      className="hidden"
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        const ok = !isPlaceholderThumb(img);
                        setLoaded((prev) => ({
                          ...prev,
                          [quality.key]: {
                            ok,
                            width: img.naturalWidth,
                            height: img.naturalHeight,
                          },
                        }));
                      }}
                      onError={() =>
                        setLoaded((prev) => ({
                          ...prev,
                          [quality.key]: { ok: false, width: 0, height: 0 },
                        }))
                      }
                    />
                    <div className="aspect-video bg-zinc-800">
                      {meta?.ok ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={src} alt={`${quality.label} thumbnail`} className="h-full w-full object-cover" />
                      ) : (
                        <div className="grid h-full place-items-center text-xs text-zinc-500">
                          {meta ? "Not available" : "Loading…"}
                        </div>
                      )}
                    </div>
                    <figcaption className="flex items-center justify-between gap-2 px-3 py-2">
                      <div>
                        <p className="text-xs font-medium text-white">{quality.label}</p>
                        <p className="text-[11px] text-zinc-500">
                          {meta?.ok ? `${meta.width}×${meta.height}` : quality.typicalSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={!meta?.ok || busy !== null}
                        onClick={() => handleDownload(quality)}
                        className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white disabled:opacity-30"
                      >
                        Save
                      </button>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function FeedPreview({
  label,
  variant,
  src,
  videoId,
}: {
  label: string;
  variant: "desktop" | "mobile";
  src: string | null;
  videoId: string;
}) {
  const isMobile = variant === "mobile";

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-zinc-300">{label}</p>
      <div
        className={`overflow-hidden rounded-xl border border-white/10 bg-[#0f0f0f] ${
          isMobile ? "mx-auto max-w-[340px] p-3" : "p-4"
        }`}
      >
        <div className={`relative overflow-hidden rounded-xl bg-zinc-800 ${isMobile ? "aspect-video" : "aspect-video"}`}>
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt="Thumbnail in feed preview" className="h-full w-full object-cover" />
          ) : (
            <div className="grid h-full place-items-center text-xs text-zinc-500">No image</div>
          )}
          <span className="absolute bottom-2 right-2 rounded bg-black/85 px-1.5 py-0.5 font-mono text-[11px] text-white">
            12:34
          </span>
        </div>
        <div className={`mt-3 flex gap-3 ${isMobile ? "items-start" : "items-start"}`}>
          <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500" />
          <div className="min-w-0">
            <p className={`font-medium leading-snug text-white ${isMobile ? "text-[15px]" : "text-sm"}`}>
              Sample title — how this thumbnail reads in the {isMobile ? "mobile" : "desktop"} feed
            </p>
            <p className={`mt-1 text-zinc-400 ${isMobile ? "text-xs leading-5" : "text-xs"}`}>
              CreatorKit Channel · 128K views · 2 days ago
            </p>
            {!isMobile && (
              <p className="mt-1 truncate font-mono text-[11px] text-zinc-600">{videoId}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
