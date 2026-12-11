import type { CatalogEntry } from "@skyrim/shared";
import { perkSeed } from "./catalog.perks.seed.js";
import { ingredientSeed, alchemyPotionSeed } from "./catalog.alchemy.seed.js";
import { serviceSeed, achievementSeed } from "./catalog.services.seed.js";

const uesp = (section: string) => ({
  title: "Unofficial Elder Scrolls Pages — Skyrim",
  url: "https://en.uesp.net/wiki/Skyrim:" + section,
});
const entry = (
  type: CatalogEntry["type"],
  slug: string,
  name: string,
  namePt: string,
  summary: string,
  category: string,
  details: Record<string, unknown>,
  expansion: CatalogEntry["expansion"] = "base",
): CatalogEntry => ({
  type, slug, name, namePt, summary, category, details, expansion, status:"review",
  tags:[], sources:[uesp(type === "enchantments" ? "Enchanting" : type === "crafting" ? "Smithing" : "Skyrim")],
  relations:[],
});

const enchantments = [
  entry("enchantments","fortify-one-handed","Fortify One-Handed","Fortificar Armas de Uma Mão","Aumenta o dano causado por armas de uma mão quando aplicado em peças compatíveis.","Armor Enchantment",{slot:"Armor",effect:"Fortify One-Handed"}),
  entry("enchantments","fortify-archery","Fortify Archery","Fortificar Arquearia","Aumenta o dano causado por arcos.","Armor Enchantment",{slot:"Armor",effect:"Fortify Archery"}),
  entry("enchantments","fortify-alchemy","Fortify Alchemy","Fortificar Alquimia","Aumenta a potência de poções e venenos criados.","Armor Enchantment",{slot:"Armor",effect:"Fortify Alchemy"}),
  entry("enchantments","fortify-enchanting","Fortify Enchanting","Fortificar Encantamento","Efeito de poção que melhora temporariamente novos encantamentos.","Potion Effect",{effect:"Fortify Enchanting"}),
  entry("enchantments","fire-damage","Fire Damage","Dano de Fogo","Causa dano de fogo ao atingir um alvo com arma encantada.","Weapon Enchantment",{slot:"Weapon",effect:"Fire Damage"}),
  entry("enchantments","frost-damage","Frost Damage","Dano de Gelo","Causa dano de gelo e reduz Stamina do alvo.","Weapon Enchantment",{slot:"Weapon",effect:"Frost Damage"}),
  entry("enchantments","shock-damage","Shock Damage","Dano de Choque","Causa dano de choque e reduz Magicka do alvo.","Weapon Enchantment",{slot:"Weapon",effect:"Shock Damage"}),
  entry("enchantments","soul-trap-enchantment","Soul Trap","Aprisionar Alma","Aprisiona a alma do alvo em uma Soul Gem vazia se ele morrer dentro da duração.","Weapon Enchantment",{slot:"Weapon",effect:"Soul Trap"}),
  entry("enchantments","absorb-health","Absorb Health","Absorver Saúde","Absorve Health do alvo e transfere ao portador da arma.","Weapon Enchantment",{slot:"Weapon",effect:"Absorb Health"}),
  entry("enchantments","muffle-enchantment","Muffle","Abafar Passos","Reduz o ruído dos passos quando aplicado em botas.","Armor Enchantment",{slot:"Boots",effect:"Muffle"}),
];

