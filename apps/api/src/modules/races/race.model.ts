import mongoose, { Schema } from "mongoose";

const raceSchema = new Schema({
  slug: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  namePt: { type: String, required: true },
  ancestry: { type: String, required: true },
  description: { type: String, required: true },
  source: { type: String, required: true },
  contentVersion: { type: Number, default: 1 },
}, { timestamps: true });

export const RaceModel = mongoose.model("Race", raceSchema);
