import { NavLink, Route, Routes } from "react-router-dom";
import { BookOpen, Compass, Crown, ScrollText, Shield, Sparkles, Swords, BarChart3, Map, Users } from "lucide-react";
import { catalogLabels } from "@skyrim/shared";
import { CatalogPage, EntryPage } from "./features/catalog/CatalogPage";
import { AtlasPage } from "./features/atlas/AtlasPage";
import { CoveragePage } from "./features/admin/CoveragePage";

const modules = [
  { title: "Atlas de Skyrim", description: "Holds, cidades, ruínas e lugares esquecidos.", icon: Compass, to: "/atlas", label: "Explorar mapa" },
  { title: "Raças e habilidades", description: "Os dez povos jogáveis, 18 habilidades e arquétipos.", icon: Crown, to: "/catalogo/races", label: "Ver personagens" },
  { title: "Personagens e facções", description: "Figuras históricas, guildas, ordens e conflitos.", icon: Users, to: "/catalogo/characters", label: "Abrir registros" },
  { title: "Missões", description: "Jornadas principais, facções, Daedra e expansões.", icon: ScrollText, to: "/catalogo/quests", label: "Consultar missões" },
  { title: "Biblioteca", description: "Livros, diários, cartas e documentos.", icon: BookOpen, to: "/catalogo/books", label: "Ler catálogo" },
  { title: "Bestiário e arsenal", description: "Criaturas, equipamentos, magia e artefatos.", icon: Shield, to: "/catalogo/creatures", label: "Explorar catálogo" },
];

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero__veil" />
        <div className="hero__content">
          <span className="eyebrow"><Sparkles size={13} /> ARQUIVOS DA QUARTA ERA</span>
          <h1>O conhecimento<br /><em>de Tamriel.</em></h1>
          <p>Histórias gravadas em pedra. Segredos escondidos sob a neve. Um universo inteiro esperando para ser descoberto.</p>
          <NavLink className="primary-link" to="/atlas">Explorar o atlas <span>↗</span></NavLink>
        </div>
        <div className="hero__note">SKYRIM · 4E 201</div>
      </section>

      <section className="intro" id="sobre">
        <div>
          <span className="eyebrow">UMA ENCICLOPÉDIA INDEPENDENTE</span>
          <h2>Todo caminho guarda<br /><em>uma história.</em></h2>
        </div>
        <p>Um arquivo vivo sobre Skyrim: suas terras, povos, conflitos, criaturas e conhecimentos. Consulte registros em português, preserve os nomes originais e siga as conexões entre cada descoberta.</p>
      </section>

      <section className="modules" id="explorar">
        <div className="section-heading">
          <div><span className="eyebrow">ÍNDICE DOS REGISTROS</span><h2>Explore os arquivos</h2></div>
          <span className="section-count">01 — 06</span>
        </div>
        <div className="module-grid">
          {modules.map(({ title, description, icon: Icon, to, label }, index) => (
            <NavLink className="module-card" to={to} key={title}>
              <div className="module-card__top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.4} /></div>
              <h3>{title}</h3><p>{description}</p>
              <div className="module-card__status"><span />{label}</div>
            </NavLink>
          ))}
        </div>
      </section>
      <section className="quick-index">
        <div><span className="eyebrow">OUTROS REGISTROS</span><h2>Conhecimento em camadas.</h2></div>
        <div className="quick-index__links">
          {(["skills","archetypes","holds","locations","factions","spells","shouts","deities","lore","items","artifacts","collectibles"] as const).map((type) => <NavLink key={type} to={"/catalogo/" + type}>{catalogLabels[type]} ↗</NavLink>)}
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return <main className="not-found"><span className="eyebrow">REGISTRO NÃO LOCALIZADO</span><h1>Este caminho ainda não foi mapeado.</h1><NavLink to="/">Voltar ao início</NavLink></main>;
}

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink className="brand" to="/"><span className="brand__mark">ᛉ</span><span>SKYRIM <b>ARCHIVES</b><small>THE KNOWLEDGE OF TAMRIEL</small></span></NavLink>
        <nav><NavLink to="/atlas"><Map size={13}/> Atlas</NavLink><NavLink to="/catalogo/races">Raças</NavLink><NavLink to="/catalogo/quests">Missões</NavLink><NavLink to="/catalogo/books">Biblioteca</NavLink><NavLink to="/curadoria"><BarChart3 size={13}/> Curadoria</NavLink></nav>
        <span className="header-status"><i /> ARQUIVOS EM EXPANSÃO</span>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/atlas" element={<AtlasPage />} />
        <Route path="/curadoria" element={<CoveragePage />} />
        <Route path="/catalogo/:type" element={<CatalogPage />} />
        <Route path="/catalogo/:type/:slug" element={<EntryPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer"><span>SKYRIM ARCHIVES</span><span>Um projeto independente de fãs · Não afiliado à Bethesda.</span><span>4E 201</span></footer>
    </div>
  );
}
