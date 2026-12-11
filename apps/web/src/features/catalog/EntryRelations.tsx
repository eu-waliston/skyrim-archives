import { Link } from "react-router-dom";
import { catalogLabels, type CatalogEntry } from "@skyrim/shared";

export function EntryRelations({ relations }: { relations: CatalogEntry["relations"] }) {
  if (!relations.length) return null;
  return (
    <section className="related-panel">
      <span className="eyebrow">CONEXÕES DO ARQUIVO</span>
      <h2>Registros relacionados</h2>
      <div className="related-links">
        {relations.map((relation) => <Link key={relation.type + ":" + relation.slug} to={"/catalogo/" + relation.type + "/" + relation.slug}>
          <small>{catalogLabels[relation.type]}</small><strong>{relation.label ?? relation.slug.replace(/-/g," ")}</strong><span>↗</span>
        </Link>)}
      </div>
    </section>
  );
}
