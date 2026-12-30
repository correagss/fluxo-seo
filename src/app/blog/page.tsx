import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description: "Artigos da Fluxo SEO sobre SEO técnico, SEO on-page e autoridade.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="container-page py-20">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Blog</h1>
      <ul className="mt-12 max-w-3xl divide-y border-y">
        {posts.map(({ slug, title, description, date }) => (
          <li key={slug} className="py-8">
            <time dateTime={date} className="text-sm text-muted-foreground">
              {formatDate(date)}
            </time>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-balance">
              <Link href={`/blog/${slug}`} className="transition-colors hover:text-primary">
                {title}
              </Link>
            </h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
