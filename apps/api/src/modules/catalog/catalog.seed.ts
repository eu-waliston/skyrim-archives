import type { CatalogEntry, CatalogType } from "@skyrim/shared";

type Row = Omit<CatalogEntry, "type" | "sources" | "status" | "tags" | "relations" | "expansion" | "details"> & {
  details?: CatalogEntry["details"];
  expansion?: CatalogEntry["expansion"];
  tags?: string[];
  relations?: CatalogEntry["relations"];
};

const uesp = (section: string) => ({
  title: "Unofficial Elder Scrolls Pages — Skyrim",
  url: "https://en.uesp.net/wiki/Skyrim:" + section,
});
const make = (type: CatalogType, rows: Row[]): CatalogEntry[] => rows.map((row) => ({
  ...row,
  details: row.details ?? {},
  type,
  expansion: row.expansion ?? "base",
  status: "review" as const,
  tags: row.tags ?? [],
  sources: [uesp(type === "races" ? "Races" : type === "skills" ? "Skills" : type === "locations" ? "Places" : "Skyrim")],
  relations: row.relations ?? [],
}));

const races = make("races", [
  { slug:"altmer", name:"Altmer", namePt:"Altmer (Altos Elfos)", summary:"Povo élfico de Summerset, associado a uma tradição mágica e cultural antiga.", category:"Mer", details:{ skillBonuses:{Illusion:10,Alteration:5,Conjuration:5,Destruction:5,Enchanting:5,Restoration:5}, passive:"Highborn: regeneração acelerada de Magicka por 60 segundos.", power:"Highborn", racialNotes:["Bônus inicial de Magicka: +50."] } },
  { slug:"argonian", name:"Argonian", namePt:"Argoniano", summary:"Povo reptiliano de Black Marsh, adaptado à vida em ambientes alagados.", category:"Povo-fera", details:{ skillBonuses:{Lockpicking:10,Alteration:5,LightArmor:5,Pickpocket:5,Restoration:5,Sneak:5}, passive:"Resistência a doenças e respiração aquática.", power:"Histskin: regeneração rápida de Health por 60 segundos." } },
  { slug:"bosmer", name:"Bosmer", namePt:"Bosmer (Elfos da Floresta)", summary:"Povo élfico de Valenwood, tradicionalmente ligado às florestas e ao arco.", category:"Mer", details:{ skillBonuses:{Archery:10,Alchemy:5,LightArmor:5,Lockpicking:5,Pickpocket:5,Sneak:5}, passive:"Resistência a veneno e doenças.", power:"Command Animal: acalma animais por 60 segundos." } },
  { slug:"breton", name:"Breton", namePt:"Bretão", summary:"Povo humano de High Rock com forte afinidade histórica com magia.", category:"Humano", details:{ skillBonuses:{Conjuration:10,Alchemy:5,Alteration:5,Illusion:5,Restoration:5,Speech:5}, passive:"25% de resistência à magia.", power:"Dragonskin: absorve parte da Magicka de feitiços hostis por 60 segundos." } },
  { slug:"dunmer", name:"Dunmer", namePt:"Dunmer (Elfos Negros)", summary:"Povo élfico de Morrowind, com tradições ancestrais e afinidade com fogo.", category:"Mer", details:{ skillBonuses:{Destruction:10,Alchemy:5,Alteration:5,Illusion:5,LightArmor:5,Sneak:5}, passive:"50% de resistência a fogo.", power:"Ancestor's Wrath: envolve o personagem em chamas por 60 segundos." } },
  { slug:"imperial", name:"Imperial", namePt:"Imperial", summary:"Povo humano de Cyrodiil historicamente ligado ao Império de Tamriel.", category:"Humano", details:{ skillBonuses:{Restoration:10,Block:5,Destruction:5,Enchanting:5,HeavyArmor:5,OneHanded:5}, passive:"Encontra um pouco mais de septims em baús e recipientes.", power:"Voice of the Emperor: acalma pessoas próximas por 60 segundos." } },
  { slug:"khajiit", name:"Khajiit", namePt:"Khajiit", summary:"Povo felino de Elsweyr, conhecido por agilidade, sentidos e diversidade de formas.", category:"Povo-fera", details:{ skillBonuses:{Sneak:10,Alchemy:5,Archery:5,Lockpicking:5,OneHanded:5,Pickpocket:5}, passive:"Garras causam dano desarmado adicional; visão noturna.", power:"Night Eye: visão noturna por 60 segundos, reutilizável." } },
  { slug:"nord", name:"Nord", namePt:"Nórdico", summary:"Povo humano nativo de Skyrim, marcado por tradições guerreiras e resistência ao frio.", category:"Humano", details:{ skillBonuses:{TwoHanded:10,Block:5,LightArmor:5,OneHanded:5,Smithing:5,Speech:5}, passive:"50% de resistência a gelo.", power:"Battle Cry: inimigos próximos fogem por 30 segundos." } },
  { slug:"orsimer", name:"Orsimer", namePt:"Orsimer (Orcs)", summary:"Povo conhecido como Orcs, com culturas próprias e fortalezas espalhadas por Tamriel.", category:"Orc", details:{ skillBonuses:{HeavyArmor:10,Block:5,Enchanting:5,OneHanded:5,Smithing:5,TwoHanded:5}, passive:"Sem resistência elemental racial específica em Skyrim.", power:"Berserker Rage: causa dano dobrado e recebe metade do dano físico por 60 segundos." } },
  { slug:"redguard", name:"Redguard", namePt:"Redguard", summary:"Povo humano de Hammerfell, reconhecido por sua tradição marcial e resistência.", category:"Humano", details:{ skillBonuses:{OneHanded:10,Alteration:5,Archery:5,Block:5,Destruction:5,Smithing:5}, passive:"50% de resistência a veneno.", power:"Adrenaline Rush: regeneração de Stamina acelerada por 60 segundos." } },
]);

