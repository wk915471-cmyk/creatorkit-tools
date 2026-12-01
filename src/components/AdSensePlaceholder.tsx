type AdSensePlaceholderProps = {
  position: "above" | "below";
};

export function AdSensePlaceholder({ position }: AdSensePlaceholderProps) {
  return (
    <aside
      className="mx-auto w-full max-w-6xl px-4"
      aria-label={`Advertisement placeholder ${position} the tool`}
    >
      {/* AdSense Banner Space */}
      <div
        className="flex min-h-[90px] items-center justify-center rounded-xl border border-dashed border-white/15 bg-zinc-900/60 px-4 py-6 text-center"
        data-adsense-slot={position}
      >
        <div dangerouslySetInnerHTML={{ __html: "<!-- AdSense Banner Space -->" }} />
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
          AdSense Banner Space
        </p>
      </div>
    </aside>
  );
}
