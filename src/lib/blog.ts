import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/i18n/ui";

/** "es/descriptivismo-grieg" → "descriptivismo-grieg" */
export function postSlug(post: CollectionEntry<"blog">): string {
  return post.id.replace(/^(es|en)\//, "");
}

/** Entradas publicadas de un idioma, de la más reciente a la más antigua. */
export async function getPosts(lang: Lang): Promise<CollectionEntry<"blog">[]> {
  const posts = await getCollection("blog", ({ data }) => data.lang === lang && (import.meta.env.DEV || !data.draft));
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Traducción de una entrada (misma translationKey en el otro idioma). */
export async function getTranslation(
  post: CollectionEntry<"blog">,
  lang: Lang,
): Promise<CollectionEntry<"blog"> | undefined> {
  const key = post.data.translationKey;
  if (!key) return undefined;
  const [match] = await getCollection("blog", ({ data }) => data.lang === lang && data.translationKey === key && !data.draft);
  return match;
}

/** Nombre de view transition compartido entre la tarjeta y el título del artículo. */
export function postTransitionName(post: CollectionEntry<"blog">): string {
  return `post-${postSlug(post).replace(/[^a-z0-9-]/gi, "")}`;
}
