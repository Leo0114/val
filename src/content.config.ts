import { defineCollection, reference } from "astro:content";
import { file, glob } from "astro/loaders";
import { z } from "astro/zod";

const localized = z.object({ es: z.string(), en: z.string() });

/** Autores: un registro por persona en src/content/authors.json. */
const authors = defineCollection({
  loader: file("src/content/authors.json"),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      fullName: z.string().optional(),
      avatar: image().optional(),
      role: localized,
      bio: localized.optional(),
      email: z.email().optional(),
      website: z.url().optional(),
    }),
});

/**
 * Cuaderno: artículos y trabajos de investigación.
 * Cada entrada vive en src/content/blog/<idioma>/<slug>.md
 * y comparte `translationKey` con su traducción, si existe.
 */
const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/[^_]*.{md,mdx}" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1).max(120),
        description: z.string().min(1).max(200),
        lang: z.enum(["es", "en"]),
        translationKey: z.string().optional(),
        category: z.enum(["article", "research"]).default("article"),
        author: reference("authors"),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        tags: z.array(z.string()).default([]),
        cover: z.object({ src: image(), alt: z.string() }).optional(),
        /** Para investigaciones: referencia bibliográfica o DOI. */
        citation: z.string().optional(),
        draft: z.boolean().default(false),
      })
      .refine((data) => !data.updatedDate || data.updatedDate >= data.pubDate, {
        message: "updatedDate no puede ser anterior a pubDate",
        path: ["updatedDate"],
      }),
});

export const collections = { authors, blog };
