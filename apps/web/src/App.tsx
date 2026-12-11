import { NavLink, Route, Routes } from "react-router-dom";
import {
  BookOpen, Compass, Crown, ScrollText, Shield, Sparkles, BarChart3,
  Map, Users, FlaskConical, BrainCircuit, Trophy, Network,
} from "lucide-react";
import { catalogLabels } from "@skyrim/shared";
import { CatalogPage, EntryPage } from "./features/catalog/CatalogPage";
import { AtlasPage } from "./features/atlas/AtlasPage";
import { CoveragePage } from "./features/admin/CoveragePage";
import { BuildPlannerPage } from "./features/builds/BuildPlannerPage";
import { AlchemyLabPage } from "./features/alchemy/AlchemyLabPage";
import { JourneyTrackerPage } from "./features/player/JourneyTrackerPage";
import { KnowledgeGraphPage } from "./features/graph/KnowledgeGraphPage";

const modules = [
  { title: "Atlas de Skyrim", description: "Holds, cidades, ruínas e lugares esquecidos.", icon: Compass, to: "/atlas", label: "Explorar mapa" },
  { title: "Raças e habilidades", description: "Povos jogáveis, árvores de vantagens e arquétipos.", icon: Crown, to: "/catalogo/races", label: "Ver registros" },
  { title: "Build Planner", description: "Planeje nível, habilidades, perks e pré-requisitos.", icon: BrainCircuit, to: "/build-planner", label: "Criar personagem" },
  { title: "Laboratório de Alquimia", description: "Combine ingredientes e descubra efeitos compartilhados.", icon: FlaskConical, to: "/laboratorio/alquimia", label: "Experimentar misturas" },
  { title: "Personagens e facções", description: "NPCs, seguidores, treinadores, guildas e conflitos.", icon: Users, to: "/catalogo/characters", label: "Abrir registros" },
  { title: "Missões e coleções", description: "Jornadas, conquistas, relíquias e objetivos.", icon: ScrollText, to: "/catalogo/quests", label: "Consultar missões" },
  { title: "Biblioteca e bestiário", description: "Livros, criaturas, mitologia e civilizações.", icon: BookOpen, to: "/catalogo/books", label: "Explorar arquivos" },
  { title: "Minha jornada", description: "Acompanhe sua exploração e conclusão por partida.", icon: Trophy, to: "/jornada", label: "Acompanhar progresso" },
];

const quickTypes = [
  "skills","perks","archetypes","holds","locations","factions","characters","followers","trainers","merchants",
  "quests","books","creatures","items","spells","shouts","ingredients","potions","enchantments","crafting",
  "deities","lore","civilizations","artifacts","collectibles","achievements","dragonPriests","shrines","flora","treasureMaps",
] as const;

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
          <span className="section-count">01 — 08</span>
        </div>
        <div className="module-grid">
          {modules.map(({ title, description, icon: Icon, to, label }, index) => (
            <NavLink className="module-card" to={to} key={title}>
              <div className="module-card__top"><span>{String(index + 1).padStart(2,"0")}</span><Icon size={21} strokeWidth={1.4} /></div>
              <h3>{title}</h3><p>{description}</p>
              <div className="module-card__status"><span />{label}</div>
            </NavLink>
          ))}
        </div>
      </section>
      <section className="quick-index">
        <div><span className="eyebrow">ÍNDICE COMPLETO</span><h2>Conhecimento em camadas.</h2></div>
        <div className="quick-index__links">
          {quickTypes.map((type) => <NavLink key={type} to={"/catalogo/" + type}>{catalogLabels[type]} ↗</NavLink>)}
          <NavLink to="/grafo">Grafo de conhecimento ↗</NavLink>
          <NavLink to="/curadoria">Painel de curadoria ↗</NavLink>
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
        <nav>
          <NavLink to="/atlas"><Map size={13}/> Atlas</NavLink>
          <NavLink to="/build-planner"><BrainCircuit size={13}/> Builds</NavLink>
          <NavLink to="/laboratorio/alquimia"><FlaskConical size={13}/> Alquimia</NavLink>
          <NavLink to="/jornada"><Trophy size={13}/> Jornada</NavLink>
          <NavLink to="/grafo"><Network size={13}/> Grafo</NavLink>
          <NavLink to="/curadoria"><BarChart3 size={13}/> Curadoria</NavLink>
        </nav>
        <span className="header-status"><i /> ARQUIVOS EM EXPANSÃO</span>
      </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/atlas" element={<AtlasPage />} />
        <Route path="/curadoria" element={<CoveragePage />} />
        <Route path="/build-planner" element={<BuildPlannerPage />} />
        <Route path="/laboratorio/alquimia" element={<AlchemyLabPage />} />
        <Route path="/jornada" element={<JourneyTrackerPage />} />
        <Route path="/grafo" element={<KnowledgeGraphPage />} />
        <Route path="/catalogo/:type" element={<CatalogPage />} />
        <Route path="/catalogo/:type/:slug" element={<EntryPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <footer className="site-footer"><span>SKYRIM ARCHIVES</span><span>Um projeto independente de fãs · Não afiliado à Bethesda.</span><span>4E 201</span></footer>
    </div>
  );
}
