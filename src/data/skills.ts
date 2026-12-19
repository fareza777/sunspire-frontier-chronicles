import {
  ArtisanRecipeDef,
  CartographyChartDef,
  CombatAreaDef,
  ExpeditionRegionDef,
  FiremakingLogDef,
  FishingLocationDef,
  MasteryTaskDef,
  MiningNodeDef,
  QuestDef,
  ShopItemDef,
  SkillId,
  SkillMeta,
  TradingDistrictDef,
  WoodcuttingTreeDef
} from '../types/game';

export const SKILL_ORDER: SkillId[] = [
  'combat',
  'mining',
  'woodcutting',
  'fishing',
  'smithing',
  'fletching',
  'cooking',
  'firemaking',
  'cartography',
  'expedition',
  'trading',
  'crafting',
  'herbalism'
];

export const SKILLS: Record<SkillId, SkillMeta> = {
  combat: {
    id: 'combat', name: 'Combat', shortName: 'CMB', category: 'combat',
    ringColor: '#d4483b', accentColor: '#e05a4d', icon: 'swords',
    description: 'Engage frontier constructs and armored raiders using stances, loadouts, and tactics.',
    guideText: 'Equip weapons and armor from your Bank, select your Attack Stance (Stab, Slash, or Block), and keep cooked rations ready in your Food slot. Higher Combat Level increases your maximum HP, Accuracy, and Evasion ratings.'
  },
  mining: {
    id: 'mining', name: 'Mining', shortName: 'MIN', category: 'gathering',
    ringColor: '#4c93b8', accentColor: '#3b82a6', icon: 'pickaxe',
    description: 'Quarry canyon sandstone, metallic ore veins, and rare desert gemstones.',
    guideText: 'Every swing damages the vein while granting XP and a chance at On-Hit gems. Breaking a vein yields a guaranteed ore burst before the vein rapidly reforms.'
  },
  woodcutting: {
    id: 'woodcutting', name: 'Woodcutting', shortName: 'WDC', category: 'gathering',
    ringColor: '#3e9960', accentColor: '#2f824e', icon: 'axe',
    description: 'Harvest oasis palm, fragrant cedar, cypress, and mountain ironwood.',
    guideText: 'Fell highland and oasis timber to supply Fletching, Firemaking, and Crafting. Higher tiers take longer per cut but yield significantly more XP and Bank Value.'
  },
  fishing: {
    id: 'fishing', name: 'Fishing', shortName: 'FSH', category: 'gathering',
    ringColor: '#2b9eb3', accentColor: '#228799', icon: 'anchor',
    description: 'Cast lines into Sunspire harbors and turquoise reefs for fish and sunken relics.',
    guideText: 'Choose a coastal location and specific reef spot. Equip Aromatic Reef Bait to trim catch intervals, or pick a Priority Catch to focus your nets on your desired fish.'
  },
  smithing: {
    id: 'smithing', name: 'Smithing', shortName: 'SMT', category: 'artisan',
    ringColor: '#d97736', accentColor: '#c46325', icon: 'hammer',
    description: 'Smelt ingots and forge scimitars, shields, armor, and arrowheads.',
    guideText: 'Smelt raw ores into ingots first, then forge weapons and armor tiers. Advanced alloys such as Damascus and Cobalt require unlocking Major Routes in Cartography.'
  },
  fletching: {
    id: 'fletching', name: 'Fletching', shortName: 'FLT', category: 'artisan',
    ringColor: '#569c5b', accentColor: '#408245', icon: 'target',
    description: 'Carve recurve bows, composite warbows, and precision arrows.',
    guideText: 'Combine seasoned timber with Woven Bowstrings to shape ranged weaponry, or pair ingots with Vane Fletching for battle-ready arrows.'
  },
  cooking: {
    id: 'cooking', name: 'Cooking', shortName: 'COK', category: 'artisan',
    ringColor: '#d98a36', accentColor: '#bd7224', icon: 'flame-pot',
    description: 'Prepare spiced harbor platters and travel bread that heal HP in battle.',
    guideText: 'Roast raw catches over the guild hearth. Cooked rations automatically appear in your Combat and Trading food slots for instant recovery.'
  },
  firemaking: {
    id: 'firemaking', name: 'Firemaking', shortName: 'FMK', category: 'artisan',
    ringColor: '#e05d2d', accentColor: '#c7481c', icon: 'flame',
    description: 'Fuel guild kilns for charcoal and unlock permanent global warmth XP bonuses.',
    guideText: 'Burning logs produces Kiln Charcoal and steadily raises your Hearth Warmth mastery, granting bonus global XP across every skill.'
  },
  cartography: {
    id: 'cartography', name: 'Cartography', shortName: 'CRT', category: 'frontier',
    ringColor: '#5b72d6', accentColor: '#455bc2', icon: 'compass',
    description: 'Chart coastal trade routes and astrolabe bearings to unlock global buffs and rare tiers.',
    guideText: 'Study route charts to earn Knowledge. Spend Knowledge on Minor Nodes for steady passive buffs; every 3 Minor Nodes unlocks a Major Node that opens high-tier Smithing & Expedition frontiers.'
  },
  expedition: {
    id: 'expedition', name: 'Expedition', shortName: 'EXP', category: 'frontier',
    ringColor: '#b57b3d', accentColor: '#996228', icon: 'book-open',
    description: 'Survey, track, and harvest rare saffron, truffles, and resin across desert biomes.',
    guideText: 'Each Expedition follows a 3-stage field cycle: Surveying -> Tracking -> Harvesting. Craft Woven Harvest Satchels to maximize harvest yield and success rate.'
  },
  trading: {
    id: 'trading', name: 'Trading', shortName: 'TRD', category: 'frontier',
    ringColor: '#d4a02b', accentColor: '#b3831b', icon: 'coins',
    description: 'Negotiate with bazaar merchants, stalls, and caravan ventures for gold and rare goods.',
    guideText: 'Manage your Stamina/HP while striking deals across Sunspire districts. Failed negotiations tire your Stamina — eat rations to stay sharp and raise your Trading level for 100% success.'
  },
  crafting: {
    id: 'crafting', name: 'Crafting', shortName: 'CRF', category: 'artisan',
    ringColor: '#a66b8c', accentColor: '#8c5373', icon: 'scissors',
    description: 'Tailor satchels, cloaks, bowstrings, and gemstone-inlaid guild rings.',
    guideText: 'Crafting bridges every gathering skill — weave bowstrings for Fletching, stitch satchels for Expedition, and set mined gemstones into permanent combat jewelry.'
  },
  herbalism: {
    id: 'herbalism', name: 'Herbalism', shortName: 'HRB', category: 'artisan',
    ringColor: '#3aa884', accentColor: '#288a6a', icon: 'flask',
    description: 'Distill oasis mint, saffron, and myrrh into restorative Toolbelt tonics.',
    guideText: 'Brew natural botanical tonics from Expedition herbs and equip them in your Toolbelt to boost XP gain, action speed, or combat damage.'
  }
};

// === MINING NODES (Melvor Idle 2 dual-bar design) ===
export const MINING_NODES: MiningNodeDef[] = [
  {
    id: 'sandstone_vein', name: 'Sandstone', type: 'mineral', levelReq: 1,
    intervalMs: 1500, maxHp: 5, xpPerHit: 4, xpPerBreak: 12,
    onHitItemId: 'sandstone', onHitChance: 0.35, onBreakItemId: 'sandstone', onBreakQty: 2,
    rockColors: ['#c9a66b', '#e6c88e', '#7a5d34']
  },
  {
    id: 'clay_vein', name: 'Ochre Clay', type: 'mineral', levelReq: 1,
    intervalMs: 1500, maxHp: 6, xpPerHit: 5, xpPerBreak: 15,
    onHitItemId: 'ochre_clay', onHitChance: 0.4, onBreakItemId: 'ochre_clay', onBreakQty: 2,
    rockColors: ['#bd6c42', '#e08d63', '#6e371b']
  },
  {
    id: 'copper_vein', name: 'Copper Ore', type: 'ore', levelReq: 1,
    intervalMs: 1500, maxHp: 7, xpPerHit: 7, xpPerBreak: 20,
    onHitItemId: 'amber_gem', onHitChance: 0.04, onBreakItemId: 'copper_ore', onBreakQty: 2,
    rockColors: ['#57524d', '#e07b38', '#ffaa6b']
  },
  {
    id: 'tin_vein', name: 'Tin Ore', type: 'ore', levelReq: 1,
    intervalMs: 1500, maxHp: 7, xpPerHit: 7, xpPerBreak: 20,
    onHitItemId: 'amber_gem', onHitChance: 0.04, onBreakItemId: 'tin_ore', onBreakQty: 2,
    rockColors: ['#595e66', '#b8c3cf', '#e6eef7']
  },
  {
    id: 'iron_vein', name: 'Iron Ore', type: 'ore', levelReq: 10,
    intervalMs: 1650, maxHp: 9, xpPerHit: 12, xpPerBreak: 38,
    onHitItemId: 'amber_gem', onHitChance: 0.06, onBreakItemId: 'iron_ore', onBreakQty: 2,
    rockColors: ['#4d4642', '#b8885c', '#e6b88a']
  },
  {
    id: 'coal_vein', name: 'Basalt Coal', type: 'mineral', levelReq: 18,
    intervalMs: 1800, maxHp: 10, xpPerHit: 16, xpPerBreak: 52,
    onHitItemId: 'turquoise_gem', onHitChance: 0.05, onBreakItemId: 'coal_ore', onBreakQty: 2,
    rockColors: ['#2e3138', '#4e5461', '#858f9e']
  },
  {
    id: 'silver_vein', name: 'Silver Ore', type: 'ore', levelReq: 25,
    intervalMs: 1950, maxHp: 11, xpPerHit: 22, xpPerBreak: 74,
    onHitItemId: 'turquoise_gem', onHitChance: 0.08, onBreakItemId: 'silver_ore', onBreakQty: 2,
    rockColors: ['#485059', '#d2dce6', '#ffffff']
  },
  {
    id: 'amber_vein', name: 'Amber Seam', type: 'gem', levelReq: 32,
    intervalMs: 2100, maxHp: 12, xpPerHit: 31, xpPerBreak: 98,
    onHitItemId: 'amber_gem', onHitChance: 0.14, onBreakItemId: 'amber_gem', onBreakQty: 1,
    rockColors: ['#5c4734', '#f59f27', '#ffd36e']
  },
  {
    id: 'gold_vein', name: 'Sun-Gold Vein', type: 'ore', levelReq: 40,
    intervalMs: 2250, maxHp: 14, xpPerHit: 40, xpPerBreak: 132,
    onHitItemId: 'turquoise_gem', onHitChance: 0.1, onBreakItemId: 'gold_ore', onBreakQty: 2,
    rockColors: ['#574b38', '#f2bd35', '#ffe885']
  },
  {
    id: 'damascus_vein', name: 'Wootz Vein', type: 'ore', levelReq: 52,
    intervalMs: 2450, maxHp: 16, xpPerHit: 58, xpPerBreak: 190,
    onHitItemId: 'lapis_gem', onHitChance: 0.08, onBreakItemId: 'damascus_ore', onBreakQty: 2,
    rockColors: ['#344a4a', '#42bfb5', '#96fff6']
  },
  {
    id: 'cobalt_vein', name: 'Star-Cobalt Vein', type: 'ore', levelReq: 68,
    intervalMs: 2700, maxHp: 18, xpPerHit: 86, xpPerBreak: 280,
    onHitItemId: 'lapis_gem', onHitChance: 0.12, onBreakItemId: 'cobalt_ore', onBreakQty: 2,
    rockColors: ['#2a354d', '#4084eb', '#9cc6ff']
  },
  {
    id: 'lapis_vein', name: 'Lapis Crystal', type: 'gem', levelReq: 58,
    intervalMs: 2600, maxHp: 15, xpPerHit: 54, xpPerBreak: 175,
    onHitItemId: 'lapis_gem', onHitChance: 0.12, onBreakItemId: 'lapis_gem', onBreakQty: 1,
    rockColors: ['#262d47', '#2f65e3', '#8cb5ff']
  },
  {
    id: 'emerald_vein', name: 'Emerald Seam', type: 'gem', levelReq: 46,
    intervalMs: 2400, maxHp: 13, xpPerHit: 38, xpPerBreak: 120,
    onHitItemId: 'emerald_gem', onHitChance: 0.12, onBreakItemId: 'emerald_gem', onBreakQty: 1,
    rockColors: ['#223d30', '#24c76e', '#94ffc4']
  },
  {
    id: 'obsidian_vein', name: 'Obsidian Rift', type: 'ore', levelReq: 76,
    intervalMs: 3100, maxHp: 20, xpPerHit: 95, xpPerBreak: 310,
    onHitItemId: 'ruby_gem', onHitChance: 0.1, onBreakItemId: 'obsidian_ore', onBreakQty: 2,
    rockColors: ['#201633', '#7a45d6', '#d2b3ff']
  },
  {
    id: 'orichalcum_vein', name: 'Sun-Steel Vein', type: 'ore', levelReq: 86,
    intervalMs: 3400, maxHp: 24, xpPerHit: 132, xpPerBreak: 430,
    onHitItemId: 'ruby_gem', onHitChance: 0.14, onBreakItemId: 'orichalcum_ore', onBreakQty: 2,
    rockColors: ['#4a2912', '#ffa624', '#ffe699']
  }
];

