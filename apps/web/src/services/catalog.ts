import type { CatalogEntry, CatalogType } from "@skyrim/shared";

const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:3333";

type ApiListResponse = {
  data: CatalogEntry[];
  meta: { total: number; page: number; limit: number; pages: number; source: string };
};
type ApiEntryResponse = { data: CatalogEntry; meta?: { source?: string } };
type CoverageRow = { type: CatalogType; total: number; verified: number; review: number; draft: number; completion: number };

async function request<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(API_BASE + path, { signal });
  if (!response.ok) throw new Error("Não foi possível carregar os registros. Verifique se a API está ativa.");
  return response.json() as Promise<T>;
}

async function adminRequest<T>(path: string, key: string, payload: unknown): Promise<T> {
  const response = await fetch(API_BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-key": key },
    body: JSON.stringify(payload),
  });
  const body = await response.json() as T & { error?: { message?: string } };
  if (!response.ok) throw new Error(body.error?.message ?? "Falha na operação administrativa.");
  return body;
}

export function getCatalog(type: CatalogType, params: URLSearchParams = new URLSearchParams(), signal?: AbortSignal) {
  return request<ApiListResponse>("/api/catalog/" + type + "?" + params.toString(), signal);
}

export function getCatalogEntry(type: CatalogType, slug: string) {
  return request<ApiEntryResponse>("/api/catalog/" + type + "/" + slug);
}

export function getCoverage() {
  return request<{ data: CoverageRow[]; meta: { total: number; verified: number; source: string } }>("/api/admin/coverage");
}

export function previewImport(key: string, payload: unknown) {
  return adminRequest<{ data: { accepted: number; duplicates: string[]; preview: CatalogEntry[] } }>("/api/admin/import/preview", key, payload);
}

export function applyImport(key: string, payload: unknown) {
  return adminRequest<{ data: { imported: number; inserted: number; updated: number } }>("/api/admin/import", key, payload);
}

export type { CoverageRow, ApiListResponse };
