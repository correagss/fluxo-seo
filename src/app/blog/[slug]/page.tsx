import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { formatDate, getPost, getPostSlugs } from "@/lib/posts";
import { site } from "@/lib/site";

// Slugs fora da lista gerada no build respondem 404.
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = await getPost(slug);
  return { title, description, alternates: { canonical: `/blog/${slug}` } };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const { title, description, date, Content } = await getPost(slug);
  const url = `${site.url}/blog/${slug}`;

  return (
    <article className="container-page max-w-3xl py-20">
      <JsonLd
        data={{
          "@type": "Article",
          headline: title,
          description,
          datePublished: date,
          mainEntityOfPage: url,
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Blog", item: `${site.url}/blog` },
            { "@type": "ListItem", position: 2, name: title, item: url },
          ],
        }}
      />
      <Link href="/blog" className="text-sm text-primary underline-offset-4 hover:underline">
        Voltar ao blog
      </Link>
      <h1 className="mt-8 text-4xl leading-tight font-semibold tracking-tight text-balance">
        {title}
      </h1>
      <time dateTime={date} className="mt-4 block text-sm text-muted-foreground">
        {formatDate(date)}
      </time>
      <div className="mt-10">
        <Content />
      </div>
    </article>
  );
}