const skillRows = [
  ["alchemy","Alchemy","Alquimia","Stealth","Mistura ingredientes para criar poções e venenos.","Poções, venenos e efeitos de ingredientes."],
  ["alteration","Alteration","Alteração","Magic","Manipula propriedades físicas, defesa e utilidade mágica.","Armadura mágica, detecção, paralisia e telecinese."],
  ["archery","Archery","Arquearia","Combat","Combate à distância com arcos e bestas.","Dano à distância, precisão e controle."],
  ["block","Block","Bloqueio","Combat","Reduz dano e controla inimigos com escudos ou armas apropriadas.","Bloqueio, aparo e controle de combate."],
  ["conjuration","Conjuration","Conjuração","Magic","Invoca criaturas e armas e manipula mortos-vivos.","Atronachs, armas vinculadas e necromancia."],
  ["destruction","Destruction","Destruição","Magic","Lança ataques elementais de fogo, gelo e choque.","Dano elemental e controle ofensivo."],
  ["enchanting","Enchanting","Encantamento","Magic","Aplica efeitos mágicos a armas e armaduras.","Encantamentos, cargas e efeitos múltiplos."],
  ["heavy-armor","Heavy Armor","Armadura Pesada","Combat","Aumenta a proteção oferecida por armaduras pesadas.","Mitigação física e mobilidade com armadura pesada."],
  ["illusion","Illusion","Ilusão","Magic","Altera percepção e comportamento de alvos.","Frenesi, calma, medo, invisibilidade e silêncio."],
  ["light-armor","Light Armor","Armadura Leve","Combat","Aprimora proteção leve sem abrir mão de mobilidade.","Defesa, mobilidade e resistência."],
  ["lockpicking","Lockpicking","Arrombamento","Stealth","Facilita abrir fechaduras e cofres.","Arrombamento, durabilidade de gazuas e tesouros."],
  ["one-handed","One-Handed","Armas de Uma Mão","Combat","Especializa o uso de espadas, machados e maças de uma mão.","Dano, ataques e estilos com uma mão."],
  ["pickpocket","Pickpocket","Furto","Stealth","Permite roubar itens e moedas dos bolsos de NPCs.","Capacidade, chance e riscos de furto."],
  ["restoration","Restoration","Restauração","Magic","Cura, protege e afasta mortos-vivos.","Cura, proteção e magia anti-morto-vivo."],
  ["smithing","Smithing","Ferraria","Combat","Forja e aprimora armas e armaduras.","Materiais, melhorias e tipos de equipamento."],
  ["sneak","Sneak","Furtividade","Stealth","Reduz a detecção e habilita ataques furtivos.","Ocultação, passos silenciosos e dano furtivo."],
  ["speech","Speech","Oratória","Stealth","Melhora comércio, persuasão e opções de diálogo.","Preços, persuasão, intimidação e investimento."],
  ["two-handed","Two-Handed","Armas de Duas Mãos","Combat","Especializa o uso de espadões, machados de batalha e martelos.","Dano, alcance e técnicas de armas pesadas."],
] as const;
const skills = make("skills", skillRows.map(([slug,name,namePt,category,summary,focus]) => ({
  slug,name,namePt,category,summary,details:{focus,hasPerkTree:true,baseSkillLevel:15,notes:"A lista completa de vantagens e seus requisitos será consolidada na etapa de curadoria."}
})));

const archetypes = make("archetypes", [
  {slug:"warrior",name:"Warrior",namePt:"Guerreiro",summary:"Combate frontal, armadura e domínio de armas.",category:"Combate",details:{primary:["One-Handed","Two-Handed","Block","Heavy Armor","Smithing"],secondary:["Archery","Speech"],playstyle:"Linha de frente."}},
  {slug:"mage",name:"Mage",namePt:"Mago",summary:"Especialização em escolas de magia e gestão de Magicka.",category:"Magia",details:{primary:["Destruction","Restoration","Alteration","Conjuration","Illusion","Enchanting"],playstyle:"Controle e dano mágico."}},
  {slug:"thief",name:"Thief",namePt:"Ladrão",summary:"Furtividade, mobilidade, infiltração e vantagem econômica.",category:"Furtividade",details:{primary:["Sneak","Lockpicking","Pickpocket","Speech","Light Armor"],secondary:["One-Handed","Archery"]}},
  {slug:"assassin",name:"Assassin",namePt:"Assassino",summary:"Elimina alvos com ataques furtivos, venenos e mobilidade.",category:"Furtividade",details:{primary:["Sneak","One-Handed","Alchemy","Light Armor"],secondary:["Archery","Illusion"]}},
  {slug:"ranger",name:"Ranger",namePt:"Patrulheiro",summary:"Combate à distância, sobrevivência e exploração.",category:"Híbrido",details:{primary:["Archery","Light Armor","Sneak","Alchemy"],secondary:["One-Handed","Smithing"]}},
  {slug:"spellsword",name:"Spellsword",namePt:"Espadachim Arcano",summary:"Combina arma de uma mão com magia defensiva ou ofensiva.",category:"Híbrido",details:{primary:["One-Handed","Destruction","Restoration","Alteration"],secondary:["Enchanting","Light Armor"]}},
  {slug:"battlemage",name:"Battlemage",namePt:"Guerreiro Arcano",summary:"Usa armadura e magia agressiva para dominar confrontos.",category:"Híbrido",details:{primary:["Destruction","Conjuration","Heavy Armor","One-Handed"],secondary:["Enchanting","Smithing"]}},
  {slug:"necromancer",name:"Necromancer",namePt:"Necromante",summary:"Conjuração e manipulação de mortos-vivos.",category:"Magia",details:{primary:["Conjuration","Illusion","Enchanting"],secondary:["Alteration","Sneak"]}},
  {slug:"paladin",name:"Paladin",namePt:"Paladino",summary:"Defesa, restauração e combate disciplinado.",category:"Híbrido",details:{primary:["One-Handed","Block","Heavy Armor","Restoration"],secondary:["Smithing","Enchanting"]}},
]);

