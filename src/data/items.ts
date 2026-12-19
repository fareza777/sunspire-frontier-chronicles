import { ItemDef } from '../types/game';

// Balanced Economy: Early mats 2-12 GP, Mid mats 18-85 GP, Endgame/Boss Relics 180-2,400 GP
export const ITEMS: Record<string, ItemDef> = {
  // === ORES, MINERALS & GEMS ===
  sandstone: {
    id: 'sandstone', name: 'Sandstone', category: 'ore', value: 2,
    accent: '#c9a66b', secondary: '#8c6d3f', icon: 'rock',
    description: 'Warm desert quarried stone used for early tools and masonry.'
  },
  ochre_clay: {
    id: 'ochre_clay', name: 'Ochre Clay', category: 'ore', value: 3,
    accent: '#c46c3e', secondary: '#844020', icon: 'clay',
    description: 'Rich riverbank clay shaped into amphorae and kiln bricks.'
  },
  copper_ore: {
    id: 'copper_ore', name: 'Copper Ore', category: 'ore', value: 5,
    accent: '#d97736', secondary: '#7a3f1a', icon: 'ore',
    description: 'Raw red-orange copper mined from sunlit canyon veins.'
  },
  tin_ore: {
    id: 'tin_ore', name: 'Tin Ore', category: 'ore', value: 5,
    accent: '#9aa4ad', secondary: '#5e6873', icon: 'ore',
    description: 'Silvery mineral alloyed with copper to cast bronze.'
  },
  iron_ore: {
    id: 'iron_ore', name: 'Iron Ore', category: 'ore', value: 11,
    accent: '#9c7858', secondary: '#4f3d2e', icon: 'ore',
    description: 'Dense frontier iron prized by Sunspire forgemasters.'
  },
  coal_ore: {
    id: 'coal_ore', name: 'Basalt Coal', category: 'ore', value: 14,
    accent: '#4a4e57', secondary: '#23262b', icon: 'coal',
    description: 'High-heat furnace fuel required for steel and damascus alloys.'
  },
  silver_ore: {
    id: 'silver_ore', name: 'Silver Ore', category: 'ore', value: 24,
    accent: '#cdd6de', secondary: '#7e8a96', icon: 'ore',
    description: 'Lustrous vein silver used in astrolabes and trade filigree.'
  },
  gold_ore: {
    id: 'gold_ore', name: 'Sun-Gold Ore', category: 'ore', value: 42,
    accent: '#e5b53c', secondary: '#966b14', icon: 'ore',
    description: 'Gilded ore gleaming inside deep canyon fissures.'
  },
  damascus_ore: {
    id: 'damascus_ore', name: 'Wootz Ore', category: 'ore', value: 68,
    accent: '#59a6a0', secondary: '#245754', icon: 'ore',
    description: 'Rare crucible mineral that yields folded Damascus steel.'
  },
  cobalt_ore: {
    id: 'cobalt_ore', name: 'Star-Cobalt Ore', category: 'ore', value: 115,
    accent: '#3e7bd6', secondary: '#1c3e75', icon: 'ore',
    description: 'Deep azure metallic vein uncovered only by master navigators.'
  },
  obsidian_ore: {
    id: 'obsidian_ore', name: 'Volcanic Obsidian', category: 'ore', value: 165,
    accent: '#6f42b5', secondary: '#24143d', icon: 'ore',
    description: 'Razor-edged volcanic glass mined beneath the Obsidian Crucible.'
  },
  orichalcum_ore: {
    id: 'orichalcum_ore', name: 'Sun-Steel Ore', category: 'ore', value: 245,
    accent: '#f5a623', secondary: '#8c440a', icon: 'ore',
    description: 'Legendary crimson-gold desert alloy ore found in the deepest sanctums.'
  },
  amber_gem: {
    id: 'amber_gem', name: 'Sun Amber', category: 'gem', value: 45,
    accent: '#f09c2b', secondary: '#a6540c', icon: 'gem',
    description: 'Fossilized golden resin sparkling with warm light.'
  },
  turquoise_gem: {
    id: 'turquoise_gem', name: 'Reef Turquoise', category: 'gem', value: 95,
    accent: '#28b8a8', secondary: '#12635b', icon: 'gem',
    description: 'Polished sea-green gemstone treasured across caravan routes.'
  },
  emerald_gem: {
    id: 'emerald_gem', name: 'Oasis Emerald', category: 'gem', value: 160,
    accent: '#28c76f', secondary: '#0d5e31', icon: 'gem',
    description: 'Deep verdant emerald prized for masterwork rings and charms.'
  },
  ruby_gem: {
    id: 'ruby_gem', name: 'Crucible Ruby', category: 'gem', value: 240,
    accent: '#e63946', secondary: '#78121b', icon: 'gem',
    description: 'Fiery crimson jewel formed near volcanic basalt vents.'
  },
  lapis_gem: {
    id: 'lapis_gem', name: 'Lapis Lazuli', category: 'gem', value: 340,
    accent: '#2e5cd1', secondary: '#182f73', icon: 'gem',
    description: 'Celestial indigo stone flecked with natural brass pyrite.'
  },

  // === SMELTED BARS ===
  bronze_bar: {
    id: 'bronze_bar', name: 'Bronze Ingot', category: 'bar', value: 14,
    accent: '#c78342', secondary: '#73441b', icon: 'bar',
    description: 'Smelted copper and tin alloy for reliable early frontier gear.'
  },
  iron_bar: {
    id: 'iron_bar', name: 'Iron Ingot', category: 'bar', value: 26,
    accent: '#8c949c', secondary: '#4d5359', icon: 'bar',
    description: 'Sturdy forged iron ready for weapons, shields, and arrowheads.'
  },
  steel_bar: {
    id: 'steel_bar', name: 'Steel Ingot', category: 'bar', value: 52,
    accent: '#adb7c2', secondary: '#5b6673', icon: 'bar',
    description: 'Tempered iron hardened with basalt coal.'
  },
  silver_bar: {
    id: 'silver_bar', name: 'Silver Ingot', category: 'bar', value: 60,
    accent: '#dce3eb', secondary: '#8b96a3', icon: 'bar',
    description: 'Refined silver bar for compass rings and fine inlays.'
  },
  gold_bar: {
    id: 'gold_bar', name: 'Sun-Gold Ingot', category: 'bar', value: 98,
    accent: '#f5be3d', secondary: '#8f6310', icon: 'bar',
    description: 'Pure minted Sunspire bullion for royal filigree and amulets.'
  },
  damascus_bar: {
    id: 'damascus_bar', name: 'Damascus Ingot', category: 'bar', value: 145,
    accent: '#4db3ab', secondary: '#1f5e59', icon: 'bar',
    description: 'Water-patterned folded steel of legendary frontier edge.'
  },
  cobalt_bar: {
    id: 'cobalt_bar', name: 'Cobalt Ingot', category: 'bar', value: 265,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'bar',
    description: 'Feather-light azure alloy forged for expedition champions.'
  },
  orichalcum_bar: {
    id: 'orichalcum_bar', name: 'Sun-Steel Ingot', category: 'bar', value: 520,
    accent: '#f5a024', secondary: '#8c4408', icon: 'bar',
    description: 'Supreme solar-tempered metal capable of felling the Prime Colossus.'
  },

  // === TIMBER & CHARCOAL ===
  palm_log: {
    id: 'palm_log', name: 'Palm Timber', category: 'log', value: 3,
    accent: '#b88854', secondary: '#6e4d29', icon: 'log',
    description: 'Fibrous oasis palm wood suited for kindling and shafts.'
  },
  olive_log: {
    id: 'olive_log', name: 'Olive Wood', category: 'log', value: 7,
    accent: '#9c7e4c', secondary: '#544224', icon: 'log',
    description: 'Tight-grained wood favored by bowyers and carvers.'
  },
  cedar_log: {
    id: 'cedar_log', name: 'Cedar Timber', category: 'log', value: 15,
    accent: '#b5633c', secondary: '#6b341c', icon: 'log',
    description: 'Aromatic highland cedar prized for sturdy ships and longbows.'
  },
  cypress_log: {
    id: 'cypress_log', name: 'Cypress Timber', category: 'log', value: 28,
    accent: '#6f8753', secondary: '#3a4a2a', icon: 'log',
    description: 'Resilient coastal timber that resists salt and wind.'
  },
  sandalwood_log: {
    id: 'sandalwood_log', name: 'Sandalwood', category: 'log', value: 52,
    accent: '#c9784d', secondary: '#783c1e', icon: 'log',
    description: 'Fragrant golden heartwood burned in guild hearths.'
  },
  ironwood_log: {
    id: 'ironwood_log', name: 'Ironwood Timber', category: 'log', value: 94,
    accent: '#665b54', secondary: '#332c28', icon: 'log',
    description: 'Extraordinarily dense mountain timber rivaling forged bronze.'
  },
  ebony_log: {
    id: 'ebony_log', name: 'Ebony Heartwood', category: 'log', value: 170,
    accent: '#3b3642', secondary: '#17141c', icon: 'log',
    description: 'Jet-black royal timber harvested only by master woodsmen.'
  },
  charcoal: {
    id: 'charcoal', name: 'Kiln Charcoal', category: 'component', value: 7,
    accent: '#3e424a', secondary: '#1c1e24', icon: 'coal',
    description: 'Clean-burning kiln charcoal used in hearths and steelwork.'
  },

  // === RAW CATCHES & REEF FINDS ===
  raw_sardine: {
    id: 'raw_sardine', name: 'Raw Coral Sardine', category: 'fish', value: 4,
    accent: '#6ba8c7', secondary: '#366078', icon: 'fish',
    description: 'Small silver reef fish abundant in Shallow Cove.'
  },
  raw_mullet: {
    id: 'raw_mullet', name: 'Raw Bay Mullet', category: 'fish', value: 8,
    accent: '#4d96a6', secondary: '#24525c', icon: 'fish',
    description: 'Plump coastal catch favored by harbor cooks.'
  },
  raw_bream: {
    id: 'raw_bream', name: 'Raw Golden Bream', category: 'fish', value: 16,
    accent: '#d9a441', secondary: '#805a17', icon: 'fish',
    description: 'Shimmering saffron-finned fish of the Turquoise Channel.'
  },
  raw_snapper: {
    id: 'raw_snapper', name: 'Raw Red Snapper', category: 'fish', value: 28,
    accent: '#d45b4a', secondary: '#7a2c22', icon: 'fish',
    description: 'Hearty reef snapper caught off Sunspire Pier.'
  },
  raw_grouper: {
    id: 'raw_grouper', name: 'Raw Reef Grouper', category: 'fish', value: 46,
    accent: '#4c9973', secondary: '#1f4f37', icon: 'fish',
    description: 'Massive speckled reef fish prized in coastal banquets.'
  },
  raw_barracuda: {
    id: 'raw_barracuda', name: 'Raw Silver Barracuda', category: 'fish', value: 68,
    accent: '#7aa0bf', secondary: '#3b5870', icon: 'fish',
    description: 'Swift deepwater fish requiring steady rigging and skill.'
  },
  raw_swordfish: {
    id: 'raw_swordfish', name: 'Raw Royal Swordfish', category: 'fish', value: 118,
    accent: '#4078c7', secondary: '#183766', icon: 'fish',
    description: 'Monarch of the Monsoon Straits — finest culinary prize of the sea.'
  },
  pearl_shell: {
    id: 'pearl_shell', name: 'Nacre Pearl', category: 'relic', value: 75,
    accent: '#f0e6d2', secondary: '#b3a386', icon: 'pearl',
    description: 'Rare iridescent reef pearl sought by Sunspire jewellers.'
  },
  sunken_astrolabe: {
    id: 'sunken_astrolabe', name: 'Sunken Compass', category: 'relic', value: 190,
    accent: '#d9a648', secondary: '#7a5718', icon: 'compass',
    description: 'Weathered brass mariner instrument salvaged from deep currents.'
  },

  // === COOKED RATIONS (HEALING FOOD) ===
  roasted_sardine: {
    id: 'roasted_sardine', name: 'Spiced Sardines', category: 'food', value: 10,
    accent: '#d98a3b', secondary: '#804a16', icon: 'food', healAmount: 24,
    description: 'Crisp salt-crusted sardines. Restores 24 HP.'
  },
  grilled_mullet: {
    id: 'grilled_mullet', name: 'Cedar-Grilled Mullet', category: 'food', value: 20,
    accent: '#c76f34', secondary: '#6e3712', icon: 'food', healAmount: 48,
    description: 'Smoky cedar-grilled fillet. Restores 48 HP.'
  },
  caravan_ration: {
    id: 'caravan_ration', name: 'Caravan Date Bread', category: 'food', value: 32,
    accent: '#b57b3d', secondary: '#664018', icon: 'food', healAmount: 72,
    description: 'Travel-baked flatloaf with oasis dates and honey. Restores 72 HP.'
  },
  saffron_bream: {
    id: 'saffron_bream', name: 'Saffron Bream Tagine', category: 'food', value: 44,
    accent: '#e09b2d', secondary: '#85530d', icon: 'food', healAmount: 105,
    description: 'Aromatic golden fish stew. Restores 105 HP.'
  },
  harbor_snapper: {
    id: 'harbor_snapper', name: 'Sunspire Snapper Feast', category: 'food', value: 78,
    accent: '#c94c38', secondary: '#732316', icon: 'food', healAmount: 165,
    description: 'Hearty spiced harbor platter. Restores 165 HP.'
  },
  grouper_roast: {
    id: 'grouper_roast', name: 'Herb-Crusted Grouper', category: 'food', value: 120,
    accent: '#49a870', secondary: '#1c5433', icon: 'food', healAmount: 245,
    description: 'Tender coastal roast glazed with oasis mint. Restores 245 HP.'
  },
  barracuda_platter: {
    id: 'barracuda_platter', name: 'Spiced Barracuda Platter', category: 'food', value: 175,
    accent: '#7aa0bf', secondary: '#314c63', icon: 'food', healAmount: 340,
    description: 'Seared deepwater fillet infused with saffron butter. Restores 340 HP.'
  },
  royal_banquet: {
    id: 'royal_banquet', name: 'Royal Swordfish Banquet', category: 'food', value: 280,
    accent: '#f0b63a', secondary: '#7d520c', icon: 'food', healAmount: 490,
    description: 'Grand Sunspire citadel feast. Restores a massive 490 HP.'
  },

  // === BOTANICALS, HERBS & EXPEDITION FINDS ===
  wild_mint: {
    id: 'wild_mint', name: 'Oasis Mint', category: 'herb', value: 7,
    accent: '#3eab6b', secondary: '#1c5e38', icon: 'leaf',
    description: 'Cooling green leaves gathered near canyon springs.'
  },
  saffron_thread: {
    id: 'saffron_thread', name: 'Saffron Threads', category: 'botanical', value: 22,
    accent: '#e0642b', secondary: '#85310c', icon: 'leaf',
    description: 'Precious crimson blossoms harvested in the Saffron Steppes.'
  },
  myrrh_resin: {
    id: 'myrrh_resin', name: 'Myrrh Resin', category: 'botanical', value: 36,
    accent: '#b8763b', secondary: '#663c18', icon: 'resin',
    description: 'Aromatic golden bark resin prized by apothecaries.'
  },
  desert_truffle: {
    id: 'desert_truffle', name: 'Dune Truffle', category: 'botanical', value: 54,
    accent: '#8f6c4f', secondary: '#4d3623', icon: 'truffle',
    description: 'Savory subterranean delicacy tracked after winter rains.'
  },
  amber_nectar: {
    id: 'amber_nectar', name: 'Cedar Honey', category: 'botanical', value: 72,
    accent: '#ebb034', secondary: '#8c600b', icon: 'vial',
    description: 'Pure mountain nectar distilled into restorative tonics.'
  },
  linen_twine: {
    id: 'linen_twine', name: 'Woven Bowstring', category: 'component', value: 6,
    accent: '#d6c8a9', secondary: '#8c7d5e', icon: 'twine',
    description: 'Braided flax cord essential for bows and crossbows.'
  },
  feather_plume: {
    id: 'feather_plume', name: 'Vane Fletching', category: 'component', value: 5,
    accent: '#d9d2c5', secondary: '#877f72', icon: 'feather',
    description: 'Trimmed aerodynamic vanes for true-flying arrows.'
  },
  expedition_satchel: {
    id: 'expedition_satchel', name: 'Woven Harvest Satchel', category: 'tool', value: 45,
    accent: '#a87544', secondary: '#593b1d', icon: 'satchel',
    description: 'Crafted field satchel that boosts Expedition harvest yield and success.'
  },
  spice_bait: {
    id: 'spice_bait', name: 'Aromatic Reef Bait', category: 'component', value: 12,
    accent: '#d67e3a', secondary: '#7a4116', icon: 'pouch',
    description: 'Speeds up Fishing and Expedition tracking by 12%.'
  },

  // === HERBAL TONICS (TOOLBELT) ===
  mint_infusion: {
    id: 'mint_infusion', name: 'Mint Focus Tonic', category: 'tonic', value: 28,
    accent: '#3bc27d', secondary: '#1a6940', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+10% Skilling XP', xpPct: 10 },
    description: 'Refreshing herbal infusion granting +10% XP while active in Toolbelt.'
  },
  saffron_elixir: {
    id: 'saffron_elixir', name: 'Saffron Swiftness Brew', category: 'tonic', value: 64,
    accent: '#e8872c', secondary: '#8c490d', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+10% Action Speed', speedPct: 10 },
    description: 'Invigorating spiced brew trimming 10% off action timers.'
  },
  myrrh_draught: {
    id: 'myrrh_draught', name: 'Ironbark Vigor Tonic', category: 'tonic', value: 98,
    accent: '#b5563c', secondary: '#612718', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+15% Combat Damage', damagePct: 15 },
    description: 'Resinous highland draught boosting Combat damage by 15%.'
  },
  zenith_elixir: {
    id: 'zenith_elixir', name: 'Zenith Clarity Elixir', category: 'tonic', value: 185,
    accent: '#4a8cf0', secondary: '#1a3b7a', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+18% XP & +12% Speed', xpPct: 18, speedPct: 12 },
    description: 'Distilled nectar & emerald-filtered elixir for grandmaster training.'
  },
  solar_vigor: {
    id: 'solar_vigor', name: 'Sun-Gold Champion Draught', category: 'tonic', value: 240,
    accent: '#f5b832', secondary: '#8c5a08', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+24% Combat Damage & +10% Speed', damagePct: 24, speedPct: 10 },
    description: 'Elixir of the Sanctum Guard engineered for endgame Boss trials.'
  },

  // === WEAPONS, BOWS & AMMO ===
  bronze_scimitar: {
    id: 'bronze_scimitar', name: 'Bronze Scimitar', category: 'weapon', value: 45,
    accent: '#c78342', secondary: '#6e4219', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 1,
    stats: { attackBonus: 11, strengthBonus: 13, accuracyRating: 1050, attackSpeedMs: 2450 },
    description: 'Curved frontier blade balanced for swift slashes.'
  },
  iron_scimitar: {
    id: 'iron_scimitar', name: 'Iron Scimitar', category: 'weapon', value: 95,
    accent: '#919aa3', secondary: '#4d545c', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 10,
    stats: { attackBonus: 24, strengthBonus: 28, accuracyRating: 2300, attackSpeedMs: 2400 },
    description: 'Reliable hammered iron sabre carried by caravan guards.'
  },
  steel_shamshir: {
    id: 'steel_shamshir', name: 'Steel Shamshir', category: 'weapon', value: 210,
    accent: '#b8c4d1', secondary: '#5f6c7a', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 25,
    stats: { attackBonus: 44, strengthBonus: 50, accuracyRating: 4400, attackSpeedMs: 2300 },
    description: 'Deeply curved tempered steel blade with lethal precision.'
  },
  damascus_blade: {
    id: 'damascus_blade', name: 'Damascus Kilij', category: 'weapon', value: 520,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 45,
    stats: { attackBonus: 78, strengthBonus: 88, accuracyRating: 8200, attackSpeedMs: 2200 },
    description: 'Watered-steel masterwork forged in Sunspire crucibles.'
  },
  cobalt_halberd: {
    id: 'cobalt_halberd', name: 'Cobalt Spear-Blade', category: 'weapon', value: 980,
    accent: '#4a8cf0', secondary: '#1d4080', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 65,
    stats: { attackBonus: 118, strengthBonus: 134, accuracyRating: 12800, attackSpeedMs: 2150 },
    description: 'Azure-alloyed polearm built to pierce heavy construct plating.'
  },
  sunsteel_greatsword: {
    id: 'sunsteel_greatsword', name: 'Sun-Steel Sovereign Blade', category: 'weapon', value: 2100,
    accent: '#f5a623', secondary: '#8c440a', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 82,
    stats: { attackBonus: 168, strengthBonus: 192, accuracyRating: 18400, attackSpeedMs: 2100 },
    description: 'Forged from Sun-Steel ingots — supreme weapon of the Grand Sanctum.'
  },
  olive_bow: {
    id: 'olive_bow', name: 'Olive Recurve Bow', category: 'weapon', value: 65,
    accent: '#9c7e4c', secondary: '#524022', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 1,
    stats: { rangedBonus: 17, strengthBonus: 16, accuracyRating: 1450, attackSpeedMs: 2500 },
    description: 'Compact desert recurve bow crafted from seasoned olive wood.'
  },
  cedar_bow: {
    id: 'cedar_bow', name: 'Cedar Composite Bow', category: 'weapon', value: 185,
    accent: '#b5633c', secondary: '#663118', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 20,
    stats: { rangedBonus: 40, strengthBonus: 44, accuracyRating: 4100, attackSpeedMs: 2350 },
    description: 'High-draw highland cedar bow prized by canyon scouts.'
  },
  ironwood_bow: {
    id: 'ironwood_bow', name: 'Ironwood Warbow', category: 'weapon', value: 490,
    accent: '#6b5e55', secondary: '#362e29', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 45,
    stats: { rangedBonus: 78, strengthBonus: 84, accuracyRating: 8500, attackSpeedMs: 2200 },
    description: 'Unbending mountain warbow capable of punching through basalt armor.'
  },
  ebony_longbow: {
    id: 'ebony_longbow', name: 'Ebony Horizon Warbow', category: 'weapon', value: 1450,
    accent: '#4a4357', secondary: '#1c1824', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 75,
    stats: { rangedBonus: 142, strengthBonus: 158, accuracyRating: 15600, attackSpeedMs: 2050 },
    description: 'Royal ebony bow braced with cobalt cams for devastating long-range strikes.'
  },
  bronze_arrows: {
    id: 'bronze_arrows', name: 'Bronze Arrows', category: 'ammo', value: 3,
    accent: '#c78342', secondary: '#73441b', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 1,
    stats: { rangedBonus: 8, strengthBonus: 8 },
    description: 'Balanced bronze-tipped arrows for recurve bows.'
  },
  steel_arrows: {
    id: 'steel_arrows', name: 'Steel Arrows', category: 'ammo', value: 9,
    accent: '#adb7c2', secondary: '#58626e', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 20,
    stats: { rangedBonus: 22, strengthBonus: 24 },
    description: 'Armor-piercing bodkin steel arrows.'
  },
  damascus_arrows: {
    id: 'damascus_arrows', name: 'Damascus Arrows', category: 'ammo', value: 24,
    accent: '#47cfc4', secondary: '#195c57', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 45,
    stats: { rangedBonus: 44, strengthBonus: 48 },
    description: 'Folded-steel broadheads engineered for elite canyon constructs.'
  },
  sunsteel_arrows: {
    id: 'sunsteel_arrows', name: 'Sun-Steel Arrows', category: 'ammo', value: 58,
    accent: '#f5a623', secondary: '#8c440a', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 75,
    stats: { rangedBonus: 78, strengthBonus: 85 },
    description: 'Incandescent solar-forged war arrows that shatter colossal plating.'
  },

  // === ARMOUR & JEWELLERY ===
  bronze_shield: {
    id: 'bronze_shield', name: 'Bronze Buckler', category: 'armour', value: 55,
    accent: '#c78342', secondary: '#6e4219', icon: 'shield',
    equipSlot: 'offhand', levelReq: 1,
    stats: { defenceBonus: 15, evasionRating: 1150, resistancePct: 4 },
    description: 'Round hammered bronze targe with sunburst boss.'
  },
  iron_helm: {
    id: 'iron_helm', name: 'Iron Visor Helm', category: 'armour', value: 88,
    accent: '#8c949c', secondary: '#484e54', icon: 'helm',
    equipSlot: 'helmet', levelReq: 8,
    stats: { defenceBonus: 18, evasionRating: 1450, resistancePct: 4 },
    description: 'Full-face riveted visor helm protecting against canyon sand and blows.'
  },
  steel_cuirass: {
    id: 'steel_cuirass', name: 'Steel Lamellar Coat', category: 'armour', value: 225,
    accent: '#aeb8c4', secondary: '#57616e', icon: 'chest',
    equipSlot: 'chest', levelReq: 22,
    stats: { defenceBonus: 42, evasionRating: 3200, resistancePct: 9 },
    description: 'Interlocking tempered steel scales sewn onto desert canvas.'
  },
  damascus_helm: {
    id: 'damascus_helm', name: 'Damascus Turban-Helm', category: 'armour', value: 440,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'helm',
    equipSlot: 'helmet', levelReq: 42,
    stats: { defenceBonus: 46, evasionRating: 3900, resistancePct: 8 },
    description: 'Fluted steel conical helm inlaid with turquoise scrollwork.'
  },
  damascus_cuirass: {
    id: 'damascus_cuirass', name: 'Damascus Mirror-Plate', category: 'armour', value: 640,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'chest',
    equipSlot: 'chest', levelReq: 46,
    stats: { defenceBonus: 72, evasionRating: 5800, resistancePct: 14 },
    description: 'Polished circular-plate desert harness deflecting heavy cleaves.'
  },
  damascus_shield: {
    id: 'damascus_shield', name: 'Damascus Kalkan', category: 'armour', value: 420,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'shield',
    equipSlot: 'offhand', levelReq: 40,
    stats: { defenceBonus: 56, evasionRating: 4800, resistancePct: 12 },
    description: 'Iconic domed shield inlaid with turquoise and folded steel.'
  },
  cobalt_helm: {
    id: 'cobalt_helm', name: 'Cobalt Aegis Helm', category: 'armour', value: 880,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'helm',
    equipSlot: 'helmet', levelReq: 64,
    stats: { defenceBonus: 78, evasionRating: 6900, resistancePct: 11 },
    description: 'Sealed azure-steel visor helmet forged for deep crucible raids.'
  },
  cobalt_cuirass: {
    id: 'cobalt_cuirass', name: 'Cobalt Vanguard Plate', category: 'armour', value: 1280,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'chest',
    equipSlot: 'chest', levelReq: 68,
    stats: { defenceBonus: 114, evasionRating: 9600, resistancePct: 18 },
    description: 'Featherweight azure lamellar breastplate with exceptional shock absorption.'
  },
  cobalt_shield: {
    id: 'cobalt_shield', name: 'Cobalt Bastion Shield', category: 'armour', value: 940,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'shield',
    equipSlot: 'offhand', levelReq: 65,
    stats: { defenceBonus: 92, evasionRating: 8200, resistancePct: 16 },
    description: 'Reinforced azure tower-buckler that blunts colossal blows.'
  },
  sunsteel_cuirass: {
    id: 'sunsteel_cuirass', name: 'Sun-Steel Sanctum Plate', category: 'armour', value: 2400,
    accent: '#f5a623', secondary: '#8c440a', icon: 'chest',
    equipSlot: 'chest', levelReq: 84,
    stats: { defenceBonus: 164, evasionRating: 14200, resistancePct: 24 },
    description: 'Gilded solar-forged armor worn by champions of the Grand Sanctum.'
  },
  amber_ring: {
    id: 'amber_ring', name: 'Sun-Amber Signet', category: 'armour', value: 145,
    accent: '#f09c2b', secondary: '#96520e', icon: 'ring',
    equipSlot: 'ring', levelReq: 1,
    stats: { attackBonus: 10, defenceBonus: 10, accuracyRating: 950, evasionRating: 950 },
    description: 'Silver-band guild signet set with luminous desert amber.'
  },
  emerald_ring: {
    id: 'emerald_ring', name: 'Oasis Emerald Ring', category: 'armour', value: 420,
    accent: '#28c76f', secondary: '#0d5e31', icon: 'ring',
    equipSlot: 'ring', levelReq: 35,
    stats: { attackBonus: 26, defenceBonus: 28, accuracyRating: 2600, evasionRating: 2600, resistancePct: 3 },
    description: 'Sun-gold ring crowned with a flawless oasis emerald.'
  },
  ruby_amulet: {
    id: 'ruby_amulet', name: 'Crucible Ruby Medallion', category: 'armour', value: 780,
    accent: '#e63946', secondary: '#78121b', icon: 'amulet',
    equipSlot: 'amulet', levelReq: 55,
    stats: { attackBonus: 48, strengthBonus: 54, accuracyRating: 5200, resistancePct: 6 },
    description: 'Blazing volcanic ruby pendant that empowers every weapon strike.'
  },
  caravan_cloak: {
    id: 'caravan_cloak', name: 'Sunspire Cloak', category: 'armour', value: 115,
    accent: '#28857c', secondary: '#134742', icon: 'cape',
    equipSlot: 'cape', levelReq: 1,
    stats: { defenceBonus: 14, evasionRating: 1350, resistancePct: 5 },
    description: 'Heavy woven teal mantle worn by guild outriders.'
  },
  leather_greaves: {
    id: 'leather_greaves', name: 'Reinforced Greaves', category: 'armour', value: 110,
    accent: '#9c6e44', secondary: '#573a1f', icon: 'legs',
    equipSlot: 'legs', levelReq: 10,
    stats: { defenceBonus: 22, evasionRating: 1850, resistancePct: 5 },
    description: 'Cured desert leather leg guards braced with iron strips.'
  },
  cobalt_greaves: {
    id: 'cobalt_greaves', name: 'Cobalt Plate Greaves', category: 'armour', value: 840,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'legs',
    equipSlot: 'legs', levelReq: 62,
    stats: { defenceBonus: 72, evasionRating: 6400, resistancePct: 10 },
    description: 'Articulated azure steel leg plates for heavy boss engagements.'
  },
  expedition_boots: {
    id: 'expedition_boots', name: 'Frontier Striders', category: 'armour', value: 95,
    accent: '#7a5838', secondary: '#402c19', icon: 'boots',
    equipSlot: 'boots', levelReq: 5,
    stats: { defenceBonus: 14, evasionRating: 1500, resistancePct: 3 },
    description: 'High-laced sandstone-dust boots built for endless marches.'
  },
  turquoise_amulet: {
    id: 'turquoise_amulet', name: 'Mariner Medallion', category: 'armour', value: 240,
    accent: '#28b8a8', secondary: '#12635b', icon: 'amulet',
    equipSlot: 'amulet', levelReq: 15,
    stats: { attackBonus: 18, strengthBonus: 18, accuracyRating: 1600, resistancePct: 4 },
    description: 'Compass-etched turquoise pendant worn by senior captains.'
  },
  artisan_gloves: {
    id: 'artisan_gloves', name: 'Forge Gauntlets', category: 'armour', value: 125,
    accent: '#8a6b52', secondary: '#4a3627', icon: 'gloves',
    equipSlot: 'gloves', levelReq: 10,
    stats: { attackBonus: 12, defenceBonus: 14, accuracyRating: 1100 },
    description: 'Heat-treated leather and iron-knuckle artisan gloves.'
  },

  // === BOSS-EXCLUSIVE LEGENDARY RELICS & GEAR ===
  warden_maul: {
    id: 'warden_maul', name: 'Warden\'s Dune-Maul', category: 'weapon', value: 380,
    accent: '#d99638', secondary: '#6b4212', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 15,
    stats: { attackBonus: 34, strengthBonus: 42, accuracyRating: 3100, attackSpeedMs: 2550 },
    description: 'Boss Relic from Dune-Hammer Warden. Heavy sandstone-crushing war-maul.'
  },
  abyssal_aegis: {
    id: 'abyssal_aegis', name: 'Abyssal Pearl Aegis', category: 'armour', value: 650,
    accent: '#24ccb9', secondary: '#0d574f', icon: 'shield',
    equipSlot: 'offhand', levelReq: 28,
    stats: { defenceBonus: 48, evasionRating: 4100, resistancePct: 11 },
    description: 'Boss Relic from Abyssal Pearl Construct. Iridescent reef-forged shield.'
  },
  monolith_gauntlets: {
    id: 'monolith_gauntlets', name: 'Monolith Crush-Gauntlets', category: 'armour', value: 920,
    accent: '#596373', secondary: '#242933', icon: 'gloves',
    equipSlot: 'gloves', levelReq: 42,
    stats: { attackBonus: 38, strengthBonus: 44, defenceBonus: 36, accuracyRating: 3800, resistancePct: 5 },
    description: 'Boss Relic from Basalt Monolith Tyrant. Imbued with immense strike force.'
  },
  juggernaut_cloak: {
    id: 'juggernaut_cloak', name: 'Dune-Forge Mantle', category: 'armour', value: 1350,
    accent: '#e0642b', secondary: '#73290b', icon: 'cape',
    equipSlot: 'cape', levelReq: 56,
    stats: { attackBonus: 32, defenceBonus: 58, evasionRating: 5600, resistancePct: 10 },
    description: 'Boss Relic from Dune-Forge Juggernaut. Heat-woven crimson desert mantle.'
  },
  crucible_boots: {
    id: 'crucible_boots', name: 'Kiln-Lord Sabatons', category: 'armour', value: 1650,
    accent: '#c9382e', secondary: '#591410', icon: 'boots',
    equipSlot: 'boots', levelReq: 68,
    stats: { defenceBonus: 66, evasionRating: 6800, resistancePct: 9, strengthBonus: 26 },
    description: 'Boss Relic from Kiln-Lord Magma Sentinel. Unyielding obsidian greave-boots.'
  },
  zenith_signet: {
    id: 'zenith_signet', name: 'Zenith Astrolabe Signet', category: 'armour', value: 2250,
    accent: '#5482f5', secondary: '#1c3275', icon: 'ring',
    equipSlot: 'ring', levelReq: 80,
    stats: { attackBonus: 68, strengthBonus: 72, defenceBonus: 58, accuracyRating: 8400, evasionRating: 7800, resistancePct: 6 },
    description: 'Boss Relic from Zenith Astrolabe Sovereign. Aligns every strike with precision.'
  },
  colossus_crown: {
    id: 'colossus_crown', name: 'Sunspire Prime Crown-Helm', category: 'armour', value: 3600,
    accent: '#ffd04d', secondary: '#8c5d0b', icon: 'helm',
    equipSlot: 'helmet', levelReq: 90,
    stats: { attackBonus: 74, strengthBonus: 82, defenceBonus: 125, accuracyRating: 10500, evasionRating: 12500, resistancePct: 16 },
    description: 'Supreme Boss Relic from the Sunspire Prime Colossus. Pinnacle emblem of victory.'
  }
};

export const ITEM_LIST = Object.values(ITEMS);
