import type { ReactNode } from "react";
import { AdSensePlaceholder } from "@/components/AdSensePlaceholder";
import { Faq } from "@/components/Faq";
import { HowToGuide } from "@/components/HowToGuide";
import type { FaqItem } from "@/lib/content";

export function ToolShell({
  eyebrow,
  title,
  description,
  children,
  guideTitle,
  guideBody,
  faqs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  guideTitle: string;
  guideBody: string;
  faqs: FaqItem[];
}) {
  return (
    <div className="pb-16 pt-8">
      <div className="mx-auto max-w-6xl px-4 pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{eyebrow}</p>
        <h1 className="mt-2 max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-zinc-400">{description}</p>
      </div>

      <AdSensePlaceholder position="above" />

      <div className="mx-auto mt-6 max-w-6xl px-4">{children}</div>

      <div className="mt-6">
        <AdSensePlaceholder position="below" />
      </div>

      <div className="mx-auto max-w-6xl px-4">
        <HowToGuide title={guideTitle} body={guideBody} />
        <Faq items={faqs} />
      </div>
    </div>
  );
}
