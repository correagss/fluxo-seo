import { readdir } from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";

export type PostMetadata = {
  title: string;
  description: string;
  /** Data de publicação no formato AAAA-MM-DD. */
  date: string;
};

const postsDirectory = path.join(process.cwd(), "src/content/blog");

export async function getPostSlugs() {
  const files = await readdir(postsDirectory);
  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export async function getPost(slug: string) {
  const post: { default: ComponentType; metadata: PostMetadata } = await import(
    `@/content/blog/${slug}.mdx`
  );
  return { slug, Content: post.default, ...post.metadata };
}

export async function getPosts() {
  const slugs = await getPostSlugs();
  const posts = await Promise.all(slugs.map(getPost));
  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
}