const holds = make("holds", [
  {slug:"haafingar",name:"Haafingar",namePt:"Haafingar",summary:"Hold noroeste cuja capital é Solitude, sede do poder imperial na província.",category:"Hold",region:"Skyrim",details:{capital:"Solitude",jarl:"Elisif the Fair"}},
  {slug:"hjaalmarch",name:"Hjaalmarch",namePt:"Hjaalmarch",summary:"Região pantanosa do norte, governada a partir de Morthal.",category:"Hold",region:"Skyrim",details:{capital:"Morthal",jarl:"Idgrod Ravencrone"}},
  {slug:"the-pale",name:"The Pale",namePt:"The Pale",summary:"Hold setentrional de tundra e costa gelada, com capital em Dawnstar.",category:"Hold",region:"Skyrim",details:{capital:"Dawnstar",jarl:"Skald the Elder"}},
  {slug:"winterhold",name:"Winterhold",namePt:"Winterhold",summary:"Região do extremo nordeste, lar do College of Winterhold.",category:"Hold",region:"Skyrim",details:{capital:"Winterhold",jarl:"Korir"}},
  {slug:"eastmarch",name:"Eastmarch",namePt:"Eastmarch",summary:"Hold de fontes termais e tundra vulcânica, governado de Windhelm.",category:"Hold",region:"Skyrim",details:{capital:"Windhelm",jarl:"Ulfric Stormcloak"}},
  {slug:"the-rift",name:"The Rift",namePt:"The Rift",summary:"Região de florestas coloridas e lagos no sudeste, com capital em Riften.",category:"Hold",region:"Skyrim",details:{capital:"Riften",jarl:"Laila Law-Giver"}},
  {slug:"whiterun",name:"Whiterun Hold",namePt:"Whiterun Hold",summary:"Planícies centrais que conectam várias rotas da província.",category:"Hold",region:"Skyrim",details:{capital:"Whiterun",jarl:"Balgruuf the Greater"}},
  {slug:"falkreath",name:"Falkreath Hold",namePt:"Falkreath Hold",summary:"Florestas de pinheiros e lagos na fronteira sul de Skyrim.",category:"Hold",region:"Skyrim",details:{capital:"Falkreath",jarl:"Siddgeir"}},
  {slug:"the-reach",name:"The Reach",namePt:"The Reach",summary:"Território montanhoso e minerador do oeste, com capital em Markarth.",category:"Hold",region:"Skyrim",details:{capital:"Markarth",jarl:"Igmund"}},
]);

const locations = make("locations", [
  {slug:"solitude",name:"Solitude",namePt:"Solidão",summary:"Capital de Haafingar e principal centro imperial de Skyrim.",category:"City",region:"Haafingar",coordinates:{x:22,y:24,system:"schematic"},details:{hold:"Haafingar",capital:true}},
  {slug:"morthal",name:"Morthal",namePt:"Morthal",summary:"Pequena capital de Hjaalmarch, cercada por pântanos.",category:"City",region:"Hjaalmarch",coordinates:{x:38,y:34,system:"schematic"},details:{hold:"Hjaalmarch",capital:true}},
  {slug:"dawnstar",name:"Dawnstar",namePt:"Estrela da Alvorada",summary:"Cidade costeira e capital de The Pale.",category:"City",region:"The Pale",coordinates:{x:57,y:17,system:"schematic"},details:{hold:"The Pale",capital:true}},
  {slug:"winterhold-city",name:"Winterhold",namePt:"Winterhold",summary:"Capital arruinada de Winterhold, próxima ao College of Winterhold.",category:"City",region:"Winterhold",coordinates:{x:78,y:16,system:"schematic"},details:{hold:"Winterhold",capital:true}},
  {slug:"windhelm",name:"Windhelm",namePt:"Windhelm",summary:"Cidade antiga de Eastmarch e centro da rebelião Stormcloak.",category:"City",region:"Eastmarch",coordinates:{x:79,y:34,system:"schematic"},details:{hold:"Eastmarch",capital:true}},
  {slug:"riften",name:"Riften",namePt:"Riften",summary:"Cidade lacustre do sudeste, sede da Thieves Guild.",category:"City",region:"The Rift",coordinates:{x:82,y:75,system:"schematic"},details:{hold:"The Rift",capital:true}},
  {slug:"whiterun-city",name:"Whiterun",namePt:"Whiterun",summary:"Capital central de Whiterun Hold, onde ficam Dragonsreach e Jorrvaskr.",category:"City",region:"Whiterun Hold",coordinates:{x:52,y:49,system:"schematic"},details:{hold:"Whiterun Hold",capital:true}},
  {slug:"falkreath-city",name:"Falkreath",namePt:"Falkreath",summary:"Capital florestal de Falkreath Hold, conhecida por seu cemitério.",category:"City",region:"Falkreath Hold",coordinates:{x:35,y:79,system:"schematic"},details:{hold:"Falkreath Hold",capital:true}},
  {slug:"markarth",name:"Markarth",namePt:"Markarth",summary:"Cidade de pedra construída em ruínas dwemer, capital de The Reach.",category:"City",region:"The Reach",coordinates:{x:13,y:55,system:"schematic"},details:{hold:"The Reach",capital:true}},
  {slug:"riverwood",name:"Riverwood",namePt:"Riverwood",summary:"Vila florestal próxima a Helgen e Whiterun.",category:"Village",region:"Whiterun Hold",coordinates:{x:48,y:64,system:"schematic"}},
  {slug:"rorikstead",name:"Rorikstead",namePt:"Rorikstead",summary:"Vila agrícola nas planícies ocidentais de Whiterun Hold.",category:"Village",region:"Whiterun Hold",coordinates:{x:29,y:47,system:"schematic"}},
  {slug:"ivarstead",name:"Ivarstead",namePt:"Ivarstead",summary:"Vila no sopé do caminho que leva ao High Hrothgar.",category:"Village",region:"The Rift",coordinates:{x:65,y:66,system:"schematic"}},
  {slug:"dragon-bridge",name:"Dragon Bridge",namePt:"Ponte do Dragão",summary:"Assentamento e ponte estratégica em Haafingar.",category:"Village",region:"Haafingar",coordinates:{x:28,y:31,system:"schematic"}},
  {slug:"helgen",name:"Helgen",namePt:"Helgen",summary:"Assentamento destruído no início da história principal.",category:"Settlement",region:"Falkreath Hold",coordinates:{x:43,y:84,system:"schematic"}},
  {slug:"college-of-winterhold",name:"College of Winterhold",namePt:"Colégio de Winterhold",summary:"Instituição de estudos arcanos situada em um penhasco sobre o Mar dos Fantasmas.",category:"College",region:"Winterhold",coordinates:{x:83,y:11,system:"schematic"}},
  {slug:"high-hrothgar",name:"High Hrothgar",namePt:"Alto Hrothgar",summary:"Mosteiro dos Greybeards nas encostas da Garganta do Mundo.",category:"Landmark",region:"The Rift",coordinates:{x:68,y:53,system:"schematic"}},
  {slug:"bleak-falls-barrow",name:"Bleak Falls Barrow",namePt:"Ruína de Bleak Falls",summary:"Ruína nórdica ligada à Dragonstone e às primeiras descobertas da missão principal.",category:"Nordic Ruin",region:"Falkreath Hold",coordinates:{x:42,y:59,system:"schematic"}},
  {slug:"sovngarde",name:"Sovngarde",namePt:"Sovngarde",summary:"Plano espiritual nórdico associado ao pós-vida dos guerreiros honrados.",category:"Realm",region:"Other Realms",details:{mapLayer:"realm"}},
  {slug:"soul-cairn",name:"Soul Cairn",namePt:"Soul Cairn",summary:"Plano de Oblivion ligado às almas aprisionadas e aos Ideal Masters.",category:"Realm",region:"Other Realms",expansion:"dawnguard",details:{mapLayer:"realm"}},
  {slug:"raven-rock",name:"Raven Rock",namePt:"Raven Rock",summary:"Assentamento dunmer em Solstheim, governado por House Redoran.",category:"Town",region:"Solstheim",expansion:"dragonborn",coordinates:{x:75,y:91,system:"schematic"}},
  {slug:"skaal-village",name:"Skaal Village",namePt:"Vila Skaal",summary:"Comunidade dos Skaal no norte de Solstheim.",category:"Village",region:"Solstheim",expansion:"dragonborn",coordinates:{x:88,y:84,system:"schematic"}},
  {slug:"temple-of-miraak",name:"Temple of Miraak",namePt:"Templo de Miraak",summary:"Templo central do culto a Miraak em Solstheim.",category:"Temple",region:"Solstheim",expansion:"dragonborn",coordinates:{x:82,y:89,system:"schematic"}},
  {slug:"forgotten-vale",name:"Forgotten Vale",namePt:"Vale Esquecido",summary:"Vale isolado associado aos Snow Elves e à história de Auriel.",category:"Region",region:"Other Realms",expansion:"dawnguard",details:{mapLayer:"realm"}},
  {slug:"fort-dawnguard",name:"Fort Dawnguard",namePt:"Forte Dawnguard",summary:"Fortaleza que serve de base aos caçadores de vampiros.",category:"Fort",region:"The Rift",expansion:"dawnguard",coordinates:{x:91,y:70,system:"schematic"}},
  {slug:"castle-volkihar",name:"Castle Volkihar",namePt:"Castelo Volkihar",summary:"Fortaleza ancestral dos vampiros liderados por Lord Harkon.",category:"Castle",region:"Haafingar",expansion:"dawnguard",coordinates:{x:8,y:18,system:"schematic"}},
]);

