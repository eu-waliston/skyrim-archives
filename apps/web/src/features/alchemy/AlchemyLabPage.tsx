import { useEffect, useMemo, useState } from "react";
import { FlaskConical, Search, Sparkles } from "lucide-react";
import type { CatalogEntry } from "@skyrim/shared";
import { getCatalog } from "../../services/catalog";

function effectsOf(entry: CatalogEntry | undefined): string[] {
  const value = (entry?.details as Record<string, unknown> | undefined)?.effects;
  return Array.isArray(value) ? value.filter((effect): effect is string => typeof effect === "string") : [];
}

export function AlchemyLabPage() {
  const [ingredients, setIngredients] = useState<CatalogEntry[]>([]);
  const [selected, setSelected] = useState<string[]>(["blue-mountain-flower","wheat"]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getCatalog("ingredients", new URLSearchParams({ limit: "500" }))
      .then((result) => setIngredients(result.data))
      .catch((reason: Error) => setError(reason.message));
  }, []);

  const chosen = selected.map((slug) => ingredients.find((item) => item.slug === slug)).filter((item): item is CatalogEntry => Boolean(item));
  const sharedEffects = useMemo(() => {
    if (chosen.length < 2) return [];
    return effectsOf(chosen[0]).filter((effect) => chosen.slice(1).every((item) => effectsOf(item).includes(effect)));
  }, [chosen]);
  const options = ingredients.filter((item) => (item.name + item.namePt).toLowerCase().includes(search.toLowerCase()));

  const changeSlot = (index: number, slug: string) => {
    setSelected((current) => current.map((value, currentIndex) => currentIndex === index ? slug : value));
  };

  return (
    <main className="page-wrap alchemy-page">
      <div className="page-kicker">LABORATÓRIO DE ALCHEMY · CADERNO DE EXPERIMENTOS</div>
      <div className="page-title-row"><div><span className="eyebrow">ALCHEMY WORKBENCH</span><h1>Laboratório de alquimia</h1><p>Combine dois ou três ingredientes e descubra os efeitos compartilhados que podem resultar em poções ou venenos.</p></div><span className="catalog-total"><FlaskConical size={15}/> EXPERIMENTAÇÃO</span></div>
      {error && <div className="inline-error">{error}</div>}
      <section className="alchemy-workbench">
        <div className="alchemy-workbench__heading"><span className="eyebrow">MISTURA DE INGREDIENTES</span><Sparkles size={20}/></div>
        <div className="ingredient-slots">
          {selected.map((slug,index) => <label key={index}>Ingrediente {index+1}<select value={slug} onChange={(event) => changeSlot(index,event.target.value)}><option value="">Selecione um ingrediente</option>{ingredients.map((item)=><option key={item.slug} value={item.slug}>{item.namePt} · {item.name}</option>)}</select></label>)}
        </div>
        <div className="alchemy-actions">{selected.length < 3 && <button className="outline-action" onClick={() => setSelected((current)=>[...current,""])}>Adicionar terceiro ingrediente</button>}{selected.length > 2 && <button className="outline-action" onClick={() => setSelected((current)=>current.slice(0,2))}>Remover terceiro</button>}</div>
        <div className="alchemy-results">
          <span className="eyebrow">EFEITOS COMPARTILHADOS</span>
          {chosen.length < 2 ? <p>Selecione pelo menos dois ingredientes.</p> : sharedEffects.length ? <div className="effect-chips">{sharedEffects.map((effect)=><span key={effect}>{effect}</span>)}</div> : <p>Não foi encontrado efeito em comum entre os ingredientes selecionados.</p>}
          <small>O resultado real também depende de perks, nível de Alchemy e efeitos ativos. O laboratório mostra compatibilidade de efeitos, não calcula magnitude, valor ou duração final.</small>
        </div>
      </section>
      <section className="ingredient-library">
        <div className="group-heading"><h2>Ingredientes catalogados</h2><span>{ingredients.length} REGISTROS</span></div>
        <label className="search-field"><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Pesquisar ingrediente..."/></label>
        <div className="ingredient-grid">{options.map((item)=><article key={item.slug} className="ingredient-card"><div><strong>{item.namePt}</strong><small>{item.name}</small></div><div className="effect-chips">{effectsOf(item).map((effect)=><span key={effect}>{effect}</span>)}</div><button className="text-action" onClick={()=>setSelected((current)=>current[0]===item.slug?[item.slug,current[1]??"",current[2]??""]:[item.slug,...current.slice(1)])}>Usar no primeiro slot</button></article>)}</div>
      </section>
      <p className="planner-note">A base inicial contém exemplos e não a lista integral de ingredientes. Cada ficha deve ser confirmada contra a edição/DLC indicada antes de receber status de verificada.</p>
    </main>
  );
}
