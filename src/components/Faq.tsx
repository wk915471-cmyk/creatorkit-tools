import type { FaqItem } from "@/lib/content";

export function Faq({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <section className="mt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="text-2xl font-semibold tracking-tight text-white">FAQ</h2>
      <div className="mt-6 divide-y divide-white/10 rounded-2xl border border-white/10 bg-zinc-900/50">
        {items.map((item) => (
          <details key={item.q} className="group px-5 py-4">
            <summary className="cursor-pointer list-none text-left text-base font-medium text-white marker:content-none">
              <span className="flex items-start justify-between gap-4">
                {item.q}
                <span className="mt-0.5 text-zinc-500 group-open:hidden">+</span>
                <span className="mt-0.5 hidden text-zinc-500 group-open:inline">−</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-7 text-zinc-300">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
