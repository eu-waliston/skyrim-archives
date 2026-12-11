import { z } from "zod";

export const catalogTypes = [
  "races", "skills", "perks", "archetypes", "holds", "locations", "characters",
  "factions", "quests", "books", "creatures", "items", "spells", "shouts",
  "deities", "lore", "artifacts", "collectibles", "ingredients", "potions",
  "enchantments", "crafting", "followers", "trainers", "merchants", "powers",
  "achievements", "treasureMaps", "dragonPriests", "shrines", "flora", "fishing",
  "civilizations",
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
  accessedAt: z.string().optional(),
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
  reviewNotes: z.string().optional(),
  reviewedAt: z.string().optional(),
  reviewedBy: z.string().optional(),
});

export const catalogImportSchema = z.object({
  entries: z.array(catalogEntrySchema).min(1).max(1000),
});

export type CatalogEntry = z.infer<typeof catalogEntrySchema>;

export const perkDetailsSchema = z.object({
  skill: z.string().min(1),
  skillLevel: z.number().min(0).max(100),
  rank: z.number().int().positive().optional(),
  maxRanks: z.number().int().positive().optional(),
  requires: z.array(z.string()).default([]),
  requiresAnyOf: z.array(z.string()).default([]),
  effect: z.string().min(1),
});
export type PerkDetails = z.infer<typeof perkDetailsSchema>;

export const ingredientDetailsSchema = z.object({
  effects: z.array(z.string()).length(4),
  sourceKind: z.enum(["plant", "creature", "mineral", "other"]).default("other"),
  gatherLocation: z.string().optional(),
});
export type IngredientDetails = z.infer<typeof ingredientDetailsSchema>;

export const buildPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(60),
  race: z.string().min(1),
  characterLevel: z.number().int().min(1).max(999),
  selectedPerks: z.array(z.string()).default([]),
  notes: z.string().max(1000).default(""),
  updatedAt: z.string(),
});
export type BuildPlan = z.infer<typeof buildPlanSchema>;

export const progressRecordSchema = z.object({
  key: z.string().min(1),
  type: catalogTypeSchema,
  slug: z.string().min(1),
  completedAt: z.string(),
});
export type ProgressRecord = z.infer<typeof progressRecordSchema>;

export const playerSaveSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1).max(60),
  expansion: expansionSchema.default("base"),
  completed: z.array(progressRecordSchema).default([]),
  updatedAt: z.string(),
});
export type PlayerSave = z.infer<typeof playerSaveSchema>;

export const catalogLabels: Record<CatalogType, string> = {
  races: "Raças",
  skills: "Habilidades",
  perks: "Perks e vantagens",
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
  ingredients: "Ingredientes",
  potions: "Poções e venenos",
  enchantments: "Encantamentos",
  crafting: "Fabricação",
  followers: "Seguidores",
  trainers: "Treinadores",
  merchants: "Comerciantes",
  powers: "Poderes",
  achievements: "Conquistas",
  treasureMaps: "Mapas do tesouro",
  dragonPriests: "Dragon Priests",
  shrines: "Santuários",
  flora: "Flora",
  fishing: "Pesca",
  civilizations: "Civilizações e povos",
};
