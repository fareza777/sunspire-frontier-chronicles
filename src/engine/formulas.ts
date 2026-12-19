import { CARTOGRAPHY_CHARTS, COMBAT_AREAS, MASTERY_TASKS, SKILL_ORDER } from '../data/skills';
import { ITEMS } from '../data/items';
import { EnemyDef, GameState, SkillId } from '../types/game';

export const MAX_LEVEL = 99;

// Authentic RuneScape / Melvor XP curve (precomputed 1..100)
const XP_TABLE: number[] = [0, 0];
let acc = 0;
for (let lvl = 1; lvl <= 120; lvl++) {
  acc += Math.floor(lvl + 300 * Math.pow(2, lvl / 7));
  XP_TABLE.push(Math.floor(acc / 4));
}

export function xpForLevel(level: number): number {
  const clamped = Math.max(1, Math.min(120, Math.floor(level)));
  return XP_TABLE[clamped] ?? 0;
}

export function levelForXp(xp: number): number {
  for (let lvl = MAX_LEVEL; lvl >= 1; lvl--) {
    if (xp >= XP_TABLE[lvl]) return lvl;
  }
  return 1;
}

export function xpProgressInLevel(xp: number): {
  level: number;
  currentInLevel: number;
  neededForNext: number;
  pct: number;
  currentFloor: number;
  nextFloor: number;
} {
  const level = levelForXp(xp);
  const currentFloor = xpForLevel(level);
  const nextFloor = level >= MAX_LEVEL ? xpForLevel(MAX_LEVEL) : xpForLevel(level + 1);
  if (level >= MAX_LEVEL) {
    return { level, currentInLevel: 1, neededForNext: 1, pct: 100, currentFloor, nextFloor };
  }
  const currentInLevel = Math.max(0, xp - currentFloor);
  const neededForNext = Math.max(1, nextFloor - currentFloor);
  return {
    level,
    currentInLevel,
    neededForNext,
    pct: Math.min(100, (currentInLevel / neededForNext) * 100),
    currentFloor,
    nextFloor
  };
}

export function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return '0';
  const abs = Math.abs(n);
  if (abs >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(2)}B`;
  if (abs >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`;
  if (abs >= 100_000) return `${(n / 1_000).toFixed(1)}K`;
  if (abs >= 10_000) return `${(n / 1_000).toFixed(2)}K`;
  return Math.floor(n).toLocaleString('en-US');
}

export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds <= 0) return '0s';
  if (seconds > 86400 * 99) return '99d+';
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function getMasteryRank(skill: SkillId, state: GameState): {
  points: number;
  maxPoints: number;
  pct: number;
  rankName: string;
  nextRankName: string;
  nextRankPoints: number;
  xpBonusPct: number;
  doublingPct: number;
  preservationPct: number;
} {
  const tasks = MASTERY_TASKS.filter((t) => t.skill === skill);
  let points = 0;
  let maxPoints = 0;
  for (const t of tasks) {
    maxPoints += t.points;
    const val = getMetricValue(t.metricKey, state);
    if (val >= t.target) points += t.points;
  }
  const tiers = [
    { name: 'Initiate', min: 0, xp: 0, dbl: 0, pres: 0 },
    { name: 'Apprentice', min: 2, xp: 5, dbl: 0, pres: 0 },
    { name: 'Journeyman', min: 6, xp: 10, dbl: 4, pres: 4 },
    { name: 'Skilled', min: 14, xp: 14, dbl: 7, pres: 7 },
    { name: 'Veteran', min: 26, xp: 18, dbl: 10, pres: 10 },
    { name: 'Prime Master', min: 45, xp: 25, dbl: 15, pres: 15 }
  ];
  let idx = 0;
  for (let i = 0; i < tiers.length; i++) {
    if (points >= tiers[i].min) idx = i;
  }
  const cur = tiers[idx];
  const next = tiers[Math.min(tiers.length - 1, idx + 1)];
  return {
    points,
    maxPoints: Math.max(1, maxPoints),
    pct: Math.min(100, (points / Math.max(1, maxPoints)) * 100),
    rankName: cur.name,
    nextRankName: next.name,
    nextRankPoints: next.min,
    xpBonusPct: cur.xp,
    doublingPct: cur.dbl,
    preservationPct: cur.pres
  };
}

export function getMetricValue(metricKey: string, state: GameState): number {
  if (metricKey.startsWith('skill_level:')) {
    const sk = metricKey.split(':')[1] as SkillId;
    return state.skills[sk]?.level ?? 1;
  }
  return state.metrics[metricKey] ?? 0;
}