const characters = make("characters", [
  {slug:"dragonborn",name:"The Last Dragonborn",namePt:"O Último Dragonborn",summary:"Protagonista capaz de absorver almas de dragões e usar o Thu'um.",category:"Protagonista",details:{titles:["Dovahkiin"],firstAppearance:"Unbound"}},
  {slug:"alduin",name:"Alduin",namePt:"Alduin",summary:"Dragão conhecido como World-Eater e antagonista central da história principal.",category:"Dragão",details:{titles:["World-Eater","Firstborn of Akatosh"]}},
  {slug:"paarthurnax",name:"Paarthurnax",namePt:"Paarthurnax",summary:"Dragão mestre dos Greybeards que vive na Garganta do Mundo.",category:"Dragão",details:{faction:"Greybeards"}},
  {slug:"delphine",name:"Delphine",namePt:"Delphine",summary:"Uma das últimas integrantes conhecidas dos Blades em Skyrim.",category:"NPC",details:{faction:"Blades"}},
  {slug:"esbern",name:"Esbern",namePt:"Esbern",summary:"Erudito dos Blades que preserva conhecimentos sobre dragões.",category:"NPC",details:{faction:"Blades"}},
  {slug:"ulfric-stormcloak",name:"Ulfric Stormcloak",namePt:"Ulfric Stormcloak",summary:"Jarl de Windhelm e líder da rebelião Stormcloak.",category:"Jarl",region:"Eastmarch"},
  {slug:"general-tullius",name:"General Tullius",namePt:"General Tullius",summary:"Comandante imperial responsável pela campanha militar em Skyrim.",category:"Militar",region:"Solitude"},
  {slug:"balgruuf",name:"Jarl Balgruuf the Greater",namePt:"Jarl Balgruuf, o Grande",summary:"Jarl de Whiterun durante os acontecimentos de Skyrim.",category:"Jarl",region:"Whiterun Hold"},
  {slug:"serana",name:"Serana",namePt:"Serana",summary:"Vampira ancestral central à narrativa de Dawnguard.",category:"NPC",expansion:"dawnguard",details:{faction:"Volkihar"}},
  {slug:"lord-harkon",name:"Lord Harkon",namePt:"Lorde Harkon",summary:"Líder do clã Volkihar e antagonista de Dawnguard.",category:"Antagonista",expansion:"dawnguard"},
  {slug:"miraak",name:"Miraak",namePt:"Miraak",summary:"Primeiro Dragonborn conhecido e antagonista da expansão Dragonborn.",category:"Antagonista",expansion:"dragonborn"},
  {slug:"neloth",name:"Neloth",namePt:"Neloth",summary:"Mago Telvanni que vive em Tel Mithryn, em Solstheim.",category:"Mago",expansion:"dragonborn"},
]);

const factions = make("factions", [
  {slug:"companions",name:"The Companions",namePt:"Os Companions",summary:"Grupo de guerreiros sediado em Jorrvaskr, Whiterun.",category:"Guilda",region:"Whiterun Hold"},
  {slug:"college-of-winterhold-faction",name:"College of Winterhold",namePt:"Colégio de Winterhold",summary:"Instituição dedicada ao estudo e prática de magia.",category:"Instituição",region:"Winterhold"},
  {slug:"thieves-guild",name:"Thieves Guild",namePt:"Guilda dos Ladrões",summary:"Rede criminosa com sede no Ratway, em Riften.",category:"Guilda",region:"The Rift"},
  {slug:"dark-brotherhood",name:"Dark Brotherhood",namePt:"Irmandade Sombria",summary:"Organização clandestina de assassinos ligada ao culto de Sithis.",category:"Ordem"},
  {slug:"blades",name:"The Blades",namePt:"Os Blades",summary:"Ordem histórica de protetores dos imperadores e caçadores de dragões.",category:"Ordem"},
  {slug:"greybeards",name:"The Greybeards",namePt:"Os Greybeards",summary:"Monges que estudam o Thu'um em High Hrothgar.",category:"Ordem",region:"The Rift"},
  {slug:"imperial-legion",name:"Imperial Legion",namePt:"Legião Imperial",summary:"Força militar do Império que combate a rebelião em Skyrim.",category:"Militar"},
  {slug:"stormcloaks",name:"Stormcloaks",namePt:"Stormcloaks",summary:"Movimento rebelde liderado por Ulfric Stormcloak.",category:"Militar"},
  {slug:"dawnguard",name:"Dawnguard",namePt:"Dawnguard",summary:"Ordem de caçadores de vampiros reconstituída em Fort Dawnguard.",category:"Ordem",expansion:"dawnguard"},
  {slug:"volkihar-clan",name:"Volkihar Clan",namePt:"Clã Volkihar",summary:"Clã de vampiros liderado por Lord Harkon.",category:"Clã",expansion:"dawnguard"},
  {slug:"skaal",name:"Skaal",namePt:"Skaal",summary:"Comunidade de Solstheim com tradições religiosas e relação com os All-Maker Stones.",category:"Comunidade",expansion:"dragonborn"},
]);

