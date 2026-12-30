import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { getPosts } from "@/lib/posts";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();
  return [
    { url: site.url },
    ...services.map(({ slug }) => ({ url: `${site.url}/servicos/${slug}` })),
    { url: `${site.url}/contato` },
    { url: `${site.url}/blog` },
    { url: `${site.url}/politica-de-privacidade` },
    ...posts.map(({ slug, date }) => ({ url: `${site.url}/blog/${slug}`, lastModified: date })),
  ];
}
