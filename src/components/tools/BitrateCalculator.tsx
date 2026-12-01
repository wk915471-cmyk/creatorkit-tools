"use client";

import { useMemo, useState } from "react";
import {
  FPS_OPTIONS,
  RESOLUTIONS,
  calculateFileSize,
  formatSize,
  recommendedBitrate,
  type FpsKey,
  type ResolutionKey,
} from "@/lib/bitrate";

export function BitrateCalculator() {
  const [minutes, setMinutes] = useState(10);
  const [seconds, setSeconds] = useState(0);
  const [resolution, setResolution] = useState<ResolutionKey>("1080p");
  const [fps, setFps] = useState<FpsKey>(30);
  const [bitrate, setBitrate] = useState(8);
  const [audioKbps, setAudioKbps] = useState(320);
  const [useRecommended, setUseRecommended] = useState(true);

  const resMeta = RESOLUTIONS.find((item) => item.key === resolution)!;
  const rec = recommendedBitrate(resolution, fps);
  const activeBitrate = useRecommended ? rec : bitrate;

  const result = useMemo(
    () =>
      calculateFileSize({
        minutes: Number.isFinite(minutes) ? minutes : 0,
        seconds: Number.isFinite(seconds) ? seconds : 0,
        bitrateMbps: activeBitrate,
        audioKbps,
        fps,
        width: resMeta.width,
        height: resMeta.height,
      }),
    [minutes, seconds, activeBitrate, audioKbps, fps, resMeta.width, resMeta.height],
  );

  function onResolution(next: ResolutionKey) {
    setResolution(next);
    if (useRecommended) setBitrate(recommendedBitrate(next, fps));
  }

  function onFps(next: FpsKey) {
    setFps(next);
    if (useRecommended) setBitrate(recommendedBitrate(resolution, next));
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        className="space-y-5 rounded-2xl border border-white/10 bg-zinc-900/60 p-5 sm:p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            label="Minutes"
            min={0}
            max={600}
            step={1}
            value={minutes}
            onChange={setMinutes}
          />
          <NumberField
            label="Seconds"
            min={0}
            max={59}
            step={1}
            value={seconds}
            onChange={setSeconds}
          />
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-zinc-200">Resolution</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RESOLUTIONS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => onResolution(item.key)}
                className={`rounded-xl border px-3 py-2 text-sm font-medium ${
                  resolution === item.key
                    ? "border-cyan-400 bg-cyan-400/10 text-white"
                    : "border-white/10 bg-zinc-950 text-zinc-300 hover:border-white/20"
                }`}
              >
                {item.key === "4k" ? "4K" : item.key}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-zinc-200">FPS</legend>
          <div className="flex gap-2">
            {FPS_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => onFps(option)}
                className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium ${
                  fps === option
                    ? "border-cyan-400 bg-cyan-400/10 text-white"
                    : "border-white/10 bg-zinc-950 text-zinc-300 hover:border-white/20"
                }`}
              >
                {option} fps
              </button>
            ))}
          </div>
        </fieldset>

        <label className="flex items-center gap-3 text-sm text-zinc-300">
          <input
            type="checkbox"
            checked={useRecommended}
            onChange={(e) => {
              setUseRecommended(e.target.checked);
              if (e.target.checked) setBitrate(rec);
            }}
            className="h-4 w-4 accent-cyan-400"
          />
          Use YouTube-recommended bitrate ({rec} Mbps for {resolution} / {fps} fps)
        </label>

        <NumberField
          label="Video bitrate (Mbps)"
          min={0.1}
          max={400}
          step={0.1}
          value={useRecommended ? rec : bitrate}
          onChange={(value) => {
            setUseRecommended(false);
            setBitrate(value);
          }}
        />
        <NumberField
          label="Audio bitrate (kbps)"
          min={0}
          max={1536}
          step={32}
          value={audioKbps}
          onChange={setAudioKbps}
        />
      </form>

      <div className="rounded-2xl border border-cyan-400/30 bg-gradient-to-b from-cyan-400/10 to-zinc-900/80 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
          Estimated file size
        </p>
        <p className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          {formatSize(result.totalBytes)}
        </p>
        <p className="mt-2 text-sm text-zinc-400">
          {result.megaBytes.toFixed(2)} MB · {result.gigaBytes.toFixed(3)} GB
          <span className="block text-zinc-500">
            {result.mebiBytes.toFixed(2)} MiB · {result.gibiBytes.toFixed(3)} GiB
          </span>
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
          <Stat label="Duration" value={`${result.durationSeconds.toFixed(0)} s`} />
          <Stat label="Total frames" value={result.totalFrames.toFixed(0)} />
          <Stat label="Video bits" value={`${(result.videoBits / 1_000_000).toFixed(0)} Mb`} />
          <Stat label="Audio bits" value={`${(result.audioBits / 1_000_000).toFixed(1)} Mb`} />
          <Stat label="Pixels" value={`${resMeta.width}×${resMeta.height}`} />
          <Stat label="Bits / pixel" value={result.bitsPerPixel.toFixed(3)} />
        </dl>

        <p className="mt-6 text-xs leading-5 text-zinc-500">
          Size = (video Mbps × 1,000,000 + audio kbps × 1,000) × seconds / 8. Constant-bitrate estimate;
          VBR typically lands at or below this number.
        </p>
      </div>
    </section>
  );
}

function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-zinc-200">{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        className="mt-1.5 h-11 w-full rounded-xl border border-white/10 bg-zinc-950 px-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring-2"
      />
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wider text-zinc-500">{label}</dt>
      <dd className="mt-1 font-medium text-white">{value}</dd>
    </div>
  );
}