const crafting = [
  entry("crafting","steel-sword-recipe","Steel Sword","Espada de Aço","Receita de ferraria para produzir uma espada de aço.","Smithing Recipe",{station:"Forge",materials:["Steel Ingot: 2","Leather Strips: 1"],skill:"Smithing"}),
  entry("crafting","iron-dagger-recipe","Iron Dagger","Adaga de Ferro","Receita básica para fabricar uma adaga de ferro.","Smithing Recipe",{station:"Forge",materials:["Iron Ingot: 1","Leather Strips: 1"],skill:"Smithing"}),
  entry("crafting","leather-armor-recipe","Leather Armor","Armadura de Couro","Receita para fabricar uma peça de armadura leve de couro.","Smithing Recipe",{station:"Forge",materials:["Leather: 4","Leather Strips: 3"],skill:"Smithing"}),
  entry("crafting","dragonbone-bow-recipe","Dragonbone Bow","Arco de Osso de Dragão","Receita avançada associada à ferraria de ossos de dragão.","Smithing Recipe",{station:"Forge",materials:["Dragon Bone: 2","Ebony Ingot: 1"],skill:"Smithing"}, "dawnguard"),
  entry("crafting","daedric-armor-recipe","Daedric Armor","Armadura Daédrica","Receita avançada de armadura pesada daédrica.","Smithing Recipe",{station:"Forge",materials:["Daedra Heart: 1","Ebony Ingot: 5","Leather Strips: 3"],skill:"Smithing"}),
  entry("crafting","stalhrim-sword-recipe","Stalhrim Sword","Espada de Stalhrim","Receita para produzir uma espada com Stalhrim em Solstheim.","Smithing Recipe",{station:"Forge",materials:["Stalhrim: 2","Leather Strips: 1"],skill:"Smithing"}, "dragonborn"),
  entry("crafting","fortify-health-enchanting-cycle","Fortify Alchemy / Enchanting Loop","Ciclo de Alquimia e Encantamento","Guia de referência para a interação entre equipamentos Fortify Alchemy e poções Fortify Enchanting. Não representa uma receita única.","Crafting Interaction",{systems:["Alchemy","Enchanting"],requires:["Fortify Alchemy apparel","Fortify Enchanting potion"],warning:"Os resultados dependem de perks, efeitos ativos e regras da versão do jogo."}),
];

const powers = [
  entry("powers","highborn","Highborn","Alto Nascimento","Poder racial Altmer que acelera a regeneração de Magicka por um período limitado.","Racial Power",{race:"Altmer",cooldown:"Once per day"}),
  entry("powers","histskin","Histskin","Pele Hist","Poder racial Argoniano que acelera fortemente a regeneração de Health.","Racial Power",{race:"Argonian",cooldown:"Once per day"}),
  entry("powers","dragonskin","Dragonskin","Pele de Dragão","Poder racial Bretão que absorve Magicka de feitiços hostis.","Racial Power",{race:"Breton",cooldown:"Once per day"}),
  entry("powers","ancestors-wrath","Ancestor's Wrath","Cólera dos Ancestrais","Poder racial Dunmer que envolve o personagem em chamas.","Racial Power",{race:"Dunmer",cooldown:"Once per day"}),
  entry("powers","berserker-rage","Berserker Rage","Fúria Berserker","Poder racial Orsimer que aumenta dano causado e reduz dano físico recebido.","Racial Power",{race:"Orsimer",cooldown:"Once per day"}),
  entry("powers","adrenaline-rush","Adrenaline Rush","Ímpeto de Adrenalina","Poder racial Redguard que acelera a regeneração de Stamina.","Racial Power",{race:"Redguard",cooldown:"Once per day"}),
  entry("powers","battle-cry","Battle Cry","Grito de Batalha","Poder racial Nord que faz inimigos próximos fugirem temporariamente.","Racial Power",{race:"Nord",cooldown:"Once per day"}),
  entry("powers","voice-of-the-emperor","Voice of the Emperor","Voz do Imperador","Poder racial Imperial que acalma pessoas próximas.","Racial Power",{race:"Imperial",cooldown:"Once per day"}),
  entry("powers","night-eye","Night Eye","Visão Noturna","Poder Khajiit que melhora a visão em ambientes escuros.","Racial Power",{race:"Khajiit",cooldown:"Reusable"}),
  entry("powers","command-animal","Command Animal","Comandar Animal","Poder racial Bosmer que faz animais próximos se tornarem aliados temporários.","Racial Power",{race:"Bosmer",cooldown:"Once per day"}),
];

const treasureMaps = [
  entry("treasureMaps","treasure-map-i","Treasure Map I","Mapa do Tesouro I","Mapa ilustrado que aponta para um baú escondido em Skyrim.","Treasure Map",{mapNumber:1,locationHint:"Riverwood area"}),
  entry("treasureMaps","treasure-map-ii","Treasure Map II","Mapa do Tesouro II","Mapa ilustrado que aponta para um baú escondido em Skyrim.","Treasure Map",{mapNumber:2,locationHint:"Whiterun Hold"}),
  entry("treasureMaps","treasure-map-v","Treasure Map V","Mapa do Tesouro V","Mapa ilustrado que aponta para um baú escondido em Skyrim.","Treasure Map",{mapNumber:5,locationHint:"The Reach"}),
  entry("treasureMaps","treasure-map-x","Treasure Map X","Mapa do Tesouro X","Mapa ilustrado que aponta para um baú escondido em Solstheim.","Treasure Map",{mapNumber:10,locationHint:"Solstheim"}, "dragonborn"),
];

