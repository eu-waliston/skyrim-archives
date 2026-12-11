import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(3333),
  MONGODB_URI: z.string().default("mongodb://localhost:27017/skyrim_archives"),
  CLIENT_ORIGIN: z.string().default("http://localhost:5173"),
  ADMIN_API_KEY: z.string().optional(),
});

export const env = envSchema.parse(process.env);
