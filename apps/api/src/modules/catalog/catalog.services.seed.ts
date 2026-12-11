import type { CatalogEntry } from "@skyrim/shared";

const baseSource = { title: "Unofficial Elder Scrolls Pages — Skyrim", url: "https://en.uesp.net/wiki/Skyrim:Skyrim" };
const make = (type: CatalogEntry["type"], rows: Array<Omit<CatalogEntry,"type"|"sources"|"status"|"tags"|"relations"|"details"|"expansion"> & {details?:Record<string,unknown>;expansion?:CatalogEntry["expansion"]}>) =>
  rows.map((row): CatalogEntry => ({...row,type,expansion:row.expansion ?? "base",status:"review",tags:[],sources:[baseSource],relations:[],details:row.details ?? {}}));

export const serviceSeed: CatalogEntry[] = [
  ...make("characters",[
    {slug:"lydia",name:"Lydia",namePt:"Lydia",summary:"Housecarl de Whiterun designada ao Dragonborn.",category:"Housecarl",region:"Whiterun Hold",details:{location:"Dragonsreach, Whiterun"}},
    {slug:"faendal",name:"Faendal",namePt:"Faendal",summary:"Arqueiro de Riverwood que pode ser seguidor e treinador de Archery.",category:"Archer",region:"Whiterun Hold",details:{location:"Riverwood",trains:"Archery"}},
    {slug:"aela-the-huntress",name:"Aela the Huntress",namePt:"Aela, a Caçadora",summary:"Membro dos Companions, seguidora e treinadora de Archery.",category:"Companion",region:"Whiterun Hold",details:{location:"Jorrvaskr, Whiterun"}},
    {slug:"cicero",name:"Cicero",namePt:"Cicero",summary:"Membro da Dark Brotherhood que pode tornar-se seguidor.",category:"Assassin",region:"Falkreath Hold",details:{location:"Dawnstar Sanctuary"}},
    {slug:"arcadia",name:"Arcadia",namePt:"Arcadia",summary:"Alquimista de Whiterun, comerciante e treinadora de Alchemy.",category:"Merchant",region:"Whiterun Hold",details:{location:"Arcadia's Cauldron",trains:"Alchemy"}},
    {slug:"lami",name:"Lami",namePt:"Lami",summary:"Alquimista e treinadora de Alchemy em Morthal.",category:"Trainer",region:"Hjaalmarch",details:{location:"Thaumaturgist's Hut",trains:"Alchemy"}},
    {slug:"tolfdir",name:"Tolfdir",namePt:"Tolfdir",summary:"Mago do College of Winterhold e treinador de Alteration.",category:"Trainer",region:"Winterhold",details:{location:"College of Winterhold",trains:"Alteration"}},
    {slug:"belethor",name:"Belethor",namePt:"Belethor",summary:"Comerciante geral de Whiterun.",category:"Merchant",region:"Whiterun Hold",details:{location:"Belethor's General Goods"}},
    {slug:"adrianne-avenicci",name:"Adrianne Avenicci",namePt:"Adrianne Avenicci",summary:"Ferreira de Whiterun e comerciante da Warmaiden's.",category:"Blacksmith",region:"Whiterun Hold",details:{location:"Warmaiden's, Whiterun"}},
    {slug:"eorlund-gray-mane",name:"Eorlund Gray-Mane",namePt:"Eorlund Gray-Mane",summary:"Ferreiro da Skyforge e figura associada aos Companions.",category:"Blacksmith",region:"Whiterun Hold",details:{location:"Skyforge, Whiterun"}},
  ]),
  ...make("followers",[
    {slug:"lydia",name:"Lydia",namePt:"Lydia",summary:"Housecarl de Whiterun e uma das primeiras seguidoras disponíveis ao Dragonborn.",category:"Housecarl",region:"Whiterun Hold",details:{location:"Dragonsreach, Whiterun",followerType:"Steward/Housecarl"}},
    {slug:"faendal",name:"Faendal",namePt:"Faendal",summary:"Arqueiro de Riverwood que pode se tornar seguidor e treinador de Archery.",category:"Archer",region:"Whiterun Hold",details:{location:"Riverwood",trains:"Archery",trainerLevel:50}},
    {slug:"aela-the-huntress",name:"Aela the Huntress",namePt:"Aela, a Caçadora",summary:"Membro dos Companions, seguidora e treinadora especialista em Archery.",category:"Companion",region:"Whiterun Hold",details:{location:"Jorrvaskr, Whiterun",trains:"Archery",trainerLevel:75}},
    {slug:"serana-follower",name:"Serana",namePt:"Serana",summary:"Seguidora essencial da narrativa de Dawnguard, com habilidades vampíricas.",category:"Vampire",expansion:"dawnguard",details:{location:"Dawnguard questline",followerType:"Story follower"}},
    {slug:"cicero",name:"Cicero",namePt:"Cicero",summary:"Membro da Dark Brotherhood que pode se tornar seguidor dependendo das escolhas do jogador.",category:"Assassin",details:{location:"Dawnstar Sanctuary",followerType:"Potential follower"}},
  ]),
  ...make("trainers",[
    {slug:"arcadia-trainer",name:"Arcadia",namePt:"Arcadia",summary:"Treinadora Expert de Alchemy e proprietária de Arcadia's Cauldron.",category:"Expert Trainer",region:"Whiterun Hold",details:{skill:"Alchemy",maxSkill:75,location:"Arcadia's Cauldron, Whiterun"}},
    {slug:"lami-trainer",name:"Lami",namePt:"Lami",summary:"Treinadora Common de Alchemy em Morthal.",category:"Common Trainer",region:"Hjaalmarch",details:{skill:"Alchemy",maxSkill:50,location:"Thaumaturgist's Hut, Morthal"}},
    {slug:"tolfdir-trainer",name:"Tolfdir",namePt:"Tolfdir",summary:"Treinador Master de Alteration no College of Winterhold.",category:"Master Trainer",region:"Winterhold",details:{skill:"Alteration",maxSkill:90,location:"College of Winterhold"}},
    {slug:"faendal-trainer",name:"Faendal",namePt:"Faendal",summary:"Treinador Common de Archery em Riverwood; também pode ser seguidor.",category:"Common Trainer",region:"Whiterun Hold",details:{skill:"Archery",maxSkill:50,location:"Riverwood",follower:true}},
    {slug:"aela-trainer",name:"Aela the Huntress",namePt:"Aela, a Caçadora",summary:"Treinadora Expert de Archery ligada aos Companions.",category:"Expert Trainer",region:"Whiterun Hold",details:{skill:"Archery",maxSkill:75,location:"Jorrvaskr, Whiterun",follower:true}},
  ]),
  ...make("merchants",[
    {slug:"arcadia-merchant",name:"Arcadia's Cauldron",namePt:"Caldeirão de Arcadia",summary:"Loja especializada em poções, ingredientes e serviços de Alchemy.",category:"Alchemy Merchant",region:"Whiterun Hold",details:{merchant:"Arcadia",location:"Whiterun",inventory:["Potions","Ingredients"],hours:"In-game schedule varies"}},
    {slug:"belethors-general-goods",name:"Belethor's General Goods",namePt:"Mercadorias Gerais de Belethor",summary:"Comerciante geral de Whiterun com inventário variado.",category:"General Merchant",region:"Whiterun Hold",details:{merchant:"Belethor",location:"Whiterun",inventory:["Miscellaneous","Weapons","Apparel","Ingredients"]}},
    {slug:"warmaidens",name:"Warmaiden's",namePt:"Armas e Armaduras Warmaiden's",summary:"Ferreiro e comerciante de armas e armaduras em Whiterun.",category:"Blacksmith",region:"Whiterun Hold",details:{merchants:["Adrianne Avenicci","Ulfberth War-Bear"],location:"Whiterun",inventory:["Weapons","Armor","Smithing materials"]}},
    {slug:"eorlund-gray-mane",name:"Eorlund Gray-Mane",namePt:"Eorlund Gray-Mane",summary:"Ferreiro renomado de Whiterun associado aos Companions.",category:"Blacksmith",region:"Whiterun Hold",details:{location:"Skyforge, Whiterun",faction:"Companions"}},
  ]),
];

