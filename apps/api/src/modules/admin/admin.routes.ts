import { Router } from "express";
import mongoose from "mongoose";
import { catalogImportSchema, catalogTypes } from "@skyrim/shared";
import { CatalogEntryModel } from "../catalog/catalog.model.js";
import { curatedCatalogSeed } from "../catalog/catalog.relations.js";
import { requireAdminKey } from "./require-admin-key.js";

export const adminRoutes = Router();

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

adminRoutes.post("/import/preview", requireAdminKey, (req, res) => {
  const parsed = catalogImportSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: { message: "Arquivo inválido.", issues: parsed.error.issues } });
  const seen = new Set<string>();
  const duplicates = parsed.data.entries.filter((entry) => {
    const key = entry.type + ":" + entry.slug;
    if (seen.has(key)) return true;
    seen.add(key);
    return false;
  });
  res.json({ data: { accepted: parsed.data.entries.length - duplicates.length, duplicates: duplicates.map((entry) => entry.type + ":" + entry.slug), preview: parsed.data.entries.slice(0, 10) } });
});

adminRoutes.post("/import", requireAdminKey, async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: { message: "MongoDB precisa estar conectado para importar registros." } });
    const parsed = catalogImportSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: { message: "Arquivo inválido.", issues: parsed.error.issues } });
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