const quests = make("quests", [
  {slug:"unbound",name:"Unbound",namePt:"Sem Limites",summary:"O Dragonborn escapa da execução em Helgen durante o ataque de Alduin.",category:"Main Quest",region:"Helgen"},
  {slug:"before-the-storm",name:"Before the Storm",namePt:"Antes da Tempestade",summary:"O sobrevivente de Helgen busca ajuda em Riverwood e segue para Whiterun.",category:"Main Quest",region:"Whiterun Hold"},
  {slug:"bleak-falls-barrow-quest",name:"Bleak Falls Barrow",namePt:"Bleak Falls Barrow",summary:"A busca pela Dragonstone conduz o jogador a uma antiga ruína nórdica.",category:"Main Quest",region:"Falkreath Hold"},
  {slug:"dragon-rising",name:"Dragon Rising",namePt:"Ascensão do Dragão",summary:"O ataque a uma torre de vigia revela o retorno dos dragões.",category:"Main Quest",region:"Whiterun Hold"},
  {slug:"the-way-of-the-voice",name:"The Way of the Voice",namePt:"O Caminho da Voz",summary:"O Dragonborn atende ao chamado dos Greybeards em High Hrothgar.",category:"Main Quest",region:"The Rift"},
  {slug:"diplomatic-immunity",name:"Diplomatic Immunity",namePt:"Imunidade Diplomática",summary:"Uma infiltração na embaixada Thalmor busca pistas sobre o retorno dos dragões.",category:"Main Quest",region:"Haafingar"},
  {slug:"elder-knowledge",name:"Elder Knowledge",namePt:"Conhecimento Ancestral",summary:"A busca por um Elder Scroll leva aos conhecimentos dos Dwemer.",category:"Main Quest"},
  {slug:"dragonslayer",name:"Dragonslayer",namePt:"Matador de Dragões",summary:"Confronto final com Alduin em Sovngarde.",category:"Main Quest",region:"Sovngarde"},
  {slug:"take-up-arms",name:"Take Up Arms",namePt:"Erga as Armas",summary:"Primeiro passo na linha de missões dos Companions.",category:"Faction Quest",region:"Whiterun Hold"},
  {slug:"hitting-the-books",name:"Hitting the Books",namePt:"Mergulhando nos Livros",summary:"Missão do College of Winterhold que investiga livros roubados.",category:"Faction Quest",region:"Winterhold"},
  {slug:"loud-and-clear",name:"Loud and Clear",namePt:"Alto e Claro",summary:"Missão inicial de ascensão na Thieves Guild.",category:"Faction Quest",region:"The Rift"},
  {slug:"innocence-lost",name:"Innocence Lost",namePt:"Perda da Inocência",summary:"A investigação de Aventus Aretino introduz a Dark Brotherhood.",category:"Faction Quest",region:"Windhelm"},
  {slug:"joining-the-legion",name:"Joining the Legion",namePt:"Juntando-se à Legião",summary:"O jogador inicia o caminho de recrutamento imperial.",category:"Civil War",region:"Solitude"},
  {slug:"joining-the-stormcloaks",name:"Joining the Stormcloaks",namePt:"Juntando-se aos Stormcloaks",summary:"O jogador inicia o caminho de recrutamento rebelde.",category:"Civil War",region:"Windhelm"},
  {slug:"awakening",name:"Awakening",namePt:"Despertar",summary:"A linha de Dawnguard começa com a investigação de uma cripta.",category:"Dawnguard",expansion:"dawnguard"},
  {slug:"bloodline",name:"Bloodline",namePt:"Linhagem",summary:"Serana apresenta uma escolha sobre o destino do jogador e sua relação com vampiros.",category:"Dawnguard",expansion:"dawnguard"},
  {slug:"lost-to-the-ages",name:"Lost to the Ages",namePt:"Perdido nas Eras",summary:"Uma investigação dwemer opcional ligada à Aetherium Forge.",category:"Side Quest",expansion:"dawnguard"},
  {slug:"a-new-source-of-stalhrim",name:"A New Source of Stalhrim",namePt:"Uma Nova Fonte de Stalhrim",summary:"A comunidade Skaal revela o segredo da forja de Stalhrim.",category:"Dragonborn",expansion:"dragonborn",region:"Solstheim"},
  {slug:"the-temple-of-miraak",name:"The Temple of Miraak",namePt:"O Templo de Miraak",summary:"O Dragonborn investiga a influência de Miraak sobre Solstheim.",category:"Dragonborn",expansion:"dragonborn",region:"Solstheim"},
  {slug:"at-the-summit-of-apocrypha",name:"At the Summit of Apocrypha",namePt:"No Ápice de Apocrypha",summary:"Confronto final com Miraak no reino de Hermaeus Mora.",category:"Dragonborn",expansion:"dragonborn"},
  {slug:"waking-nightmare",name:"Waking Nightmare",namePt:"Pesadelo Desperto",summary:"Uma crise de pesadelos em Dawnstar envolve Vaermina.",category:"Daedric Quest",region:"The Pale"},
  {slug:"the-only-cure",name:"The Only Cure",namePt:"A Única Cura",summary:"Uma missão ligada ao Príncipe Daédrico Peryite.",category:"Daedric Quest"},
  {slug:"a-night-to-remember",name:"A Night to Remember",namePt:"Uma Noite para Lembrar",summary:"Uma aposta com Sanguine termina em uma jornada caótica.",category:"Daedric Quest"},
  {slug:"the-break-of-dawn",name:"The Break of Dawn",namePt:"O Romper da Aurora",summary:"Meridia convoca o jogador para recuperar seu beacon e purificar um templo.",category:"Daedric Quest"},
]);

