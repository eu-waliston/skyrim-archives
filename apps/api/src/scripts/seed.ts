import { connectDatabase } from "../database/connect.js";
import { CatalogEntryModel } from "../modules/catalog/catalog.model.js";
import { curatedCatalogSeed } from "../modules/catalog/catalog.relations.js";

async function seed() {
  await connectDatabase();
  const operations = curatedCatalogSeed.map((entry) => ({
    updateOne: {
      filter: { type: entry.type, slug: entry.slug },
      update: { $setOnInsert: entry },
      upsert: true,
    },
  }));
  const result = await CatalogEntryModel.bulkWrite(operations, { ordered: false });
  console.info("Catálogo inicial processado:", {
    registros: curatedCatalogSeed.length,
    inseridos: result.upsertedCount,
    jáExistentes: result.matchedCount,
  });
  await CatalogEntryModel.db.close();
}

void seed().catch((error) => {
  console.error("Falha ao importar catálogo inicial:", error);
  process.exitCode = 1;
});
