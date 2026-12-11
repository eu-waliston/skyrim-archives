import { useEffect, useMemo, useState } from "react";
import { Save, Sparkles, Trash2, Download, ShieldCheck } from "lucide-react";
import type { BuildPlan, CatalogEntry } from "@skyrim/shared";
import { getCatalog } from "../../services/catalog";
import { loadBuildPlans, persistBuildPlan } from "../player/playerStorage";

const skills = [
  "Alchemy","Alteration","Archery","Block","Conjuration","Destruction","Enchanting",
  "Heavy Armor","Illusion","Light Armor","Lockpicking","One-Handed","Pickpocket",
  "Restoration","Smithing","Sneak","Speech","Two-Handed","Werewolf","Vampire Lord",
];

function detailStringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

export function BuildPlannerPage() {
  const [races, setRaces] = useState<CatalogEntry[]>([]);
  const [perks, setPerks] = useState<CatalogEntry[]>([]);
  const [race, setRace] = useState("nord");
  const [level, setLevel] = useState(25);
  const [name, setName] = useState("Dragonborn");
  const [selectedPerks, setSelectedPerks] = useState<string[]>([]);
  const [skillLevels, setSkillLevels] = useState<Record<string, number>>({});
  const [savedPlans, setSavedPlans] = useState<BuildPlan[]>([]);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    Promise.all([
      getCatalog("races", new URLSearchParams({ limit: "100" })),
      getCatalog("perks", new URLSearchParams({ limit: "500" })),
    ]).then(([raceResult, perkResult]) => {
      setRaces(raceResult.data);
      setPerks(perkResult.data);
    }).catch((error: Error) => setNotice(error.message));
    setSavedPlans(loadBuildPlans());
  }, []);

  const selectedRace = races.find((item) => item.slug === race);
  const racialBonuses = (selectedRace?.details as Record<string, unknown> | undefined)?.skillBonuses as Record<string, number> | undefined;
  const startingSkillLevel = (skill: string) => 15 + Number(racialBonuses?.[skill.replace(/[^a-z0-9]/gi,"")] ?? racialBonuses?.[skill] ?? 0);
  const budget = Math.max(0, level - 1);
  const remaining = budget - selectedPerks.length;
  const selectedSet = useMemo(() => new Set(selectedPerks), [selectedPerks]);

  const canSelect = (perk: CatalogEntry) => {
    const details = perk.details as Record<string, unknown>;
    const skill = String(details.skill ?? perk.category);
    const requiredLevel = Number(details.skillLevel ?? 0);
    const required = detailStringArray(details.requires);
    const requiredAny = detailStringArray(details.requiresAnyOf);
    const levelOk = (skillLevels[skill] ?? startingSkillLevel(skill)) >= requiredLevel;
    const prerequisitesOk = required.every((slug) => selectedSet.has(slug))
      && (requiredAny.length === 0 || requiredAny.some((slug) => selectedSet.has(slug)));
    return levelOk && prerequisitesOk;
  };

  const togglePerk = (perk: CatalogEntry) => {
    const exists = selectedSet.has(perk.slug);
    if (exists) {
      const remove = new Set([perk.slug]);
      let changed = true;
      while (changed) {
        changed = false;
        perks.forEach((candidate) => {
          if (selectedSet.has(candidate.slug) && !remove.has(candidate.slug)) {
            const details = candidate.details as Record<string, unknown>;
            const dependencies = [...detailStringArray(details.requires), ...detailStringArray(details.requiresAnyOf)];
            if (dependencies.some((dependency) => remove.has(dependency))) {
              remove.add(candidate.slug);
              changed = true;
            }
          }
        });
      }
      setSelectedPerks((current) => current.filter((slug) => !remove.has(slug)));
      return;
    }
    if (remaining <= 0 || !canSelect(perk)) return;
    setSelectedPerks((current) => [...current, perk.slug]);
  };

  const grouped = useMemo(() => {
    const map = new Map<string, CatalogEntry[]>();
    perks.forEach((perk) => {
      const key = String((perk.details as Record<string, unknown>).skill ?? perk.category);
      map.set(key, [...(map.get(key) ?? []), perk]);
    });
    return [...map.entries()];
  }, [perks]);

  const saveBuild = () => {
    const plan: BuildPlan = {
      id: "build-" + (globalThis.crypto?.randomUUID?.() ?? Date.now().toString()),
      name,
      race,
      characterLevel: level,
      selectedPerks,
      notes: Object.entries(skillLevels).map(([skill, value]) => skill + ": " + value).join("; "),
      updatedAt: new Date().toISOString(),
    };
    setSavedPlans(persistBuildPlan(plan));
    setNotice("Build salva neste navegador.");
  };

  const loadBuild = (plan: BuildPlan) => {
    setName(plan.name);
    setRace(plan.race);
    setLevel(plan.characterLevel);
    setSelectedPerks(plan.selectedPerks);
    const restoredLevels: Record<string, number> = {};
    plan.notes.split("; ").forEach((part) => {
      const separator = part.lastIndexOf(": ");
      if (separator < 1) return;
      const skill = part.slice(0, separator);
      const value = Number(part.slice(separator + 2));
      if (Number.isFinite(value)) restoredLevels[skill] = value;
    });
    setSkillLevels(restoredLevels);
    setNotice("Build carregada.");
  };

  const exportBuilds = () => {
    const blob = new Blob([JSON.stringify(savedPlans, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "skyrim-builds.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const raceName = selectedRace?.namePt ?? "Nord";
  const racialPower = String((selectedRace?.details as Record<string, unknown> | undefined)?.power ?? "");

  return (
    <main className="page-wrap build-page">
      <div className="page-kicker">PLANEJAMENTO DE PERSONAGEM · TAMRIEL</div>
      <div className="page-title-row"><div><span className="eyebrow">CHARACTER WORKSHOP</span><h1>Build Planner</h1><p>Monte uma construção, acompanhe os requisitos das vantagens e salve diferentes ideias de personagem.</p></div><span className="catalog-total"><Sparkles size={14}/> PLANEJADOR</span></div>

      <section className="build-overview">
        <div className="build-identity">
          <label>Nome da build<input value={name} onChange={(event) => setName(event.target.value)} maxLength={60}/></label>
          <label>Raça<select value={race} onChange={(event) => setRace(event.target.value)}>{races.map((item) => <option value={item.slug} key={item.slug}>{item.namePt}</option>)}</select></label>
          <label>Nível do personagem<input type="number" min={1} max={999} value={level} onChange={(event) => setLevel(Math.min(999, Math.max(1, Number(event.target.value) || 1)))}/></label>
        </div>
        <div className="build-budget">
          <span className="eyebrow">PONTOS DE VANTAGEM</span>
          <strong>{selectedPerks.length} <small>/ {budget}</small></strong>
          <div className="coverage-meter"><span style={{ width: budget ? Math.min(100, selectedPerks.length / budget * 100) + "%" : "0%" }}/></div>
          <small>{remaining} ponto(s) disponível(is)</small>
        </div>
      </section>

      <section className="build-skill-levels">
        <div className="group-heading"><h2>Níveis das habilidades</h2><span>REQUISITOS PARA DESBLOQUEIO</span></div>
        <div className="skill-level-grid">
          {skills.map((skill) => <label key={skill}>{skill}<input type="number" min={0} max={100} value={skillLevels[skill] ?? startingSkillLevel(skill)} onChange={(event) => setSkillLevels((current) => ({ ...current, [skill]: Math.min(100, Math.max(0, Number(event.target.value) || 0)) }))}/></label>)}
        </div>
      </section>

      <section className="perk-tree-section">
        <div className="group-heading"><h2>Árvores de vantagens</h2><span>{perks.length} REGISTROS NO CATÁLOGO</span></div>
        <p className="planner-note">Esta versão inclui um conjunto inicial de perks com requisitos e dependências. Registros em revisão não devem ser tratados como uma árvore exaustiva de todas as vantagens do jogo.</p>
        {grouped.map(([skill, entries]) => <section className="perk-tree" key={skill}>
          <div className="perk-tree__heading"><h3>{skill}</h3><span>Habilidade: {skillLevels[skill] ?? 15}/100</span></div>
          <div className="perk-grid">{entries.map((perk) => {
            const details = perk.details as Record<string, unknown>;
            const requiredLevel = Number(details.skillLevel ?? 0);
            const required = detailStringArray(details.requires);
            const anyOf = detailStringArray(details.requiresAnyOf);
            const enabled = canSelect(perk);
            const active = selectedSet.has(perk.slug);
            return <button type="button" key={perk.slug} className={"perk-node" + (active ? " is-active" : "") + (!enabled && !active ? " is-locked" : "")} onClick={() => togglePerk(perk)} disabled={!active && (!enabled || remaining <= 0)}>
              <span className="perk-node__state">{active ? <ShieldCheck size={14}/> : "◇"}</span>
              <strong>{perk.namePt}</strong>
              <small>Requer {requiredLevel} em {skill}</small>
              <p>{perk.summary}</p>
              {(required.length > 0 || anyOf.length > 0) && <em>Pré-requisito: {[...required, ...anyOf].join(" ou ")}</em>}
            </button>;
          })}</div>
        </section>)}
      </section>

      <section className="build-save-panel">
        <div><span className="eyebrow">SEU PERSONAGEM</span><h2>{name || "Nova build"} · {raceName}</h2><p>{selectedPerks.length} vantagens selecionadas para o nível {level}. {racialPower}</p></div>
        <div className="build-actions"><button className="primary-action" disabled={remaining < 0} onClick={saveBuild}><Save size={15}/> Salvar build</button><button className="outline-action" onClick={exportBuilds}><Download size={15}/> Exportar</button></div>
      </section>
      {notice && <div className="import-success">{notice}</div>}
      {savedPlans.length > 0 && <section className="saved-builds"><div className="group-heading"><h2>Builds salvas</h2><span>{savedPlans.length}</span></div>{savedPlans.map((plan) => <div className="saved-build" key={plan.id}><div><strong>{plan.name}</strong><small>{plan.race} · nível {plan.characterLevel} · {plan.selectedPerks.length} perks</small></div><button className="outline-action" onClick={() => loadBuild(plan)}>Carregar</button><button className="icon-action" aria-label="Remover build" onClick={() => setSavedPlans((current) => { const next = current.filter((item) => item.id !== plan.id); localStorage.setItem("skyrim-archives:build-plans:v1", JSON.stringify(next)); return next; })}><Trash2 size={15}/></button></div>)}</section>}
    </main>
  );
}
