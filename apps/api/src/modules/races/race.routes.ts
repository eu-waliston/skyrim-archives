import { Router } from "express";
import { RaceModel } from "./race.model.js";
import { initialRaces } from "./race.data.js";

export const raceRoutes = Router();

raceRoutes.get("/", async (_req, res, next) => {
  try {
    const count = await RaceModel.countDocuments();
    const races = count === 0
      ? initialRaces
      : await RaceModel.find().sort({ name: 1 }).lean();
    res.json({ data: races, meta: { total: races.length, persisted: count > 0 } });
  } catch (error) {
    next(error);
  }
});
