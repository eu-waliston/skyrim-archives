import type { CatalogEntry } from "@skyrim/shared";

const source = {
  title: "Unofficial Elder Scrolls Pages — Skyrim",
  url: "https://en.uesp.net/wiki/Skyrim:Hearthfire",
};

export const hearthfireSeed: CatalogEntry[] = [
  {
    type:"locations", slug:"lakeview-manor", name:"Lakeview Manor", namePt:"Solar do Lago",
    summary:"Propriedade construível de Hearthfire localizada em Falkreath Hold.",
    category:"Homestead", expansion:"hearthfire", region:"Falkreath Hold", status:"review",
    tags:["Hearthfire","propriedade","construção"], sources:[source], relations:[{type:"holds",slug:"falkreath"}],
    details:{features:["Construção modular","Terreno próprio","Possibilidade de contratar ajudantes"]},
    coordinates:{x:38,y:83,system:"schematic"},
  },
  {
    type:"locations", slug:"windstad-manor", name:"Windstad Manor", namePt:"Solar de Windstad",
    summary:"Propriedade construível de Hearthfire situada nos pântanos de Hjaalmarch.",
    category:"Homestead", expansion:"hearthfire", region:"Hjaalmarch", status:"review",
    tags:["Hearthfire","propriedade","construção"], sources:[source], relations:[{type:"holds",slug:"hjaalmarch"}],
    details:{features:["Construção modular","Viveiro de peixes","Terreno próprio"]},
    coordinates:{x:41,y:39,system:"schematic"},
  },
  {
    type:"locations", slug:"heljarchen-hall", name:"Heljarchen Hall", namePt:"Salão de Heljarchen",
    summary:"Propriedade construível de Hearthfire localizada em The Pale.",
    category:"Homestead", expansion:"hearthfire", region:"The Pale", status:"review",
    tags:["Hearthfire","propriedade","construção"], sources:[source], relations:[{type:"holds",slug:"the-pale"}],
    details:{features:["Construção modular","Moinho de grãos","Terreno próprio"]},
    coordinates:{x:57,y:27,system:"schematic"},
  },
  ...[
    ["kitchen-wing","Kitchen","Cozinha","Ala residencial que adiciona uma cozinha à propriedade."],
    ["greenhouse-wing","Greenhouse","Estufa","Ala dedicada ao cultivo de plantas e ingredientes."],
    ["alchemy-laboratory-wing","Alchemy Laboratory","Laboratório de Alquimia","Ala dedicada à preparação de poções."],
    ["enchanters-tower-wing","Enchanter's Tower","Torre do Encantador","Ala dedicada a encantamentos e estudos arcanos."],
    ["library-wing","Library","Biblioteca","Ala com espaço para armazenar livros."],
    ["armory-wing","Armory","Arsenal","Ala para exibição e armazenamento de equipamentos."],
    ["trophy-room-wing","Trophy Room","Sala de Troféus","Ala dedicada à exibição de troféus de caça."],
    ["bedrooms-wing","Bedrooms","Quartos","Ala com dormitórios adicionais."],
  ].map(([slug,name,namePt,summary]) => ({
    type:"items" as const, slug, name, namePt, summary, category:"Homestead Wing",
    expansion:"hearthfire" as const, status:"review" as const, tags:["Hearthfire","construção"],
    sources:[source], relations:[], details:{system:"Housebuilding",selectableWing:true},
  })),
];
