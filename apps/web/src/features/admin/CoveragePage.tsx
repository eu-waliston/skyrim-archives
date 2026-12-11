import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { BarChart3, ShieldCheck, Clock3, FileDown, UploadCloud, Eye, Database, GitBranch, AlertTriangle } from "lucide-react";
import { catalogLabels } from "@skyrim/shared";
import { applyImport, getCoverage, getIntegrity, previewImport, type CoverageRow, type ImportPreview, type IntegrityReport } from "../../services/catalog";

export function CoveragePage() {
  const [rows, setRows] = useState<CoverageRow[]>([]);
  const [total, setTotal] = useState(0);
  const [verified, setVerified] = useState(0);
  const [source, setSource] = useState("");
  const [integrity, setIntegrity] = useState<IntegrityReport | null>(null);
  const [error, setError] = useState("");
  const [adminKey, setAdminKey] = useState("");
  const [payload, setPayload] = useState<unknown>(null);
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState<ImportPreview | null>(null);
  const [importMessage, setImportMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const refreshCoverage = async () => {
    const [coverageResult, integrityResult] = await Promise.all([getCoverage(), getIntegrity()]);
    setRows(coverageResult.data);
    setTotal(coverageResult.meta.total);
    setVerified(coverageResult.meta.verified);
    setSource(coverageResult.meta.source);
    setIntegrity(integrityResult.data);
  };

  useEffect(() => {
    refreshCoverage().catch((reason: Error) => setError(reason.message));
  }, []);

  const exportData = () => {
    const report = { generatedAt: new Date().toISOString(), coverage: rows, integrity };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "skyrim-archives-curation-report.json";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const readFile = async (file?: File) => {
    if (!file) return;
    setFileName(file.name);
    setPreview(null);
    setImportMessage("");
    try {
      setPayload(JSON.parse(await file.text()));
      setError("");
    } catch {
      setPayload(null);
      setError("O arquivo selecionado não contém JSON válido.");
    }
  };

  const runPreview = async () => {
    if (!payload || !adminKey) return;
    setBusy(true); setError(""); setImportMessage("");
    try {
      const result = await previewImport(adminKey, payload);
      setPreview(result.data);
    } catch (reason) { setError((reason as Error).message); }
    finally { setBusy(false); }
  };

  const runImport = async () => {
    if (!payload || !adminKey || !preview?.accepted || preview.duplicates.length || preview.danglingRelations.length) return;
    setBusy(true); setError(""); setImportMessage("");
    try {
      const result = await applyImport(adminKey, payload);
      setImportMessage(result.data.imported + " registros processados · " + result.data.inserted + " inseridos · " + result.data.updated + " atualizados.");
      setPreview(null);
      await refreshCoverage();
    } catch (reason) { setError((reason as Error).message); }
    finally { setBusy(false); }
  };

  return (
    <main className="page-wrap coverage-page">
      <div className="page-kicker">OPERAÇÕES EDITORIAIS · QUALIDADE DE DADOS</div>
      <div className="page-title-row"><div><span className="eyebrow">CURADORIA</span><h1>Painel de cobertura</h1><p>Acompanhe registros, revisão editorial, referências e relações entre os dados.</p></div><button className="outline-action" onClick={exportData}><FileDown size={15}/> Exportar relatório</button></div>
      {error && <div className="inline-error">{error}</div>}
      {importMessage && <div className="import-success"><ShieldCheck size={16}/>{importMessage}</div>}
      <div className="coverage-summary">
        <article><BarChart3/><span>REGISTROS NO CATÁLOGO</span><strong>{total}</strong></article>
        <article><ShieldCheck/><span>VERIFICADOS</span><strong>{verified}</strong></article>
        <article><Clock3/><span>AGUARDANDO REVISÃO</span><strong>{rows.reduce((sum,row)=>sum+row.review+row.draft,0)}</strong></article>
        <article><GitBranch/><span>REFERÊNCIAS QUEBRADAS</span><strong>{integrity?.danglingCount ?? "—"}</strong></article>
      </div>
      <section className="coverage-table">
        <div className="group-heading"><h2>Cobertura por módulo</h2><span>FONTE: {source || "..."}</span></div>
        {rows.map((row) => <div className="coverage-row" key={row.type}>
          <div className="coverage-row__title"><Link to={"/catalogo/" + row.type}>{catalogLabels[row.type]}</Link><small>{row.total} registros · {row.verified} verificados</small></div>
          <div className="coverage-meter"><span style={{width: row.completion + "%"}}/></div>
          <strong>{row.completion}%</strong>
          <small className="coverage-row__review">{row.review + row.draft} pendentes</small>
        </div>)}
      </section>
      <div className="integrity-summary">
        <div><GitBranch size={18}/><strong>Integridade referencial</strong><span>{integrity?.records ?? "—"} registros · {integrity?.sourceCoverage ?? "—"} com fonte associada</span></div>
        {integrity?.danglingCount === 0 ? <span className="integrity-good"><ShieldCheck size={15}/> Nenhuma relação quebrada</span> : <span className="integrity-warning"><AlertTriangle size={15}/> {integrity?.danglingCount ?? "—"} referências precisam de revisão</span>}
        {Boolean(integrity?.danglingCount) && <ul>{integrity?.danglingRelations.slice(0,12).map((item)=><li key={item.source+item.target}><code>{item.source}</code> → <code>{item.target}</code></li>)}</ul>}
      </div>
      <section className="import-panel">
        <div className="import-panel__heading"><div><span className="eyebrow">PIPELINE DE CONTEÚDO</span><h2>Importação de registros</h2><p>Envie um JSON no formato <code>{'{ "entries": [...] }'}</code>. O sistema valida schema, duplicações e referências antes de gravar no MongoDB.</p></div><Database size={25}/></div>
        <label className="import-file"><UploadCloud size={20}/><span>{fileName || "Selecionar arquivo JSON"}</span><input type="file" accept="application/json,.json" onChange={(event) => void readFile(event.target.files?.[0])}/></label>
        <label className="admin-key-field">Chave administrativa<input type="password" value={adminKey} onChange={(event) => setAdminKey(event.target.value)} placeholder="ADMIN_API_KEY configurada no backend"/></label>
        <div className="import-actions"><button className="outline-action" disabled={!payload || !adminKey || busy} onClick={() => void runPreview()}><Eye size={14}/> Validar prévia</button><button className="primary-action" disabled={!preview?.accepted || Boolean(preview?.duplicates.length) || Boolean(preview?.danglingRelations.length) || !adminKey || busy} onClick={() => void runImport()}><UploadCloud size={14}/> Importar registros</button></div>
        {preview && <div className="import-preview"><strong>{preview.accepted} registros válidos</strong><span>{preview.duplicates.length} duplicações no arquivo · {preview.danglingRelations.length} referências sem destino</span>{preview.duplicates.length > 0 && <small>Duplicados: {preview.duplicates.join(", ")}</small>}{preview.danglingRelations.length > 0 && <small>Relações inválidas: {preview.danglingRelations.map((item)=>item.source+" → "+item.target).join("; ")}</small>}<small>A importação usa upsert por categoria + slug e não substitui registros por ordem de chegada.</small></div>}
      </section>
      <div className="curation-note"><strong>Regra editorial:</strong> registros importados começam em revisão. Um item só deve receber status <code>verified</code> depois de conferência na fonte do jogo e da referência registrada. O percentual exibido representa validação editorial dos registros já cadastrados, não a porcentagem absoluta do universo do jogo catalogada.</div>
    </main>
  );
}