const priests = [
  ["hevnoraak","Hevnoraak","Hevnoraak","Sacerdote dragão associado a Valthume.","Valthume","Falkreath Hold"],
  ["krosis","Krosis","Krosis","Sacerdote dragão encontrado em Shearpoint.","Shearpoint","The Pale"],
  ["morokei","Morokei","Morokei","Sacerdote dragão ligado à missão do College of Winterhold.","Labyrinthian","Hjaalmarch"],
  ["nahkriin","Nahkriin","Nahkriin","Sacerdote dragão que guarda o acesso ao confronto final com Alduin.","Skuldafn","Other"],
  ["otar","Otar","Otar","Sacerdote dragão encontrado em Ragnvald.","Ragnvald","The Reach"],
  ["rahgot","Rahgot","Rahgot","Sacerdote dragão associado a Forelhost.","Forelhost","The Rift"],
  ["vokun","Vokun","Vokun","Sacerdote dragão encontrado em High Gate Ruins.","High Gate Ruins","The Pale"],
  ["volsung","Volsung","Volsung","Sacerdote dragão encontrado em Volskygge.","Volskygge","Haafingar"],
  ["ahzidal","Ahzidal","Ahzidal","Sacerdote dragão ancestral associado às escavações de Kolbjorn Barrow.","Kolbjorn Barrow","Solstheim"],
  ["dukaan","Dukaan","Dukaan","Sacerdote dragão de Solstheim associado a White Ridge Barrow.","White Ridge Barrow","Solstheim"],
  ["zahkriisos","Zahkriisos","Zahkriisos","Sacerdote dragão de Solstheim associado a Bloodskal Barrow.","Bloodskal Barrow","Solstheim"],
].map(([slug,name,namePt,summary,location,region])=>entry("dragonPriests",slug,name,namePt,summary,"Dragon Priest",{location,region,maskAvailable:true},region==="Solstheim"?"dragonborn":"base"));

const shrines = [
  ["akatosh-shrine","Shrine of Akatosh","Santuário de Akatosh","Akatosh","Fortify Magicka"],
  ["arkay-shrine","Shrine of Arkay","Santuário de Arkay","Arkay","Fortify Health"],
  ["dibella-shrine","Shrine of Dibella","Santuário de Dibella","Dibella","Fortify Speech"],
  ["julianos-shrine","Shrine of Julianos","Santuário de Julianos","Julianos","Fortify Magicka"],
  ["kynareth-shrine","Shrine of Kynareth","Santuário de Kynareth","Kynareth","Fortify Stamina"],
  ["mara-shrine","Shrine of Mara","Santuário de Mara","Mara","Resist Magic"],
  ["stendarr-shrine","Shrine of Stendarr","Santuário de Stendarr","Stendarr","Block"],
  ["talos-shrine","Shrine of Talos","Santuário de Talos","Talos","Fortify Shouts"],
  ["zenithar-shrine","Shrine of Zenithar","Santuário de Zenithar","Zenithar","Fortify Barter"],
].map(([slug,name,namePt,divinity,blessing])=>entry("shrines",slug,name,namePt,"Santuário dedicado a uma divindade, que concede uma bênção temporária.","Divine Shrine",{divinity,blessing,durationSeconds:28800}));

const flora = [
  entry("flora","mountain-flower-blue","Blue Mountain Flower","Flor-da-montanha-azul","Planta comum usada em alquimia, associada a efeitos de restauração e conjuração.","Plant",{ingredientSlug:"blue-mountain-flower",biome:"Mountain"}),
  entry("flora","nirnroot-flora","Nirnroot","Nirnroot","Planta rara e sonora encontrada perto de água; usada em alquimia.","Plant",{ingredientSlug:"nirnroot",biome:"Water edge"}),
  entry("flora","deathbell-flora","Deathbell","Sino-da-morte","Planta de pântano utilizada em misturas alquímicas ofensivas.","Plant",{ingredientSlug:"deathbell",biome:"Swamp"}),
  entry("flora","snowberries-flora","Snowberries","Bagas de Neve","Arbusto resistente ao frio com frutos usados em alquimia.","Shrub",{ingredientSlug:"snowberries",biome:"Cold regions"}),
  entry("flora","lavender-flora","Lavender","Lavanda","Planta aromática comum em campos e planícies.","Plant",{ingredientSlug:"lavender",biome:"Grassland"}),
];