const books = make("books", [
  {slug:"the-lusty-argonian-maid",name:"The Lusty Argonian Maid",namePt:"A Criada Argoniana Fogosa",summary:"Peça teatral fictícia em volumes, conhecida por seu humor e duplos sentidos.",category:"Literature",details:{author:"Crassius Curio",volumes:["Volume 1","Volume 2"]}},
  {slug:"the-book-of-the-dragonborn",name:"The Book of the Dragonborn",namePt:"O Livro do Dragonborn",summary:"Texto que reúne profecias e referências históricas sobre os Dragonborn.",category:"Lore"},
  {slug:"before-the-ages-of-man",name:"Before the Ages of Man",namePt:"Antes das Eras do Homem",summary:"Tratado histórico sobre eras antigas e acontecimentos de Tamriel.",category:"History"},
  {slug:"the-real-barenziah",name:"The Real Barenziah",namePt:"A Verdadeira Barenziah",summary:"Biografia romanceada sobre a vida da rainha Barenziah.",category:"Biography"},
  {slug:"the-monomyth",name:"The Monomyth",namePt:"O Monomito",summary:"Compilação de narrativas cosmogônicas de diferentes culturas de Tamriel.",category:"Religion"},
  {slug:"the-annotated-anuad",name:"The Annotated Anuad",namePt:"O Anuad Anotado",summary:"Texto cosmológico sobre a criação do mundo segundo uma tradição.",category:"Cosmology"},
  {slug:"the-mystery-of-talara",name:"The Mystery of Talara",namePt:"O Mistério de Talara",summary:"Série literária de ficção em múltiplos volumes.",category:"Literature"},
  {slug:"a-game-at-dinner",name:"A Game at Dinner",namePt:"Um Jogo no Jantar",summary:"Livro de habilidade associado à Alquimia; a primeira leitura concede progresso na habilidade.",category:"Skill Book",details:{skill:"Alchemy"}},
  {slug:"the-black-arrow-volume-2",name:"The Black Arrow, v2",namePt:"A Flecha Negra, vol. 2",summary:"Livro de habilidade associado à Arquearia.",category:"Skill Book",details:{skill:"Archery"}},
  {slug:"the-doors-of-oblivion",name:"The Doors of Oblivion",namePt:"As Portas de Oblivion",summary:"Tratado sobre Oblivion, planos daédricos e entidades extraplanares.",category:"Daedric Lore"},
  {slug:"elder-scrolls-book",name:"Elder Scrolls",namePt:"Pergaminhos Anciões",summary:"Artefatos textuais proféticos cuja leitura pode afetar a percepção e o destino.",category:"Artifact Text"},
]);

const creatures = make("creatures", [
  {slug:"dragon",name:"Dragon",namePt:"Dragão",summary:"Criatura alada e inteligente ligada ao poder do Thu'um.",category:"Dragon"},
  {slug:"draugr",name:"Draugr",namePt:"Draugr",summary:"Morto-vivo nórdico encontrado em tumbas e ruínas antigas.",category:"Undead"},
  {slug:"falmer",name:"Falmer",namePt:"Falmer",summary:"Povo subterrâneo hostil, descendente dos Snow Elves segundo a história apresentada no jogo.",category:"Mer"},
  {slug:"frost-troll",name:"Frost Troll",namePt:"Troll do Gelo",summary:"Criatura resistente que habita regiões frias e montanhosas.",category:"Beast"},
  {slug:"giant",name:"Giant",namePt:"Gigante",summary:"Ser humanoide enorme que costuma pastorear mamutes.",category:"Humanoid"},
  {slug:"mammoth",name:"Mammoth",namePt:"Mamute",summary:"Grande herbívoro que vive em rebanhos protegidos por gigantes.",category:"Beast"},
  {slug:"dwemer-centurion",name:"Dwarven Centurion",namePt:"Centurião Dwemer",summary:"Autômato dwemer pesado construído para proteger ruínas e instalações.",category:"Construct"},
  {slug:"sabre-cat",name:"Sabre Cat",namePt:"Dente-de-Sabre",summary:"Predador felino encontrado em áreas selvagens de Skyrim.",category:"Beast"},
  {slug:"hagraven",name:"Hagraven",namePt:"Hagraven",summary:"Criatura mágica hostil associada a covens e rituais.",category:"Witch"},
  {slug:"spriggan",name:"Spriggan",namePt:"Spriggan",summary:"Guardião vegetal mágico ligado à natureza.",category:"Nature Spirit"},
  {slug:"lurker",name:"Lurker",namePt:"Lurker",summary:"Criatura de Apocrypha que serve a Hermaeus Mora.",category:"Daedra",expansion:"dragonborn"},
  {slug:"seeker",name:"Seeker",namePt:"Seeker",summary:"Entidade de Apocrypha associada ao conhecimento proibido.",category:"Daedra",expansion:"dragonborn"},
  {slug:"death-hound",name:"Death Hound",namePt:"Cão da Morte",summary:"Criatura vampírica encontrada em contextos ligados ao clã Volkihar.",category:"Undead",expansion:"dawnguard"},
  {slug:"chaurus",name:"Chaurus",namePt:"Chaurus",summary:"Inseto subterrâneo perigoso encontrado em habitats Falmer.",category:"Insect"},
]);

const items = make("items", [
  {slug:"daedric-armor",name:"Daedric Armor",namePt:"Armadura Daédrica",summary:"Conjunto de armadura pesada de alto nível, associado a materiais daédricos.",category:"Armor",details:{weightClass:"Heavy"}},
  {slug:"dragonbone-bow",name:"Dragonbone Bow",namePt:"Arco de Osso de Dragão",summary:"Arco poderoso fabricado com ossos de dragão.",category:"Weapon",expansion:"dawnguard"},
  {slug:"chillrend",name:"Chillrend",namePt:"Chillrend",summary:"Espada única associada à Thieves Guild e a efeitos de gelo.",category:"Unique Weapon"},
  {slug:"mehrunes-razor",name:"Mehrunes' Razor",namePt:"Navalha de Mehrunes",summary:"Artefato Daédrico com chance de causar morte instantânea.",category:"Daedric Artifact"},
  {slug:"dawnbreaker",name:"Dawnbreaker",namePt:"Dawnbreaker",summary:"Espada de Meridia especialmente eficaz contra mortos-vivos.",category:"Daedric Artifact"},
  {slug:"wabbajack",name:"Wabbajack",namePt:"Wabbajack",summary:"Cajado de Sheogorath com efeitos imprevisíveis.",category:"Daedric Artifact"},
  {slug:"ebony-blade",name:"Ebony Blade",namePt:"Lâmina de Ébano",summary:"Artefato associado a Mephala, fortalecido por relações de confiança rompidas.",category:"Daedric Artifact"},
  {slug:"krosis-mask",name:"Krosis",namePt:"Krosis",summary:"Máscara de Dragon Priest encontrada em Shearpoint.",category:"Dragon Priest Mask"},
  {slug:"auriels-bow",name:"Auriel's Bow",namePt:"Arco de Auriel",summary:"Relíquia ligada a Auriel e central à narrativa de Dawnguard.",category:"Unique Weapon",expansion:"dawnguard"},
  {slug:"spellbreaker",name:"Spellbreaker",namePt:"Spellbreaker",summary:"Escudo Daédrico de Peryite capaz de formar uma proteção contra magia.",category:"Daedric Artifact"},
  {slug:"stalhrim-sword",name:"Stalhrim Sword",namePt:"Espada de Stalhrim",summary:"Arma fabricada com o material mágico encontrado em Solstheim.",category:"Weapon",expansion:"dragonborn"},
  {slug:"black-book-waking-dreams",name:"Black Book: Waking Dreams",namePt:"Livro Negro: Sonhos Despertos",summary:"Livro Negro que permite acessar Apocrypha e oferece poderes especiais.",category:"Black Book",expansion:"dragonborn"},
]);

