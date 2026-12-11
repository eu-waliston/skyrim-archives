import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Network, Search, Share2 } from "lucide-react";
import { catalogLabels, type CatalogType } from "@skyrim/shared";
import { getKnowledgeGraph, type GraphEdge, type GraphNode } from "../../services/catalog";

const visibleTypes: CatalogType[] = ["characters","locations","quests","factions","lore","deities","books","items","artifacts","shouts"];

export function KnowledgeGraphPage() {
  const [nodes,setNodes]=useState<GraphNode[]>([]);
  const [edges,setEdges]=useState<GraphEdge[]>([]);
  const [selected,setSelected]=useState<string>("");
  const [filter,setFilter]=useState("all");
  const [search,setSearch]=useState("");
  const [error,setError]=useState("");

  useEffect(()=>{
    getKnowledgeGraph().then((result)=>{
      setNodes(result.data.nodes);
      setEdges(result.data.edges);
      setSelected(result.data.nodes[0]?.id??"");
    }).catch((reason:Error)=>setError(reason.message));
  },[]);

  const visibleNodes=useMemo(()=>nodes.filter((node)=>
    (filter==="all"||node.type===filter)
    &&(!search||(node.name+" "+node.originalName).toLowerCase().includes(search.toLowerCase()))
  ).slice(0,100),[nodes,filter,search]);
  const visibleIds=useMemo(()=>new Set(visibleNodes.map((node)=>node.id)),[visibleNodes]);
  const visibleEdges=useMemo(()=>edges.filter((edge)=>visibleIds.has(edge.source)&&visibleIds.has(edge.target)),[edges,visibleIds]);
  const positions=useMemo(()=>{
    const map=new Map<string,{x:number;y:number}>();
    visibleNodes.forEach((node,index)=>{
      const angle=(Math.PI*2*index)/Math.max(visibleNodes.length,1)-Math.PI/2;
      const radius=visibleNodes.length>35?245:visibleNodes.length>15?215:165;
      map.set(node.id,{x:420+Math.cos(angle)*radius,y:310+Math.sin(angle)*radius*.72});
    });
    return map;
  },[visibleNodes]);
  const current=nodes.find((node)=>node.id===selected);
  const connected=edges.filter((edge)=>edge.source===selected||edge.target===selected);
  const getOtherId=(edge:GraphEdge)=>edge.source===selected?edge.target:edge.source;
  const otherNodes=connected.map((edge)=>nodes.find((node)=>node.id===getOtherId(edge))).filter((node):node is GraphNode=>Boolean(node));

  return (
    <main className="page-wrap graph-page">
      <div className="page-kicker">RELAÇÕES ENTRE REGISTROS · KNOWLEDGE GRAPH</div>
      <div className="page-title-row"><div><span className="eyebrow">TAMRIEL KNOWLEDGE NETWORK</span><h1>Grafo de conhecimento</h1><p>Explore conexões entre personagens, lugares, missões, facções, livros e entidades do universo.</p></div><span className="catalog-total"><Network size={15}/> {visibleNodes.length} NÓS</span></div>
      <div className="graph-toolbar"><label className="search-field"><Search size={16}/><input value={search} onChange={(event)=>setSearch(event.target.value)} placeholder="Encontrar entidade..."/></label><label className="select-field"><Share2 size={14}/><select value={filter} onChange={(event)=>setFilter(event.target.value)}><option value="all">Todas as categorias</option>{visibleTypes.map((type)=><option value={type} key={type}>{catalogLabels[type]}</option>)}</select></label></div>
      {error&&<div className="inline-error">{error}</div>}
      <div className="graph-layout">
        <section className="graph-canvas">
          <div className="graph-canvas__legend"><span>LINHAS = RELACIONAMENTOS CATALOGADOS</span><span>{visibleEdges.length} CONEXÕES</span></div>
          <svg viewBox="0 0 840 620" role="img" aria-label="Rede de entidades de Skyrim">
            {visibleEdges.map((edge)=>{const from=positions.get(edge.source);const to=positions.get(edge.target);if(!from||!to)return null;return <line key={edge.id} x1={from.x} y1={from.y} x2={to.x} y2={to.y} className={"graph-edge"+(edge.source===selected||edge.target===selected?" is-highlighted":"")}/>;})}
            {visibleNodes.map((node)=>{const pos=positions.get(node.id);if(!pos)return null;return <g key={node.id} className={"graph-node"+(node.id===selected?" is-selected":"")} transform={"translate("+pos.x+" "+pos.y+")"} onClick={()=>setSelected(node.id)} role="button" tabIndex={0} onKeyDown={(event)=>{if(event.key==="Enter"||event.key===" ")setSelected(node.id);}}><circle r="8"/><text y="22" textAnchor="middle">{node.name.length>19?node.name.slice(0,17)+"…":node.name}</text><title>{node.originalName}</title></g>;})}
          </svg>
        </section>
        <aside className="graph-inspector">
          <span className="eyebrow">ENTIDADE SELECIONADA</span>
          {current?<><h2>{current.name}</h2><small>{current.originalName}</small><span className="graph-type">{catalogLabels[current.type]}</span><p>{current.summary}</p><Link className="primary-link" to={"/catalogo/"+current.type+"/"+current.slug}>Abrir registro ↗</Link>
            <div className="graph-connections"><div className="group-heading"><h3>Conexões</h3><span>{otherNodes.length}</span></div>{otherNodes.map((node)=> <button type="button" key={node.id} onClick={()=>setSelected(node.id)}><small>{catalogLabels[node.type]}</small><strong>{node.name}</strong></button>)}</div>
          </>:<p className="muted-copy">Selecione um nó do grafo.</p>}
        </aside>
      </div>
      <p className="planner-note">O grafo representa apenas relações explicitamente cadastradas. Ausência de uma aresta não significa ausência de relação na história do jogo.</p>
    </main>
  );
}
