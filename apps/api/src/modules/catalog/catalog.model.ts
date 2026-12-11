import mongoose, { Schema } from "mongoose";
import { catalogTypes } from "@skyrim/shared";

const catalogEntrySchema = new Schema({
  type: { type: String, enum: catalogTypes, required: true, index: true },
  slug: { type: String, required: true },
  name: { type: String, required: true, index: true },
  namePt: { type: String, required: true, index: true },
  summary: { type: String, required: true },
  description: String,
  category: { type: String, required: true, index: true },
  expansion: { type: String, enum: ["base", "dawnguard", "hearthfire", "dragonborn"], default: "base", index: true },
  region: { type: String, index: true },
  status: { type: String, enum: ["draft", "review", "verified"], default: "review", index: true },
  tags: { type: [String], default: [] },
  sources: { type: [Schema.Types.Mixed], default: [] },
  relations: { type: [Schema.Types.Mixed], default: [] },
  details: { type: Schema.Types.Mixed, default: {} },
  coordinates: {
    x: Number,
    y: Number,
    system: { type: String, enum: ["schematic"] },
  },
}, { timestamps: true, minimize: false });

catalogEntrySchema.index({ type: 1, slug: 1 }, { unique: true });
catalogEntrySchema.index({ type: 1, name: "text", namePt: "text", summary: "text" });

export const CatalogEntryModel = mongoose.models.CatalogEntry
  ?? mongoose.model("CatalogEntry", catalogEntrySchema);
