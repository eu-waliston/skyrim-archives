import type { IncomingMessage, ServerResponse } from "node:http";
import type { Request, Response } from "express";
import mongoose from "mongoose";
import { app } from "../apps/api/src/app.js";
import { connectDatabase } from "../apps/api/src/database/connect.js";

let databaseConnection: Promise<void> | undefined;

async function connectToConfiguredDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  // Without an external database, the API intentionally serves the curated seed.
  // Never attempt to connect to localhost from a Vercel Function.
  if (!uri || /mongodb(?:\+srv)?:\/\/(?:localhost|127\.0\.0\.1)(?::|\/)/i.test(uri)) {
    return;
  }

  if (mongoose.connection.readyState === 1) return;

  databaseConnection ??= connectDatabase().catch((error: unknown) => {
    databaseConnection = undefined;
    throw error;
  });

  await databaseConnection;
}

export default async function handler(
  request: IncomingMessage,
  response: ServerResponse,
): Promise<void> {
  try {
    await connectToConfiguredDatabase();
  } catch (error) {
    // Keep read-only catalog browsing available from the curated seed when
    // MongoDB is temporarily unavailable. Admin imports still require MongoDB.
    console.warn("MongoDB indisponível; usando catálogo seed nesta invocação.", error);
  }

  const expressRequest = request as unknown as Request;
  const expressResponse = response as unknown as Response;
  const requestUrl = expressRequest.url ?? "/";

  // Vercel catch-all functions may expose either the original /api/... path
  // or the path relative to the function. Normalize both for the Express app.
  if (!requestUrl.startsWith("/api/") && requestUrl !== "/api") {
    expressRequest.url = "/api" + (requestUrl.startsWith("/") ? requestUrl : "/" + requestUrl);
  }

  app(expressRequest, expressResponse);
}
