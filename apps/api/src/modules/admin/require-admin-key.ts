import type { NextFunction, Request, Response } from "express";
import { env } from "../../config/env.js";

export function requireAdminKey(req: Request, res: Response, next: NextFunction) {
  if (!env.ADMIN_API_KEY) return res.status(503).json({ error: { message: "Configure ADMIN_API_KEY para habilitar operações de curadoria." } });
  if (req.header("x-admin-key") !== env.ADMIN_API_KEY) return res.status(401).json({ error: { message: "Chave administrativa inválida." } });
  next();
}
