import { Router } from "express";
import mongoose from "mongoose";
import { catalogImportSchema, catalogTypes, type CatalogEntry } from "@skyrim/shared";
import { CatalogEntryModel } from "../catalog/catalog.model.js";
import { curatedCatalogSeed } from "../catalog/catalog.relations.js";
import { requireAdminKey } from "./require-admin-key.js";

export const adminRoutes = Router();

async function findDanglingRelations(entries: CatalogEntry[]) {
  const known = new Set([
    ...curatedCatalogSeed.map((entry) => entry.type + ":" + entry.slug),
    ...entries.map((entry) => entry.type + ":" + entry.slug),
  ]);
  const candidates = entries.flatMap((entry) => entry.relations
    .map((relation) => ({ type: relation.type, slug: relation.slug, key: relation.type + ":" + relation.slug }))
    .filter((relation) => !known.has(relation.key)));
  if (candidates.length && mongoose.connection.readyState === 1) {
    const existing = await CatalogEntryModel.find({
      $or: candidates.map(({type,slug}) => ({type,slug})),
    }).select({type:1,slug:1}).lean();
    existing.forEach((entry: any) => known.add(entry.type + ":" + entry.slug));
  }
  return entries.flatMap((entry) => entry.relations
    .filter((relation) => !known.has(relation.type + ":" + relation.slug))
    .map((relation) => ({
      source: entry.type + ":" + entry.slug,
      target: relation.type + ":" + relation.slug,
    })));
}

adminRoutes.get("/coverage", async (_req, res, next) => {
  try {
    let records: Array<{_id:string; total:number; verified:number; review:number; draft:number}> = [];
    if (mongoose.connection.readyState === 1) {
      records = await CatalogEntryModel.aggregate([
        { $group: {
          _id: "$type",
          total: { $sum: 1 },
          verified: { $sum: { $cond: [{ $eq: ["$status", "verified"] }, 1, 0] } },
          review: { $sum: { $cond: [{ $eq: ["$status", "review"] }, 1, 0] } },
          draft: { $sum: { $cond: [{ $eq: ["$status", "draft"] }, 1, 0] } },
        } },
      ]);
    }

    const data = catalogTypes.map((type) => {
      const persisted = records.find((row) => row._id === type);
      const fallback = curatedCatalogSeed.filter((entry) => entry.type === type);
      const total = persisted?.total ?? fallback.length;
      const verified = persisted?.verified ?? fallback.filter((entry) => entry.status === "verified").length;
      const review = persisted?.review ?? fallback.filter((entry) => entry.status === "review").length;
      const draft = persisted?.draft ?? fallback.filter((entry) => entry.status === "draft").length;
      return { type, total, verified, review, draft, completion: total === 0 ? 0 : Math.round((verified / total) * 100) };
    });
    res.json({ data, meta: { total: data.reduce((sum, item) => sum + item.total, 0), verified: data.reduce((sum, item) => sum + item.verified, 0), source: records.length ? "mongodb" : "seed" } });
  } catch (error) { next(error); }
});

adminRoutes.get("/integrity", async (_req, res, next) => {
  try {
    const persisted = mongoose.connection.readyState === 1
      ? await CatalogEntryModel.find({}).lean()
      : [];
    const merged = new Map<string, any>();
    curatedCatalogSeed.forEach((entry) => merged.set(entry.type + ":" + entry.slug, entry));
    persisted.forEach((entry: any) => merged.set(entry.type + ":" + entry.slug, entry));
    const known = new Set(merged.keys());
    const dangling = [...merged.values()].flatMap((entry: any) =>
      (entry.relations ?? [])
        .filter((relation: any) => !known.has(relation.type + ":" + relation.slug))
        .map((relation: any) => ({
          source: entry.type + ":" + entry.slug,
          target: relation.type + ":" + relation.slug,
        })),
    );
    res.json({
      data: {
        records: merged.size,
        danglingRelations: dangling,
        danglingCount: dangling.length,
        sourceCoverage: [...merged.values()].filter((entry: any) => (entry.sources ?? []).length > 0).length,
      },
    });
  } catch (error) { next(error); }
});

adminRoutes.post("/import/preview", requireAdminKey, async (req, res, next) => {
  try {
    const parsed = catalogImportSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: { message: "Arquivo inválido.", issues: parsed.error.issues } });
    const seen = new Set<string>();
    const duplicates = parsed.data.entries.filter((entry) => {
      const key = entry.type + ":" + entry.slug;
      if (seen.has(key)) return true;
      seen.add(key);
      return false;
    });
    const danglingRelations = await findDanglingRelations(parsed.data.entries);
    res.json({
      data: {
        accepted: parsed.data.entries.length - duplicates.length,
        duplicates: duplicates.map((entry) => entry.type + ":" + entry.slug),
        danglingRelations,
        preview: parsed.data.entries.slice(0, 10),
      },
    });
  } catch (error) { next(error); }
});

adminRoutes.post("/import", requireAdminKey, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: { message: "MongoDB precisa estar conectado para importar registros." } });
    const parsed = catalogImportSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: { message: "Arquivo inválido.", issues: parsed.error.issues } });
    const danglingRelations = await findDanglingRelations(parsed.data.entries);
    if (danglingRelations.length) {
      return res.status(400).json({ error: { message: "Importação bloqueada: existem relações sem destino.", danglingRelations } });
    }
    const operations = parsed.data.entries.map((entry) => ({
      updateOne: {
        filter: { type: entry.type, slug: entry.slug },
        update: { $set: entry },
        upsert: true,
      },
    }));
    const result = await CatalogEntryModel.bulkWrite(operations, { ordered: false });
    res.json({ data: { imported: result.upsertedCount + result.modifiedCount, inserted: result.upsertedCount, updated: result.modifiedCount } });
  } catch (error) { next(error); }
});
