import Link from "next/link";
import { SITE, TOOLS } from "@/lib/site";

const legal = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-white">{SITE.name}</p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-zinc-400">{SITE.tagline}. Built for creators worldwide. 100% client-side.</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Tools</p>
          <ul className="mt-3 space-y-2">
            {TOOLS.map((tool) => (
              <li key={tool.href}>
                <Link href={tool.href} className="text-sm text-zinc-300 hover:text-white">
                  {tool.shortTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="text-sm text-zinc-300 hover:text-white">
                Blog
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Legal</p>
          <ul className="mt-3 space-y-2">
            {legal.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-zinc-300 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-zinc-500">
        © 2026 {SITE.name}. Not affiliated with YouTube, TikTok, or Instagram.
      </div>
    </footer>
  );
}
