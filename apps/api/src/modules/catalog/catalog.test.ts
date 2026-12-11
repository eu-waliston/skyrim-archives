import assert from "node:assert/strict";
import test from "node:test";
import { catalogEntrySchema, catalogLabels, catalogTypes } from "@skyrim/shared";
import { curatedCatalogSeed } from "./catalog.relations.js";

const keyOf = (type: string, slug: string) => type + ":" + slug;

test("cada registro do catálogo valida pelo schema compartilhado", () => {
  const invalid = curatedCatalogSeed.flatMap((entry) => {
    const result = catalogEntrySchema.safeParse(entry);
    return result.success ? [] : [{ entry: keyOf(entry.type, entry.slug), issues: result.error.issues }];
  });
  assert.deepEqual(invalid, [], JSON.stringify(invalid.slice(0, 5), null, 2));
});

test("não existem slugs duplicados dentro da mesma categoria", () => {
  const seen = new Set<string>();
  const duplicates: string[] = [];
  for (const entry of curatedCatalogSeed) {
    const key = keyOf(entry.type, entry.slug);
    if (seen.has(key)) duplicates.push(key);
    seen.add(key);
  }
  assert.deepEqual(duplicates, []);
});

test("todas as categorias têm rótulo editorial", () => {
  for (const type of catalogTypes) assert.ok(catalogLabels[type], "Rótulo ausente para " + type);
});

test("todas as relações declaradas apontam para um registro existente", () => {
  const known = new Set(curatedCatalogSeed.map((entry) => keyOf(entry.type, entry.slug)));
  const dangling = curatedCatalogSeed.flatMap((entry) => entry.relations
    .filter((relation) => !known.has(keyOf(relation.type, relation.slug)))
    .map((relation) => keyOf(entry.type, entry.slug) + " -> " + keyOf(relation.type, relation.slug)));
  assert.deepEqual(dangling, []);
});

test("cada ingrediente de alquimia possui quatro efeitos", () => {
  const invalid = curatedCatalogSeed
    .filter((entry) => entry.type === "ingredients")
    .filter((entry) => !Array.isArray(entry.details.effects) || entry.details.effects.length !== 4)
    .map((entry) => entry.slug);
  assert.deepEqual(invalid, []);
});

test("pré-requisitos dos perks apontam para perks catalogados", () => {
  const perks = curatedCatalogSeed.filter((entry) => entry.type === "perks");
  const known = new Set(perks.map((entry) => entry.slug));
  const invalid = perks.flatMap((perk) => {
    const required = Array.isArray(perk.details.requires) ? perk.details.requires : [];
    const anyOf = Array.isArray(perk.details.requiresAnyOf) ? perk.details.requiresAnyOf : [];
    return [...required, ...anyOf]
      .filter((slug) => typeof slug === "string" && !known.has(slug))
      .map((slug) => perk.slug + " -> " + slug);
  });
  assert.deepEqual(invalid, []);
});
