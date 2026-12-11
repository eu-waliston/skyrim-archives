import { z } from "zod";

export const expansionSchema = z.enum(["base", "dawnguard", "hearthfire", "dragonborn"]);
export type Expansion = z.infer<typeof expansionSchema>;

export const contentSourceSchema = z.object({
  name: z.string().min(1),
  url: z.string().url().optional(),
  accessedAt: z.string().datetime().optional(),
});

export const catalogEntrySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  namePt: z.string().min(1),
  description: z.string(),
  expansion: expansionSchema,
  sources: z.array(contentSourceSchema).default([]),
});

export type CatalogEntry = z.infer<typeof catalogEntrySchema>;
