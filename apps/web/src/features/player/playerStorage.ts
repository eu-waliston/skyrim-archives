import { buildPlanSchema, playerSaveSchema, type BuildPlan, type PlayerSave, type ProgressRecord } from "@skyrim/shared";

const PLAYER_SAVE_KEY = "skyrim-archives:journey:v1";
const BUILD_PLANS_KEY = "skyrim-archives:build-plans:v1";

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

export function loadPlayerSave(): PlayerSave {
  const raw = readJson<unknown>(PLAYER_SAVE_KEY, null);
  const parsed = playerSaveSchema.safeParse(raw);
  if (parsed.success) return parsed.data;

  const initial: PlayerSave = {
    id: "default-journey",
    name: "Minha jornada",
    expansion: "base",
    completed: [],
    updatedAt: new Date().toISOString(),
  };
  localStorage.setItem(PLAYER_SAVE_KEY, JSON.stringify(initial));
  return initial;
}

export function persistPlayerSave(save: PlayerSave) {
  const validated = playerSaveSchema.parse({ ...save, updatedAt: new Date().toISOString() });
  localStorage.setItem(PLAYER_SAVE_KEY, JSON.stringify(validated));
  return validated;
}

export function toggleProgress(save: PlayerSave, type: ProgressRecord["type"], slug: string): PlayerSave {
  const key = type + ":" + slug;
  const alreadyDone = save.completed.some((record) => record.key === key);
  const completed = alreadyDone
    ? save.completed.filter((record) => record.key !== key)
    : [...save.completed, { key, type, slug, completedAt: new Date().toISOString() }];
  return persistPlayerSave({ ...save, completed });
}

export function loadBuildPlans(): BuildPlan[] {
  const raw = readJson<unknown>(BUILD_PLANS_KEY, []);
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    const parsed = buildPlanSchema.safeParse(item);
    return parsed.success ? [parsed.data] : [];
  });
}

export function persistBuildPlan(plan: BuildPlan): BuildPlan[] {
  const valid = buildPlanSchema.parse({ ...plan, updatedAt: new Date().toISOString() });
  const plans = loadBuildPlans();
  const next = [...plans.filter((item) => item.id !== valid.id), valid];
  localStorage.setItem(BUILD_PLANS_KEY, JSON.stringify(next));
  return next;
}

export function exportPlayerData(save: PlayerSave, plans: BuildPlan[]) {
  const blob = new Blob([JSON.stringify({ version: 1, save, plans }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "skyrim-archives-player-data.json";
  anchor.click();
  URL.revokeObjectURL(url);
}
