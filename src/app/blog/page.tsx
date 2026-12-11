import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";
import { blogPosts } from "@/lib/blog";

export const metadata = createPageMetadata(
  "CreatorKit Tools Blog: Video Editing and Creator Guides",
  "Practical guides for YouTube exports, thumbnails, bitrate, and vertical-video safe zones.",
  "/blog",
);

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogIndexPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
        CreatorKit guides
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Blog
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-400">
        Practical notes for creators and editors, from planning an export to checking a vertical
        layout before it goes live.
      </p>
      <div className="mt-9 grid gap-4 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="rounded-2xl border border-white/10 bg-zinc-900/60 p-6 transition hover:border-cyan-400/40"
          >
            <p className="text-xs text-zinc-500">{formatDate(post.date)}</p>
            <h2 className="mt-3 text-xl font-semibold text-white">
              <Link
                href={`/blog/${post.slug}`}
                className="hover:text-cyan-200"
              >
                {post.title}
              </Link>
            </h2>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{post.description}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-5 inline-block text-sm font-medium text-cyan-300 hover:text-cyan-200"
            >
              Read guide →
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
