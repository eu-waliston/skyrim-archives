import type { CatalogEntry } from "@skyrim/shared";
import { catalogSeed } from "./catalog.seed.js";
import { hearthfireSeed } from "./catalog.expansions.js";

const relationMap: Record<string, CatalogEntry["relations"]> = {
  "locations:whiterun-city": [{type:"holds",slug:"whiterun"},{type:"factions",slug:"companions"}],
  "locations:solitude": [{type:"holds",slug:"haafingar"},{type:"factions",slug:"imperial-legion"}],
  "locations:windhelm": [{type:"holds",slug:"eastmarch"},{type:"factions",slug:"stormcloaks"}],
  "locations:riften": [{type:"holds",slug:"the-rift"},{type:"factions",slug:"thieves-guild"}],
  "locations:college-of-winterhold": [{type:"factions",slug:"college-of-winterhold-faction"}],
  "locations:fort-dawnguard": [{type:"factions",slug:"dawnguard"},{type:"quests",slug:"awakening"}],
  "locations:castle-volkihar": [{type:"factions",slug:"volkihar-clan"},{type:"characters",slug:"serana"}],
  "locations:temple-of-miraak": [{type:"characters",slug:"miraak"},{type:"quests",slug:"the-temple-of-miraak"}],
  "characters:dragonborn": [{type:"quests",slug:"unbound"},{type:"characters",slug:"alduin"},{type:"shouts",slug:"unrelenting-force"}],
  "characters:alduin": [{type:"quests",slug:"dragonslayer"},{type:"lore",slug:"dragon-war"}],
  "characters:serana": [{type:"factions",slug:"volkihar-clan"},{type:"quests",slug:"awakening"},{type:"locations",slug:"castle-volkihar"}],
  "characters:miraak": [{type:"quests",slug:"at-the-summit-of-apocrypha"},{type:"deities",slug:"hermaeus-mora-deity"}],
  "factions:companions": [{type:"locations",slug:"whiterun-city"},{type:"quests",slug:"take-up-arms"}],
  "factions:thieves-guild": [{type:"locations",slug:"riften"}],
  "factions:dawnguard": [{type:"locations",slug:"fort-dawnguard"},{type:"characters",slug:"serana"}],
  "factions:stormcloaks": [{type:"characters",slug:"ulfric-stormcloak"},{type:"quests",slug:"joining-the-stormcloaks"}],
  "factions:imperial-legion": [{type:"characters",slug:"general-tullius"},{type:"quests",slug:"joining-the-legion"}],
  "quests:unbound": [{type:"locations",slug:"helgen"},{type:"characters",slug:"dragonborn"},{type:"characters",slug:"alduin"}],
  "quests:take-up-arms": [{type:"factions",slug:"companions"},{type:"locations",slug:"whiterun-city"}],
  "quests:awakening": [{type:"factions",slug:"dawnguard"},{type:"characters",slug:"serana"}],
  "quests:the-temple-of-miraak": [{type:"locations",slug:"temple-of-miraak"},{type:"characters",slug:"miraak"}],
  "books:the-monomyth": [{type:"lore",slug:"creation-of-nirn"}],
  "books:the-book-of-the-dragonborn": [{type:"characters",slug:"dragonborn"},{type:"lore",slug:"dragon-war"}],
  "items:auriels-bow": [{type:"characters",slug:"serana"},{type:"factions",slug:"dawnguard"}],
  "items:black-book-waking-dreams": [{type:"deities",slug:"hermaeus-mora-deity"},{type:"characters",slug:"miraak"}],
  "artifacts:oghma-infinium": [{type:"deities",slug:"hermaeus-mora-deity"}],
  "collectibles:black-books": [{type:"deities",slug:"hermaeus-mora-deity"},{type:"locations",slug:"temple-of-miraak"}],
};

export const curatedCatalogSeed: CatalogEntry[] = [...catalogSeed, ...hearthfireSeed].map((entry) => ({
  ...entry,
  relations: [...(entry.relations ?? []), ...(relationMap[entry.type + ":" + entry.slug] ?? [])],
}));