// === WOODCUTTING TREES (Balanced 1-99 Progression) ===
export const WOODCUTTING_TREES: WoodcuttingTreeDef[] = [
  { id: 'palm_tree', name: 'Oasis Palm', levelReq: 1, intervalMs: 2600, xp: 12, logItemId: 'palm_log', bonusItemId: 'wild_mint', bonusChance: 0.08, foliageColor: '#4fa35b', trunkColor: '#a67b4d', biome: 'Sunspire Oasis' },
  { id: 'olive_tree', name: 'Ancient Olive', levelReq: 12, intervalMs: 3200, xp: 24, logItemId: 'olive_log', bonusItemId: 'linen_twine', bonusChance: 0.1, foliageColor: '#6f8f54', trunkColor: '#876b44', biome: 'Terraced Hills' },
  { id: 'cedar_tree', name: 'Highland Cedar', levelReq: 25, intervalMs: 3900, xp: 46, logItemId: 'cedar_log', bonusItemId: 'amber_nectar', bonusChance: 0.06, foliageColor: '#367554', trunkColor: '#9e5332', biome: 'Cedar Ridge' },
  { id: 'cypress_tree', name: 'Harbor Cypress', levelReq: 40, intervalMs: 4600, xp: 76, logItemId: 'cypress_log', bonusItemId: 'feather_plume', bonusChance: 0.12, foliageColor: '#436e4a', trunkColor: '#6b533b', biome: 'Windward Bluff' },
  { id: 'sandalwood_tree', name: 'Royal Sandalwood', levelReq: 56, intervalMs: 5500, xp: 125, logItemId: 'sandalwood_log', bonusItemId: 'myrrh_resin', bonusChance: 0.1, foliageColor: '#858f43', trunkColor: '#b56338', biome: 'Saffron Grove' },
  { id: 'ironwood_tree', name: 'Crag Ironwood', levelReq: 72, intervalMs: 6500, xp: 198, logItemId: 'ironwood_log', bonusItemId: 'amber_gem', bonusChance: 0.06, foliageColor: '#465e52', trunkColor: '#544a44', biome: 'Basalt Peaks' },
  { id: 'ebony_tree', name: 'Sanctum Ebony', levelReq: 85, intervalMs: 7600, xp: 310, logItemId: 'ebony_log', bonusItemId: 'emerald_gem', bonusChance: 0.06, foliageColor: '#3b4a42', trunkColor: '#292233', biome: 'Sanctum Terrace' }
];

// === FISHING LOCATIONS (Rebalanced Pearl/XP Economy + Endgame Catches) ===
export const FISHING_LOCATIONS: FishingLocationDef[] = [
  {
    id: 'shallow_cove', name: 'Shallow Cove', levelReq: 1,
    skyTop: '#d98a4a', skyHorizon: '#f2c77c', waterTop: '#2f7e9c', waterDeep: '#153b52',
    spots: [
      {
        id: 'coral_shallows', name: 'Coral Shallows', levelReq: 1,
        minMs: 3800, maxMs: 6200, fishChancePct: 95, specialChancePct: 5, baseXp: 13,
        catches: [
          { itemId: 'raw_sardine', weight: 70, xp: 12 },
          { itemId: 'raw_mullet', weight: 30, xp: 19 }
        ],
        specialItemId: 'pearl_shell', specialRatePct: 0.75
      },
      {
        id: 'tidepool_bar', name: 'Tidepool Sandbar', levelReq: 12,
        minMs: 4400, maxMs: 7000, fishChancePct: 94, specialChancePct: 6, baseXp: 23,
        catches: [
          { itemId: 'raw_mullet', weight: 62, xp: 22 },
          { itemId: 'raw_bream', weight: 38, xp: 32 }
        ],
        specialItemId: 'pearl_shell', specialRatePct: 1.1
      }
    ]
  },
  {
    id: 'turquoise_channel', name: 'Turquoise Channel', levelReq: 22,
    skyTop: '#cc6f45', skyHorizon: '#edb26b', waterTop: '#1d8a91', waterDeep: '#0d3f4d',
    spots: [
      {
        id: 'pebble_drift', name: 'Pebble Drift', levelReq: 22,
        minMs: 5000, maxMs: 7800, fishChancePct: 93, specialChancePct: 7, baseXp: 38,
        catches: [
          { itemId: 'raw_mullet', weight: 42, xp: 28 },
          { itemId: 'raw_bream', weight: 58, xp: 45 }
        ],
        specialItemId: 'sunken_astrolabe', specialRatePct: 0.65
      },
      {
        id: 'reef_arch', name: 'Sunlit Reef Arch', levelReq: 35,
        minMs: 5600, maxMs: 8600, fishChancePct: 92, specialChancePct: 8, baseXp: 62,
        catches: [
          { itemId: 'raw_bream', weight: 45, xp: 48 },
          { itemId: 'raw_snapper', weight: 55, xp: 74 }
        ],
        specialItemId: 'sunken_astrolabe', specialRatePct: 0.9
      }
    ]
  },
  {
    id: 'sunspire_pier', name: 'Sunspire Pier', levelReq: 48,
    skyTop: '#596b94', skyHorizon: '#e09a63', waterTop: '#246685', waterDeep: '#102c42',
    spots: [
      {
        id: 'deep_breakwater', name: 'Deep Breakwater', levelReq: 48,
        minMs: 6000, maxMs: 9200, fishChancePct: 91, specialChancePct: 9, baseXp: 96,
        catches: [
          { itemId: 'raw_snapper', weight: 45, xp: 80 },
          { itemId: 'raw_grouper', weight: 55, xp: 118 }
        ],
        specialItemId: 'sunken_astrolabe', specialRatePct: 1.2
      }
    ]
  },
  {
    id: 'monsoon_straits', name: 'Monsoon Straits', levelReq: 68,
    skyTop: '#2d4066', skyHorizon: '#8ca0bd', waterTop: '#1b5073', waterDeep: '#0a2033',
    spots: [
      {
        id: 'outer_current', name: 'Outer Trade Current', levelReq: 68,
        minMs: 6800, maxMs: 10200, fishChancePct: 90, specialChancePct: 10, baseXp: 158,
        catches: [
          { itemId: 'raw_barracuda', weight: 65, xp: 152 },
          { itemId: 'raw_swordfish', weight: 35, xp: 245 }
        ],
        specialItemId: 'sunken_astrolabe', specialRatePct: 1.8
      }
    ]
  }
];