const civilizations = [
  entry("civilizations","dwemer","Dwemer","Dwemer","Civilização élfica desaparecida, conhecida por suas cidades subterrâneas, autômatos e tecnologia avançada.","Mer Civilization",{knownSites:["Blackreach","Markarth","Mzulft"],status:"Disappeared"}),
  entry("civilizations","snow-elves","Snow Elves","Elfos da Neve","Antiga civilização élfica de Skyrim, cujos remanescentes incluem os Falmer e tradições preservadas em locais isolados.","Mer Civilization",{knownSites:["Forgotten Vale"],status:"Ancient"}),
  entry("civilizations","falmer-civilization","Falmer","Falmer","Povo subterrâneo descendente dos Snow Elves, transformado ao longo de sua história sob a terra.","Mer Civilization",{knownSites:["Blackreach","Dwemer ruins"],status:"Existing"}),
  entry("civilizations","ancient-nords","Ancient Nords","Antigos Nórdicos","Povos humanos antigos associados à chegada de Ysgramor, tumbas nórdicas e ao Dragon Cult.","Human Civilization",{knownSites:["Saarthal","Labyrinthian"],status:"Ancient"}),
  entry("civilizations","atmorans","Atmorans","Atmoranos","Povos ancestrais associados a Atmora e à migração que antecede a formação da cultura nórdica de Skyrim.","Human Civilization",{origin:"Atmora",status:"Ancient"}),
  entry("civilizations","chimer","Chimer","Chimer","Antigos Elfos da Quimera que antecedem os Dunmer de Morrowind.","Mer Civilization",{successors:["Dunmer"],status:"Ancient"}),
  entry("civilizations","orsimer-culture","Orsimer","Orsimer","Povo conhecido como Orcs, com tradições próprias, fortalezas e culto a Malacath.","Mer Civilization",{culture:"Strongholds",status:"Existing"}),
  entry("civilizations","aldmeri-dominion","Aldmeri Dominion","Domínio Aldmeri","Aliança política liderada por Altmer e associada ao poder do Thalmor na Quarta Era.","Political Faction",{associatedGroups:["Thalmor","Altmer"],status:"Fourth Era"}),
];


const dragonPriestLocations: CatalogEntry[] = [
  ["valthume","Valthume","Valthume","Ruína nórdica associada a Hevnoraak.","The Reach","base"],
  ["shearpoint","Shearpoint","Shearpoint","Pico montanhoso onde Krosis é encontrado.","The Pale","base"],
  ["labyrinthian","Labyrinthian","Labirinto","Complexo nórdico ligado à história do College of Winterhold.","Hjaalmarch","base"],
  ["skuldafn","Skuldafn","Skuldafn","Templo nórdico acessível durante a missão principal.","Other","base"],
  ["ragnvald","Ragnvald","Ragnvald","Ruína nórdica que abriga Otar.","The Reach","base"],
  ["forelhost","Forelhost","Forelhost","Complexo nórdico associado a Rahgot.","The Rift","base"],
  ["high-gate-ruins","High Gate Ruins","Ruínas de High Gate","Ruína nórdica associada a Vokun.","The Pale","base"],
  ["volskygge","Volskygge","Volskygge","Ruína nórdica no oeste de Haafingar.","Haafingar","base"],
  ["kolbjorn-barrow","Kolbjorn Barrow","Tumba de Kolbjorn","Local de escavação associado a Ahzidal.","Solstheim","dragonborn"],
  ["white-ridge-barrow","White Ridge Barrow","Tumba de White Ridge","Ruína de Solstheim associada a Dukaan.","Solstheim","dragonborn"],
  ["bloodskal-barrow","Bloodskal Barrow","Tumba de Bloodskal","Ruína de Solstheim associada a Zahkriisos.","Solstheim","dragonborn"],
].map(([slug,name,namePt,summary,region,expansion])=>({
  type:"locations" as const,slug,name,namePt,summary,category:"Nordic Ruin",region,
  expansion:expansion as CatalogEntry["expansion"],status:"review" as const,tags:["Nordic Ruin","Dragon Priest"],
  sources:[uesp("Places")],relations:[],details:{associatedContent:"Dragon Priest"},
}));

export const advancedCatalogSeed: CatalogEntry[] = [
  ...dragonPriestLocations,
  ...perkSeed, ...ingredientSeed, ...alchemyPotionSeed, ...serviceSeed, ...achievementSeed,
  ...enchantments, ...crafting, ...powers, ...treasureMaps, ...priests, ...shrines, ...flora, ...civilizations,
];
