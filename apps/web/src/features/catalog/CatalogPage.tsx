import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ArrowUpRight, Filter } from "lucide-react";
import { catalogLabels, catalogTypeSchema, type CatalogEntry } from "@skyrim/shared";
import { getCatalog, getCatalogEntry } from "../../services/catalog";
import { EntryRelations } from "./EntryRelations";

const expansions = [
  { value: "", label: "Todas as edições" },
  { value: "base", label: "Jogo-base" },
  { value: "dawnguard", label: "Dawnguard" },
  { value: "hearthfire", label: "Hearthfire" },
  { value: "dragonborn", label: "Dragonborn" },
];

export function CatalogPage() {
  const { type: rawType } = useParams();
  const parsedType = catalogTypeSchema.safeParse(rawType);
  const type = parsedType.success ? parsedType.data : null;
  const [items, setItems] = useState<CatalogEntry[]>([]);
  const [search, setSearch] = useState("");
  const [expansion, setExpansion] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!type) return;
    const controller = new AbortController();
    const params = new URLSearchParams({ limit: "500" });
    if (search.trim()) params.set("search", search.trim());
    if (expansion) params.set("expansion", expansion);
    setLoading(true);
    setError("");
    getCatalog(type, params, controller.signal).then((result) => setItems(result.data))
      .catch((reason: Error) => { if (reason.name !== "AbortError") setError(reason.message); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [type, search, expansion]);

  const grouped = useMemo(() => {
    const groups = new Map<string, CatalogEntry[]>();
    items.forEach((item) => {
      const key = item.category || "Geral";
      groups.set(key, [...(groups.get(key) ?? []), item]);
    });
    return [...groups.entries()];
  }, [items]);

  if (!type) return <main className="page-wrap"><h1>Categoria não encontrada</h1><Link to="/">Voltar ao início</Link></main>;

  return (
    <main className="page-wrap catalog-page">
      <div className="page-kicker">ENCICLOPÉDIA · REGISTROS DE TAMRIEL</div>
      <div className="page-title-row"><div><span className="eyebrow">CATÁLOGO</span><h1>{catalogLabels[type]}</h1><p>Consulte registros organizados, com nomes originais e contexto em português.</p></div><span className="catalog-total">{items.length.toString().padStart(2,"0")} REGISTROS</span></div>
      <div className="catalog-toolbar">
        <label className="search-field"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nome ou descrição..." /></label>
        <label className="select-field"><Filter size={15}/><select value={expansion} onChange={(event) => setExpansion(event.target.value)}>{expansions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select></label>
      </div>
      {error && <div className="inline-error">{error}</div>}
      {loading ? <div className="empty-state">Consultando os arquivos...</div> : items.length === 0 ? <div className="empty-state">Nenhum registro encontrado para esses filtros.</div> : grouped.map(([group, entries]) => (
        <section className="catalog-group" key={group}>
          <div className="group-heading"><h2>{group}</h2><span>{entries.length.toString().padStart(2,"0")}</span></div>
          <div className="entry-grid">{entries.map((item) => (
            <Link className="entry-card" to={"/catalogo/" + type + "/" + item.slug} key={item.slug}>
              <div className="entry-card__meta"><span>{item.expansion.toUpperCase()}</span><ArrowUpRight size={15}/></div>
              <h3>{item.namePt}</h3><div className="entry-original">{item.name}</div>
              <p>{item.summary}</p>
              <div className="entry-card__footer"><span>{item.region ?? item.category}</span><span className={"review-state review-state--" + item.status}>{item.status === "verified" ? "Verificado" : item.status === "draft" ? "Rascunho" : "Em revisão"}</span></div>
            </Link>
          ))}</div>
        </section>
      ))}
    </main>
  );
}

export function EntryPage() {
  const { type: rawType, slug = "" } = useParams();
  const parsedType = catalogTypeSchema.safeParse(rawType);
  const type = parsedType.success ? parsedType.data : null;
  const [entry, setEntry] = useState<CatalogEntry | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!type) return;
    setEntry(null);
    setError("");
    getCatalogEntry(type, slug).then((result) => setEntry(result.data)).catch((reason: Error) => setError(reason.message));
  }, [type, slug]);

  if (error) return <main className="page-wrap"><div className="empty-state">{error}</div><Link to={"/catalogo/" + rawType}>Voltar ao catálogo</Link></main>;
  if (!entry) return <main className="page-wrap"><div className="empty-state">Abrindo registro...</div></main>;

  return (
    <main className="page-wrap entry-detail">
      <Link className="back-link" to={"/catalogo/" + entry.type}>← Voltar para {catalogLabels[entry.type]}</Link>
      <div className="page-kicker">{entry.category.toUpperCase()} · {entry.expansion.toUpperCase()}</div>
      <h1>{entry.namePt}</h1><div className="entry-detail__original">{entry.name}</div>
      <p className="entry-lead">{entry.summary}</p>
      {entry.description && <p className="entry-description">{entry.description}</p>}
      <div className="detail-columns">
        <section className="detail-panel"><span className="eyebrow">REGISTRO</span><h2>Informações</h2>
          <dl><dt>Categoria</dt><dd>{entry.category}</dd><dt>Conteúdo</dt><dd>{entry.expansion}</dd>{entry.region && <><dt>Região</dt><dd>{entry.region}</dd></>}<dt>Curadoria</dt><dd>{entry.status === "verified" ? "Verificado" : entry.status === "draft" ? "Rascunho" : "Em revisão"}</dd></dl>
        </section>
        <section className="detail-panel"><span className="eyebrow">DADOS RELACIONADOS</span><h2>Detalhes</h2>
          {Object.entries(entry.details ?? {}).length === 0 ? <p className="muted-copy">Nenhum detalhe estruturado disponível nesta ficha.</p> : <dl>{Object.entries(entry.details).map(([key,value]) => <Fragment key={key}><dt>{key.replace(/([A-Z])/g," $1")}</dt><dd>{Array.isArray(value) ? value.join(", ") : typeof value === "object" ? JSON.stringify(value) : String(value)}</dd></Fragment>)}</dl>}
        </section>
      </div>
      <EntryRelations relations={entry.relations ?? []} />
      {entry.sources.length > 0 && <section className="sources-panel"><span className="eyebrow">REFERÊNCIAS</span>{entry.sources.map((source) => <a key={source.title} href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>)}</section>}
      <div className="detail-disclaimer">Registro independente de fãs. O estado de curadoria indica o nível de revisão editorial, não uma validação oficial.</div>
    </main>
  );
}