const spells = make("spells", [
  {slug:"flames",name:"Flames",namePt:"Chamas",summary:"Feitiço básico de Destruction que projeta fogo contínuo.",category:"Destruction",details:{school:"Destruction",element:"Fire",tier:"Novice"}},
  {slug:"firebolt",name:"Firebolt",namePt:"Raio de Fogo",summary:"Projétil de fogo que causa dano elemental.",category:"Destruction",details:{school:"Destruction",element:"Fire",tier:"Apprentice"}},
  {slug:"frostbite",name:"Frostbite",namePt:"Queimadura de Gelo",summary:"Feitiço contínuo de gelo que afeta Health e Stamina.",category:"Destruction",details:{school:"Destruction",element:"Frost",tier:"Novice"}},
  {slug:"healing",name:"Healing",namePt:"Cura",summary:"Restaura Health do próprio conjurador.",category:"Restoration",details:{school:"Restoration",tier:"Novice"}},
  {slug:"oakflesh",name:"Oakflesh",namePt:"Pele de Carvalho",summary:"Aumenta a armadura do conjurador temporariamente.",category:"Alteration",details:{school:"Alteration",tier:"Novice"}},
  {slug:"soul-trap",name:"Soul Trap",namePt:"Aprisionar Alma",summary:"Marca um alvo para preencher uma soul gem se ele morrer dentro da duração.",category:"Conjuration",details:{school:"Conjuration",tier:"Novice"}},
  {slug:"bound-sword",name:"Bound Sword",namePt:"Espada Vinculada",summary:"Invoca uma espada mágica temporária.",category:"Conjuration",details:{school:"Conjuration",tier:"Novice"}},
  {slug:"muffle",name:"Muffle",namePt:"Abafar",summary:"Reduz o ruído dos passos do conjurador.",category:"Illusion",details:{school:"Illusion",tier:"Apprentice"}},
  {slug:"invisibility",name:"Invisibility",namePt:"Invisibilidade",summary:"Torna o conjurador invisível até realizar uma ação que encerre o efeito.",category:"Illusion",details:{school:"Illusion",tier:"Expert"}},
  {slug:"detect-life",name:"Detect Life",namePt:"Detectar Vida",summary:"Revela a presença de seres vivos próximos através de paredes.",category:"Alteration",details:{school:"Alteration",tier:"Adept"}},
  {slug:"conjure-familiar",name:"Conjure Familiar",namePt:"Invocar Familiar",summary:"Invoca um espírito animal para lutar ao lado do conjurador.",category:"Conjuration",details:{school:"Conjuration",tier:"Novice"}},
  {slug:"fast-healing",name:"Fast Healing",namePt:"Cura Rápida",summary:"Restaura uma quantidade significativa de Health.",category:"Restoration",details:{school:"Restoration",tier:"Adept"}},
]);

const shouts = make("shouts", [
  {slug:"unrelenting-force",name:"Unrelenting Force",namePt:"Força Implacável",summary:"Empurra inimigos com uma onda de força.",category:"Thu'um",details:{words:["Fus","Ro","Dah"]}},
  {slug:"whirlwind-sprint",name:"Whirlwind Sprint",namePt:"Corrida Furacão",summary:"Impulsiona o Dragonborn rapidamente para frente.",category:"Thu'um",details:{words:["Wuld","Nah","Kest"]}},
  {slug:"fire-breath",name:"Fire Breath",namePt:"Sopro de Fogo",summary:"Libera uma rajada flamejante.",category:"Thu'um",details:{words:["Yol","Toor","Shul"]}},
  {slug:"become-ethereal",name:"Become Ethereal",namePt:"Tornar-se Etéreo",summary:"Torna o Dragonborn temporariamente imune a dano, sem atacar.",category:"Thu'um",details:{words:["Feim","Zii","Gron"]}},
  {slug:"dragonrend",name:"Dragonrend",namePt:"Dilacerar Dragão",summary:"Força dragões a pousar e compreender a mortalidade.",category:"Thu'um",details:{words:["Joor","Zah","Frul"]}},
  {slug:"aura-whisper",name:"Aura Whisper",namePt:"Sussurro de Aura",summary:"Revela seres vivos e mortos próximos.",category:"Thu'um",details:{words:["Laas","Yah","Nir"]}},
]);

