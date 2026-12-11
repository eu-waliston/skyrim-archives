import { useEffect, useMemo, useState } from "react";
import { Download, Trophy, MapPinned, BookOpen, ScrollText, Sparkles } from "lucide-react";
import type { CatalogEntry, CatalogType, PlayerSave } from "@skyrim/shared";
import { getCatalog } from "../../services/catalog";
import { exportPlayerData, loadBuildPlans, loadPlayerSave, persistPlayerSave, toggleProgress } from "./playerStorage";

const trackedTypes: CatalogType[] = ["quests","locations","books","collectibles","artifacts","shouts","achievements","dragonPriests","treasureMaps"];
const typeNames: Partial<Record<CatalogType,string>> = {
  quests:"Missões", locations:"Localidades", books:"Livros", collectibles:"Colecionáveis",
  artifacts:"Artefatos", shouts:"Gritos", achievements:"Conquistas",
  dragonPriests:"Dragon Priests", treasureMaps:"Mapas do tesouro",
};

export function JourneyTrackerPage() {
  const [save,setSave]=useState<PlayerSave>(()=>loadPlayerSave());
  const [entries,setEntries]=useState<CatalogEntry[]>([]);
  const [search,setSearch]=useState("");
  const [expansion,setExpansion]=useState("all");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");

  useEffect(()=>{
    Promise.all(trackedTypes.map((type)=>getCatalog(type,new URLSearchParams({limit:"500"}))))
      .then((results)=>setEntries(results.flatMap((result)=>result.data)))
      .catch((reason:Error)=>setError(reason.message))
      .finally(()=>setLoading(false));
  },[]);

  const visible=useMemo(()=>entries.filter((entry)=>
    (expansion==="all"||entry.expansion===expansion)
    &&(!search||(entry.name+" "+entry.namePt+" "+entry.summary).toLowerCase().includes(search.toLowerCase()))
  ),[entries,expansion,search]);
  const completeSet=useMemo(()=>new Set(save.completed.map((record)=>record.key)),[save.completed]);
  const completed=visible.filter((entry)=>completeSet.has(entry.type+":"+entry.slug)).length;
  const percent=visible.length?Math.round(completed/visible.length*100):0;

  const changeCompletion=(entry:CatalogEntry)=>{
    setSave((current)=>toggleProgress(current,entry.type,entry.slug));
  };
  const updateName=(name:string)=>{
    setSave((current)=>persistPlayerSave({...current,name}));
  };
  const updateExpansion=(value:string)=>{
    setSave((current)=>persistPlayerSave({...current,expansion:value==="all"?"base":value as PlayerSave["expansion"]}));
    setExpansion(value);
  };

  const groups=trackedTypes.map((type)=>({
    type,
    label:typeNames[type]??type,
    items:visible.filter((entry)=>entry.type===type),
  })).filter((group)=>group.items.length>0);

  return (
    <main className="page-wrap journey-page">
      <div className="page-kicker">PROGRESSO LOCAL · JORNADA DO DRAGONBORN</div>
      <div className="page-title-row"><div><span className="eyebrow">PLAYER JOURNEY</span><h1>Minha jornada</h1><p>Acompanhe missões, exploração e coleções. O progresso fica salvo neste navegador, sem exigir conta.</p></div><button className="outline-action" onClick={()=>exportPlayerData(save,loadBuildPlans())}><Download size={15}/> Exportar backup</button></div>
      {error&&<div className="inline-error">{error}</div>}
      <section className="journey-profile">
        <label>Nome da partida<input value={save.name} onChange={(event)=>updateName(event.target.value)} maxLength={60}/></label>
        <div className="journey-progress">
          <div className="journey-progress__top"><span>PROGRESSO DOS REGISTROS EXIBIDOS</span><strong>{percent}%</strong></div>
          <div className="coverage-meter"><span style={{width:percent+"%"}}/></div>
          <small>{completed} de {visible.length} registros marcados como concluídos</small>
        </div>
      </section>
      <div className="journey-stats">
        <article><Trophy/><strong>{save.completed.filter((item)=>item.type==="achievements").length}</strong><span>CONQUISTAS MARCADAS</span></article>
        <article><MapPinned/><strong>{save.completed.filter((item)=>item.type==="locations").length}</strong><span>LOCAIS EXPLORADOS</span></article>
        <article><ScrollText/><strong>{save.completed.filter((item)=>item.type==="quests").length}</strong><span>MISSÕES CONCLUÍDAS</span></article>
        <article><BookOpen/><strong>{save.completed.filter((item)=>item.type==="books").length}</strong><span>LIVROS ENCONTRADOS</span></article>
      </div>
      <div className="catalog-toolbar">
        <input className="journey-search" value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Filtrar registros da jornada..."/>
        <label className="select-field"><Sparkles size={14}/><select value={expansion} onChange={(event)=>updateExpansion(event.target.value)}><option value="all">Todas as expansões</option><option value="base">Jogo-base</option><option value="dawnguard">Dawnguard</option><option value="hearthfire">Hearthfire</option><option value="dragonborn">Dragonborn</option></select></label>
      </div>
      {loading?<div className="empty-state">Carregando sua jornada...</div>:groups.map((group)=>(
        <section className="journey-group" key={group.type}>
          <div className="group-heading"><h2>{group.label}</h2><span>{group.items.filter((item)=>completeSet.has(item.type+":"+item.slug)).length}/{group.items.length}</span></div>
          <div className="journey-items">{group.items.map((entry)=>(
            <label className={"journey-item"+(completeSet.has(entry.type+":"+entry.slug)?" is-complete":"")} key={entry.type+":"+entry.slug}>
              <input type="checkbox" checked={completeSet.has(entry.type+":"+entry.slug)} onChange={()=>changeCompletion(entry)}/>
              <span className="journey-item__text"><strong>{entry.namePt}</strong><small>{entry.name} · {entry.expansion}</small></span>
              <span className="journey-item__kind">{entry.category}</span>
            </label>
          ))}</div>
        </section>
      ))}
      <p className="planner-note">O tracker acompanha apenas os registros presentes no catálogo. Um registro ainda não cadastrado não aparece como pendente, portanto a porcentagem desta tela não significa conclusão total do jogo.</p>
    </main>
  );
}