export const achievementSeed: CatalogEntry[] = [
  ...[
    ["unbound","Unbound","Sem Limites","Complete the quest Unbound."],
    ["bleak-falls-barrow-achievement","Bleak Falls Barrow","Bleak Falls Barrow","Complete Bleak Falls Barrow."],
    ["the-way-of-the-voice-achievement","The Way of the Voice","O Caminho da Voz","Complete The Way of the Voice."],
    ["diplomatic-immunity-achievement","Diplomatic Immunity","Imunidade Diplomática","Complete Diplomatic Immunity."],
    ["dragonslayer-achievement","Dragonslayer","Matador de Dragões","Complete the main questline."],
    ["take-up-arms-achievement","Take Up Arms","Erga as Armas","Join the Companions."],
    ["blood-oath","Blood Oath","Juramento de Sangue","Become a member of the Circle."],
    ["gatekeeper","Gatekeeper","Guardião","Join the College of Winterhold."],
    ["taking-care-of-business","Taking Care of Business","Cuidando dos Negócios","Join the Thieves Guild."],
    ["with-friends-like-these","With Friends Like These...","Com Amigos Assim...","Join the Dark Brotherhood."],
    ["hero-of-skyrim","Hero of Skyrim","Herói de Skyrim","Capture a fort in the Civil War."],
    ["master-of-the-thieves-guild","One with the Shadows","Um com as Sombras","Return the Thieves Guild to its former glory."],
    ["awakened","Awakening","Despertar","Complete the Dawnguard questline."],
    ["legend","Legend","Lenda","Defeat a Legendary Dragon."],
    ["solstheim-explorer","Solstheim Explorer","Explorador de Solstheim","Discover 30 locations on the island of Solstheim."],
  ].map(([slug,name,namePt,description])=>({
    type:"achievements" as const,slug,name,namePt,summary:description,description,category:"Steam Achievement",
    expansion:(slug==="awakened"?"dawnguard":slug==="solstheim-explorer"?"dragonborn":"base") as CatalogEntry["expansion"],
    status:"review" as const,tags:["achievement"],sources:[{title:"Skyrim Special Edition achievements",url:"https://steamcommunity.com/achievements/489830"}],
    relations:[],details:{platform:"Steam / Xbox achievement",requiresInGameCondition:true}
  })),
];
