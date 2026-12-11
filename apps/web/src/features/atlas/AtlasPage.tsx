import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Search, Layers3, Info } from "lucide-react";
import type { CatalogEntry } from "@skyrim/shared";
import { getCatalog } from "../../services/catalog";

const regionOptions = ["Todas as regiões","Haafingar","Hjaalmarch","The Pale","Winterhold","Eastmarch","The Rift","Whiterun Hold","Falkreath Hold","The Reach","Solstheim"];

export function AtlasPage() {
  const [locations, setLocations] = useState<CatalogEntry[]>([]);
  const [selected, setSelected] = useState<CatalogEntry | null>(null);
  const [region, setRegion] = useState("Todas as regiões");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas as categorias");
  const [expansion, setExpansion] = useState("all");
  const [error, setError] = useState("");

  useEffect(() => {
    getCatalog("locations", new URLSearchParams({ limit: "500" }))
      .then((result) => setLocations(result.data))
      .catch((reason: Error) => setError(reason.message));
  }, []);

  const categoryOptions = useMemo(() => ["Todas as categorias", ...new Set(locations.map((item) => item.category))], [locations]);
  const visible = useMemo(() => locations.filter((item) => item.coordinates
    && (region === "Todas as regiões" || item.region === region)
    && (category === "Todas as categorias" || item.category === category)
    && (expansion === "all" || item.expansion === expansion)
    && (!search || (item.name + " " + item.namePt).toLowerCase().includes(search.toLowerCase()))), [locations, region, category, expansion, search]);

  return (
    <main className="page-wrap atlas-page">
      <div className="page-kicker">ATLAS GEOGRÁFICO · SKYRIM & SOLSTHEIM</div>
      <div className="page-title-row"><div><span className="eyebrow">CARTOGRAFIA</span><h1>Atlas de Tamriel</h1><p>Filtre cidades, ruínas, assentamentos e áreas especiais por região, categoria e expansão.</p></div><span className="catalog-total"><MapPin size={14}/> {visible.length} MARCADORES</span></div>
      <div className="atlas-toolbar">
        <label className="search-field"><Search size={17}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Localizar uma cidade..." /></label>
        <label className="select-field"><Layers3 size={15}/><select value={region} onChange={(event) => setRegion(event.target.value)}>{regionOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="select-field"><Layers3 size={15}/><select value={category} onChange={(event) => setCategory(event.target.value)}>{categoryOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="select-field"><Layers3 size={15}/><select value={expansion} onChange={(event) => setExpansion(event.target.value)}><option value="all">Todas as expansões</option><option value="base">Jogo-base</option><option value="dawnguard">Dawnguard</option><option value="hearthfire">Hearthfire</option><option value="dragonborn">Dragonborn</option></select></label>
      </div>
      {error && <div className="inline-error">{error}</div>}
      <div className="atlas-layout">
        <section className="atlas-map" aria-label="Mapa esquemático com marcadores interativos">
          <div className="map-topline"><span>SKYRIM PROVINCE</span><span>4E · 201</span></div>
          <svg viewBox="0 0 1000 700" role="img" aria-label="Representação esquemática de Skyrim e Solstheim">
            <defs><pattern id="mapGrid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M50 0H0V50" fill="none" stroke="rgba(194,174,132,.09)" strokeWidth="1"/></pattern><filter id="glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
            <rect width="1000" height="700" fill="url(#mapGrid)"/>
            <path d="M228 78 L350 55 L445 90 L535 60 L641 96 L754 76 L861 135 L840 222 L890 300 L827 391 L856 479 L779 570 L671 604 L584 567 L493 632 L401 579 L313 600 L239 525 L155 478 L118 372 L155 285 L120 202 Z" fill="#32382f" stroke="#8d805f" strokeWidth="3"/>
            <path d="M230 114 L336 92 L435 118 L525 97 L637 127 L744 114 L815 167 L791 240 L838 310 L777 390 L803 474 L740 531 L663 566 L580 533 L489 592 L414 541 L322 562 L265 503 L184 454 L151 370 L187 285 L151 208 Z" fill="none" stroke="#a08f69" strokeOpacity=".35" strokeDasharray="7 8"/>
            <path d="M195 175 Q380 240 480 337 T780 510 M180 400 Q390 365 600 270 T820 200 M315 550 Q400 420 510 350 T710 150" fill="none" stroke="#a9b69c" strokeOpacity=".25" strokeWidth="5"/>
            <path d="M485 110 Q520 170 490 240 T510 360 Q550 440 520 570" fill="none" stroke="#93a6a0" strokeOpacity=".35" strokeWidth="14"/>
            <path d="M675 580 Q720 625 760 615 L790 650 L735 662 L685 628Z" fill="#4c5146" stroke="#a08f69" strokeWidth="2"/>
            <g className="map-labels"><text x="465" y="300">WHITERUN</text><text x="235" y="220">HAAFINGAR</text><text x="745" y="250">EASTMARCH</text><text x="660" y="485">THE RIFT</text><text x="320" y="470">FALKREATH</text><text x="510" y="90">THE PALE</text><text x="730" y="95">WINTERHOLD</text><text x="175" y="380">THE REACH</text><text x="355" y="275">HJAALMARCH</text><text x="725" y="642">SOLSTHEIM</text></g>
            {visible.map((item) => {
              const x = 100 + (item.coordinates?.x ?? 50) * 8;
              const y = 55 + (item.coordinates?.y ?? 50) * 5.7;
              return <g key={item.slug} className={"map-marker" + (selected?.slug === item.slug ? " is-selected" : "")} transform={"translate(" + x + " " + y + ")"} onClick={() => setSelected(item)} role="button" tabIndex={0} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") setSelected(item); }}>
                <circle r="13" className="marker-halo"/><circle r="5.5" className="marker-dot"/><title>{item.namePt}</title>
              </g>;
            })}
          </svg>
          <div className="map-legend"><span><i className="legend-city"/> Capital/assentamento</span><span><i className="legend-place"/> Outro local</span></div>
        </section>
        <aside className="atlas-side">
          <div className="atlas-side__heading"><span className="eyebrow">PONTOS DE INTERESSE</span><strong>{visible.length.toString().padStart(2,"0")}</strong></div>
          {selected ? <div className="selected-place"><span className="eyebrow">LOCAL SELECIONADO</span><h2>{selected.namePt}</h2><small>{selected.name}</small><p>{selected.summary}</p><div className="place-meta">{selected.category} · {selected.region ?? "Região não definida"}</div><Link to={"/catalogo/locations/" + selected.slug}>Abrir ficha completa ↗</Link></div> : <div className="map-hint"><Info size={20}/><p>Selecione um marcador no mapa para consultar o local e abrir sua ficha.</p></div>}
          <div className="place-list">{visible.map((item) => <button type="button" key={item.slug} onClick={() => setSelected(item)} className={selected?.slug === item.slug ? "active" : ""}><MapPin size={13}/><span>{item.namePt}</span><small>{item.category}</small></button>)}</div>
        </aside>
      </div>
      <p className="map-disclaimer">Nota cartográfica: esta primeira versão é um diagrama esquemático para navegação e organização. A posição dos marcadores é aproximada e não deve ser usada como coordenada geográfica do mapa do jogo. A camada cartográfica precisa será adicionada após validação e licenciamento dos dados.</p>
    </main>
  );
}
