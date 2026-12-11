import { NavLink, Route, Routes } from "react-router-dom";
import { BookOpen, Compass, Crown, ScrollText, Shield, Sparkles, Swords } from "lucide-react";

const modules = [
  { title: "Atlas de Skyrim", description: "Holds, cidades, ruínas e lugares esquecidos.", icon: Compass, status: "Em planejamento" },
  { title: "Personagens", description: "Povos, NPCs, figuras históricas e relações.", icon: Crown, status: "Em planejamento" },
  { title: "Missões e facções", description: "Jornadas, escolhas, guildas e conflitos.", icon: ScrollText, status: "Em planejamento" },
  { title: "Biblioteca", description: "Livros, diários, cartas e documentos.", icon: BookOpen, status: "Em planejamento" },
  { title: "Bestiário", description: "Dragões, criaturas, mortos-vivos e Daedra.", icon: Shield, status: "Em planejamento" },
  { title: "Arsenal e magia", description: "Armas, armaduras, feitiços e artefatos.", icon: Swords, status: "Em planejamento" },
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
          <a className="primary-link" href="#explorar">Explorar os arquivos <span>↗</span></a>
        </div>
        <div className="hero__note">SKYRIM · 4E 201</div>
      </section>

      <section className="intro">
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
          {modules.map(({ title, description, icon: Icon, status }, index) => (
            <article className="module-card" key={title}>
              <div className="module-card__top"><span>0{index + 1}</span><Icon size={21} strokeWidth={1.4} /></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="module-card__status"><span />{status}</div>
            </article>
          ))}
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
        <nav><a href="#explorar">Arquivos</a><a href="#sobre">Sobre o projeto</a></nav>
        <span className="header-status"><i /> PROJETO EM CONSTRUÇÃO</span>
      </header>
      <Routes><Route path="/" element={<Home />} /><Route path="*" element={<NotFound />} /></Routes>
      <footer className="site-footer"><span>SKYRIM ARCHIVES</span><span>Um projeto independente de fãs · Não afiliado à Bethesda.</span><span>4E 201</span></footer>
    </div>
  );
}