export interface ComputedModifiers {
  xpPct: number;
  speedPct: number;
  doublingPct: number;
  preservationPct: number;
  combatDamagePct: number;
  combatAccuracyPct: number;
  autoEatThreshold: number;
}

export function computeModifiers(state: GameState, skill: SkillId): ComputedModifiers {
  let xpPct = 0;
  let speedPct = 0;
  let doublingPct = 0;
  let preservationPct = 0;
  let combatDamagePct = 0;
  let combatAccuracyPct = 0;

  // 1. Mastery Guild bonus for this skill
  const m = getMasteryRank(skill, state);
  xpPct += m.xpBonusPct;
  doublingPct += m.doublingPct;
  preservationPct += m.preservationPct;

  // 2. Firemaking global warmth bonus (up to +12% from Firemaking level)
  xpPct += Math.min(12, Math.floor((state.skills.firemaking.level - 1) / 5));

  // 3. Cartography unlocked nodes
  for (const chart of CARTOGRAPHY_CHARTS) {
    const progress = state.cartography[chart.id];
    if (!progress) continue;
    let minorSeen = 0;
    let majorSeen = 0;
    for (const node of chart.nodes) {
      let unlocked = false;
      if (node.kind === 'minor') {
        minorSeen++;
        unlocked = minorSeen <= progress.minorUnlocked;
      } else {
        majorSeen++;
        unlocked = majorSeen <= progress.majorUnlocked;
      }
      if (!unlocked) continue;
      if (node.targetSkill && node.targetSkill !== skill) continue;
      if (node.bonusType === 'xp') xpPct += node.bonusValue;
      if (node.bonusType === 'speed') speedPct += node.bonusValue;
      if (node.bonusType === 'double') doublingPct += node.bonusValue;
      if (node.bonusType === 'preservation') preservationPct += node.bonusValue;
      if (node.bonusType === 'combat') {
        combatDamagePct += node.bonusValue;
        combatAccuracyPct += node.bonusValue;
      }
    }
  }

  // 4. Shop upgrades (Tiered Gold Sinks)
  if ((state.shopPurchases.pickaxe_bronze ?? 0) > 0 && skill === 'mining') speedPct += 10;
  if ((state.shopPurchases.pickaxe_damascus ?? 0) > 0 && skill === 'mining') speedPct += 14;
  if ((state.shopPurchases.axe_cedar ?? 0) > 0 && skill === 'woodcutting') speedPct += 10;
  if ((state.shopPurchases.axe_damascus ?? 0) > 0 && skill === 'woodcutting') speedPct += 14;
  if ((state.shopPurchases.rod_brass ?? 0) > 0 && skill === 'fishing') speedPct += 10;
  if ((state.shopPurchases.rod_cobalt ?? 0) > 0 && skill === 'fishing') speedPct += 14;
  if ((state.shopPurchases.double_loot_charm ?? 0) > 0) doublingPct += 8;
  if ((state.shopPurchases.preservation_bench ?? 0) > 0) preservationPct += 10;
  if ((state.shopPurchases.combat_tactics_manual ?? 0) > 0) {
    combatDamagePct += 12;
    combatAccuracyPct += 12;
  }
  if ((state.shopPurchases.sunspire_grand_seal ?? 0) > 0) {
    xpPct += 15;
    doublingPct += 10;
  }

  // 5. Active Herbal Tonic in Toolbelt
  if (state.selectedTonicId && (state.bank[state.selectedTonicId] ?? 0) > 0) {
    const tonic = ITEMS[state.selectedTonicId];
    if (tonic?.tonicBuff) {
      xpPct += tonic.tonicBuff.xpPct ?? 0;
      speedPct += tonic.tonicBuff.speedPct ?? 0;
      combatDamagePct += tonic.tonicBuff.damagePct ?? 0;
    }
  }

  // 6. Active Rewarded Web Boost (+20% XP & +15% Speed)
  if (state.boostExpiresAt > Date.now()) {
    xpPct += 20;
    speedPct += 15;
  }

  const autoEatThreshold =
    (state.shopPurchases.auto_eat_t3 ?? 0) > 0
      ? 0.68
      : (state.shopPurchases.auto_eat_t2 ?? 0) > 0
        ? 0.48
        : (state.shopPurchases.auto_eat_t1 ?? 0) > 0
          ? 0.28
          : 0;

  return {
    xpPct,
    speedPct: Math.min(60, speedPct),
    doublingPct: Math.min(80, doublingPct),
    preservationPct: Math.min(75, preservationPct),
    combatDamagePct,
    combatAccuracyPct,
    autoEatThreshold
  };
}

export function getShopItemCost(shopId: string, baseCostGp: number, owned: number): number {
  if (shopId === 'bank_slot_20') {
    return Math.round(baseCostGp * Math.pow(1.65, owned));
  }
  return baseCostGp;
}

