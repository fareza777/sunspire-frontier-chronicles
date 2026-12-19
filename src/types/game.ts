export type SkillId =
  | 'combat'
  | 'mining'
  | 'woodcutting'
  | 'fishing'
  | 'smithing'
  | 'fletching'
  | 'cooking'
  | 'firemaking'
  | 'cartography'
  | 'expedition'
  | 'trading'
  | 'crafting'
  | 'herbalism';

export type ScreenId =
  | SkillId
  | 'bank'
  | 'shop'
  | 'quests'
  | 'completion';

export type ThemeMode = 'light' | 'dark';

export type EquipSlot =
  | 'helmet'
  | 'cape'
  | 'amulet'
  | 'quiver'
  | 'weapon'
  | 'chest'
  | 'offhand'
  | 'legs'
  | 'ring'
  | 'gloves'
  | 'boots';

export type CombatStyle = 'melee' | 'ranged' | 'tactical';
export type AttackStance = 'stab' | 'slash' | 'block';

export interface ItemStats {
  attackBonus?: number;
  strengthBonus?: number;
  defenceBonus?: number;
  accuracyRating?: number;
  evasionRating?: number;
  resistancePct?: number;
  attackSpeedMs?: number;
  rangedBonus?: number;
}

export interface ItemDef {
  id: string;
  name: string;
  category:
    | 'ore'
    | 'bar'
    | 'log'
    | 'fish'
    | 'food'
    | 'weapon'
    | 'armour'
    | 'ammo'
    | 'herb'
    | 'tonic'
    | 'gem'
    | 'tool'
    | 'botanical'
    | 'relic'
    | 'component';
  value: number;
  accent: string;
  secondary?: string;
  icon: string;
  description: string;
  equipSlot?: EquipSlot;
  combatStyle?: CombatStyle;
  levelReq?: number;
  stats?: ItemStats;
  healAmount?: number;
  isTonic?: boolean;
  tonicBuff?: { label: string; xpPct?: number; speedPct?: number; damagePct?: number };
}

export interface SkillMeta {
  id: SkillId;
  name: string;
  shortName: string;
  category: 'combat' | 'gathering' | 'artisan' | 'frontier';
  ringColor: string;
  accentColor: string;
  description: string;
  guideText: string;
  icon: string;
}

export interface MiningNodeDef {
  id: string;
  name: string;
  type: 'ore' | 'mineral' | 'gem' | 'quest';
  levelReq: number;
  intervalMs: number;
  maxHp: number;
  xpPerHit: number;
  xpPerBreak: number;
  onHitItemId?: string;
  onHitChance?: number;
  onBreakItemId: string;
  onBreakQty: number;
  rockColors: [string, string, string]; // base, crystal/vein, highlight
}

export interface WoodcuttingTreeDef {
  id: string;
  name: string;
  levelReq: number;
  intervalMs: number;
  xp: number;
  logItemId: string;
  bonusItemId?: string;
  bonusChance?: number;
  foliageColor: string;
  trunkColor: string;
  biome: string;
}

export interface FishingCatchDef {
  itemId: string;
  weight: number;
  xp: number;
}

export interface FishingSpotDef {
  id: string;
  name: string;
  levelReq: number;
  minMs: number;
  maxMs: number;
  fishChancePct: number;
  specialChancePct: number;
  baseXp: number;
  catches: FishingCatchDef[];
  specialItemId: string;
  specialRatePct: number;
}

export interface FishingLocationDef {
  id: string;
  name: string;
  levelReq: number;
  waterTop: string;
  waterDeep: string;
  skyTop: string;
  skyHorizon: string;
  spots: FishingSpotDef[];
}

export interface RecipeInput {
  itemId: string;
  qty: number;
}

export interface ArtisanRecipeDef {
  id: string;
  skill: 'smithing' | 'fletching' | 'cooking' | 'crafting' | 'herbalism';
  category: string;
  subGroup?: string;
  name: string;
  levelReq: number;
  intervalMs: number;
  xp: number;
  masteryTokens: number;
  inputs: RecipeInput[];
  outputItemId: string;
  outputQty: number;
  cartographyGate?: { chartId: string; majorRequired: number; label: string };
}

export interface FiremakingLogDef {
  id: string;
  logItemId: string;
  name: string;
  levelReq: number;
  burnMs: number;
  xp: number;
  charcoalQty: number;
  globalXpBonusPct: number;
  flameColor: string;
}

