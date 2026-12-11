import type { CatalogEntry } from "@skyrim/shared";

const ingredientsSource = {
  title: "Skyrim ingredient effects reference",
  url: "https://en.uesp.net/wiki/Skyrim:Ingredients",
};
const ingredientRows: Array<[string,string,string,string[],"plant"|"creature"|"mineral"|"other",string?]> = [
  ["blue-mountain-flower","Blue Mountain Flower","Flor-da-montanha-azul",["Restore Health","Fortify Conjuration","Fortify Health","Damage Magicka Regen"],"plant","Encostas e áreas abertas de Skyrim."],
  ["wheat","Wheat","Trigo",["Restore Health","Fortify Health","Damage Stamina Regen","Damage Magicka Regen"],"plant","Fazendas e plantações."],
  ["creep-cluster","Creep Cluster","Cacho Rastejante",["Restore Magicka","Damage Stamina Regen","Fortify Carry Weight","Weakness to Magic"],"plant","Áreas de tundra e encostas rochosas."],
  ["giants-toe","Giant's Toe","Dedo de Gigante",["Damage Stamina","Fortify Health","Fortify Carry Weight","Damage Stamina Regen"],"creature","Obtido de gigantes."],
  ["mora-tapinella","Mora Tapinella","Mora Tapinella",["Restore Magicka","Regenerate Health","Regenerate Stamina","Ravage Magicka"],"plant","Troncos de árvores e florestas."],
  ["imp-stool","Imp Stool","Cogumelo de Diabretes",["Damage Health","Lingering Damage Health","Paralysis","Restore Health"],"plant","Cavernas e locais úmidos."],
  ["blisterwort","Blisterwort","Blisterwort",["Damage Stamina","Frenzy","Restore Health","Fortify Smithing"],"plant","Cavernas."],
  ["canis-root","Canis Root","Raiz de Canis",["Damage Stamina","Fortify One-handed","Fortify Marksman","Paralysis"],"plant","Áreas de floresta e encostas."],
  ["nirnroot","Nirnroot","Nirnroot",["Damage Health","Damage Stamina","Invisibility","Resist Magic"],"plant","Margens de rios e áreas úmidas."],
  ["deathbell","Deathbell","Sino-da-morte",["Damage Health","Ravage Stamina","Slow","Weakness to Poison"],"plant","Pântanos e Hjaalmarch."],
  ["lavender","Lavender","Lavanda",["Resist Magic","Fortify Stamina","Ravage Magicka","Fortify Conjuration"],"plant","Campos e planícies."],
  ["juniper-berries","Juniper Berries","Bagas de Zimbro",["Weakness to Fire","Fortify Marksman","Regenerate Health","Damage Stamina Regen"],"plant","Arbustos, especialmente em The Reach."],
  ["snowberries","Snowberries","Bagas de Neve",["Resist Fire","Fortify Enchanting","Resist Frost","Resist Shock"],"plant","Regiões frias e montanhosas."],
  ["glowing-mushroom","Glowing Mushroom","Cogumelo Luminescente",["Resist Shock","Fortify Destruction","Fortify Smithing","Fortify Health"],"plant","Cavernas e ruínas dwemer."],
  ["hanging-moss","Hanging Moss","Musgo Suspenso",["Damage Magicka","Fortify Health","Damage Magicka Regen","Fortify One-handed"],"plant","Árvores, cavernas e estruturas."],
  ["blue-butterfly-wing","Blue Butterfly Wing","Asa de Borboleta Azul",["Damage Stamina","Fortify Conjuration","Damage Magicka Regen","Fortify Enchanting"],"creature","Borboletas azuis em áreas abertas."],
  ["bear-claws","Bear Claws","Garras de Urso",["Restore Stamina","Fortify Health","Fortify One-handed","Damage Magicka Regen"],"creature","Obtidas de ursos."],
  ["hagraven-claw","Hagraven Claw","Garra de Hagraven",["Resist Magic","Lingering Damage Magicka","Fortify Enchanting","Fortify Barter"],"creature","Obtida de hagravens."],
  ["glow-dust","Glow Dust","Pó Luminescente",["Damage Magicka","Damage Magicka Regen","Fortify Destruction","Resist Shock"],"other","Obtido de Wispmothers."],
  ["giant-lichen","Giant Lichen","Líquen Gigante",["Weakness to Shock","Ravage Health","Weakness to Poison","Restore Magicka"],"plant","Pântanos."],
  ["garlic","Garlic","Alho",["Resist Poison","Fortify Stamina","Regenerate Magicka","Regenerate Health"],"plant","Casas, cozinhas e mercados."],
  ["frost-salts","Frost Salts","Sais de Gelo",["Weakness to Fire","Resist Frost","Restore Magicka","Fortify Conjuration"],"other","Obtidos de Frost Atronachs e comerciantes."],
  ["blue-dartwing","Blue Dartwing","Asa Azul",["Resist Shock","Fortify Pickpocket","Restore Health","Fear"],"creature","Libélulas azuis próximas à água."],
  ["butterfly-wing","Butterfly Wing","Asa de Borboleta",["Restore Health","Fortify Barter","Lingering Damage Stamina","Damage Magicka"],"creature","Borboletas em áreas abertas."],
  ["spriggan-sap","Spriggan Sap","Seiva de Spriggan",["Damage Magicka Regen","Fortify Enchanting","Fortify Smithing","Fortify Alteration"],"other","Obtida de spriggans e comerciantes."],
  ["fire-salts","Fire Salts","Sais de Fogo",["Weakness to Frost","Resist Fire","Restore Magicka","Regenerate Magicka"],"other","Obtidos de Flame Atronachs."],
  ["honeycomb","Honeycomb","Favo de Mel",["Restore Stamina","Fortify Block","Fortify Light Armor","Ravage Stamina"],"other","Colmeias."],
  ["daedra-heart","Daedra Heart","Coração Daédrico",["Restore Health","Damage Stamina Regen","Damage Magicka","Fear"],"other","Dremora, santuários e comerciantes especializados."],
];

