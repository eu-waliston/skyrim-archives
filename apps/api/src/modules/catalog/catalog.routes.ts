import { Router } from "express";
import mongoose from "mongoose";
import { catalogTypeSchema } from "@skyrim/shared";
import { CatalogEntryModel } from "./catalog.model.js";
import { curatedCatalogSeed } from "./catalog.relations.js";

export const catalogRoutes = Router();

catalogRoutes.get("/types", (_req, res) => {
  const counts = curatedCatalogSeed.reduce<Record<string, number>>((acc, entry) => {
    acc[entry.type] = (acc[entry.type] ?? 0) + 1;
    return acc;
  }, {});
  res.json({ data: Object.entries(counts).map(([type, count]) => ({ type, count })) });
});

catalogRoutes.get("/:type/:slug", async (req, res, next) => {
  try {
    const parsedType = catalogTypeSchema.safeParse(req.params.type);
    if (!parsedType.success) return res.status(404).json({ error: { message: "Categoria não encontrada." } });
    const persisted = mongoose.connection.readyState === 1
      ? await CatalogEntryModel.findOne({ type: parsedType.data, slug: req.params.slug }).lean()
      : null;
    const entry = persisted ?? curatedCatalogSeed.find((item) => item.type === parsedType.data && item.slug === req.params.slug);
    if (!entry) return res.status(404).json({ error: { message: "Registro não encontrado." } });
    res.json({ data: entry, meta: { source: persisted ? "mongodb" : "seed" } });
  } catch (error) { next(error); }
});

catalogRoutes.get("/:type", async (req, res, next) => {
  try {
    const parsedType = catalogTypeSchema.safeParse(req.params.type);
    if (!parsedType.success) return res.status(404).json({ error: { message: "Categoria não encontrada." } });

    const page = Math.max(1, Math.floor(Number(req.query.page) || 1));
    const limit = Math.min(500, Math.max(1, Math.floor(Number(req.query.limit) || 100)));
    const search = String(req.query.search ?? "").trim();
    const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const region = String(req.query.region ?? "").trim();
    const expansion = String(req.query.expansion ?? "").trim();
    const category = String(req.query.category ?? "").trim();
    const status = String(req.query.status ?? "").trim();
    const filter: Record<string, any> = { type: parsedType.data };
    if (region) filter.region = region;
    if (expansion) filter.expansion = expansion;
    if (category) filter.category = category;
    if (status) filter.status = status;
    if (search) filter.$or = [
      { name: { $regex: safeSearch, $options: "i" } },
      { namePt: { $regex: safeSearch, $options: "i" } },
      { summary: { $regex: safeSearch, $options: "i" } },
    ];

    let entries = curatedCatalogSeed.filter((entry) => {
      const matchesSearch = !search || [entry.name, entry.namePt, entry.summary].some((value) => value.toLowerCase().includes(search.toLowerCase()));
      return entry.type === parsedType.data
        && matchesSearch
        && (!region || entry.region === region)
        && (!expansion || entry.expansion === expansion)
        && (!category || entry.category === category)
        && (!status || entry.status === status);
    });

    if (mongoose.connection.readyState === 1) {
      const count = await CatalogEntryModel.countDocuments({ type: parsedType.data });
      if (count > 0) {
        const [docs, total] = await Promise.all([
          CatalogEntryModel.find(filter).sort({ name: 1 }).skip((page - 1) * limit).limit(limit).lean(),
          CatalogEntryModel.countDocuments(filter),
        ]);
        return res.json({ data: docs, meta: { total, page, limit, pages: Math.ceil(total / limit), source: "mongodb" } });
      }
    }

    const total = entries.length;
    entries = entries.slice((page - 1) * limit, page * limit);
    res.json({ data: entries, meta: { total, page, limit, pages: Math.ceil(total / limit), source: "seed" } });
  } catch (error) { next(error); }
});