const deities = make("deities", [
  {slug:"akatosh",name:"Akatosh",namePt:"Akatosh",summary:"Divindade associada ao tempo e à ordem dos dragões; central a várias tradições imperiais.",category:"Aedra"},
  {slug:"arkay",name:"Arkay",namePt:"Arkay",summary:"Divindade associada ao ciclo de vida e morte.",category:"Divine"},
  {slug:"dibella",name:"Dibella",namePt:"Dibella",summary:"Divindade associada à beleza, arte e amor.",category:"Divine"},
  {slug:"julianos",name:"Julianos",namePt:"Julianos",summary:"Divindade associada à sabedoria, lógica e conhecimento.",category:"Divine"},
  {slug:"kynareth",name:"Kynareth",namePt:"Kynareth",summary:"Divindade associada ao céu, vento e natureza.",category:"Divine"},
  {slug:"mara",name:"Mara",namePt:"Mara",summary:"Divindade associada ao amor, compaixão e família.",category:"Divine"},
  {slug:"stendarr",name:"Stendarr",namePt:"Stendarr",summary:"Divindade associada à misericórdia, justiça e proteção.",category:"Divine"},
  {slug:"talos",name:"Talos",namePt:"Talos",summary:"Figura divina controversa cuja adoração é central a tensões políticas em Skyrim.",category:"Divine"},
  {slug:"zenithar",name:"Zenithar",namePt:"Zenithar",summary:"Divindade associada ao trabalho, comércio e prosperidade.",category:"Divine"},
  {slug:"azura",name:"Azura",namePt:"Azura",summary:"Príncipe Daédrico associado ao crepúsculo, amanhecer e destino.",category:"Daedric Prince"},
  {slug:"hermaeus-mora-deity",name:"Hermaeus Mora",namePt:"Hermaeus Mora",summary:"Príncipe Daédrico do conhecimento proibido, memória e destino.",category:"Daedric Prince"},
  {slug:"mehrunes-dagon",name:"Mehrunes Dagon",namePt:"Mehrunes Dagon",summary:"Príncipe Daédrico associado à destruição, mudança e revolução.",category:"Daedric Prince"},
  {slug:"nocturnal",name:"Nocturnal",namePt:"Nocturnal",summary:"Príncipe Daédrico ligado à noite, sombras e sorte.",category:"Daedric Prince"},
  {slug:"sheogorath",name:"Sheogorath",namePt:"Sheogorath",summary:"Príncipe Daédrico da loucura e da imprevisibilidade.",category:"Daedric Prince"},
  {slug:"sithis",name:"Sithis",namePt:"Sithis",summary:"Entidade primordial reverenciada pela Dark Brotherhood.",category:"Primordial"},
]);

const lore = make("lore", [
  {slug:"creation-of-nirn",name:"Creation of Nirn",namePt:"Criação de Nirn",summary:"Conjunto de tradições sobre a formação do mundo mortal e os papéis dos espíritos primordiais.",category:"Cosmology",details:{era:"Mythic"}},
  {slug:"dragon-cult",name:"Dragon Cult",namePt:"Culto dos Dragões",summary:"Estrutura religiosa e política antiga que colocou dragões e seus sacerdotes no poder.",category:"History",details:{era:"Merethic"}},
  {slug:"ysgramor-and-companions",name:"Ysgramor and the Companions",namePt:"Ysgramor e os Companions",summary:"Tradições nórdicas sobre a chegada de Ysgramor e a formação dos Companions.",category:"History",details:{era:"Merethic"}},
  {slug:"dragon-war",name:"Dragon War",namePt:"Guerra dos Dragões",summary:"Revolta antiga contra o domínio dos dragões e seus sacerdotes.",category:"History",details:{era:"Merethic"}},
  {slug:"great-collapse",name:"Great Collapse",namePt:"Grande Colapso",summary:"Desastre que destruiu grande parte da antiga cidade de Winterhold.",category:"History",details:{era:"Fourth"}},
  {slug:"oblivion-crisis",name:"Oblivion Crisis",namePt:"Crise de Oblivion",summary:"Crise planar que marcou o fim da Terceira Era e transformou Tamriel.",category:"History",details:{era:"Third"}},
  {slug:"great-war",name:"Great War",namePt:"Grande Guerra",summary:"Conflito entre o Império e o Aldmeri Dominion que antecede os eventos de Skyrim.",category:"History",details:{era:"Fourth"}},
  {slug:"civil-war-skyrim",name:"Skyrim Civil War",namePt:"Guerra Civil de Skyrim",summary:"Conflito entre a Legião Imperial e os Stormcloaks durante a Quarta Era.",category:"History",details:{era:"Fourth"}},
]);

const artifacts = make("artifacts", [
  {slug:"oghma-infinium",name:"Oghma Infinium",namePt:"Oghma Infinium",summary:"Tomo Daédrico de Hermaeus Mora que concede conhecimento e aprimoramentos.",category:"Daedric Artifact"},
  {slug:"azuras-star",name:"Azura's Star",namePt:"Estrela de Azura",summary:"Soul gem reutilizável ligada a Azura e a uma escolha de destino.",category:"Daedric Artifact"},
  {slug:"skeleton-key",name:"Skeleton Key",namePt:"Chave Mestra",summary:"Chave Daédrica de Nocturnal que não quebra como uma gazua comum.",category:"Daedric Artifact"},
  {slug:"masque-of-clavicus-vile",name:"Masque of Clavicus Vile",namePt:"Máscara de Clavicus Vile",summary:"Artefato que melhora relações comerciais e sociais.",category:"Daedric Artifact"},
  {slug:"volendrung",name:"Volendrung",namePt:"Volendrung",summary:"Martelo Daédrico associado a Malacath.",category:"Daedric Artifact"},
  {slug:"ring-of-hircine",name:"Ring of Hircine",namePt:"Anel de Hircine",summary:"Artefato associado à licantropia e à caça.",category:"Daedric Artifact"},
]);

const collectibles = make("collectibles", [
  {slug:"stones-of-barenziah",name:"Stones of Barenziah",namePt:"Pedras de Barenziah",summary:"Conjunto de 24 pedras espalhadas por Skyrim, associado a uma recompensa de coleção.",category:"Collection",details:{targetCount:24}},
  {slug:"dragon-priest-masks",name:"Dragon Priest Masks",namePt:"Máscaras dos Dragon Priests",summary:"Máscaras especiais obtidas de sacerdotes dragões e relacionadas a locais antigos.",category:"Collection",details:{targetCount:14}},
  {slug:"standing-stones",name:"Standing Stones",namePt:"Pedras Guardiãs",summary:"Monumentos que concedem bênçãos especiais ao personagem.",category:"Collection",details:{targetCount:13}},
  {slug:"word-walls",name:"Word Walls",namePt:"Muros de Palavras",summary:"Locais onde o Dragonborn aprende palavras de poder para os Shouts.",category:"Collection",details:{targetCount:57}},
  {slug:"black-books",name:"Black Books",namePt:"Livros Negros",summary:"Livros de Hermaeus Mora que permitem acessar Apocrypha.",category:"Collection",expansion:"dragonborn",details:{targetCount:7}},
]);

export const catalogSeed: CatalogEntry[] = [
  ...races, ...skills, ...archetypes, ...holds, ...locations, ...characters,
  ...factions, ...quests, ...books, ...creatures, ...items, ...spells,
  ...shouts, ...deities, ...lore, ...artifacts, ...collectibles,
];
