import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    status: z.enum(["working-note", "planned-note", "draft", "published"]),
    tags: z.array(z.string()),
    related: z.array(z.string()).optional(),
    noindex: z.boolean().optional(),
    published: z.date().optional(),
    updated: z.date().optional(),
    featured: z.boolean().optional(),
    featuredHome: z.boolean().optional(),
    featuredHomeRank: z.number().optional()
  })
});

export const collections = { writing };