export interface CartographyNodeDef {
  id: string;
  kind: 'minor' | 'major';
  x: number; // 0..100 normalized SVG coord
  y: number;
  label: string;
  bonusText: string;
  bonusType: 'xp' | 'speed' | 'double' | 'combat' | 'preservation';
  bonusValue: number;
  targetSkill?: SkillId;
}

export interface CartographyChartDef {
  id: string;
  name: string;
  regionSubtitle: string;
  levelReq: number;
  studyMs: number;
  xpPerStudy: number;
  knowledgePerStudy: number;
  minorCostBase: number;
  nodes: CartographyNodeDef[];
  edges: [number, number][];
  accent: string;
}

export interface ExpeditionTargetDef {
  id: string;
  regionId?: string;
  name: string;
  levelReq: number;
  toolName: string;
  satchelName: string;
  satchelItemId?: string;
  baitItemId?: string;
  surveyMinMs: number;
  surveyMaxMs: number;
  trackMinMs: number;
  trackMaxMs: number;
  harvestMinMs: number;
  harvestMaxMs: number;
  baseSuccessPct: number;
  minXp: number;
  maxXp: number;
  accent: string;
  icon: string;
  outputs: { itemId: string; minQty: number; maxQty: number }[];
}

export interface ExpeditionRegionDef {
  id: string;
  name: string;
  levelReq: number;
  cartographyGate?: string;
  targets: ExpeditionTargetDef[];
}

export interface TradingTargetDef {
  id: string;
  districtId: string;
  column: 'merchants' | 'stalls' | 'contracts' | 'ventures';
  name: string;
  levelReq: number;
  intervalMs: number;
  xp: number;
  baseSuccessPct: number;
  maxHit: number; // stamina loss on failed negotiation
  perception: number;
  fortune: number;
  gpMin: number;
  gpMax: number;
  drops: { itemId: string; chancePct: number; qty: number }[];
}

export interface TradingDistrictDef {
  id: string;
  name: string;
  levelReq: number;
  description: string;
  targets: TradingTargetDef[];
}

export interface EnemyDef {
  id: string;
  areaId: string;
  name: string;
  isBoss?: boolean;
  specialAttackName?: string;
  specialDamageMult?: number;
  combatLevel: number;
  maxHp: number;
  attackName: string;
  attackMs: number;
  style: CombatStyle;
  stance: AttackStance;
  minHit: number;
  maxHit: number;
  accuracyRating: number;
  evasionStab: number;
  evasionSlash: number;
  evasionBlock: number;
  resistancePct: number;
  xpReward: number;
  gpMin: number;
  gpMax: number;
  archetype: 'sentinel' | 'scarab' | 'golem' | 'raider' | 'automaton' | 'colossus';
  colors: [string, string, string];
  drops: { itemId: string; chancePct: number; minQty: number; maxQty: number }[];
}

export interface CombatAreaDef {
  id: string;
  name: string;
  recommendedLevel: number;
  biome: string;
  permitShopId?: string;
  enemies: EnemyDef[];
}

export interface QuestStepDef {
  id: string;
  description: string;
  kind: 'deliver' | 'kill' | 'level' | 'craft';
  targetId: string;
  requiredQty: number;
}

export interface QuestDialogueLine {
  speaker: 'Narrator' | 'Guildmaster Tariq' | 'You' | 'Quartermaster Layla' | 'Navigator Zayd';
  text: string;
  side?: 'left' | 'right' | 'center';
}

export interface QuestDef {
  id: string;
  act: number;
  title: string;
  synopsis: string;
  prerequisiteQuestId?: string;
  steps: QuestStepDef[];
  rewards: { gp?: number; items?: { itemId: string; qty: number }[]; xp?: { skill: SkillId; amount: number } };
  dialoguePages: QuestDialogueLine[][];
}

export interface MasteryTaskDef {
  id: string;
  skill: SkillId;
  tier: 'Novice' | 'Easy' | 'Adept' | 'Intermediate' | 'Hard' | 'Expert';
  points: number;
  label: string;
  metricKey: string;
  target: number;
}

export interface ShopItemDef {
  id: string;
  name: string;
  description: string;
  category: 'upgrades' | 'bank' | 'tools' | 'supplies';
  costGp: number;
  maxPurchases: number;
  icon: string;
  effectText: string;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  rewardGp: number;
  icon: string;
  check: (state: GameState) => { current: number; target: number };
}

