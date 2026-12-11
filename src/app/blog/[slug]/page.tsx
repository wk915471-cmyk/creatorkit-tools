import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createPageMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog";
import { SITE, SITE_URL } from "@/lib/site";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return createPageMetadata(post.title, post.description, `/blog/${post.slug}`);
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const canonicalUrl = new URL(`/blog/${post.slug}`, SITE_URL).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: SITE.name, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE.name, url: SITE_URL },
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Link href="/blog" className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
        ← All articles
      </Link>
      <header className="mt-6 border-b border-white/10 pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
          CreatorKit guide
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-4 text-base leading-7 text-zinc-400">{post.intro}</p>
        <time
          dateTime={post.date}
          className="mt-5 block text-sm text-zinc-500"
        >
          Published {formatDate(post.date)}
        </time>
      </header>
      <div className="mt-8 space-y-9">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl font-semibold text-white">{section.heading}</h2>
            <div className="mt-3 space-y-4 text-[15px] leading-7 text-zinc-300">
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.heading}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
      <aside className="mt-12 rounded-2xl border border-white/10 bg-zinc-900/60 p-6">
        <h2 className="text-lg font-semibold text-white">Related tools</h2>
        <ul className="mt-3 space-y-2">
          {post.relatedTools.map((tool) => (
            <li key={tool.href}>
              <Link href={tool.href} className="text-sm font-medium text-cyan-300 hover:text-cyan-200">
                {tool.label} →
              </Link>
            </li>
          ))}
        </ul>
      </aside>
    </article>
  );
}