export interface PlayerCombatStats {
  combatLevel: number;
  maxHp: number;
  minHit: number;
  maxHit: number;
  attackMs: number;
  accuracyRating: number;
  evasionStab: number;
  evasionSlash: number;
  evasionBlock: number;
  resistancePct: number;
  style: 'melee' | 'ranged' | 'tactical';
}

export function computePlayerCombatStats(state: GameState): PlayerCombatStats {
  const combatLevel = state.skills.combat.level;
  const maxHp = 120 + combatLevel * 12;
  let attackBonus = 0;
  let strengthBonus = 0;
  let defenceBonus = 0;
  let accuracyRating = 650 + combatLevel * 145;
  let evasionBase = 650 + combatLevel * 140;
  let resistancePct = 0;
  let attackMs = 2600;
  let style: 'melee' | 'ranged' | 'tactical' = 'melee';

  for (const itemId of Object.values(state.equipped)) {
    if (!itemId) continue;
    const item = ITEMS[itemId];
    if (!item?.stats) continue;
    attackBonus += (item.stats.attackBonus ?? 0) + (item.stats.rangedBonus ?? 0);
    strengthBonus += item.stats.strengthBonus ?? 0;
    defenceBonus += item.stats.defenceBonus ?? 0;
    accuracyRating += item.stats.accuracyRating ?? 0;
    evasionBase += item.stats.evasionRating ?? 0;
    resistancePct += item.stats.resistancePct ?? 0;
    if (item.equipSlot === 'weapon') {
      if (item.stats.attackSpeedMs) attackMs = item.stats.attackSpeedMs;
      if (item.combatStyle) style = item.combatStyle;
    }
  }

  const mods = computeModifiers(state, 'combat');
  // Stance adjustments
  const stanceAccMult = state.combatStance === 'stab' ? 1.15 : 1;
  const stanceDmgMult = state.combatStance === 'slash' ? 1.12 : state.combatStance === 'block' ? 0.92 : 1;
  const stanceEvaMult = state.combatStance === 'block' ? 1.2 : 1;
  const resolveMult = state.resolveFocusActive ? 1.1 : 1;

  accuracyRating = Math.round(accuracyRating * stanceAccMult * resolveMult * (1 + mods.combatAccuracyPct / 100) + attackBonus * 45);
  const rawMax = Math.max(12, Math.round((10 + combatLevel * 1.6 + strengthBonus * 1.15) * stanceDmgMult * resolveMult * (1 + mods.combatDamagePct / 100)));
  const minHit = Math.max(1, Math.floor(rawMax * 0.16));

  return {
    combatLevel,
    maxHp,
    minHit,
    maxHit: rawMax,
    attackMs: Math.max(1200, Math.round(attackMs * (1 - mods.speedPct / 100))),
    accuracyRating,
    evasionStab: Math.round((evasionBase + defenceBonus * 40) * stanceEvaMult),
    evasionSlash: Math.round((evasionBase + defenceBonus * 46) * stanceEvaMult),
    evasionBlock: Math.round((evasionBase + defenceBonus * 52) * stanceEvaMult),
    resistancePct: Math.min(60, resistancePct + (state.combatStance === 'block' ? 6 : 0)),
    style
  };
}

export function calcHitChance(accuracy: number, evasion: number): number {
  if (accuracy <= 0) return 0.1;
  if (accuracy >= evasion) {
    return Math.min(0.95, 1 - (0.5 * evasion) / accuracy);
  }
  return Math.max(0.12, (0.5 * accuracy) / Math.max(1, evasion));
}

export function findEnemyById(enemyId: string): EnemyDef | undefined {
  for (const area of COMBAT_AREAS) {
    const found = area.enemies.find((e) => e.id === enemyId);
    if (found) return found;
  }
  return undefined;
}

export function getTotalBankValue(bank: Record<string, number>): number {
  let total = 0;
  for (const [id, qty] of Object.entries(bank)) {
    if (qty <= 0) continue;
    total += (ITEMS[id]?.value ?? 0) * qty;
  }
  return total;
}

export function getBankSlotsUsed(bank: Record<string, number>, placeholders: Record<string, boolean>): number {
  const keys = new Set<string>();
  for (const [id, qty] of Object.entries(bank)) {
    if (qty > 0) keys.add(id);
  }
  for (const [id, ph] of Object.entries(placeholders)) {
    if (ph) keys.add(id);
  }
  return keys.size;
}

export function getTotalSkillLevel(state: GameState): number {
  return SKILL_ORDER.reduce((sum, id) => sum + (state.skills[id]?.level ?? 1), 0);
}
