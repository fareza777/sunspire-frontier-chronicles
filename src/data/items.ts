import { ItemDef } from '../types/game';

export const ITEMS: Record<string, ItemDef> = {
  // === ORES, MINERALS & GEMS ===
  sandstone: {
    id: 'sandstone', name: 'Sandstone', category: 'ore', value: 6,
    accent: '#c9a66b', secondary: '#8c6d3f', icon: 'rock',
    description: 'Warm desert quarried stone used for early tools and masonry.'
  },
  ochre_clay: {
    id: 'ochre_clay', name: 'Ochre Clay', category: 'ore', value: 9,
    accent: '#c46c3e', secondary: '#844020', icon: 'clay',
    description: 'Rich riverbank clay shaped into amphorae and kiln bricks.'
  },
  copper_ore: {
    id: 'copper_ore', name: 'Copper Ore', category: 'ore', value: 14,
    accent: '#d97736', secondary: '#7a3f1a', icon: 'ore',
    description: 'Raw red-orange copper mined from sunlit canyon veins.'
  },
  tin_ore: {
    id: 'tin_ore', name: 'Tin Ore', category: 'ore', value: 14,
    accent: '#9aa4ad', secondary: '#5e6873', icon: 'ore',
    description: 'Silvery mineral alloyed with copper to cast bronze.'
  },
  iron_ore: {
    id: 'iron_ore', name: 'Iron Ore', category: 'ore', value: 26,
    accent: '#9c7858', secondary: '#4f3d2e', icon: 'ore',
    description: 'Dense frontier iron prized by Sunspire forgemasters.'
  },
  coal_ore: {
    id: 'coal_ore', name: 'Basalt Coal', category: 'ore', value: 32,
    accent: '#4a4e57', secondary: '#23262b', icon: 'coal',
    description: 'High-heat furnace fuel required for steel and damascus alloys.'
  },
  silver_ore: {
    id: 'silver_ore', name: 'Silver Ore', category: 'ore', value: 58,
    accent: '#cdd6de', secondary: '#7e8a96', icon: 'ore',
    description: 'Lustrous vein silver used in astrolabes and trade filigree.'
  },
  gold_ore: {
    id: 'gold_ore', name: 'Sun-Gold Ore', category: 'ore', value: 95,
    accent: '#e5b53c', secondary: '#966b14', icon: 'ore',
    description: 'Gilded ore gleaming inside deep canyon fissures.'
  },
  damascus_ore: {
    id: 'damascus_ore', name: 'Wootz Ore', category: 'ore', value: 145,
    accent: '#59a6a0', secondary: '#245754', icon: 'ore',
    description: 'Rare crucible mineral that yields folded Damascus steel.'
  },
  cobalt_ore: {
    id: 'cobalt_ore', name: 'Star-Cobalt Ore', category: 'ore', value: 240,
    accent: '#3e7bd6', secondary: '#1c3e75', icon: 'ore',
    description: 'Deep azure metallic vein uncovered only by master navigators.'
  },
  amber_gem: {
    id: 'amber_gem', name: 'Sun Amber', category: 'gem', value: 120,
    accent: '#f09c2b', secondary: '#a6540c', icon: 'gem',
    description: 'Fossilized golden resin sparkling with warm light.'
  },
  turquoise_gem: {
    id: 'turquoise_gem', name: 'Reef Turquoise', category: 'gem', value: 210,
    accent: '#28b8a8', secondary: '#12635b', icon: 'gem',
    description: 'Polished sea-green gemstone treasured across caravan routes.'
  },
  lapis_gem: {
    id: 'lapis_gem', name: 'Lapis Lazuli', category: 'gem', value: 360,
    accent: '#2e5cd1', secondary: '#182f73', icon: 'gem',
    description: 'Celestial indigo stone flecked with natural brass pyrite.'
  },

  // === SMELTED BARS ===
  bronze_bar: {
    id: 'bronze_bar', name: 'Bronze Ingot', category: 'bar', value: 36,
    accent: '#c78342', secondary: '#73441b', icon: 'bar',
    description: 'Smelted copper and tin alloy for reliable early frontier gear.'
  },
  iron_bar: {
    id: 'iron_bar', name: 'Iron Ingot', category: 'bar', value: 64,
    accent: '#8c949c', secondary: '#4d5359', icon: 'bar',
    description: 'Sturdy forged iron ready for weapons, shields, and arrowheads.'
  },
  steel_bar: {
    id: 'steel_bar', name: 'Steel Ingot', category: 'bar', value: 118,
    accent: '#adb7c2', secondary: '#5b6673', icon: 'bar',
    description: 'Tempered iron hardened with basalt coal.'
  },
  silver_bar: {
    id: 'silver_bar', name: 'Silver Ingot', category: 'bar', value: 130,
    accent: '#dce3eb', secondary: '#8b96a3', icon: 'bar',
    description: 'Refined silver bar for compass rings and fine inlays.'
  },
  damascus_bar: {
    id: 'damascus_bar', name: 'Damascus Ingot', category: 'bar', value: 295,
    accent: '#4db3ab', secondary: '#1f5e59', icon: 'bar',
    description: 'Water-patterned folded steel of legendary frontier edge.'
  },
  cobalt_bar: {
    id: 'cobalt_bar', name: 'Cobalt Ingot', category: 'bar', value: 490,
    accent: '#4a8cf0', secondary: '#1e4282', icon: 'bar',
    description: 'Feather-light azure alloy forged for expedition champions.'
  },

  // === TIMBER & CHARCOAL ===
  palm_log: {
    id: 'palm_log', name: 'Palm Timber', category: 'log', value: 8,
    accent: '#b88854', secondary: '#6e4d29', icon: 'log',
    description: 'Fibrous oasis palm wood suited for kindling and shafts.'
  },
  olive_log: {
    id: 'olive_log', name: 'Olive Wood', category: 'log', value: 18,
    accent: '#9c7e4c', secondary: '#544224', icon: 'log',
    description: 'Tight-grained wood favored by bowyers and carvers.'
  },
  cedar_log: {
    id: 'cedar_log', name: 'Cedar Timber', category: 'log', value: 34,
    accent: '#b5633c', secondary: '#6b341c', icon: 'log',
    description: 'Aromatic highland cedar prized for sturdy ships and longbows.'
  },
  cypress_log: {
    id: 'cypress_log', name: 'Cypress Timber', category: 'log', value: 58,
    accent: '#6f8753', secondary: '#3a4a2a', icon: 'log',
    description: 'Resilient coastal timber that resists salt and wind.'
  },
  sandalwood_log: {
    id: 'sandalwood_log', name: 'Sandalwood', category: 'log', value: 105,
    accent: '#c9784d', secondary: '#783c1e', icon: 'log',
    description: 'Fragrant golden heartwood burned in guild hearths.'
  },
  ironwood_log: {
    id: 'ironwood_log', name: 'Ironwood Timber', category: 'log', value: 185,
    accent: '#665b54', secondary: '#332c28', icon: 'log',
    description: 'Extraordinarily dense mountain timber rivaling forged bronze.'
  },
  charcoal: {
    id: 'charcoal', name: 'Kiln Charcoal', category: 'component', value: 16,
    accent: '#3e424a', secondary: '#1c1e24', icon: 'coal',
    description: 'Clean-burning kiln charcoal used in hearths and steelwork.'
  },

  // === RAW CATCHES & REEF FINDS ===
  raw_sardine: {
    id: 'raw_sardine', name: 'Raw Coral Sardine', category: 'fish', value: 10,
    accent: '#6ba8c7', secondary: '#366078', icon: 'fish',
    description: 'Small silver reef fish abundant in Shallow Cove.'
  },
  raw_mullet: {
    id: 'raw_mullet', name: 'Raw Bay Mullet', category: 'fish', value: 18,
    accent: '#4d96a6', secondary: '#24525c', icon: 'fish',
    description: 'Plump coastal catch favored by harbor cooks.'
  },
  raw_bream: {
    id: 'raw_bream', name: 'Raw Golden Bream', category: 'fish', value: 32,
    accent: '#d9a441', secondary: '#805a17', icon: 'fish',
    description: 'Shimmering saffron-finned fish of the Turquoise Channel.'
  },
  raw_snapper: {
    id: 'raw_snapper', name: 'Raw Red Snapper', category: 'fish', value: 58,
    accent: '#d45b4a', secondary: '#7a2c22', icon: 'fish',
    description: 'Hearty reef snapper caught off Sunspire Pier.'
  },
  raw_barracuda: {
    id: 'raw_barracuda', name: 'Raw Silver Barracuda', category: 'fish', value: 104,
    accent: '#7aa0bf', secondary: '#3b5870', icon: 'fish',
    description: 'Swift deepwater fish requiring steady rigging and skill.'
  },
  pearl_shell: {
    id: 'pearl_shell', name: 'Nacre Pearl', category: 'relic', value: 260,
    accent: '#f0e6d2', secondary: '#b3a386', icon: 'pearl',
    description: 'Rare iridescent reef pearl sought by Sunspire jewellers.'
  },
  sunken_astrolabe: {
    id: 'sunken_astrolabe', name: 'Sunken Compass', category: 'relic', value: 420,
    accent: '#d9a648', secondary: '#7a5718', icon: 'compass',
    description: 'Weathered brass mariner instrument salvaged from deep currents.'
  },

  // === COOKED RATIONS (HEALING FOOD) ===
  roasted_sardine: {
    id: 'roasted_sardine', name: 'Spiced Sardines', category: 'food', value: 22,
    accent: '#d98a3b', secondary: '#804a16', icon: 'food', healAmount: 24,
    description: 'Crisp salt-crusted sardines. Restores 24 HP in combat or trade.'
  },
  grilled_mullet: {
    id: 'grilled_mullet', name: 'Cedar-Grilled Mullet', category: 'food', value: 40,
    accent: '#c76f34', secondary: '#6e3712', icon: 'food', healAmount: 48,
    description: 'Smoky cedar-grilled fillet. Restores 48 HP.'
  },
  saffron_bream: {
    id: 'saffron_bream', name: 'Saffron Bream Tagine', category: 'food', value: 78,
    accent: '#e09b2d', secondary: '#85530d', icon: 'food', healAmount: 85,
    description: 'Aromatic golden fish stew. Restores 85 HP.'
  },
  harbor_snapper: {
    id: 'harbor_snapper', name: 'Sunspire Snapper Feast', category: 'food', value: 135,
    accent: '#c94c38', secondary: '#732316', icon: 'food', healAmount: 145,
    description: 'Hearty spiced harbor platter. Restores 145 HP.'
  },
  caravan_ration: {
    id: 'caravan_ration', name: 'Caravan Date Bread', category: 'food', value: 65,
    accent: '#b57b3d', secondary: '#664018', icon: 'food', healAmount: 72,
    description: 'Travel-baked flatloaf with oasis dates and honey. Restores 72 HP.'
  },

  // === BOTANICALS, HERBS & EXPEDITION FINDS ===
  wild_mint: {
    id: 'wild_mint', name: 'Oasis Mint', category: 'herb', value: 16,
    accent: '#3eab6b', secondary: '#1c5e38', icon: 'leaf',
    description: 'Cooling green leaves gathered near canyon springs.'
  },
  saffron_thread: {
    id: 'saffron_thread', name: 'Saffron Threads', category: 'botanical', value: 44,
    accent: '#e0642b', secondary: '#85310c', icon: 'leaf',
    description: 'Precious crimson blossoms harvested in the Saffron Steppes.'
  },
  myrrh_resin: {
    id: 'myrrh_resin', name: 'Myrrh Resin', category: 'botanical', value: 68,
    accent: '#b8763b', secondary: '#663c18', icon: 'resin',
    description: 'Aromatic golden bark resin prized by apothecaries.'
  },
  desert_truffle: {
    id: 'desert_truffle', name: 'Dune Truffle', category: 'botanical', value: 92,
    accent: '#8f6c4f', secondary: '#4d3623', icon: 'truffle',
    description: 'Savory subterranean delicacy tracked after winter rains.'
  },
  amber_nectar: {
    id: 'amber_nectar', name: 'Cedar Honey', category: 'botanical', value: 120,
    accent: '#ebb034', secondary: '#8c600b', icon: 'vial',
    description: 'Pure mountain nectar distilled into restorative tonics.'
  },
  linen_twine: {
    id: 'linen_twine', name: 'Woven Bowstring', category: 'component', value: 14,
    accent: '#d6c8a9', secondary: '#8c7d5e', icon: 'twine',
    description: 'Braided flax cord essential for bows and crossbows.'
  },
  feather_plume: {
    id: 'feather_plume', name: 'Vane Fletching', category: 'component', value: 10,
    accent: '#d9d2c5', secondary: '#877f72', icon: 'feather',
    description: 'Trimmed aerodynamic vanes for true-flying arrows.'
  },
  expedition_satchel: {
    id: 'expedition_satchel', name: 'Woven Harvest Satchel', category: 'tool', value: 85,
    accent: '#a87544', secondary: '#593b1d', icon: 'satchel',
    description: 'Crafted field satchel that boosts Expedition harvest yield and success.'
  },
  spice_bait: {
    id: 'spice_bait', name: 'Aromatic Reef Bait', category: 'component', value: 24,
    accent: '#d67e3a', secondary: '#7a4116', icon: 'pouch',
    description: 'Speeds up Fishing and Expedition tracking by 12%.'
  },

  // === HERBAL TONICS (TOOLBELT) ===
  mint_infusion: {
    id: 'mint_infusion', name: 'Mint Focus Tonic', category: 'tonic', value: 55,
    accent: '#3bc27d', secondary: '#1a6940', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+10% Skilling XP', xpPct: 10 },
    description: 'Refreshing herbal infusion granting +10% XP while active in Toolbelt.'
  },
  saffron_elixir: {
    id: 'saffron_elixir', name: 'Saffron Swiftness Brew', category: 'tonic', value: 115,
    accent: '#e8872c', secondary: '#8c490d', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+10% Action Speed', speedPct: 10 },
    description: 'Invigorating spiced brew trimming 10% off action timers.'
  },
  myrrh_draught: {
    id: 'myrrh_draught', name: 'Ironbark Vigor Tonic', category: 'tonic', value: 165,
    accent: '#b5563c', secondary: '#612718', icon: 'vial', isTonic: true,
    tonicBuff: { label: '+15% Combat Damage', damagePct: 15 },
    description: 'Resinous highland draught boosting Combat damage by 15%.'
  },

  // === WEAPONS, BOWS, AMMO & ARMOUR ===
  bronze_scimitar: {
    id: 'bronze_scimitar', name: 'Bronze Scimitar', category: 'weapon', value: 110,
    accent: '#c78342', secondary: '#6e4219', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 1,
    stats: { attackBonus: 12, strengthBonus: 14, accuracyRating: 1100, attackSpeedMs: 2400 },
    description: 'Curved frontier blade balanced for swift slashes.'
  },
  iron_scimitar: {
    id: 'iron_scimitar', name: 'Iron Scimitar', category: 'weapon', value: 215,
    accent: '#919aa3', secondary: '#4d545c', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 10,
    stats: { attackBonus: 24, strengthBonus: 28, accuracyRating: 2200, attackSpeedMs: 2400 },
    description: 'Reliable hammered iron sabre carried by caravan guards.'
  },
  steel_shamshir: {
    id: 'steel_shamshir', name: 'Steel Shamshir', category: 'weapon', value: 420,
    accent: '#b8c4d1', secondary: '#5f6c7a', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 25,
    stats: { attackBonus: 42, strengthBonus: 48, accuracyRating: 4100, attackSpeedMs: 2300 },
    description: 'Deeply curved tempered steel blade with lethal precision.'
  },
  damascus_blade: {
    id: 'damascus_blade', name: 'Damascus Kilij', category: 'weapon', value: 980,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 45,
    stats: { attackBonus: 74, strengthBonus: 82, accuracyRating: 7600, attackSpeedMs: 2200 },
    description: 'Watered-steel masterwork forged in Sunspire crucibles.'
  },
  cobalt_halberd: {
    id: 'cobalt_halberd', name: 'Cobalt Spear-Blade', category: 'weapon', value: 1850,
    accent: '#4a8cf0', secondary: '#1d4080', icon: 'sword',
    equipSlot: 'weapon', combatStyle: 'melee', levelReq: 65,
    stats: { attackBonus: 112, strengthBonus: 124, accuracyRating: 11500, attackSpeedMs: 2200 },
    description: 'Azure-alloyed polearm built to pierce heavy construct plating.'
  },
  olive_bow: {
    id: 'olive_bow', name: 'Olive Recurve Bow', category: 'weapon', value: 145,
    accent: '#9c7e4c', secondary: '#524022', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 1,
    stats: { rangedBonus: 18, strengthBonus: 16, accuracyRating: 1500, attackSpeedMs: 2500 },
    description: 'Compact desert recurve bow crafted from seasoned olive wood.'
  },
  cedar_bow: {
    id: 'cedar_bow', name: 'Cedar Composite Bow', category: 'weapon', value: 340,
    accent: '#b5633c', secondary: '#663118', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 20,
    stats: { rangedBonus: 38, strengthBonus: 40, accuracyRating: 3800, attackSpeedMs: 2350 },
    description: 'High-draw highland cedar bow prized by canyon scouts.'
  },
  ironwood_bow: {
    id: 'ironwood_bow', name: 'Ironwood Warbow', category: 'weapon', value: 890,
    accent: '#6b5e55', secondary: '#362e29', icon: 'bow',
    equipSlot: 'weapon', combatStyle: 'ranged', levelReq: 45,
    stats: { rangedBonus: 72, strengthBonus: 78, accuracyRating: 7900, attackSpeedMs: 2200 },
    description: 'Unbending mountain warbow capable of punching through basalt armor.'
  },
  bronze_arrows: {
    id: 'bronze_arrows', name: 'Bronze Arrows', category: 'ammo', value: 8,
    accent: '#c78342', secondary: '#73441b', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 1,
    stats: { rangedBonus: 8, strengthBonus: 8 },
    description: 'Balanced bronze-tipped arrows for recurve bows.'
  },
  steel_arrows: {
    id: 'steel_arrows', name: 'Steel Arrows', category: 'ammo', value: 22,
    accent: '#adb7c2', secondary: '#58626e', icon: 'arrow',
    equipSlot: 'quiver', combatStyle: 'ranged', levelReq: 20,
    stats: { rangedBonus: 20, strengthBonus: 22 },
    description: 'Armor-piercing bodkin steel arrows.'
  },
  iron_helm: {
    id: 'iron_helm', name: 'Iron Visor Helm', category: 'armour', value: 195,
    accent: '#8c949c', secondary: '#484e54', icon: 'helm',
    equipSlot: 'helmet', levelReq: 5,
    stats: { defenceBonus: 18, evasionRating: 1400, resistancePct: 4 },
    description: 'Full-face riveted visor helm protecting against canyon sand and blows.'
  },
  steel_cuirass: {
    id: 'steel_cuirass', name: 'Steel Lamellar Coat', category: 'armour', value: 460,
    accent: '#aeb8c4', secondary: '#57616e', icon: 'chest',
    equipSlot: 'chest', levelReq: 20,
    stats: { defenceBonus: 42, evasionRating: 3100, resistancePct: 9 },
    description: 'Interlocking tempered steel scales sewn onto desert canvas.'
  },
  bronze_shield: {
    id: 'bronze_shield', name: 'Bronze Buckler', category: 'armour', value: 130,
    accent: '#c78342', secondary: '#6e4219', icon: 'shield',
    equipSlot: 'offhand', levelReq: 1,
    stats: { defenceBonus: 15, evasionRating: 1200, resistancePct: 4 },
    description: 'Round hammered bronze targe with sunburst boss.'
  },
  damascus_shield: {
    id: 'damascus_shield', name: 'Damascus Kalkan', category: 'armour', value: 780,
    accent: '#4db3ab', secondary: '#1c5954', icon: 'shield',
    equipSlot: 'offhand', levelReq: 40,
    stats: { defenceBonus: 56, evasionRating: 4800, resistancePct: 12 },
    description: 'Iconic domed shield inlaid with turquoise and folded steel.'
  },
  amber_ring: {
    id: 'amber_ring', name: 'Sun-Amber Signet', category: 'armour', value: 320,
    accent: '#f09c2b', secondary: '#96520e', icon: 'ring',
    equipSlot: 'ring', levelReq: 1,
    stats: { attackBonus: 10, defenceBonus: 10, accuracyRating: 950, evasionRating: 950 },
    description: 'Silver-band guild signet set with luminous desert amber.'
  },
  caravan_cloak: {
    id: 'caravan_cloak', name: 'Sunspire Cloak', category: 'armour', value: 260,
    accent: '#28857c', secondary: '#134742', icon: 'cape',
    equipSlot: 'cape', levelReq: 1,
    stats: { defenceBonus: 14, evasionRating: 1350, resistancePct: 5 },
    description: 'Heavy woven teal mantle worn by guild outriders.'
  },
  leather_greaves: {
    id: 'leather_greaves', name: 'Reinforced Greaves', category: 'armour', value: 240,
    accent: '#9c6e44', secondary: '#573a1f', icon: 'legs',
    equipSlot: 'legs', levelReq: 10,
    stats: { defenceBonus: 22, evasionRating: 1850, resistancePct: 5 },
    description: 'Cured desert leather leg guards braced with iron strips.'
  },
  expedition_boots: {
    id: 'expedition_boots', name: 'Frontier Striders', category: 'armour', value: 210,
    accent: '#7a5838', secondary: '#402c19', icon: 'boots',
    equipSlot: 'boots', levelReq: 5,
    stats: { defenceBonus: 14, evasionRating: 1500, resistancePct: 3 },
    description: 'High-laced sandstone-dust boots built for endless marches.'
  },
  turquoise_amulet: {
    id: 'turquoise_amulet', name: 'Mariner Medallion', category: 'armour', value: 480,
    accent: '#28b8a8', secondary: '#12635b', icon: 'amulet',
    equipSlot: 'amulet', levelReq: 15,
    stats: { attackBonus: 18, strengthBonus: 18, accuracyRating: 1600, resistancePct: 4 },
    description: 'Compass-etched turquoise pendant worn by senior captains.'
  },
  artisan_gloves: {
    id: 'artisan_gloves', name: 'Forge Gauntlets', category: 'armour', value: 270,
    accent: '#8a6b52', secondary: '#4a3627', icon: 'gloves',
    equipSlot: 'gloves', levelReq: 10,
    stats: { attackBonus: 12, defenceBonus: 14, accuracyRating: 1100 },
    description: 'Heat-treated leather and iron-knuckle artisan gloves.'
  }
};

export const ITEM_LIST = Object.values(ITEMS);
