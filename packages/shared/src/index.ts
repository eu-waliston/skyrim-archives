import { z } from "zod";

export const catalogTypes = [
  "races", "skills", "archetypes", "holds", "locations", "characters",
  "factions", "quests", "books", "creatures", "items", "spells",
  "shouts", "deities", "lore", "artifacts", "collectibles",
] as const;

export const catalogTypeSchema = z.enum(catalogTypes);
export type CatalogType = z.infer<typeof catalogTypeSchema>;

export const expansionSchema = z.enum(["base", "dawnguard", "hearthfire", "dragonborn"]);
export type Expansion = z.infer<typeof expansionSchema>;

export const contentStatusSchema = z.enum(["draft", "review", "verified"]);
export type ContentStatus = z.infer<typeof contentStatusSchema>;

export const contentSourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().url().optional(),
  license: z.string().optional(),
});

export const catalogRelationSchema = z.object({
  type: catalogTypeSchema,
  slug: z.string().min(1),
  label: z.string().optional(),
});

export const mapCoordinateSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  system: z.literal("schematic"),
});

export const catalogEntrySchema = z.object({
  type: catalogTypeSchema,
  slug: z.string().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  name: z.string().min(1),
  namePt: z.string().min(1),
  summary: z.string().min(1),
  description: z.string().optional(),
  category: z.string().min(1),
  expansion: expansionSchema.default("base"),
  region: z.string().optional(),
  status: contentStatusSchema.default("review"),
  tags: z.array(z.string()).default([]),
  sources: z.array(contentSourceSchema).default([]),
  relations: z.array(catalogRelationSchema).default([]),
  details: z.record(z.unknown()).default({}),
  coordinates: mapCoordinateSchema.optional(),
});

export const catalogImportSchema = z.object({
  entries: z.array(catalogEntrySchema).min(1).max(1000),
});

export type CatalogEntry = z.infer<typeof catalogEntrySchema>;

export const catalogLabels: Record<CatalogType, string> = {
  races: "Raças",
  skills: "Habilidades",
  archetypes: "Arquétipos",
  holds: "Holds",
  locations: "Localidades",
  characters: "Personagens",
  factions: "Facções",
  quests: "Missões",
  books: "Biblioteca",
  creatures: "Bestiário",
  items: "Itens e equipamentos",
  spells: "Magias",
  shouts: "Gritos de dragão",
  deities: "Mitologia",
  lore: "História e cronologia",
  artifacts: "Artefatos",
  collectibles: "Colecionáveis",
};
