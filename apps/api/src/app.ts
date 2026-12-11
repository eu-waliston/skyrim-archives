import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import { raceRoutes } from "./modules/races/race.routes.js";

export const app = express();

app.use(cors({ origin: env.CLIENT_ORIGIN }));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "skyrim-archives-api", timestamp: new Date().toISOString() });
});

app.use("/api/races", raceRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: { message: "Rota não encontrada." } });
});

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(error);
  res.status(500).json({ error: { message: "Erro interno do servidor." } });
});