export const ingredientSeed: CatalogEntry[] = ingredientRows.map(([slug,name,namePt,effects,sourceKind,gatherLocation]) => ({
  type:"ingredients", slug, name, namePt, summary:"Ingrediente alquímico com quatro efeitos conhecidos para experimentação e fabricação.",
  category:"Alchemy Ingredient", expansion:"base", status:"review", tags:["alchemy",sourceKind], sources:[ingredientsSource],
  relations:[], details:{effects,sourceKind,gatherLocation},
}));

export const alchemyPotionSeed: CatalogEntry[] = [
  {type:"potions",slug:"restore-health-recipes",name:"Restore Health",namePt:"Restaurar Saúde",summary:"Poções criadas ao combinar ingredientes que compartilham o efeito Restore Health.",category:"Restoration",expansion:"base",status:"review",tags:["recipe","alchemy"],sources:[ingredientsSource],relations:[],details:{effect:"Restore Health",sampleIngredients:["Blue Mountain Flower","Wheat","Blue Dartwing","Butterfly Wing"],recipeMode:"match-one-or-more-common-effects"}},
  {type:"potions",slug:"fortify-enchanting-recipes",name:"Fortify Enchanting",namePt:"Fortificar Encantamento",summary:"Poções para melhorar a força de encantamentos aplicados durante o período do efeito.",category:"Fortify",expansion:"base",status:"review",tags:["recipe","alchemy"],sources:[ingredientsSource],relations:[],details:{effect:"Fortify Enchanting",sampleIngredients:["Snowberries","Blue Butterfly Wing","Hagraven Claw","Spriggan Sap"],recipeMode:"match-one-or-more-common-effects"}},
  {type:"potions",slug:"fortify-smithing-recipes",name:"Fortify Smithing",namePt:"Fortificar Ferraria",summary:"Poções que aumentam temporariamente a eficácia de melhorias de equipamentos.",category:"Fortify",expansion:"base",status:"review",tags:["recipe","alchemy"],sources:[ingredientsSource],relations:[],details:{effect:"Fortify Smithing",sampleIngredients:["Blisterwort","Glowing Mushroom","Saber Cat Tooth","Spriggan Sap"],recipeMode:"match-one-or-more-common-effects"}},
];