// === ARTISAN RECIPES (Smithing, Fletching, Cooking, Crafting, Herbalism) ===
export const ARTISAN_RECIPES: ArtisanRecipeDef[] = [
  // --- SMITHING ---
  { id: 'smelt_bronze', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Bronze Ingot', levelReq: 1, intervalMs: 1800, xp: 16, masteryTokens: 2, inputs: [{ itemId: 'copper_ore', qty: 1 }, { itemId: 'tin_ore', qty: 1 }], outputItemId: 'bronze_bar', outputQty: 1 },
  { id: 'smelt_iron', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Iron Ingot', levelReq: 10, intervalMs: 2000, xp: 28, masteryTokens: 3, inputs: [{ itemId: 'iron_ore', qty: 1 }], outputItemId: 'iron_bar', outputQty: 1 },
  { id: 'smelt_steel', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Steel Ingot', levelReq: 20, intervalMs: 2200, xp: 48, masteryTokens: 4, inputs: [{ itemId: 'iron_ore', qty: 1 }, { itemId: 'coal_ore', qty: 2 }], outputItemId: 'steel_bar', outputQty: 1 },
  { id: 'smelt_silver', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Silver Ingot', levelReq: 25, intervalMs: 2200, xp: 48, masteryTokens: 4, inputs: [{ itemId: 'silver_ore', qty: 1 }], outputItemId: 'silver_bar', outputQty: 1 },
  { id: 'smelt_gold', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Sun-Gold Ingot', levelReq: 38, intervalMs: 2400, xp: 76, masteryTokens: 5, inputs: [{ itemId: 'gold_ore', qty: 1 }, { itemId: 'coal_ore', qty: 1 }], outputItemId: 'gold_bar', outputQty: 1 },
  { id: 'smelt_damascus', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Damascus Ingot', levelReq: 45, intervalMs: 2600, xp: 98, masteryTokens: 6, inputs: [{ itemId: 'damascus_ore', qty: 1 }, { itemId: 'coal_ore', qty: 2 }], outputItemId: 'damascus_bar', outputQty: 1, cartographyGate: { chartId: 'meridian_compass', majorRequired: 1, label: 'Unlock Meridian Major Node 1 in Cartography' } },
  { id: 'smelt_cobalt', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Cobalt Ingot', levelReq: 64, intervalMs: 2900, xp: 168, masteryTokens: 8, inputs: [{ itemId: 'cobalt_ore', qty: 1 }, { itemId: 'charcoal', qty: 3 }], outputItemId: 'cobalt_bar', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'smelt_orichalcum', skill: 'smithing', category: 'Smelting', subGroup: 'Ingots', name: 'Sun-Steel Ingot', levelReq: 82, intervalMs: 3400, xp: 295, masteryTokens: 12, inputs: [{ itemId: 'orichalcum_ore', qty: 1 }, { itemId: 'obsidian_ore', qty: 1 }, { itemId: 'charcoal', qty: 4 }], outputItemId: 'orichalcum_bar', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },

  { id: 'forge_bronze_scimitar', skill: 'smithing', category: 'Bronze Gear', subGroup: 'Melee Weapons', name: 'Bronze Scimitar', levelReq: 2, intervalMs: 2100, xp: 28, masteryTokens: 3, inputs: [{ itemId: 'bronze_bar', qty: 2 }], outputItemId: 'bronze_scimitar', outputQty: 1 },
  { id: 'forge_bronze_shield', skill: 'smithing', category: 'Bronze Gear', subGroup: 'Armour', name: 'Bronze Buckler', levelReq: 4, intervalMs: 2200, xp: 32, masteryTokens: 3, inputs: [{ itemId: 'bronze_bar', qty: 2 }], outputItemId: 'bronze_shield', outputQty: 1 },

  { id: 'forge_iron_helm', skill: 'smithing', category: 'Iron Gear', subGroup: 'Armour', name: 'Iron Visor Helm', levelReq: 12, intervalMs: 2200, xp: 52, masteryTokens: 4, inputs: [{ itemId: 'iron_bar', qty: 2 }], outputItemId: 'iron_helm', outputQty: 1 },
  { id: 'forge_iron_scimitar', skill: 'smithing', category: 'Iron Gear', subGroup: 'Melee Weapons', name: 'Iron Scimitar', levelReq: 14, intervalMs: 2300, xp: 58, masteryTokens: 4, inputs: [{ itemId: 'iron_bar', qty: 2 }], outputItemId: 'iron_scimitar', outputQty: 1 },

  { id: 'forge_steel_shamshir', skill: 'smithing', category: 'Steel Gear', subGroup: 'Melee Weapons', name: 'Steel Shamshir', levelReq: 24, intervalMs: 2400, xp: 94, masteryTokens: 5, inputs: [{ itemId: 'steel_bar', qty: 2 }], outputItemId: 'steel_shamshir', outputQty: 1 },
  { id: 'forge_steel_cuirass', skill: 'smithing', category: 'Steel Gear', subGroup: 'Armour', name: 'Steel Lamellar Coat', levelReq: 28, intervalMs: 2600, xp: 122, masteryTokens: 6, inputs: [{ itemId: 'steel_bar', qty: 3 }], outputItemId: 'steel_cuirass', outputQty: 1 },

  { id: 'forge_damascus_helm', skill: 'smithing', category: 'Damascus Gear', subGroup: 'Armour', name: 'Damascus Turban-Helm', levelReq: 44, intervalMs: 2600, xp: 180, masteryTokens: 7, inputs: [{ itemId: 'damascus_bar', qty: 2 }], outputItemId: 'damascus_helm', outputQty: 1, cartographyGate: { chartId: 'meridian_compass', majorRequired: 1, label: 'Unlock Meridian Major Node 1 in Cartography' } },
  { id: 'forge_damascus_blade', skill: 'smithing', category: 'Damascus Gear', subGroup: 'Melee Weapons', name: 'Damascus Kilij', levelReq: 46, intervalMs: 2700, xp: 198, masteryTokens: 8, inputs: [{ itemId: 'damascus_bar', qty: 2 }], outputItemId: 'damascus_blade', outputQty: 1, cartographyGate: { chartId: 'meridian_compass', majorRequired: 1, label: 'Unlock Meridian Major Node 1 in Cartography' } },
  { id: 'forge_damascus_cuirass', skill: 'smithing', category: 'Damascus Gear', subGroup: 'Armour', name: 'Damascus Mirror-Plate', levelReq: 48, intervalMs: 2800, xp: 235, masteryTokens: 8, inputs: [{ itemId: 'damascus_bar', qty: 3 }], outputItemId: 'damascus_cuirass', outputQty: 1, cartographyGate: { chartId: 'meridian_compass', majorRequired: 1, label: 'Unlock Meridian Major Node 1 in Cartography' } },
  { id: 'forge_damascus_shield', skill: 'smithing', category: 'Damascus Gear', subGroup: 'Armour', name: 'Damascus Kalkan', levelReq: 50, intervalMs: 2800, xp: 225, masteryTokens: 8, inputs: [{ itemId: 'damascus_bar', qty: 2 }, { itemId: 'turquoise_gem', qty: 1 }], outputItemId: 'damascus_shield', outputQty: 1, cartographyGate: { chartId: 'meridian_compass', majorRequired: 1, label: 'Unlock Meridian Major Node 1 in Cartography' } },

  { id: 'forge_cobalt_helm', skill: 'smithing', category: 'Cobalt Gear', subGroup: 'Armour', name: 'Cobalt Aegis Helm', levelReq: 64, intervalMs: 2900, xp: 310, masteryTokens: 9, inputs: [{ itemId: 'cobalt_bar', qty: 2 }], outputItemId: 'cobalt_helm', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'forge_cobalt_greaves', skill: 'smithing', category: 'Cobalt Gear', subGroup: 'Armour', name: 'Cobalt Plate Greaves', levelReq: 66, intervalMs: 3000, xp: 330, masteryTokens: 9, inputs: [{ itemId: 'cobalt_bar', qty: 2 }], outputItemId: 'cobalt_greaves', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'forge_cobalt_halberd', skill: 'smithing', category: 'Cobalt Gear', subGroup: 'Melee Weapons', name: 'Cobalt Spear-Blade', levelReq: 68, intervalMs: 3000, xp: 350, masteryTokens: 10, inputs: [{ itemId: 'cobalt_bar', qty: 3 }], outputItemId: 'cobalt_halberd', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'forge_cobalt_shield', skill: 'smithing', category: 'Cobalt Gear', subGroup: 'Armour', name: 'Cobalt Bastion Shield', levelReq: 70, intervalMs: 3100, xp: 365, masteryTokens: 10, inputs: [{ itemId: 'cobalt_bar', qty: 3 }], outputItemId: 'cobalt_shield', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'forge_cobalt_cuirass', skill: 'smithing', category: 'Cobalt Gear', subGroup: 'Armour', name: 'Cobalt Vanguard Plate', levelReq: 72, intervalMs: 3200, xp: 410, masteryTokens: 11, inputs: [{ itemId: 'cobalt_bar', qty: 4 }], outputItemId: 'cobalt_cuirass', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },

  { id: 'forge_sunsteel_sword', skill: 'smithing', category: 'Sun-Steel Gear', subGroup: 'Melee Weapons', name: 'Sun-Steel Sovereign Blade', levelReq: 84, intervalMs: 3500, xp: 620, masteryTokens: 14, inputs: [{ itemId: 'orichalcum_bar', qty: 3 }, { itemId: 'ruby_gem', qty: 1 }], outputItemId: 'sunsteel_greatsword', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },
  { id: 'forge_sunsteel_cuirass', skill: 'smithing', category: 'Sun-Steel Gear', subGroup: 'Armour', name: 'Sun-Steel Sanctum Plate', levelReq: 88, intervalMs: 3800, xp: 740, masteryTokens: 16, inputs: [{ itemId: 'orichalcum_bar', qty: 4 }, { itemId: 'lapis_gem', qty: 1 }], outputItemId: 'sunsteel_cuirass', outputQty: 1, cartographyGate: { chartId: 'trade_winds', majorRequired: 1, label: 'Unlock Trade Winds Major Node 1 in Cartography' } },

  // --- FLETCHING ---
  { id: 'fletch_olive_bow', skill: 'fletching', category: 'Bows', name: 'Olive Recurve Bow', levelReq: 1, intervalMs: 2100, xp: 22, masteryTokens: 3, inputs: [{ itemId: 'olive_log', qty: 2 }, { itemId: 'linen_twine', qty: 1 }], outputItemId: 'olive_bow', outputQty: 1 },
  { id: 'fletch_cedar_bow', skill: 'fletching', category: 'Bows', name: 'Cedar Composite Bow', levelReq: 22, intervalMs: 2300, xp: 52, masteryTokens: 5, inputs: [{ itemId: 'cedar_log', qty: 2 }, { itemId: 'linen_twine', qty: 1 }], outputItemId: 'cedar_bow', outputQty: 1 },
  { id: 'fletch_ironwood_bow', skill: 'fletching', category: 'Bows', name: 'Ironwood Warbow', levelReq: 48, intervalMs: 2600, xp: 140, masteryTokens: 8, inputs: [{ itemId: 'ironwood_log', qty: 2 }, { itemId: 'linen_twine', qty: 2 }], outputItemId: 'ironwood_bow', outputQty: 1 },
  { id: 'fletch_ebony_bow', skill: 'fletching', category: 'Bows', name: 'Ebony Horizon Warbow', levelReq: 76, intervalMs: 3000, xp: 340, masteryTokens: 12, inputs: [{ itemId: 'ebony_log', qty: 2 }, { itemId: 'cobalt_bar', qty: 1 }, { itemId: 'linen_twine', qty: 2 }], outputItemId: 'ebony_longbow', outputQty: 1 },
  { id: 'fletch_bronze_arrows', skill: 'fletching', category: 'Arrows', name: 'Bronze Arrows (x15)', levelReq: 1, intervalMs: 1800, xp: 16, masteryTokens: 2, inputs: [{ itemId: 'bronze_bar', qty: 1 }, { itemId: 'palm_log', qty: 1 }], outputItemId: 'bronze_arrows', outputQty: 15 },
  { id: 'fletch_steel_arrows', skill: 'fletching', category: 'Arrows', name: 'Steel Arrows (x15)', levelReq: 24, intervalMs: 2000, xp: 44, masteryTokens: 4, inputs: [{ itemId: 'steel_bar', qty: 1 }, { itemId: 'cedar_log', qty: 1 }], outputItemId: 'steel_arrows', outputQty: 15 },
  { id: 'fletch_damascus_arrows', skill: 'fletching', category: 'Arrows', name: 'Damascus Arrows (x15)', levelReq: 48, intervalMs: 2200, xp: 96, masteryTokens: 6, inputs: [{ itemId: 'damascus_bar', qty: 1 }, { itemId: 'ironwood_log', qty: 1 }], outputItemId: 'damascus_arrows', outputQty: 15 },
  { id: 'fletch_sunsteel_arrows', skill: 'fletching', category: 'Arrows', name: 'Sun-Steel Arrows (x15)', levelReq: 78, intervalMs: 2600, xp: 240, masteryTokens: 10, inputs: [{ itemId: 'orichalcum_bar', qty: 1 }, { itemId: 'ebony_log', qty: 1 }], outputItemId: 'sunsteel_arrows', outputQty: 15 },

  // --- COOKING ---
  { id: 'cook_sardine', skill: 'cooking', category: 'Hearth Fish', name: 'Spiced Sardines', levelReq: 1, intervalMs: 2000, xp: 18, masteryTokens: 2, inputs: [{ itemId: 'raw_sardine', qty: 1 }], outputItemId: 'roasted_sardine', outputQty: 1 },
  { id: 'cook_mullet', skill: 'cooking', category: 'Hearth Fish', name: 'Cedar-Grilled Mullet', levelReq: 12, intervalMs: 2200, xp: 34, masteryTokens: 3, inputs: [{ itemId: 'raw_mullet', qty: 1 }], outputItemId: 'grilled_mullet', outputQty: 1 },
  { id: 'cook_bream', skill: 'cooking', category: 'Tagines', name: 'Saffron Bream Tagine', levelReq: 26, intervalMs: 2500, xp: 64, masteryTokens: 5, inputs: [{ itemId: 'raw_bream', qty: 1 }, { itemId: 'saffron_thread', qty: 1 }], outputItemId: 'saffron_bream', outputQty: 1 },
  { id: 'cook_snapper', skill: 'cooking', category: 'Tagines', name: 'Sunspire Snapper Feast', levelReq: 40, intervalMs: 2800, xp: 108, masteryTokens: 6, inputs: [{ itemId: 'raw_snapper', qty: 1 }], outputItemId: 'harbor_snapper', outputQty: 1 },
  { id: 'cook_grouper', skill: 'cooking', category: 'Royal Feasts', name: 'Herb-Crusted Grouper', levelReq: 54, intervalMs: 3100, xp: 168, masteryTokens: 8, inputs: [{ itemId: 'raw_grouper', qty: 1 }, { itemId: 'wild_mint', qty: 1 }], outputItemId: 'grouper_roast', outputQty: 1 },
  { id: 'cook_barracuda', skill: 'cooking', category: 'Royal Feasts', name: 'Spiced Barracuda Platter', levelReq: 68, intervalMs: 3400, xp: 248, masteryTokens: 10, inputs: [{ itemId: 'raw_barracuda', qty: 1 }, { itemId: 'saffron_thread', qty: 1 }], outputItemId: 'barracuda_platter', outputQty: 1 },
  { id: 'cook_banquet', skill: 'cooking', category: 'Royal Feasts', name: 'Royal Swordfish Banquet', levelReq: 82, intervalMs: 3800, xp: 390, masteryTokens: 14, inputs: [{ itemId: 'raw_swordfish', qty: 1 }, { itemId: 'desert_truffle', qty: 1 }], outputItemId: 'royal_banquet', outputQty: 1 },
  { id: 'cook_bread', skill: 'cooking', category: 'Caravan Rations', name: 'Caravan Date Bread', levelReq: 16, intervalMs: 2200, xp: 42, masteryTokens: 4, inputs: [{ itemId: 'wild_mint', qty: 1 }, { itemId: 'ochre_clay', qty: 1 }], outputItemId: 'caravan_ration', outputQty: 2 },

  // --- CRAFTING ---
  { id: 'craft_twine', skill: 'crafting', category: 'Materials', name: 'Woven Bowstring', levelReq: 1, intervalMs: 1600, xp: 12, masteryTokens: 2, inputs: [{ itemId: 'palm_log', qty: 1 }], outputItemId: 'linen_twine', outputQty: 2 },
  { id: 'craft_bait', skill: 'crafting', category: 'Expedition Gear', name: 'Aromatic Reef Bait', levelReq: 5, intervalMs: 1800, xp: 18, masteryTokens: 2, inputs: [{ itemId: 'wild_mint', qty: 1 }, { itemId: 'raw_sardine', qty: 1 }], outputItemId: 'spice_bait', outputQty: 4 },
  { id: 'craft_satchel', skill: 'crafting', category: 'Expedition Gear', name: 'Woven Harvest Satchel', levelReq: 10, intervalMs: 2200, xp: 38, masteryTokens: 4, inputs: [{ itemId: 'linen_twine', qty: 2 }, { itemId: 'olive_log', qty: 1 }], outputItemId: 'expedition_satchel', outputQty: 1 },
  { id: 'craft_cloak', skill: 'crafting', category: 'Garments', name: 'Sunspire Cloak', levelReq: 12, intervalMs: 2300, xp: 48, masteryTokens: 4, inputs: [{ itemId: 'linen_twine', qty: 3 }, { itemId: 'saffron_thread', qty: 1 }], outputItemId: 'caravan_cloak', outputQty: 1 },
  { id: 'craft_gloves', skill: 'crafting', category: 'Garments', name: 'Forge Gauntlets', levelReq: 16, intervalMs: 2300, xp: 58, masteryTokens: 5, inputs: [{ itemId: 'iron_bar', qty: 1 }, { itemId: 'linen_twine', qty: 2 }], outputItemId: 'artisan_gloves', outputQty: 1 },
  { id: 'craft_greaves', skill: 'crafting', category: 'Garments', name: 'Reinforced Greaves', levelReq: 18, intervalMs: 2400, xp: 64, masteryTokens: 5, inputs: [{ itemId: 'iron_bar', qty: 2 }, { itemId: 'linen_twine', qty: 2 }], outputItemId: 'leather_greaves', outputQty: 1 },
  { id: 'craft_boots', skill: 'crafting', category: 'Garments', name: 'Frontier Striders', levelReq: 14, intervalMs: 2200, xp: 50, masteryTokens: 4, inputs: [{ itemId: 'linen_twine', qty: 2 }, { itemId: 'copper_ore', qty: 1 }], outputItemId: 'expedition_boots', outputQty: 1 },
  { id: 'craft_amber_ring', skill: 'crafting', category: 'Jewellery', name: 'Sun-Amber Signet', levelReq: 25, intervalMs: 2500, xp: 88, masteryTokens: 6, inputs: [{ itemId: 'silver_bar', qty: 1 }, { itemId: 'amber_gem', qty: 1 }], outputItemId: 'amber_ring', outputQty: 1 },
  { id: 'craft_turquoise_amulet', skill: 'crafting', category: 'Jewellery', name: 'Mariner Medallion', levelReq: 35, intervalMs: 2700, xp: 132, masteryTokens: 7, inputs: [{ itemId: 'silver_bar', qty: 1 }, { itemId: 'turquoise_gem', qty: 1 }], outputItemId: 'turquoise_amulet', outputQty: 1 },
  { id: 'craft_emerald_ring', skill: 'crafting', category: 'Jewellery', name: 'Oasis Emerald Ring', levelReq: 48, intervalMs: 2900, xp: 215, masteryTokens: 9, inputs: [{ itemId: 'gold_bar', qty: 1 }, { itemId: 'emerald_gem', qty: 1 }], outputItemId: 'emerald_ring', outputQty: 1 },
  { id: 'craft_ruby_amulet', skill: 'crafting', category: 'Jewellery', name: 'Crucible Ruby Medallion', levelReq: 62, intervalMs: 3200, xp: 340, masteryTokens: 11, inputs: [{ itemId: 'gold_bar', qty: 2 }, { itemId: 'ruby_gem', qty: 1 }], outputItemId: 'ruby_amulet', outputQty: 1 },

  // --- HERBALISM ---
  { id: 'brew_mint', skill: 'herbalism', category: 'Skilling Tonics', name: 'Mint Focus Tonic', levelReq: 1, intervalMs: 2100, xp: 22, masteryTokens: 3, inputs: [{ itemId: 'wild_mint', qty: 2 }], outputItemId: 'mint_infusion', outputQty: 2 },
  { id: 'brew_saffron', skill: 'herbalism', category: 'Skilling Tonics', name: 'Saffron Swiftness Brew', levelReq: 20, intervalMs: 2400, xp: 52, masteryTokens: 5, inputs: [{ itemId: 'saffron_thread', qty: 2 }, { itemId: 'amber_nectar', qty: 1 }], outputItemId: 'saffron_elixir', outputQty: 2 },
  { id: 'brew_myrrh', skill: 'herbalism', category: 'Combat Tonics', name: 'Ironbark Vigor Tonic', levelReq: 34, intervalMs: 2600, xp: 88, masteryTokens: 6, inputs: [{ itemId: 'myrrh_resin', qty: 2 }, { itemId: 'desert_truffle', qty: 1 }], outputItemId: 'myrrh_draught', outputQty: 2 },
  { id: 'brew_zenith', skill: 'herbalism', category: 'Skilling Tonics', name: 'Zenith Clarity Elixir', levelReq: 58, intervalMs: 3000, xp: 185, masteryTokens: 9, inputs: [{ itemId: 'amber_nectar', qty: 2 }, { itemId: 'emerald_gem', qty: 1 }], outputItemId: 'zenith_elixir', outputQty: 3 },
  { id: 'brew_solar', skill: 'herbalism', category: 'Combat Tonics', name: 'Sun-Gold Champion Draught', levelReq: 74, intervalMs: 3400, xp: 310, masteryTokens: 12, inputs: [{ itemId: 'desert_truffle', qty: 2 }, { itemId: 'ruby_gem', qty: 1 }], outputItemId: 'solar_vigor', outputQty: 3 }
];

// === FIREMAKING LOGS ===
export const FIREMAKING_LOGS: FiremakingLogDef[] = [
  { id: 'burn_palm', logItemId: 'palm_log', name: 'Palm Timber', levelReq: 1, burnMs: 2500, xp: 20, charcoalQty: 1, globalXpBonusPct: 1, flameColor: '#f59f36' },
  { id: 'burn_olive', logItemId: 'olive_log', name: 'Olive Wood', levelReq: 12, burnMs: 3000, xp: 36, charcoalQty: 1, globalXpBonusPct: 1.5, flameColor: '#f0862e' },
  { id: 'burn_cedar', logItemId: 'cedar_log', name: 'Cedar Timber', levelReq: 25, burnMs: 3600, xp: 66, charcoalQty: 2, globalXpBonusPct: 2, flameColor: '#e8682c' },
  { id: 'burn_cypress', logItemId: 'cypress_log', name: 'Cypress Timber', levelReq: 40, burnMs: 4300, xp: 110, charcoalQty: 2, globalXpBonusPct: 2.5, flameColor: '#d94e2a' },
  { id: 'burn_sandalwood', logItemId: 'sandalwood_log', name: 'Sandalwood', levelReq: 56, burnMs: 5200, xp: 178, charcoalQty: 3, globalXpBonusPct: 3, flameColor: '#f2b838' },
  { id: 'burn_ironwood', logItemId: 'ironwood_log', name: 'Ironwood Timber', levelReq: 72, burnMs: 6200, xp: 280, charcoalQty: 4, globalXpBonusPct: 4, flameColor: '#48b8d6' },
  { id: 'burn_ebony', logItemId: 'ebony_log', name: 'Ebony Heartwood', levelReq: 85, burnMs: 7200, xp: 430, charcoalQty: 6, globalXpBonusPct: 5, flameColor: '#a66bff' }
];

// === CARTOGRAPHY CHARTS (Astrolabe & Coastal Navigation — replaces Astrology!) ===
export const CARTOGRAPHY_CHARTS: CartographyChartDef[] = [
  {
    id: 'sunspire_coast', name: 'Sunspire Coastline', regionSubtitle: 'Inner Harbor Bearings',
    levelReq: 1, studyMs: 2600, xpPerStudy: 18, knowledgePerStudy: 2.2, minorCostBase: 14,
    accent: '#4da8d6',
    nodes: [
      { id: 'sc_m1', kind: 'minor', x: 24, y: 66, label: 'Harbor Beacon', bonusText: '+3% Gathering XP', bonusType: 'xp', bonusValue: 3 },
      { id: 'sc_m2', kind: 'minor', x: 38, y: 42, label: 'Reef Sounding', bonusText: '+3% Fishing Speed', bonusType: 'speed', bonusValue: 3, targetSkill: 'fishing' },
      { id: 'sc_m3', kind: 'minor', x: 54, y: 28, label: 'Quarry Ridge', bonusText: '+4% Mining Doubling', bonusType: 'double', bonusValue: 4, targetSkill: 'mining' },
      { id: 'sc_M1', kind: 'major', x: 64, y: 50, label: 'Oasis Bearing (Major)', bonusText: '+6% Global Skilling XP', bonusType: 'xp', bonusValue: 6 },
      { id: 'sc_m4', kind: 'minor', x: 76, y: 36, label: 'Cedar Wind', bonusText: '+4% Woodcutting Speed', bonusType: 'speed', bonusValue: 4, targetSkill: 'woodcutting' },
      { id: 'sc_m5', kind: 'minor', x: 72, y: 70, label: 'Salt Flats', bonusText: '+4% Resource Preservation', bonusType: 'preservation', bonusValue: 4 },
      { id: 'sc_m6', kind: 'minor', x: 48, y: 74, label: 'Bazaar Milepost', bonusText: '+5% Trading GP', bonusType: 'double', bonusValue: 5, targetSkill: 'trading' },
      { id: 'sc_M2', kind: 'major', x: 34, y: 20, label: 'Astrolabe Prime (Major)', bonusText: '+6% Action Speed All Skills', bonusType: 'speed', bonusValue: 6 }
    ],
    edges: [[0,1],[1,2],[2,3],[3,4],[3,5],[5,6],[6,0],[1,7],[2,7]]
  },
  {
    id: 'meridian_compass', name: 'Meridian Compass', regionSubtitle: 'Crucible & Highland Routes',
    levelReq: 15, studyMs: 3000, xpPerStudy: 38, knowledgePerStudy: 3.4, minorCostBase: 26,
    accent: '#42bfb5',
    nodes: [
      { id: 'mc_m1', kind: 'minor', x: 22, y: 50, label: 'West Cairn', bonusText: '+4% Smithing XP', bonusType: 'xp', bonusValue: 4, targetSkill: 'smithing' },
      { id: 'mc_m2', kind: 'minor', x: 38, y: 26, label: 'North Spire', bonusText: '+4% Combat Accuracy', bonusType: 'combat', bonusValue: 4 },
      { id: 'mc_m3', kind: 'minor', x: 50, y: 52, label: 'Zenith Dial', bonusText: '+5% Preservation', bonusType: 'preservation', bonusValue: 5 },
      { id: 'mc_M1', kind: 'major', x: 66, y: 30, label: 'Damascus Route (Major)', bonusText: 'Unlocks Damascus Forging + 8% Combat Damage', bonusType: 'combat', bonusValue: 8 },
      { id: 'mc_m4', kind: 'minor', x: 78, y: 54, label: 'East Ridge', bonusText: '+5% Fletching Speed', bonusType: 'speed', bonusValue: 5, targetSkill: 'fletching' },
      { id: 'mc_m5', kind: 'minor', x: 60, y: 74, label: 'Saffron Pass', bonusText: '+5% Expedition Yield', bonusType: 'double', bonusValue: 5, targetSkill: 'expedition' },
      { id: 'mc_m6', kind: 'minor', x: 34, y: 72, label: 'Basalt Watch', bonusText: '+5% Mining Speed', bonusType: 'speed', bonusValue: 5, targetSkill: 'mining' }
    ],
    edges: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,0],[2,5],[1,3]]
  },
  {
    id: 'trade_winds', name: 'Monsoon Trade Winds', regionSubtitle: 'Outer Horizon Sextant',
    levelReq: 35, studyMs: 3400, xpPerStudy: 78, knowledgePerStudy: 5.0, minorCostBase: 48,
    accent: '#e5b53c',
    nodes: [
      { id: 'tw_m1', kind: 'minor', x: 20, y: 62, label: 'Dhow Channel', bonusText: '+6% Global Doubling', bonusType: 'double', bonusValue: 6 },
      { id: 'tw_m2', kind: 'minor', x: 38, y: 34, label: 'Sextant Arc', bonusText: '+6% Combat Damage', bonusType: 'combat', bonusValue: 6 },
      { id: 'tw_m3', kind: 'minor', x: 56, y: 66, label: 'Pearl Shoal', bonusText: '+6% Action Speed', bonusType: 'speed', bonusValue: 6 },
      { id: 'tw_M1', kind: 'major', x: 74, y: 32, label: 'Cobalt Passage (Major)', bonusText: 'Unlocks Cobalt Forging + 10% Global XP', bonusType: 'xp', bonusValue: 10 },
      { id: 'tw_m4', kind: 'minor', x: 82, y: 62, label: 'Horizon Gate', bonusText: '+8% Resource Preservation', bonusType: 'preservation', bonusValue: 8 }
    ],
    edges: [[0,1],[1,2],[2,3],[3,4],[2,4],[0,2]]
  }
];

// === EXPEDITION REGIONS (Open Leather Journal 3-Stage Pipeline — replaces Hunting!) ===
export const EXPEDITION_REGIONS: ExpeditionRegionDef[] = [
  {
    id: 'oasis_steppes', name: 'Oasis Steppes', levelReq: 1,
    targets: [
      {
        id: 'mint_springs', name: 'Spring Mint Patch', levelReq: 1,
        toolName: 'Bronze Sickle', satchelName: 'Woven Harvest Satchel', satchelItemId: 'expedition_satchel', baitItemId: 'spice_bait',
        surveyMinMs: 2200, surveyMaxMs: 3200, trackMinMs: 1900, trackMaxMs: 2600, harvestMinMs: 2400, harvestMaxMs: 3400,
        baseSuccessPct: 72, minXp: 28, maxXp: 46, accent: '#3eab6b', icon: 'leaf',
        outputs: [
          { itemId: 'wild_mint', minQty: 2, maxQty: 5 },
          { itemId: 'linen_twine', minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'saffron_terraces', name: 'Saffron Terraces', levelReq: 12,
        toolName: 'Brass Tweezers', satchelName: 'Woven Harvest Satchel', satchelItemId: 'expedition_satchel', baitItemId: 'spice_bait',
        surveyMinMs: 2500, surveyMaxMs: 3600, trackMinMs: 2100, trackMaxMs: 2900, harvestMinMs: 2600, harvestMaxMs: 3800,
        baseSuccessPct: 68, minXp: 52, maxXp: 88, accent: '#e0642b', icon: 'leaf',
        outputs: [
          { itemId: 'saffron_thread', minQty: 2, maxQty: 4 },
          { itemId: 'wild_mint', minQty: 1, maxQty: 3 }
        ]
      }
    ]
  },
  {
    id: 'cedar_highlands', name: 'Cedar Highlands', levelReq: 22,
    targets: [
      {
        id: 'myrrh_groves', name: 'Myrrh Resin Groves', levelReq: 22,
        toolName: 'Tapping Gouge', satchelName: 'Woven Harvest Satchel', satchelItemId: 'expedition_satchel', baitItemId: 'spice_bait',
        surveyMinMs: 2800, surveyMaxMs: 4000, trackMinMs: 2400, trackMaxMs: 3200, harvestMinMs: 3000, harvestMaxMs: 4200,
        baseSuccessPct: 65, minXp: 86, maxXp: 138, accent: '#b8763b', icon: 'resin',
        outputs: [
          { itemId: 'myrrh_resin', minQty: 2, maxQty: 4 },
          { itemId: 'cedar_log', minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'honey_cliffs', name: 'Amber Cliff Hives', levelReq: 34,
        toolName: 'Smoker Lantern', satchelName: 'Woven Harvest Satchel', satchelItemId: 'expedition_satchel', baitItemId: 'spice_bait',
        surveyMinMs: 3000, surveyMaxMs: 4400, trackMinMs: 2600, trackMaxMs: 3500, harvestMinMs: 3200, harvestMaxMs: 4600,
        baseSuccessPct: 62, minXp: 124, maxXp: 196, accent: '#ebb034', icon: 'vial',
        outputs: [
          { itemId: 'amber_nectar', minQty: 1, maxQty: 3 },
          { itemId: 'amber_gem', minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'sunken_dunes', name: 'Sunken Dunes', levelReq: 45, cartographyGate: 'Explore Meridian Compass in Cartography',
    targets: [
      {
        id: 'truffle_basin', name: 'Dune Truffle Basin', levelReq: 45,
        toolName: 'Survey Spade', satchelName: 'Woven Harvest Satchel', satchelItemId: 'expedition_satchel', baitItemId: 'spice_bait',
        surveyMinMs: 3200, surveyMaxMs: 4800, trackMinMs: 2800, trackMaxMs: 3800, harvestMinMs: 3500, harvestMaxMs: 5000,
        baseSuccessPct: 60, minXp: 180, maxXp: 275, accent: '#8f6c4f', icon: 'truffle',
        outputs: [
          { itemId: 'desert_truffle', minQty: 2, maxQty: 4 },
          { itemId: 'turquoise_gem', minQty: 1, maxQty: 1 }
        ]
      }
    ]
  }
];

// === TRADING DISTRICTS (Melvor Idle 2 4-Column Board — Balanced Scarce-GP Economy) ===
export const TRADING_DISTRICTS: TradingDistrictDef[] = [
  {
    id: 'sunspire_bazaar', name: 'Sunspire Bazaar', levelReq: 1,
    description: 'Bustling terraced spice & artisan markets along the lower harbor.',
    targets: [
      { id: 'tr_artisan', districtId: 'sunspire_bazaar', column: 'merchants', name: 'Guild Craftsman', levelReq: 1, intervalMs: 3100, xp: 24, baseSuccessPct: 84, maxHit: 20, perception: 12, fortune: 18, gpMin: 8, gpMax: 20, drops: [{ itemId: 'linen_twine', chancePct: 24, qty: 2 }, { itemId: 'bronze_bar', chancePct: 12, qty: 1 }] },
      { id: 'tr_mariner', districtId: 'sunspire_bazaar', column: 'merchants', name: 'Harbor Skipper', levelReq: 10, intervalMs: 3300, xp: 42, baseSuccessPct: 76, maxHit: 36, perception: 24, fortune: 30, gpMin: 18, gpMax: 42, drops: [{ itemId: 'raw_bream', chancePct: 24, qty: 2 }, { itemId: 'pearl_shell', chancePct: 6, qty: 1 }] },
      { id: 'tr_spice_stall', districtId: 'sunspire_bazaar', column: 'stalls', name: 'Saffron & Tea Stall', levelReq: 5, intervalMs: 4700, xp: 56, baseSuccessPct: 86, maxHit: 24, perception: 15, fortune: 26, gpMin: 20, gpMax: 48, drops: [{ itemId: 'saffron_thread', chancePct: 30, qty: 2 }, { itemId: 'caravan_ration', chancePct: 24, qty: 1 }] },
      { id: 'tr_ore_contract', districtId: 'sunspire_bazaar', column: 'contracts', name: 'Foundry Ledger', levelReq: 18, intervalMs: 5400, xp: 88, baseSuccessPct: 72, maxHit: 52, perception: 36, fortune: 44, gpMin: 42, gpMax: 92, drops: [{ itemId: 'iron_bar', chancePct: 28, qty: 2 }, { itemId: 'steel_bar', chancePct: 14, qty: 1 }] },
      { id: 'tr_caravan_venture', districtId: 'sunspire_bazaar', column: 'ventures', name: 'Coastal Dhow Charter', levelReq: 30, intervalMs: 6800, xp: 155, baseSuccessPct: 66, maxHit: 76, perception: 54, fortune: 68, gpMin: 95, gpMax: 195, drops: [{ itemId: 'amber_gem', chancePct: 20, qty: 1 }, { itemId: 'turquoise_gem', chancePct: 12, qty: 1 }] }
    ]
  },
  {
    id: 'citadel_exchange', name: 'Citadel Exchange', levelReq: 25,
    description: 'High-stakes guild chambers trading Damascus steel and fine jewels.',
    targets: [
      { id: 'tr_smithmaster', districtId: 'citadel_exchange', column: 'merchants', name: 'Crucible Broker', levelReq: 25, intervalMs: 3500, xp: 92, baseSuccessPct: 72, maxHit: 62, perception: 48, fortune: 56, gpMin: 52, gpMax: 115, drops: [{ itemId: 'steel_bar', chancePct: 26, qty: 2 }, { itemId: 'damascus_ore', chancePct: 12, qty: 1 }] },
      { id: 'tr_gem_stall', districtId: 'citadel_exchange', column: 'stalls', name: 'Lapidary Pavilion', levelReq: 35, intervalMs: 5000, xp: 136, baseSuccessPct: 74, maxHit: 74, perception: 55, fortune: 70, gpMin: 78, gpMax: 165, drops: [{ itemId: 'turquoise_gem', chancePct: 20, qty: 1 }, { itemId: 'emerald_gem', chancePct: 10, qty: 1 }] },
      { id: 'tr_silk_contract', districtId: 'citadel_exchange', column: 'contracts', name: 'Silk-Road Manifest', levelReq: 48, intervalMs: 5800, xp: 195, baseSuccessPct: 68, maxHit: 98, perception: 70, fortune: 86, gpMin: 130, gpMax: 270, drops: [{ itemId: 'damascus_bar', chancePct: 20, qty: 1 }, { itemId: 'ruby_gem', chancePct: 10, qty: 1 }] },
      { id: 'tr_grand_venture', districtId: 'citadel_exchange', column: 'ventures', name: 'Grand Oasis Syndicate', levelReq: 62, intervalMs: 7200, xp: 310, baseSuccessPct: 62, maxHit: 135, perception: 88, fortune: 110, gpMin: 240, gpMax: 460, drops: [{ itemId: 'cobalt_ore', chancePct: 22, qty: 2 }, { itemId: 'lapis_gem', chancePct: 18, qty: 1 }] }
    ]
  }
];

// === 7 COMBAT ZONES (21 ENEMIES + 7 UNIQUE ZONE BOSSES — 100% Faceless Constructs!) ===
export const COMBAT_AREAS: CombatAreaDef[] = [
  {
    id: 'sandstone_pass', name: 'Sandstone Pass', recommendedLevel: 5, biome: 'Sunlit Canyon',
    enemies: [
      {
        id: 'clockwork_scarab', areaId: 'sandstone_pass', name: 'Brass Automaton Drone',
        combatLevel: 5, maxHp: 115, attackName: 'Pincer Strike', attackMs: 2600,
        style: 'melee', stance: 'stab', minHit: 4, maxHit: 18, accuracyRating: 1250,
        evasionStab: 1100, evasionSlash: 1200, evasionBlock: 1050, resistancePct: 6,
        xpReward: 42, gpMin: 12, gpMax: 26, archetype: 'scarab',
        colors: ['#c78b3b', '#754c19', '#ffe194'],
        drops: [
          { itemId: 'copper_ore', chancePct: 45, minQty: 1, maxQty: 2 },
          { itemId: 'bronze_arrows', chancePct: 28, minQty: 5, maxQty: 10 },
          { itemId: 'amber_gem', chancePct: 4, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'sandstone_sentinel', areaId: 'sandstone_pass', name: 'Sandstone Sentinel',
        combatLevel: 10, maxHp: 210, attackName: 'Quarry Slam', attackMs: 2800,
        style: 'melee', stance: 'slash', minHit: 7, maxHit: 30, accuracyRating: 2250,
        evasionStab: 2000, evasionSlash: 2300, evasionBlock: 2100, resistancePct: 10,
        xpReward: 84, gpMin: 24, gpMax: 52, archetype: 'sentinel',
        colors: ['#c9a66b', '#7d5f34', '#40bfb5'],
        drops: [
          { itemId: 'iron_ore', chancePct: 44, minQty: 1, maxQty: 3 },
          { itemId: 'roasted_sardine', chancePct: 32, minQty: 1, maxQty: 2 },
          { itemId: 'iron_helm', chancePct: 6, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'boss_dune_warden', areaId: 'sandstone_pass', name: 'Dune-Hammer Warden', isBoss: true,
        specialAttackName: 'Quake Slam (1.6x)', specialDamageMult: 1.6,
        combatLevel: 15, maxHp: 390, attackName: 'Sandstone Cleave', attackMs: 2700,
        style: 'melee', stance: 'block', minHit: 12, maxHit: 44, accuracyRating: 3200,
        evasionStab: 2850, evasionSlash: 3100, evasionBlock: 3200, resistancePct: 14,
        xpReward: 195, gpMin: 95, gpMax: 185, archetype: 'colossus',
        colors: ['#d99638', '#6b4212', '#ffcf66'],
        drops: [
          { itemId: 'iron_bar', chancePct: 55, minQty: 2, maxQty: 4 },
          { itemId: 'amber_gem', chancePct: 24, minQty: 1, maxQty: 2 },
          { itemId: 'warden_maul', chancePct: 12, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'coral_causeway', name: 'Coral Reef Causeway', recommendedLevel: 18, biome: 'Tidal Sea-Arches',
    enemies: [
      {
        id: 'tide_sentry', areaId: 'coral_causeway', name: 'Tide-Iron Skiff Sentry',
        combatLevel: 18, maxHp: 320, attackName: 'Anchor Hook', attackMs: 2550,
        style: 'melee', stance: 'stab', minHit: 11, maxHit: 42, accuracyRating: 3600,
        evasionStab: 3300, evasionSlash: 3600, evasionBlock: 3400, resistancePct: 12,
        xpReward: 145, gpMin: 48, gpMax: 95, archetype: 'scarab',
        colors: ['#2b9eb3', '#134752', '#70f0e8'],
        drops: [
          { itemId: 'raw_bream', chancePct: 42, minQty: 1, maxQty: 3 },
          { itemId: 'silver_ore', chancePct: 30, minQty: 1, maxQty: 2 },
          { itemId: 'pearl_shell', chancePct: 10, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'reef_shell_golem', areaId: 'coral_causeway', name: 'Barnacle Shell-Golem',
        combatLevel: 23, maxHp: 440, attackName: 'Coral Bash', attackMs: 2850,
        style: 'melee', stance: 'block', minHit: 15, maxHit: 54, accuracyRating: 4500,
        evasionStab: 4200, evasionSlash: 4650, evasionBlock: 4800, resistancePct: 16,
        xpReward: 215, gpMin: 72, gpMax: 135, archetype: 'golem',
        colors: ['#28998d', '#114742', '#94fff4'],
        drops: [
          { itemId: 'turquoise_gem', chancePct: 14, minQty: 1, maxQty: 1 },
          { itemId: 'grilled_mullet', chancePct: 38, minQty: 1, maxQty: 3 },
          { itemId: 'steel_bar', chancePct: 26, minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'boss_abyssal_construct', areaId: 'coral_causeway', name: 'Abyssal Pearl Construct', isBoss: true,
        specialAttackName: 'Riptide Crush (1.65x)', specialDamageMult: 1.65,
        combatLevel: 28, maxHp: 720, attackName: 'Trident Surge', attackMs: 2650,
        style: 'melee', stance: 'slash', minHit: 20, maxHit: 68, accuracyRating: 5800,
        evasionStab: 5300, evasionSlash: 5700, evasionBlock: 5600, resistancePct: 18,
        xpReward: 420, gpMin: 210, gpMax: 380, archetype: 'colossus',
        colors: ['#24ccb9', '#0c4f48', '#a3fff5'],
        drops: [
          { itemId: 'turquoise_gem', chancePct: 35, minQty: 1, maxQty: 2 },
          { itemId: 'sunken_astrolabe', chancePct: 18, minQty: 1, maxQty: 1 },
          { itemId: 'abyssal_aegis', chancePct: 11, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'towering_divide', name: 'Towering Divide', recommendedLevel: 32, biome: 'Misty Oasis Gorge',
    enemies: [
      {
        id: 'ironclad_raider', areaId: 'towering_divide', name: 'Iron-Visor Outrider',
        combatLevel: 32, maxHp: 560, attackName: 'Curved Slash', attackMs: 2400,
        style: 'melee', stance: 'slash', minHit: 18, maxHit: 68, accuracyRating: 6400,
        evasionStab: 5900, evasionSlash: 6500, evasionBlock: 6100, resistancePct: 16,
        xpReward: 295, gpMin: 110, gpMax: 210, archetype: 'raider',
        colors: ['#63707d', '#2b333b', '#d97736'],
        drops: [
          { itemId: 'steel_bar', chancePct: 36, minQty: 1, maxQty: 3 },
          { itemId: 'caravan_ration', chancePct: 38, minQty: 1, maxQty: 2 },
          { itemId: 'steel_shamshir', chancePct: 6, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'basalt_golem', areaId: 'towering_divide', name: 'Basalt Monolith',
        combatLevel: 38, maxHp: 740, attackName: 'Crag Crush', attackMs: 2950,
        style: 'melee', stance: 'block', minHit: 24, maxHit: 86, accuracyRating: 7800,
        evasionStab: 7400, evasionSlash: 8100, evasionBlock: 8200, resistancePct: 20,
        xpReward: 410, gpMin: 155, gpMax: 280, archetype: 'golem',
        colors: ['#474c57', '#23262e', '#38c7b9'],
        drops: [
          { itemId: 'coal_ore', chancePct: 50, minQty: 2, maxQty: 5 },
          { itemId: 'damascus_ore', chancePct: 24, minQty: 1, maxQty: 2 },
          { itemId: 'emerald_gem', chancePct: 12, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'boss_monolith_tyrant', areaId: 'towering_divide', name: 'Basalt Monolith Tyrant', isBoss: true,
        specialAttackName: 'Crag Shatter (1.7x)', specialDamageMult: 1.7,
        combatLevel: 44, maxHp: 1180, attackName: 'Tectonic Hammer', attackMs: 2800,
        style: 'melee', stance: 'block', minHit: 32, maxHit: 108, accuracyRating: 9400,
        evasionStab: 8800, evasionSlash: 9500, evasionBlock: 9800, resistancePct: 23,
        xpReward: 780, gpMin: 420, gpMax: 740, archetype: 'colossus',
        colors: ['#5c6678', '#222630', '#4ce8d8'],
        drops: [
          { itemId: 'damascus_bar', chancePct: 40, minQty: 1, maxQty: 3 },
          { itemId: 'emerald_gem', chancePct: 28, minQty: 1, maxQty: 2 },
          { itemId: 'monolith_gauntlets', chancePct: 10, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'saffron_badlands', name: 'Saffron Badlands', recommendedLevel: 48, biome: 'Wind-Carved Mesas',
    enemies: [
      {
        id: 'mirage_lancer', areaId: 'saffron_badlands', name: 'Mirage Brass-Lancer',
        combatLevel: 48, maxHp: 880, attackName: 'Gale Thrust', attackMs: 2300,
        style: 'melee', stance: 'stab', minHit: 28, maxHit: 98, accuracyRating: 10400,
        evasionStab: 9800, evasionSlash: 10200, evasionBlock: 9600, resistancePct: 18,
        xpReward: 520, gpMin: 210, gpMax: 390, archetype: 'raider',
        colors: ['#e07b2b', '#75390e', '#ffd470'],
        drops: [
          { itemId: 'saffron_thread', chancePct: 48, minQty: 2, maxQty: 5 },
          { itemId: 'gold_ore', chancePct: 35, minQty: 2, maxQty: 4 },
          { itemId: 'damascus_arrows', chancePct: 25, minQty: 8, maxQty: 16 }
        ]
      },
      {
        id: 'sandstorm_turbine', areaId: 'saffron_badlands', name: 'Sandstorm Turbine-Core',
        combatLevel: 54, maxHp: 1080, attackName: 'Cyclone Shear', attackMs: 2450,
        style: 'melee', stance: 'slash', minHit: 36, maxHit: 118, accuracyRating: 11800,
        evasionStab: 11200, evasionSlash: 11900, evasionBlock: 11000, resistancePct: 21,
        xpReward: 680, gpMin: 280, gpMax: 490, archetype: 'scarab',
        colors: ['#d49838', '#664111', '#ff9d3b'],
        drops: [
          { itemId: 'damascus_bar', chancePct: 32, minQty: 1, maxQty: 2 },
          { itemId: 'saffron_bream', chancePct: 34, minQty: 1, maxQty: 2 },
          { itemId: 'ruby_gem', chancePct: 12, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'boss_dune_juggernaut', areaId: 'saffron_badlands', name: 'Dune-Forge Juggernaut', isBoss: true,
        specialAttackName: 'Scorching Cyclone (1.75x)', specialDamageMult: 1.75,
        combatLevel: 60, maxHp: 1750, attackName: 'Furnace Charge', attackMs: 2600,
        style: 'melee', stance: 'slash', minHit: 46, maxHit: 146, accuracyRating: 13800,
        evasionStab: 12800, evasionSlash: 13600, evasionBlock: 13200, resistancePct: 25,
        xpReward: 1280, gpMin: 720, gpMax: 1250, archetype: 'colossus',
        colors: ['#e0642b', '#6e2408', '#ffcf54'],
        drops: [
          { itemId: 'gold_bar', chancePct: 50, minQty: 2, maxQty: 4 },
          { itemId: 'ruby_gem', chancePct: 26, minQty: 1, maxQty: 2 },
          { itemId: 'juggernaut_cloak', chancePct: 10, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'citadel_vaults', name: 'Obsidian Crucible', recommendedLevel: 64, biome: 'Volcanic Foundry',
    enemies: [
      {
        id: 'obsidian_automaton', areaId: 'citadel_vaults', name: 'Crucible Automaton',
        combatLevel: 64, maxHp: 1380, attackName: 'Forge Cleave', attackMs: 2500,
        style: 'melee', stance: 'slash', minHit: 48, maxHit: 148, accuracyRating: 14800,
        evasionStab: 13800, evasionSlash: 14900, evasionBlock: 14200, resistancePct: 24,
        xpReward: 940, gpMin: 410, gpMax: 720, archetype: 'automaton',
        colors: ['#2b394a', '#16202e', '#f0a830'],
        drops: [
          { itemId: 'cobalt_ore', chancePct: 38, minQty: 2, maxQty: 4 },
          { itemId: 'obsidian_ore', chancePct: 30, minQty: 1, maxQty: 3 },
          { itemId: 'lapis_gem', chancePct: 14, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'molten_slag_colossus', areaId: 'citadel_vaults', name: 'Molten Slag-Sentinel',
        combatLevel: 69, maxHp: 1680, attackName: 'Magma Anvil', attackMs: 2750,
        style: 'melee', stance: 'block', minHit: 58, maxHit: 174, accuracyRating: 16400,
        evasionStab: 15600, evasionSlash: 16800, evasionBlock: 17000, resistancePct: 27,
        xpReward: 1180, gpMin: 520, gpMax: 920, archetype: 'golem',
        colors: ['#8c2b23', '#3b0e0a', '#ff9d2e'],
        drops: [
          { itemId: 'cobalt_bar', chancePct: 28, minQty: 1, maxQty: 2 },
          { itemId: 'harbor_snapper', chancePct: 36, minQty: 1, maxQty: 3 },
          { itemId: 'ruby_gem', chancePct: 22, minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'boss_kiln_lord', areaId: 'citadel_vaults', name: 'Kiln-Lord Magma Sentinel', isBoss: true,
        specialAttackName: 'Crucible Eruption (1.8x)', specialDamageMult: 1.8,
        combatLevel: 74, maxHp: 2650, attackName: 'Volcanic Sunder', attackMs: 2650,
        style: 'melee', stance: 'block', minHit: 72, maxHit: 215, accuracyRating: 18600,
        evasionStab: 17400, evasionSlash: 18400, evasionBlock: 18800, resistancePct: 30,
        xpReward: 2150, gpMin: 1200, gpMax: 2100, archetype: 'colossus',
        colors: ['#d43b2c', '#54120b', '#ffd04d'],
        drops: [
          { itemId: 'cobalt_bar', chancePct: 48, minQty: 2, maxQty: 4 },
          { itemId: 'obsidian_ore', chancePct: 55, minQty: 3, maxQty: 6 },
          { itemId: 'crucible_boots', chancePct: 9, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'meridian_observatory', name: 'Meridian Observatory', recommendedLevel: 78, biome: 'Starlit Spire', permitShopId: 'permit_sanctum',
    enemies: [
      {
        id: 'astrolabe_keeper', areaId: 'meridian_observatory', name: 'Astrolabe Ring-Keeper',
        combatLevel: 78, maxHp: 2150, attackName: 'Meridian Arc', attackMs: 2400,
        style: 'melee', stance: 'stab', minHit: 76, maxHit: 220, accuracyRating: 20200,
        evasionStab: 19400, evasionSlash: 20200, evasionBlock: 19600, resistancePct: 28,
        xpReward: 1650, gpMin: 780, gpMax: 1380, archetype: 'scarab',
        colors: ['#4a8cf0', '#182f66', '#94c6ff'],
        drops: [
          { itemId: 'lapis_gem', chancePct: 28, minQty: 1, maxQty: 2 },
          { itemId: 'orichalcum_ore', chancePct: 30, minQty: 1, maxQty: 3 },
          { itemId: 'zenith_elixir', chancePct: 18, minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'cobalt_vanguard', areaId: 'meridian_observatory', name: 'Star-Cobalt Vanguard',
        combatLevel: 83, maxHp: 2580, attackName: 'Azure Lance', attackMs: 2500,
        style: 'melee', stance: 'slash', minHit: 88, maxHit: 252, accuracyRating: 22400,
        evasionStab: 21600, evasionSlash: 22800, evasionBlock: 22000, resistancePct: 31,
        xpReward: 2100, gpMin: 980, gpMax: 1750, archetype: 'automaton',
        colors: ['#3d72eb', '#152861', '#70e0ff'],
        drops: [
          { itemId: 'cobalt_bar', chancePct: 45, minQty: 2, maxQty: 3 },
          { itemId: 'barracuda_platter', chancePct: 35, minQty: 1, maxQty: 3 },
          { itemId: 'cobalt_halberd', chancePct: 5, minQty: 1, maxQty: 1 }
        ]
      },
      {
        id: 'boss_zenith_sovereign', areaId: 'meridian_observatory', name: 'Zenith Astrolabe Sovereign', isBoss: true,
        specialAttackName: 'Celestial Alignment (1.85x)', specialDamageMult: 1.85,
        combatLevel: 88, maxHp: 4200, attackName: 'Orbit Cleave', attackMs: 2550,
        style: 'melee', stance: 'stab', minHit: 108, maxHit: 305, accuracyRating: 25600,
        evasionStab: 24400, evasionSlash: 25200, evasionBlock: 24800, resistancePct: 34,
        xpReward: 3900, gpMin: 2200, gpMax: 3800, archetype: 'colossus',
        colors: ['#5485ff', '#182b66', '#ffd24d'],
        drops: [
          { itemId: 'orichalcum_bar', chancePct: 42, minQty: 1, maxQty: 3 },
          { itemId: 'lapis_gem', chancePct: 45, minQty: 2, maxQty: 3 },
          { itemId: 'zenith_signet', chancePct: 9, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  },
  {
    id: 'sunspire_sanctum', name: 'Sunspire Grand Sanctum', recommendedLevel: 92, biome: 'Gilded Summit', permitShopId: 'permit_sanctum',
    enemies: [
      {
        id: 'sanctum_praetorian', areaId: 'sunspire_sanctum', name: 'Gilded Sanctum Praetorian',
        combatLevel: 92, maxHp: 3400, attackName: 'Sun-Steel Thrust', attackMs: 2350,
        style: 'melee', stance: 'slash', minHit: 118, maxHit: 328, accuracyRating: 27800,
        evasionStab: 26600, evasionSlash: 27900, evasionBlock: 27200, resistancePct: 35,
        xpReward: 3200, gpMin: 1600, gpMax: 2800, archetype: 'automaton',
        colors: ['#f0b232', '#70490a', '#fff0a8'],
        drops: [
          { itemId: 'orichalcum_ore', chancePct: 50, minQty: 2, maxQty: 4 },
          { itemId: 'royal_banquet', chancePct: 34, minQty: 1, maxQty: 2 },
          { itemId: 'solar_vigor', chancePct: 22, minQty: 1, maxQty: 2 }
        ]
      },
      {
        id: 'sun_colossus', areaId: 'sunspire_sanctum', name: 'Sunspire Prime Colossus', isBoss: true,
        specialAttackName: 'Solar Judgment (2.0x)', specialDamageMult: 2.0,
        combatLevel: 99, maxHp: 6800, attackName: 'Solar Hammer', attackMs: 2650,
        style: 'melee', stance: 'block', minHit: 145, maxHit: 410, accuracyRating: 33500,
        evasionStab: 31500, evasionSlash: 32800, evasionBlock: 34000, resistancePct: 40,
        xpReward: 7500, gpMin: 4800, gpMax: 8500, archetype: 'colossus',
        colors: ['#ffd04d', '#704d10', '#54a6ff'],
        drops: [
          { itemId: 'orichalcum_bar', chancePct: 68, minQty: 2, maxQty: 5 },
          { itemId: 'sunsteel_greatsword', chancePct: 8, minQty: 1, maxQty: 1 },
          { itemId: 'colossus_crown', chancePct: 7, minQty: 1, maxQty: 1 }
        ]
      }
    ]
  }
];

// === STORY QUESTS (Melvor Idle 2 Act 1 3-Column Quest Layout) ===
export const QUESTS: QuestDef[] = [
  {
    id: 'act1_pointy_prep', act: 1, title: 'Outfitter\'s First Charter',
    synopsis: 'The harbor garrison needs fresh sandstone blocks and forged bronze blades before the next caravan departs across Sandstone Pass.',
    steps: [
      { id: 's1', description: 'Quarry and deliver Sandstone to the Harbor Guild.', kind: 'deliver', targetId: 'sandstone', requiredQty: 12 },
      { id: 's2', description: 'Smelt and deliver Bronze Ingots for garrison toolmaking.', kind: 'deliver', targetId: 'bronze_bar', requiredQty: 4 }
    ],
    rewards: { gp: 350, items: [{ itemId: 'bronze_arrows', qty: 45 }, { itemId: 'roasted_sardine', qty: 18 }], xp: { skill: 'smithing', amount: 240 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'Morning light spills across the whitewashed arches of Sunspire Harbor. Carts of raw cedar and desert ore creak toward the main foundry while gulls wheel over the calm turquoise bay.' },
        { speaker: 'Guildmaster Tariq', side: 'left', text: 'Good timing, Artisan. The coastal road opened at dawn, and half our mason benches are short on dressed stone and cast bronze.' },
        { speaker: 'You', side: 'right', text: 'Point me toward the quarry and the smelting terrace. I will have the supplies stacked before midday.' },
        { speaker: 'Guildmaster Tariq', side: 'left', text: 'Twelve Sandstone blocks first, then four Bronze Ingots. Keep your bank tidy and watch your telemetry bar — efficiency builds empires.' }
      ],
      [
        { speaker: 'Quartermaster Layla', side: 'left', text: 'Once Tariq signs your charter, stop by the docks too. The fishing boats returned with sightings of ancient brass instruments drifting along the reef.' },
        { speaker: 'You', side: 'right', text: 'First the foundry, then the reef. Sunspire will be running at full speed soon enough.' }
      ]
    ]
  },
  {
    id: 'act1_harbor_nets', act: 1, title: 'Reef Lines & Hearth Fires',
    synopsis: 'Prepare travel rations for the outriders by fishing in Shallow Cove and roasting spiced catches over the guild hearth.',
    prerequisiteQuestId: 'act1_pointy_prep',
    steps: [
      { id: 's1', description: 'Cook and deliver Spiced Sardines for the caravan crates.', kind: 'deliver', targetId: 'roasted_sardine', requiredQty: 15 },
      { id: 's2', description: 'Burn Palm Timber to produce Kiln Charcoal.', kind: 'deliver', targetId: 'charcoal', requiredQty: 10 }
    ],
    rewards: { gp: 700, items: [{ itemId: 'spice_bait', qty: 20 }, { itemId: 'caravan_cloak', qty: 1 }], xp: { skill: 'cooking', amount: 420 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'Beside the pier, woven fishing baskets glisten with sea spray. The warm scent of cedar smoke and cumin drifts out from the hearth terrace.' },
        { speaker: 'Quartermaster Layla', side: 'left', text: 'No caravan crosses the canyon on an empty stomach. Bring me fifteen Spiced Sardines and ten Kiln Charcoal sacks for the trail braziers.' },
        { speaker: 'You', side: 'right', text: 'Consider the crates packed. I will cast off from Shallow Cove right away.' }
      ]
    ]
  },
  {
    id: 'act1_charting_pass', act: 1, title: 'Bearings of the Pass',
    synopsis: 'Navigator Zayd seeks fresh astrolabe measurements and clear passage past the malfunctioning brass drones patrolling Sandstone Pass.',
    prerequisiteQuestId: 'act1_harbor_nets',
    steps: [
      { id: 's1', description: 'Reach Cartography Level 5 by studying the Sunspire Coastline.', kind: 'level', targetId: 'cartography', requiredQty: 5 },
      { id: 's2', description: 'Dismantle Brass Automaton Drones in Sandstone Pass.', kind: 'kill', targetId: 'clockwork_scarab', requiredQty: 8 }
    ],
    rewards: { gp: 1400, items: [{ itemId: 'iron_scimitar', qty: 1 }, { itemId: 'mint_infusion', qty: 8 }], xp: { skill: 'combat', amount: 650 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'High inside the Cartographer\'s Spire, brass rings rotate slowly in shafts of golden dust. Detailed parchment routes blanket every cedar desk.' },
        { speaker: 'Navigator Zayd', side: 'left', text: 'Our coastal bearings are nearly complete, yet ancient clockwork drones still block the upper wagon pass. Study the coastline chart, then clear eight drones from the gorge.' },
        { speaker: 'You', side: 'right', text: 'I will calibrate the bearings and test my new blade in the canyon.' }
      ]
    ]
  },
  {
    id: 'act1_saffron_trail', act: 1, title: 'The Saffron Ledger',
    synopsis: 'Assemble a field expedition into Oasis Steppes and secure high-grade saffron and forged iron for the Citadel Exchange.',
    prerequisiteQuestId: 'act1_charting_pass',
    steps: [
      { id: 's1', description: 'Harvest and deliver Oasis Mint from Expedition.', kind: 'deliver', targetId: 'wild_mint', requiredQty: 16 },
      { id: 's2', description: 'Deliver Iron Ingots to the Citadel Forgemaster.', kind: 'deliver', targetId: 'iron_bar', requiredQty: 12 }
    ],
    rewards: { gp: 2800, items: [{ itemId: 'amber_ring', qty: 1 }, { itemId: 'grilled_mullet', qty: 24 }], xp: { skill: 'expedition', amount: 920 } },
    dialoguePages: [
      [
        { speaker: 'Guildmaster Tariq', side: 'left', text: 'With Sandstone Pass open, merchants from the Citadel Exchange are placing orders for highland botanicals and ironwork.' },
        { speaker: 'You', side: 'right', text: 'I have my field journal ready. I will survey the steppes and fire the iron furnaces.' }
      ]
    ]
  },
  {
    id: 'act1_damascus_horizon', act: 1, title: 'Crucible of Sunspire',
    synopsis: 'Prove your mastery across combat and smithing by defeating Basalt Monoliths in Towering Divide and charting the Meridian Compass.',
    prerequisiteQuestId: 'act1_saffron_trail',
    steps: [
      { id: 's1', description: 'Defeat Sandstone Sentinels in Sandstone Pass.', kind: 'kill', targetId: 'sandstone_sentinel', requiredQty: 10 },
      { id: 's2', description: 'Reach Smithing Level 20 to master Steelwork.', kind: 'level', targetId: 'smithing', requiredQty: 20 }
    ],
    rewards: { gp: 5500, items: [{ itemId: 'turquoise_amulet', qty: 1 }, { itemId: 'saffron_bream', qty: 20 }], xp: { skill: 'cartography', amount: 1500 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'From the highest battlement of Sunspire, the golden dunes stretch to the horizon. Every furnace, harbor dock, and bazaar tent hums with purpose.' },
        { speaker: 'Navigator Zayd', side: 'left', text: 'Master Steelwork and clear the canyon sentinels. Beyond Towering Divide lie the legendary Wootz veins of Damascus.' }
      ]
    ]
  },
  {
    id: 'act1_bazaar_charter', act: 1, title: 'Silk-Road Bazaar Syndicate',
    synopsis: 'Supply woven field gear to Sunspire Bazaar and prove your negotiating prowess across the coastal merchant stalls.',
    prerequisiteQuestId: 'act1_damascus_horizon',
    steps: [
      { id: 's1', description: 'Craft and deliver Woven Harvest Satchels to the Bazaar Guild.', kind: 'deliver', targetId: 'expedition_satchel', requiredQty: 3 },
      { id: 's2', description: 'Reach Trading Level 15 by closing bazaar deals.', kind: 'level', targetId: 'trading', requiredQty: 15 }
    ],
    rewards: { gp: 9000, items: [{ itemId: 'damascus_shield', qty: 1 }, { itemId: 'saffron_elixir', qty: 10 }], xp: { skill: 'trading', amount: 2200 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'Lanterns sway over the spice canopies of Sunspire Bazaar as brass scales ring with golden dinars.' },
        { speaker: 'Quartermaster Layla', side: 'left', text: 'Our field caravans need sturdy satchels and sharp negotiators. Craft three Woven Harvest Satchels and build your reputation to Trading Level 15.' },
        { speaker: 'You', side: 'right', text: 'The workshop looms and merchant ledgers will be humming before sundown.' }
      ]
    ]
  },
  {
    id: 'act1_colossus_trial', act: 1, title: 'Trial of the Sunspire Colossus',
    synopsis: 'Distill invigorating herbal tonics and march into the ancient crucible vaults to test your steel against the Basalt Monoliths.',
    prerequisiteQuestId: 'act1_bazaar_charter',
    steps: [
      { id: 's1', description: 'Brew and deliver Mint Focus Tonics to the Vanguard Apothecary.', kind: 'deliver', targetId: 'mint_infusion', requiredQty: 10 },
      { id: 's2', description: 'Defeat Iron-Visor Outriders in Towering Divide.', kind: 'kill', targetId: 'ironclad_raider', requiredQty: 10 }
    ],
    rewards: { gp: 16000, items: [{ itemId: 'damascus_blade', qty: 1 }, { itemId: 'emerald_gem', qty: 3 }], xp: { skill: 'combat', amount: 4200 } },
    dialoguePages: [
      [
        { speaker: 'Guildmaster Tariq', side: 'left', text: 'You have risen from harbor apprentice to master artisan. Now the deep crucible beckons — stock your toolbelt with fresh tonics and break the outrider vanguard in Towering Divide.' },
        { speaker: 'You', side: 'right', text: 'With Damascus steel in hand and Sunspire behind me, no construct will stand in the road.' }
      ]
    ]
  },
  {
    id: 'act1_sanctum_sovereign', act: 1, title: 'Sovereign of the Grand Sanctum',
    synopsis: 'Vanquish the volcanic guardians of Obsidian Crucible and earn the right to challenge the Level 99 Sunspire Prime Colossus.',
    prerequisiteQuestId: 'act1_colossus_trial',
    steps: [
      { id: 's1', description: 'Defeat the Kiln-Lord Magma Sentinel Boss in Obsidian Crucible.', kind: 'kill', targetId: 'boss_kiln_lord', requiredQty: 2 },
      { id: 's2', description: 'Smelt and deliver Sun-Steel Ingots forged from Orichalcum.', kind: 'deliver', targetId: 'orichalcum_bar', requiredQty: 5 }
    ],
    rewards: { gp: 45000, items: [{ itemId: 'royal_banquet', qty: 15 }, { itemId: 'solar_vigor', qty: 8 }], xp: { skill: 'combat', amount: 14000 } },
    dialoguePages: [
      [
        { speaker: 'Narrator', side: 'center', text: 'Above the volcanic foundry rises the gilded dome of the Grand Sanctum — sealed behind an ancient guild charter and guarded by towering brass colossi.' },
        { speaker: 'Guildmaster Tariq', side: 'left', text: 'Only masters who break the Kiln-Lord and smelt true Sun-Steel can withstand Solar Judgment at the summit. Acquire your Sanctum Charter from the Guild Outfitter when ready.' },
        { speaker: 'You', side: 'right', text: 'My forge is lit and my rations are packed. The summit belongs to Sunspire.' }
      ]
    ]
  }
];

// === MASTERY GUILD TASKS (Melvor Idle 2 Mastery Guild Modal) ===
export const MASTERY_TASKS: MasteryTaskDef[] = [
  // Mining
  { id: 'm_min_1', skill: 'mining', tier: 'Novice', points: 2, label: 'Mine 25 Sandstone or Clay', metricKey: 'skill_actions:mining', target: 25 },
  { id: 'm_min_2', skill: 'mining', tier: 'Easy', points: 4, label: 'Mine 100 Ore Veins', metricKey: 'skill_actions:mining', target: 100 },
  { id: 'm_min_3', skill: 'mining', tier: 'Adept', points: 6, label: 'Reach Mining Level 25', metricKey: 'skill_level:mining', target: 25 },
  { id: 'm_min_4', skill: 'mining', tier: 'Intermediate', points: 10, label: 'Mine 400 Ore Veins', metricKey: 'skill_actions:mining', target: 400 },
  { id: 'm_min_5', skill: 'mining', tier: 'Hard', points: 15, label: 'Reach Mining Level 50', metricKey: 'skill_level:mining', target: 50 },
  { id: 'm_min_6', skill: 'mining', tier: 'Expert', points: 25, label: 'Mine 1,500 Ore Veins', metricKey: 'skill_actions:mining', target: 1500 },
  // Woodcutting
  { id: 'm_wdc_1', skill: 'woodcutting', tier: 'Novice', points: 2, label: 'Chop 20 Timber Logs', metricKey: 'skill_actions:woodcutting', target: 20 },
  { id: 'm_wdc_2', skill: 'woodcutting', tier: 'Easy', points: 4, label: 'Chop 80 Timber Logs', metricKey: 'skill_actions:woodcutting', target: 80 },
  { id: 'm_wdc_3', skill: 'woodcutting', tier: 'Adept', points: 6, label: 'Reach Woodcutting Level 25', metricKey: 'skill_level:woodcutting', target: 25 },
  { id: 'm_wdc_4', skill: 'woodcutting', tier: 'Intermediate', points: 10, label: 'Chop 350 Timber Logs', metricKey: 'skill_actions:woodcutting', target: 350 },
  { id: 'm_wdc_5', skill: 'woodcutting', tier: 'Hard', points: 15, label: 'Reach Woodcutting Level 50', metricKey: 'skill_level:woodcutting', target: 50 },
  // Fishing
  { id: 'm_fsh_1', skill: 'fishing', tier: 'Novice', points: 2, label: 'Land 15 Reef Catches', metricKey: 'skill_actions:fishing', target: 15 },
  { id: 'm_fsh_2', skill: 'fishing', tier: 'Easy', points: 4, label: 'Land 75 Reef Catches', metricKey: 'skill_actions:fishing', target: 75 },
  { id: 'm_fsh_3', skill: 'fishing', tier: 'Adept', points: 6, label: 'Reach Fishing Level 25', metricKey: 'skill_level:fishing', target: 25 },
  { id: 'm_fsh_4', skill: 'fishing', tier: 'Intermediate', points: 10, label: 'Land 300 Reef Catches', metricKey: 'skill_actions:fishing', target: 300 },
  // Smithing
  { id: 'm_smt_1', skill: 'smithing', tier: 'Novice', points: 2, label: 'Forge 15 Ingots or Gear', metricKey: 'skill_actions:smithing', target: 15 },
  { id: 'm_smt_2', skill: 'smithing', tier: 'Easy', points: 4, label: 'Forge 75 Ingots or Gear', metricKey: 'skill_actions:smithing', target: 75 },
  { id: 'm_smt_3', skill: 'smithing', tier: 'Adept', points: 6, label: 'Reach Smithing Level 25', metricKey: 'skill_level:smithing', target: 25 },
  { id: 'm_smt_4', skill: 'smithing', tier: 'Hard', points: 15, label: 'Reach Smithing Level 50', metricKey: 'skill_level:smithing', target: 50 },
  // Fletching
  { id: 'm_flt_1', skill: 'fletching', tier: 'Novice', points: 2, label: 'Fletch 15 Bows or Arrows', metricKey: 'skill_actions:fletching', target: 15 },
  { id: 'm_flt_2', skill: 'fletching', tier: 'Easy', points: 4, label: 'Fletch 75 Bows or Arrows', metricKey: 'skill_actions:fletching', target: 75 },
  { id: 'm_flt_3', skill: 'fletching', tier: 'Adept', points: 6, label: 'Reach Fletching Level 25', metricKey: 'skill_level:fletching', target: 25 },
  // Cooking
  { id: 'm_cok_1', skill: 'cooking', tier: 'Novice', points: 2, label: 'Cook 20 Hearth Rations', metricKey: 'skill_actions:cooking', target: 20 },
  { id: 'm_cok_2', skill: 'cooking', tier: 'Easy', points: 4, label: 'Cook 100 Hearth Rations', metricKey: 'skill_actions:cooking', target: 100 },
  { id: 'm_cok_3', skill: 'cooking', tier: 'Adept', points: 6, label: 'Reach Cooking Level 25', metricKey: 'skill_level:cooking', target: 25 },
  // Firemaking
  { id: 'm_fmk_1', skill: 'firemaking', tier: 'Novice', points: 2, label: 'Burn 20 Logs in Kiln', metricKey: 'skill_actions:firemaking', target: 20 },
  { id: 'm_fmk_2', skill: 'firemaking', tier: 'Easy', points: 4, label: 'Burn 100 Logs in Kiln', metricKey: 'skill_actions:firemaking', target: 100 },
  { id: 'm_fmk_3', skill: 'firemaking', tier: 'Adept', points: 6, label: 'Reach Firemaking Level 25', metricKey: 'skill_level:firemaking', target: 25 },
  { id: 'm_fmk_4', skill: 'firemaking', tier: 'Intermediate', points: 10, label: 'Burn 400 Logs in Kiln', metricKey: 'skill_actions:firemaking', target: 400 },
  // Cartography
  { id: 'm_crt_1', skill: 'cartography', tier: 'Novice', points: 2, label: 'Complete 20 Chart Studies', metricKey: 'skill_actions:cartography', target: 20 },
  { id: 'm_crt_2', skill: 'cartography', tier: 'Easy', points: 4, label: 'Complete 100 Chart Studies', metricKey: 'skill_actions:cartography', target: 100 },
  { id: 'm_crt_3', skill: 'cartography', tier: 'Adept', points: 6, label: 'Reach Cartography Level 25', metricKey: 'skill_level:cartography', target: 25 },
  // Expedition
  { id: 'm_exp_1', skill: 'expedition', tier: 'Novice', points: 2, label: 'Finish 10 Field Expeditions', metricKey: 'skill_actions:expedition', target: 10 },
  { id: 'm_exp_2', skill: 'expedition', tier: 'Easy', points: 4, label: 'Finish 50 Field Expeditions', metricKey: 'skill_actions:expedition', target: 50 },
  { id: 'm_exp_3', skill: 'expedition', tier: 'Adept', points: 6, label: 'Reach Expedition Level 25', metricKey: 'skill_level:expedition', target: 25 },
  // Trading
  { id: 'm_trd_1', skill: 'trading', tier: 'Novice', points: 2, label: 'Close 20 Bazaar Deals', metricKey: 'skill_actions:trading', target: 20 },
  { id: 'm_trd_2', skill: 'trading', tier: 'Easy', points: 4, label: 'Close 100 Bazaar Deals', metricKey: 'skill_actions:trading', target: 100 },
  { id: 'm_trd_3', skill: 'trading', tier: 'Adept', points: 6, label: 'Reach Trading Level 25', metricKey: 'skill_level:trading', target: 25 },
  // Crafting
  { id: 'm_crf_1', skill: 'crafting', tier: 'Novice', points: 2, label: 'Craft 15 Workshop Items', metricKey: 'skill_actions:crafting', target: 15 },
  { id: 'm_crf_2', skill: 'crafting', tier: 'Easy', points: 4, label: 'Craft 80 Workshop Items', metricKey: 'skill_actions:crafting', target: 80 },
  { id: 'm_crf_3', skill: 'crafting', tier: 'Adept', points: 6, label: 'Reach Crafting Level 25', metricKey: 'skill_level:crafting', target: 25 },
  // Herbalism
  { id: 'm_hrb_1', skill: 'herbalism', tier: 'Novice', points: 2, label: 'Brew 15 Herbal Tonics', metricKey: 'skill_actions:herbalism', target: 15 },
  { id: 'm_hrb_2', skill: 'herbalism', tier: 'Easy', points: 4, label: 'Brew 75 Herbal Tonics', metricKey: 'skill_actions:herbalism', target: 75 },
  { id: 'm_hrb_3', skill: 'herbalism', tier: 'Adept', points: 6, label: 'Reach Herbalism Level 25', metricKey: 'skill_level:herbalism', target: 25 },
  // Combat
  { id: 'm_cmb_1', skill: 'combat', tier: 'Novice', points: 2, label: 'Defeat 10 Frontier Foes', metricKey: 'skill_actions:combat', target: 10 },
  { id: 'm_cmb_2', skill: 'combat', tier: 'Easy', points: 4, label: 'Defeat 50 Frontier Foes', metricKey: 'skill_actions:combat', target: 50 },
  { id: 'm_cmb_3', skill: 'combat', tier: 'Adept', points: 6, label: 'Reach Combat Level 25', metricKey: 'skill_level:combat', target: 25 },
  { id: 'm_cmb_4', skill: 'combat', tier: 'Hard', points: 15, label: 'Defeat 250 Frontier Foes', metricKey: 'skill_actions:combat', target: 250 }
];

// === TIERED SHOP GOLD SINKS (Healthy Challenging Economy from 350 GP -> 500,000 GP!) ===
export const SHOP_ITEMS: ShopItemDef[] = [
  { id: 'bank_slot_20', name: 'Vault Expansion (+16 Slots)', description: 'Expand your Sunspire Bank vault by 16 permanent slots. Cost scales per expansion.', category: 'bank', costGp: 400, maxPurchases: 12, icon: 'vault', effectText: '+16 Bank Slots' },
  { id: 'pickaxe_bronze', name: 'Steel Quarry Pickaxe', description: 'Speeds up all Mining swings by 10% across every cavern vein.', category: 'tools', costGp: 2200, maxPurchases: 1, icon: 'pickaxe', effectText: '-10% Mining Interval' },
  { id: 'pickaxe_damascus', name: 'Damascus Master Pickaxe', description: 'Stacks an additional 14% faster Mining speed for late-game Obsidian & Sun-Steel veins.', category: 'tools', costGp: 28000, maxPurchases: 1, icon: 'pickaxe', effectText: '-14% Mining Interval' },
  { id: 'axe_cedar', name: 'Sunspire Felling Axe', description: 'Cuts all Woodcutting intervals by 10%.', category: 'tools', costGp: 2200, maxPurchases: 1, icon: 'axe', effectText: '-10% Woodcutting Interval' },
  { id: 'axe_damascus', name: 'Cobalt Timber Cleaver', description: 'Stacks an additional 14% faster Woodcutting for Ironwood & Ebony trees.', category: 'tools', costGp: 28000, maxPurchases: 1, icon: 'axe', effectText: '-14% Woodcutting Interval' },
  { id: 'rod_brass', name: 'Brass-Reel Fishing Pole', description: 'Trims Fishing catch times by 10% across every harbor.', category: 'tools', costGp: 2600, maxPurchases: 1, icon: 'anchor', effectText: '-10% Fishing Interval' },
  { id: 'rod_cobalt', name: 'Deepwater Mariner Winch', description: 'Stacks an additional 14% faster Fishing for Monsoon Straits swordfish.', category: 'tools', costGp: 32000, maxPurchases: 1, icon: 'anchor', effectText: '-14% Fishing Interval' },
  { id: 'auto_eat_t1', name: 'Auto-Eat Satchel Tier I', description: 'Automatically consumes equipped Food when HP drops below 28% in Combat or Trading.', category: 'upgrades', costGp: 3500, maxPurchases: 1, icon: 'shield', effectText: 'Auto-Eat at 28% HP' },
  { id: 'auto_eat_t2', name: 'Auto-Eat Satchel Tier II', description: 'Upgrades Auto-Eat threshold to 48% HP — vital for surviving Mid-Game Boss Specials.', category: 'upgrades', costGp: 24000, maxPurchases: 1, icon: 'shield', effectText: 'Auto-Eat at 48% HP' },
  { id: 'auto_eat_t3', name: 'Auto-Eat Satchel Tier III', description: 'Elite 68% HP Auto-Eat trigger required for Meridian Observatory & Grand Sanctum Bosses.', category: 'upgrades', costGp: 135000, maxPurchases: 1, icon: 'shield', effectText: 'Auto-Eat at 68% HP' },
  { id: 'double_loot_charm', name: 'Guild Surveyor\'s Ledger', description: 'Grants +8% chance to double outputs across all gathering and artisan skills.', category: 'upgrades', costGp: 18500, maxPurchases: 1, icon: 'book', effectText: '+8% Global Doubling' },
  { id: 'preservation_bench', name: 'Masterwork Artisan Bench', description: 'Grants +10% resource preservation when Smithing, Fletching, Cooking, or Crafting.', category: 'upgrades', costGp: 26000, maxPurchases: 1, icon: 'hammer', effectText: '+10% Input Preservation' },
  { id: 'combat_tactics_manual', name: 'Vanguard War-Tactics Tome', description: 'Permanently boosts Combat Accuracy & Max Damage by +12% against all enemies & bosses.', category: 'upgrades', costGp: 65000, maxPurchases: 1, icon: 'book', effectText: '+12% Combat Power' },
  { id: 'permit_sanctum', name: 'Grand Sanctum Expedition Charter', description: 'Official Guild Seal granting combat access to Meridian Observatory (Lv 78) & Sunspire Grand Sanctum (Lv 99 Boss).', category: 'upgrades', costGp: 180000, maxPurchases: 1, icon: 'vault', effectText: 'Unlocks Endgame Zones' },
  { id: 'sunspire_grand_seal', name: 'Sovereign Sunspire Guild Seal', description: 'Ultimate prestige investment granting +15% Global XP & +10% Global Doubling across all 13 skills.', category: 'upgrades', costGp: 500000, maxPurchases: 1, icon: 'vault', effectText: '+15% Global XP & +10% Dbl' },
  { id: 'pack_rations', name: 'Harbor Provision Crate', description: 'Instantly stocks 20 Spiced Sardines in your Bank for emergency combat healing.', category: 'supplies', costGp: 480, maxPurchases: 99, icon: 'food', effectText: '+20 Spiced Sardines' }
];

// === CONTRACT MASTERS (Replaces Slayer Masters with Frontier Guild Wardens) ===
export const CONTRACT_MASTERS = [
  { id: 'warden_kuren', name: 'Warden Kuren', tier: 'Novice', minCombat: 1, areaIds: ['sandstone_pass', 'coral_causeway'], rewardGp: 220, accent: '#3e9960' },
  { id: 'warden_alfvin', name: 'Captain Rashid', tier: 'Adept', minCombat: 28, areaIds: ['towering_divide', 'saffron_badlands'], rewardGp: 950, accent: '#4da8d6' },
  { id: 'warden_galon', name: 'Marshal Idris', tier: 'Veteran', minCombat: 60, areaIds: ['citadel_vaults', 'meridian_observatory', 'sunspire_sanctum'], rewardGp: 3200, accent: '#d98a36' }
];