export interface ActiveAction {
  skill: SkillId;
  targetId: string;
  subId?: string; // e.g. spotId for fishing, areaId for combat
  startedAt: number;
  elapsedMs: number;
  durationMs: number;
  // Mining vein HP
  veinHp?: number;
  veinMaxHp?: number;
  // Artisan batch counter
  batchDone?: number;
  batchGoal?: number;
  // Expedition 3-phase pipeline
  expeditionPhase?: 'surveying' | 'tracking' | 'harvesting';
  // Combat live state
  enemyHp?: number;
  enemyMaxHp?: number;
  playerAttackElapsedMs?: number;
  enemyAttackElapsedMs?: number;
  playerStrikeHoldMs?: number;
  enemyStrikeHoldMs?: number;
  enemyAttackCount?: number;
  enemyRespawnMs?: number;
  enemyRespawnMaxMs?: number;
  combatPaused?: boolean;
}

export interface TelemetrySample {
  timestamp: number;
  xp: number;
  gpValue: number;
  items: Record<string, number>; // positive gained, negative consumed
  damageDealt?: number;
}

export interface LootToast {
  id: string;
  itemId?: string;
  label: string;
  sublabel: string;
  accent: string;
  createdAt: number;
}

export interface EventLogEntry {
  id: string;
  timestamp: number;
  category: 'loot' | 'level' | 'combat' | 'quest' | 'offline' | 'system';
  text: string;
}

export interface Hitsplat {
  id: string;
  target: 'player' | 'enemy';
  amount: number;
  kind: 'hit' | 'miss' | 'crit' | 'heal';
  createdAt: number;
  xOffset: number;
}

export interface FloatingXp {
  id: string;
  text: string;
  color: string;
  createdAt: number;
  x: number;
}

export interface GameState {
  version: number;
  playerName: string;
  createdAt: number;
  lastSavedAt: number;
  theme: ThemeMode;
  cozyMode: boolean;
  soundEnabled: boolean;
  ambientEnabled: boolean;
  onboardingComplete: boolean;
  adsRemoved: boolean;
  boostExpiresAt: number; // Rewarded web boost (+20% XP/speed)
  gp: number;
  bankMaxSlots: number;
  bank: Record<string, number>;
  bankPlaceholders: Record<string, boolean>;
  bankTabs: Record<string, number>; // itemId -> tab index 0..3
  equipped: Partial<Record<EquipSlot, string>>;
  loadouts: [Partial<Record<EquipSlot, string>>, Partial<Record<EquipSlot, string>>, Partial<Record<EquipSlot, string>>];
  activeLoadoutIndex: number;
  selectedFoodId: string;
  selectedTonicId: string | null;
  combatStance: AttackStance;
  combatStyle: CombatStyle;
  resolveFocusActive: boolean; // Tactical Resolve (halal focus mechanic)
  playerHp: number;
  playerMaxHp: number;
  skills: Record<SkillId, { xp: number; level: number }>;
  // Cartography knowledge & unlocked nodes
  cartography: Record<string, { knowledge: number; minorUnlocked: number; majorUnlocked: number }>;
  // Expedition mastery levels per target
  expeditionProgress: Record<string, { level: number; xp: number }>;
  // Shop purchases
  shopPurchases: Record<string, number>;
  // Quests
  questProgress: Record<string, { started: boolean; stepIndex: number; count: number; completed: boolean }>;
  // Mastery guild counters (e.g. "mine:iron_ore": 42, "burn:cedar_log": 120)
  metrics: Record<string, number>;
  // Active Expedition / Slayer contract
  contractMasterId: string;
  activeContract: { enemyId: string; areaId: string; killed: number; target: number } | null;
  // Daily rewards & Achievements
  dailyReward: { streak: number; lastClaimDate: string | null };
  claimedAchievements: Record<string, boolean>;
  discoveredItems: Record<string, boolean>;
  // Active running action
  activeAction: ActiveAction | null;
  // Preferences per skill
  selectedMiningFilter: 'all' | 'ore' | 'mineral' | 'gem' | 'quest';
  selectedFishingLocationId: string;
  selectedFishingSpotId: string;
  selectedFishingPriorityId: string | null;
  selectedFishingBaitId: string | null;
  selectedCartographyChartId: string;
  selectedExpeditionRegionId: string;
  selectedExpeditionTargetId: string;
  selectedTradingDistrictId: string;
  selectedCombatAreaId: string;
  selectedEnemyId: string;
  // Stats
  totalActions: number;
  totalKills: number;
  totalGpEarned: number;
}
