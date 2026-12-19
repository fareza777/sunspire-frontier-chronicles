import { ITEMS } from '../data/items';
import {
  ARTISAN_RECIPES,
  CARTOGRAPHY_CHARTS,
  COMBAT_AREAS,
  EXPEDITION_REGIONS,
  FIREMAKING_LOGS,
  FISHING_LOCATIONS,
  MINING_NODES,
  SKILL_ORDER,
  TRADING_DISTRICTS,
  WOODCUTTING_TREES
} from '../data/skills';
import {
  ActiveAction,
  EventLogEntry,
  FloatingXp,
  GameState,
  Hitsplat,
  LootToast,
  SkillId,
  TelemetrySample
} from '../types/game';
import { audioEngine } from './audio';
import {
  calcHitChance,
  computeModifiers,
  computePlayerCombatStats,
  findEnemyById,
  levelForXp
} from './formulas';

export const SAVE_KEY = 'sunspire_frontier_save_v1';

export interface OfflineSummary {
  elapsedSeconds: number;
  skill: SkillId;
  actionName: string;
  actionsCompleted: number;
  xpGained: number;
  gpGained: number;
  itemsGained: Record<string, number>;
  levelsGained: number;
}

export interface TickEvents {
  toasts: LootToast[];
  logs: EventLogEntry[];
  hitsplats: Hitsplat[];
  floatingXps: FloatingXp[];
  telemetry: TelemetrySample[];
  levelUps: { skill: SkillId; newLevel: number }[];
  mineHit?: { isBreak: boolean; nodeId: string };
  combatStrike?: { target: 'player' | 'enemy'; crit: boolean };
  craftPulse?: boolean;
}

let uidCounter = 1;
export function nextUid(prefix = 'id'): string {
  uidCounter += 1;
  return `${prefix}_${Date.now()}_${uidCounter}`;
}

export function createInitialState(): GameState {
  const skills = {} as GameState['skills'];
  for (const id of SKILL_ORDER) {
    skills[id] = { xp: 0, level: 1 };
  }

  const cartography: GameState['cartography'] = {};
  for (const c of CARTOGRAPHY_CHARTS) {
    cartography[c.id] = { knowledge: 0, minorUnlocked: 0, majorUnlocked: 0 };
  }

  const starterEquip = {
    weapon: 'bronze_scimitar',
    offhand: 'bronze_shield'
  };

  return {
    version: 1,
    playerName: 'Artisan',
    createdAt: Date.now(),
    lastSavedAt: Date.now(),
    theme: 'light',
    cozyMode: false,
    soundEnabled: true,
    ambientEnabled: false,
    onboardingComplete: false,
    adsRemoved: false,
    boostExpiresAt: 0,
    gp: 120,
    bankMaxSlots: 64,
    bank: {
      roasted_sardine: 18,
      copper_ore: 6,
      tin_ore: 6,
      palm_log: 10,
      linen_twine: 6,
      bronze_arrows: 40,
      wild_mint: 6
    },
    bankPlaceholders: {},
    bankTabs: {},
    equipped: { ...starterEquip },
    loadouts: [{ ...starterEquip }, {}, {}],
    activeLoadoutIndex: 0,
    selectedFoodId: 'roasted_sardine',
    selectedTonicId: null,
    combatStance: 'slash',
    combatStyle: 'melee',
    resolveFocusActive: false,
    playerHp: 132,
    playerMaxHp: 132,
    skills,
    cartography,
    expeditionProgress: {},
    shopPurchases: {},
    questProgress: {
      act1_pointy_prep: { started: true, stepIndex: 0, count: 0, completed: false }
    },
    metrics: {},
    contractMasterId: 'warden_kuren',
    activeContract: {
      enemyId: 'clockwork_scarab',
      areaId: 'sandstone_pass',
      killed: 0,
      target: 12
    },
    dailyReward: { streak: 0, lastClaimDate: null },
    claimedAchievements: {},
    discoveredItems: {
      roasted_sardine: true,
      bronze_scimitar: true,
      bronze_shield: true,
      copper_ore: true,
      tin_ore: true,
      palm_log: true,
      linen_twine: true
    },
    activeAction: null,
    selectedMiningFilter: 'all',
    selectedFishingLocationId: 'shallow_cove',
    selectedFishingSpotId: 'coral_shallows',
    selectedFishingPriorityId: null,
    selectedFishingBaitId: null,
    selectedCartographyChartId: 'sunspire_coast',
    selectedExpeditionRegionId: 'oasis_steppes',
    selectedExpeditionTargetId: 'mint_springs',
    selectedTradingDistrictId: 'sunspire_bazaar',
    selectedCombatAreaId: 'sandstone_pass',
    selectedEnemyId: 'clockwork_scarab',
    totalActions: 0,
    totalKills: 0,
    totalGpEarned: 120
  };
}

export function saveGameState(state: GameState): void {
  try {
    const payload = { ...state, lastSavedAt: Date.now() };
    localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage quota errors
  }
}

export function loadGameState(): { state: GameState; offlineSummary: OfflineSummary | null } {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return { state: createInitialState(), offlineSummary: null };
    const parsed = JSON.parse(raw) as Partial<GameState>;
    const base = createInitialState();
    const merged: GameState = {
      ...base,
      ...parsed,
      skills: { ...base.skills, ...(parsed.skills ?? {}) },
      cartography: { ...base.cartography, ...(parsed.cartography ?? {}) },
      bank: { ...(parsed.bank ?? base.bank) },
      equipped: { ...(parsed.equipped ?? base.equipped) },
      metrics: { ...(parsed.metrics ?? {}) },
      questProgress: { ...base.questProgress, ...(parsed.questProgress ?? {}) }
    };
    const now = Date.now();
    const elapsedSec = Math.floor((now - (merged.lastSavedAt || now)) / 1000);
    if (elapsedSec >= 30 && merged.activeAction) {
      const cappedSec = Math.min(elapsedSec, 12 * 3600);
      const summary = simulateOffline(merged, cappedSec);
      merged.lastSavedAt = now;
      return { state: merged, offlineSummary: summary };
    }
    merged.lastSavedAt = now;
    return { state: merged, offlineSummary: null };
  } catch {
    return { state: createInitialState(), offlineSummary: null };
  }
}

export function exportSaveString(state: GameState): string {
  return btoa(unescape(encodeURIComponent(JSON.stringify(state))));
}

export function importSaveString(encoded: string): GameState | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded.trim())));
    const parsed = JSON.parse(json) as Partial<GameState>;
    if (!parsed || typeof parsed !== 'object' || !parsed.skills) return null;
    const base = createInitialState();
    return {
      ...base,
      ...parsed,
      skills: { ...base.skills, ...parsed.skills },
      lastSavedAt: Date.now()
    };
  } catch {
    return null;
  }
}

function addItemToBank(state: GameState, itemId: string, qty: number): number {
  if (qty <= 0) return 0;
  state.bank[itemId] = (state.bank[itemId] ?? 0) + qty;
  state.discoveredItems[itemId] = true;
  return qty;
}

function consumeItemFromBank(state: GameState, itemId: string, qty: number): boolean {
  const cur = state.bank[itemId] ?? 0;
  if (cur < qty) return false;
  const next = cur - qty;
  if (next <= 0) {
    if (state.bankPlaceholders[itemId]) {
      state.bank[itemId] = 0;
    } else {
      delete state.bank[itemId];
    }
  } else {
    state.bank[itemId] = next;
  }
  return true;
}

function grantSkillXp(state: GameState, skill: SkillId, rawXp: number, events: TickEvents, silent = false): number {
  const mods = computeModifiers(state, skill);
  const xp = Math.max(1, Math.round(rawXp * (1 + mods.xpPct / 100)));
  const s = state.skills[skill];
  const oldLevel = s.level;
  s.xp += xp;
  const newLevel = levelForXp(s.xp);
  s.level = newLevel;
  if (newLevel > oldLevel) {
    events.levelUps.push({ skill, newLevel });
    events.logs.push({
      id: nextUid('log'),
      timestamp: Date.now(),
      category: 'level',
      text: `Reached Level ${newLevel} in ${skill.charAt(0).toUpperCase() + skill.slice(1)}!`
    });
    if (skill === 'combat') {
      const stats = computePlayerCombatStats(state);
      state.playerMaxHp = stats.maxHp;
      state.playerHp = stats.maxHp;
    }
    if (!silent) audioEngine.playMilestone();
  }
  return xp;
}

function bumpMetric(state: GameState, key: string, amount = 1) {
  state.metrics[key] = (state.metrics[key] ?? 0) + amount;
}

function maybeAutoEat(state: GameState, events: TickEvents, silent = false) {
  const mods = computeModifiers(state, 'combat');
  if (mods.autoEatThreshold <= 0) return;
  if (state.playerHp > state.playerMaxHp * mods.autoEatThreshold) return;
  const foodId = state.selectedFoodId;
  const food = ITEMS[foodId];
  if (!food?.healAmount || (state.bank[foodId] ?? 0) <= 0) return;
  const healGoal = Math.min(0.88, Math.max(0.72, mods.autoEatThreshold + 0.16));
  while (state.playerHp < state.playerMaxHp * healGoal && (state.bank[foodId] ?? 0) > 0) {
    consumeItemFromBank(state, foodId, 1);
    state.playerHp = Math.min(state.playerMaxHp, state.playerHp + food.healAmount);
    if (!silent) {
      events.hitsplats.push({
        id: nextUid('hs'),
        target: 'player',
        amount: food.healAmount,
        kind: 'heal',
        createdAt: Date.now(),
        xOffset: (Math.random() - 0.5) * 28
      });
    }
  }
}

export function getActionDisplayName(action: ActiveAction | null): string {
  if (!action) return 'Idle';
  if (action.skill === 'mining') return MINING_NODES.find((n) => n.id === action.targetId)?.name ?? 'Mining';
  if (action.skill === 'woodcutting') return WOODCUTTING_TREES.find((t) => t.id === action.targetId)?.name ?? 'Woodcutting';
  if (action.skill === 'fishing') {
    const loc = FISHING_LOCATIONS.find((l) => l.id === action.targetId);
    const spot = loc?.spots.find((s) => s.id === action.subId);
    return spot?.name ?? loc?.name ?? 'Fishing';
  }
  if (action.skill === 'firemaking') return FIREMAKING_LOGS.find((l) => l.id === action.targetId)?.name ?? 'Firemaking';
  if (action.skill === 'cartography') return CARTOGRAPHY_CHARTS.find((c) => c.id === action.targetId)?.name ?? 'Cartography';
  if (action.skill === 'expedition') {
    for (const r of EXPEDITION_REGIONS) {
      const t = r.targets.find((x) => x.id === action.targetId);
      if (t) return t.name;
    }
    return 'Expedition';
  }
  if (action.skill === 'trading') {
    for (const d of TRADING_DISTRICTS) {
      const t = d.targets.find((x) => x.id === action.targetId);
      if (t) return t.name;
    }
    return 'Trading';
  }
  if (action.skill === 'combat') return findEnemyById(action.targetId)?.name ?? 'Combat';
  return ARTISAN_RECIPES.find((r) => r.id === action.targetId)?.name ?? action.skill;
}

export function stepGameTick(state: GameState, dtMs: number, silent = false): TickEvents {
  const events: TickEvents = {
    toasts: [],
    logs: [],
    hitsplats: [],
    floatingXps: [],
    telemetry: [],
    levelUps: []
  };

  // Sync max HP with Combat level
  const pStats = computePlayerCombatStats(state);
  if (state.playerMaxHp !== pStats.maxHp) {
    const ratio = state.playerMaxHp > 0 ? state.playerHp / state.playerMaxHp : 1;
    state.playerMaxHp = pStats.maxHp;
    state.playerHp = Math.min(pStats.maxHp, Math.max(1, Math.round(ratio * pStats.maxHp)));
  }

  // Passive HP regen when not in combat (3% per second)
  const act = state.activeAction;
  if (!act || act.skill !== 'combat') {
    if (state.playerHp < state.playerMaxHp) {
      state.playerHp = Math.min(state.playerMaxHp, state.playerHp + (state.playerMaxHp * 0.03 * dtMs) / 1000);
    }
  }

  if (!act) return events;

  const mods = computeModifiers(state, act.skill);
  const speedFactor = 1 / Math.max(0.35, 1 - mods.speedPct / 100);

  // === COMBAT LOOP (Accurate 100% Bar Sync + Strike Hold + Respawn Timer) ===
  if (act.skill === 'combat') {
    if (act.combatPaused) return events;
    const enemy = findEnemyById(act.targetId);
    if (!enemy) {
      state.activeAction = null;
      return events;
    }

    // 1. Enemy Respawn Countdown Phase (prevents premature bar reset!)
    if ((act.enemyRespawnMs ?? 0) > 0) {
      act.enemyRespawnMs = Math.max(0, (act.enemyRespawnMs ?? 0) - dtMs);
      if (act.enemyRespawnMs <= 0) {
        act.enemyHp = enemy.maxHp;
        act.enemyMaxHp = enemy.maxHp;
        act.playerAttackElapsedMs = 0;
        act.enemyAttackElapsedMs = 0;
        act.playerStrikeHoldMs = 0;
        act.enemyStrikeHoldMs = 0;
        act.enemyAttackCount = 0;
      }
      return events;
    }

    // 2. Crisp 140ms Strike Hold so attack bars visually hit 100% before resetting
    if ((act.playerStrikeHoldMs ?? 0) > 0) {
      act.playerStrikeHoldMs = Math.max(0, (act.playerStrikeHoldMs ?? 0) - dtMs);
      if (act.playerStrikeHoldMs <= 0) {
        act.playerAttackElapsedMs = 0;
      }
    } else {
      act.playerAttackElapsedMs = Math.min(pStats.attackMs, (act.playerAttackElapsedMs ?? 0) + dtMs);
    }

    if ((act.enemyStrikeHoldMs ?? 0) > 0) {
      act.enemyStrikeHoldMs = Math.max(0, (act.enemyStrikeHoldMs ?? 0) - dtMs);
      if (act.enemyStrikeHoldMs <= 0) {
        act.enemyAttackElapsedMs = 0;
      }
    } else {
      act.enemyAttackElapsedMs = Math.min(enemy.attackMs, (act.enemyAttackElapsedMs ?? 0) + dtMs);
    }

    // 3. Player Attack Fires at exactly 100%
    if ((act.playerAttackElapsedMs ?? 0) >= pStats.attackMs && (act.playerStrikeHoldMs ?? 0) <= 0) {
      act.playerAttackElapsedMs = pStats.attackMs;
      act.playerStrikeHoldMs = 150;

      const enemyEvasion =
        state.combatStance === 'stab'
          ? enemy.evasionStab
          : state.combatStance === 'slash'
            ? enemy.evasionSlash
            : enemy.evasionBlock;
      const hitChance = calcHitChance(pStats.accuracyRating, enemyEvasion);
      const didHit = Math.random() < hitChance;
      let dmg = 0;
      let isCrit = false;
      if (didHit) {
        const raw = pStats.minHit + Math.random() * (pStats.maxHit - pStats.minHit);
        isCrit = Math.random() < 0.14;
        const mitigated = raw * (isCrit ? 1.35 : 1) * (1 - enemy.resistancePct / 100);
        dmg = Math.max(1, Math.round(mitigated));
      }

      if (pStats.style === 'ranged' && state.equipped.quiver) {
        consumeItemFromBank(state, state.equipped.quiver, 1);
      }

      act.enemyHp = Math.max(0, (act.enemyHp ?? enemy.maxHp) - dmg);
      if (!silent) {
        audioEngine.playCombatHit(isCrit);
        events.combatStrike = { target: 'enemy', crit: isCrit };
        events.hitsplats.push({
          id: nextUid('hs'),
          target: 'enemy',
          amount: dmg,
          kind: !didHit ? 'miss' : isCrit ? 'crit' : 'hit',
          createdAt: Date.now(),
          xOffset: (Math.random() - 0.5) * 44
        });
      }

      const hitXp = dmg > 0 ? grantSkillXp(state, 'combat', Math.max(2, Math.round(dmg * 0.42)), events, silent) : 0;
      events.telemetry.push({ timestamp: Date.now(), xp: hitXp, gpValue: 0, items: {}, damageDealt: dmg });

      // Enemy defeated -> Enter clean 1.35s Respawn Phase
      if ((act.enemyHp ?? 0) <= 0) {
        state.totalKills += 1;
        state.totalActions += 1;
        bumpMetric(state, 'skill_actions:combat', 1);
        bumpMetric(state, `kill:${enemy.id}`, 1);

        const killXp = grantSkillXp(state, 'combat', enemy.xpReward, events, silent);
        const gpDrop = Math.floor(enemy.gpMin + Math.random() * (enemy.gpMax - enemy.gpMin + 1));
        state.gp += gpDrop;
        state.totalGpEarned += gpDrop;

        const gainedItems: Record<string, number> = {};
        let lootValue = gpDrop;

        for (const d of enemy.drops) {
          if (Math.random() * 100 < d.chancePct) {
            const qty = Math.floor(d.minQty + Math.random() * (d.maxQty - d.minQty + 1));
            addItemToBank(state, d.itemId, qty);
            gainedItems[d.itemId] = (gainedItems[d.itemId] ?? 0) + qty;
            lootValue += (ITEMS[d.itemId]?.value ?? 0) * qty;
            if (!silent) {
              events.toasts.push({
                id: nextUid('toast'),
                itemId: d.itemId,
                label: `+${qty} ${ITEMS[d.itemId]?.name ?? d.itemId}`,
                sublabel: `${(state.bank[d.itemId] ?? 0).toLocaleString()} in Bank`,
                accent: ITEMS[d.itemId]?.accent ?? '#4da8d6',
                createdAt: Date.now()
              });
            }
          }
        }

        if (!silent) {
          events.toasts.push({
            id: nextUid('toast'),
            label: `+${gpDrop} GP`,
            sublabel: `${enemy.name} defeated`,
            accent: '#e5b53c',
            createdAt: Date.now()
          });
          events.floatingXps.push({
            id: nextUid('fxp'),
            text: `+${killXp} Combat XP`,
            color: '#f26a5c',
            createdAt: Date.now(),
            x: 50
          });
        }

        if (state.activeContract && state.activeContract.enemyId === enemy.id) {
          state.activeContract.killed += 1;
          if (state.activeContract.killed >= state.activeContract.target) {
            const bonusGp = 120 + enemy.combatLevel * 22;
            state.gp += bonusGp;
            state.totalGpEarned += bonusGp;
            events.logs.push({
              id: nextUid('log'),
              timestamp: Date.now(),
              category: 'combat',
              text: `Warden Contract completed! Earned +${bonusGp} GP bonus.`
            });
            state.activeContract.killed = 0;
          }
        }

        events.telemetry.push({ timestamp: Date.now(), xp: killXp, gpValue: lootValue, items: gainedItems });
        act.enemyRespawnMaxMs = enemy.isBoss ? 1800 : 1350;
        act.enemyRespawnMs = silent ? 0 : act.enemyRespawnMaxMs;
        if (silent) {
          act.enemyHp = enemy.maxHp;
          act.enemyMaxHp = enemy.maxHp;
          act.playerAttackElapsedMs = 0;
          act.enemyAttackElapsedMs = 0;
          act.enemyAttackCount = 0;
        }
        return events;
      }
    }

    // 4. Enemy Attack Fires at exactly 100% (with Boss Special Attack every 3rd strike!)
    if ((act.enemyAttackElapsedMs ?? 0) >= enemy.attackMs && (act.enemyStrikeHoldMs ?? 0) <= 0) {
      act.enemyAttackElapsedMs = enemy.attackMs;
      act.enemyStrikeHoldMs = 150;
      act.enemyAttackCount = (act.enemyAttackCount ?? 0) + 1;

      const isBossSpecial = Boolean(enemy.isBoss && act.enemyAttackCount % 3 === 0);
      const pEva =
        enemy.stance === 'stab'
          ? pStats.evasionStab
          : enemy.stance === 'slash'
            ? pStats.evasionSlash
            : pStats.evasionBlock;
      const eHit = isBossSpecial
        ? Math.random() < Math.min(0.96, calcHitChance(enemy.accuracyRating * 1.25, pEva))
        : Math.random() < calcHitChance(enemy.accuracyRating, pEva);
      let eDmg = 0;
      if (eHit) {
        const raw = enemy.minHit + Math.random() * (enemy.maxHit - enemy.minHit);
        const mult = isBossSpecial ? (enemy.specialDamageMult ?? 1.65) : 1;
        eDmg = Math.max(1, Math.round(raw * mult * (1 - pStats.resistancePct / 100)));
      }
      state.playerHp = Math.max(0, state.playerHp - eDmg);
      if (!silent) {
        audioEngine.playCombatHit(isBossSpecial);
        events.combatStrike = { target: 'player', crit: isBossSpecial };
        events.hitsplats.push({
          id: nextUid('hs'),
          target: 'player',
          amount: eDmg,
          kind: !eHit ? 'miss' : isBossSpecial ? 'crit' : 'hit',
          createdAt: Date.now(),
          xOffset: (Math.random() - 0.5) * 32
        });
        if (isBossSpecial && eHit) {
          events.logs.push({
            id: nextUid('log'),
            timestamp: Date.now(),
            category: 'combat',
            text: `BOSS SPECIAL! ${enemy.name} unleashed ${enemy.specialAttackName ?? 'Heavy Strike'} for ${eDmg} damage!`
          });
        }
      }

      maybeAutoEat(state, events, silent);

      if (state.playerHp <= 0) {
        state.playerHp = Math.max(20, Math.round(state.playerMaxHp * 0.5));
        state.activeAction = null;
        events.logs.push({
          id: nextUid('log'),
          timestamp: Date.now(),
          category: 'combat',
          text: `Retreated from ${enemy.name} to recover at Sunspire Harbor.`
        });
      }
    }

    return events;
  }

  // === TIMED SKILL ACTIONS ===
  act.elapsedMs += dtMs * speedFactor;
  if (act.elapsedMs < act.durationMs) return events;

  // Complete action(s)
  let safetyLoops = 0;
  while (act.elapsedMs >= act.durationMs && safetyLoops < 5) {
    safetyLoops += 1;
    act.elapsedMs -= act.durationMs;

    if (act.skill === 'mining') {
      const node = MINING_NODES.find((n) => n.id === act.targetId);
      if (!node) { state.activeAction = null; break; }
      const veinHp = (act.veinHp ?? node.maxHp) - 1;
      const isBreak = veinHp <= 0;
      const xp = grantSkillXp(state, 'mining', isBreak ? node.xpPerHit + node.xpPerBreak : node.xpPerHit, events, silent);
      const gained: Record<string, number> = {};
      let gpVal = 0;

      if (node.onHitItemId && node.onHitChance && Math.random() < node.onHitChance) {
        addItemToBank(state, node.onHitItemId, 1);
        gained[node.onHitItemId] = (gained[node.onHitItemId] ?? 0) + 1;
        gpVal += ITEMS[node.onHitItemId]?.value ?? 0;
      }

      if (isBreak) {
        const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
        const qty = node.onBreakQty * doubled;
        addItemToBank(state, node.onBreakItemId, qty);
        gained[node.onBreakItemId] = (gained[node.onBreakItemId] ?? 0) + qty;
        gpVal += (ITEMS[node.onBreakItemId]?.value ?? 0) * qty;
        act.veinHp = node.maxHp;
        act.veinMaxHp = node.maxHp;
        state.totalActions += 1;
        bumpMetric(state, 'skill_actions:mining', 1);
        bumpMetric(state, `mine:${node.id}`, 1);
      } else {
        act.veinHp = veinHp;
      }

      if (!silent) {
        audioEngine.playMineHit(isBreak);
        events.mineHit = { isBreak, nodeId: node.id };
        for (const [itemId, q] of Object.entries(gained)) {
          events.toasts.push({
            id: nextUid('toast'),
            itemId,
            label: `+${q} ${ITEMS[itemId]?.name ?? itemId}`,
            sublabel: `${(state.bank[itemId] ?? 0).toLocaleString()} in Bank`,
            accent: ITEMS[itemId]?.accent ?? '#4c93b8',
            createdAt: Date.now()
          });
        }
        if (isBreak) {
          events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} Mining XP`, color: '#4c93b8', createdAt: Date.now(), x: 75 });
        }
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: gained });
    } else if (act.skill === 'woodcutting') {
      const tree = WOODCUTTING_TREES.find((t) => t.id === act.targetId);
      if (!tree) { state.activeAction = null; break; }
      const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
      const gained: Record<string, number> = { [tree.logItemId]: doubled };
      addItemToBank(state, tree.logItemId, doubled);
      let gpVal = (ITEMS[tree.logItemId]?.value ?? 0) * doubled;

      if (tree.bonusItemId && tree.bonusChance && Math.random() < tree.bonusChance) {
        addItemToBank(state, tree.bonusItemId, 1);
        gained[tree.bonusItemId] = (gained[tree.bonusItemId] ?? 0) + 1;
        gpVal += ITEMS[tree.bonusItemId]?.value ?? 0;
      }
      const xp = grantSkillXp(state, 'woodcutting', tree.xp, events, silent);
      state.totalActions += 1;
      bumpMetric(state, 'skill_actions:woodcutting', 1);
      if (!silent) {
        audioEngine.playWoodChop();
        events.toasts.push({
          id: nextUid('toast'),
          itemId: tree.logItemId,
          label: `+${doubled} ${ITEMS[tree.logItemId]?.name}`,
          sublabel: `${(state.bank[tree.logItemId] ?? 0).toLocaleString()} in Bank`,
          accent: ITEMS[tree.logItemId]?.accent ?? '#3e9960',
          createdAt: Date.now()
        });
        events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} Woodcutting XP`, color: '#3e9960', createdAt: Date.now(), x: 52 });
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: gained });
    } else if (act.skill === 'fishing') {
      const loc = FISHING_LOCATIONS.find((l) => l.id === act.targetId);
      const spot = loc?.spots.find((s) => s.id === act.subId) ?? loc?.spots[0];
      if (!loc || !spot) { state.activeAction = null; break; }

      // Optional bait consumption
      let baitSpeed = 1;
      if (state.selectedFishingBaitId && (state.bank[state.selectedFishingBaitId] ?? 0) > 0) {
        consumeItemFromBank(state, state.selectedFishingBaitId, 1);
        baitSpeed = 0.88;
      }

      // Weighted catch roll (with optional priority catch boost)
      let chosen = spot.catches[0];
      const totalWeight = spot.catches.reduce((sum, c) => sum + c.weight * (c.itemId === state.selectedFishingPriorityId ? 1.8 : 1), 0);
      let roll = Math.random() * totalWeight;
      for (const c of spot.catches) {
        roll -= c.weight * (c.itemId === state.selectedFishingPriorityId ? 1.8 : 1);
        if (roll <= 0) { chosen = c; break; }
      }

      const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
      const gained: Record<string, number> = { [chosen.itemId]: doubled };
      addItemToBank(state, chosen.itemId, doubled);
      let gpVal = (ITEMS[chosen.itemId]?.value ?? 0) * doubled;

      // Roll special item
      if (Math.random() * 100 < spot.specialRatePct) {
        addItemToBank(state, spot.specialItemId, 1);
        gained[spot.specialItemId] = (gained[spot.specialItemId] ?? 0) + 1;
        gpVal += ITEMS[spot.specialItemId]?.value ?? 0;
        if (!silent) {
          events.toasts.push({
            id: nextUid('toast'),
            itemId: spot.specialItemId,
            label: `Rare! +1 ${ITEMS[spot.specialItemId]?.name}`,
            sublabel: `${(state.bank[spot.specialItemId] ?? 0).toLocaleString()} in Bank`,
            accent: '#e5b53c',
            createdAt: Date.now()
          });
        }
      }

      const xp = grantSkillXp(state, 'fishing', chosen.xp, events, silent);
      state.totalActions += 1;
      bumpMetric(state, 'skill_actions:fishing', 1);
      // Roll next catch duration
      act.durationMs = Math.round((spot.minMs + Math.random() * (spot.maxMs - spot.minMs)) * baitSpeed);

      if (!silent) {
        audioEngine.playSplash();
        events.toasts.push({
          id: nextUid('toast'),
          itemId: chosen.itemId,
          label: `+${doubled} ${ITEMS[chosen.itemId]?.name}`,
          sublabel: `${(state.bank[chosen.itemId] ?? 0).toLocaleString()} in Bank`,
          accent: '#2b9eb3',
          createdAt: Date.now()
        });
        events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} Fishing XP`, color: '#2b9eb3', createdAt: Date.now(), x: 40 });
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: gained });
    } else if (act.skill === 'firemaking') {
      const logDef = FIREMAKING_LOGS.find((l) => l.id === act.targetId);
      if (!logDef) { state.activeAction = null; break; }
      const preserved = Math.random() * 100 < mods.preservationPct;
      if (!preserved && !consumeItemFromBank(state, logDef.logItemId, 1)) {
        state.activeAction = null;
        events.logs.push({ id: nextUid('log'), timestamp: Date.now(), category: 'system', text: `Out of ${logDef.name} for Firemaking.` });
        break;
      }
      addItemToBank(state, 'charcoal', logDef.charcoalQty);
      const xp = grantSkillXp(state, 'firemaking', logDef.xp, events, silent);
      state.totalActions += 1;
      bumpMetric(state, 'skill_actions:firemaking', 1);
      bumpMetric(state, `burn:${logDef.logItemId}`, 1);

      const itemsDelta: Record<string, number> = { charcoal: logDef.charcoalQty };
      if (!preserved) itemsDelta[logDef.logItemId] = -1;
      const gpVal = (ITEMS.charcoal.value * logDef.charcoalQty) - (preserved ? 0 : (ITEMS[logDef.logItemId]?.value ?? 0));

      if (!silent) {
        audioEngine.playCraftDone();
        events.toasts.push({
          id: nextUid('toast'),
          itemId: 'charcoal',
          label: `+${logDef.charcoalQty} Kiln Charcoal`,
          sublabel: `${(state.bank.charcoal ?? 0).toLocaleString()} in Bank`,
          accent: '#e05d2d',
          createdAt: Date.now()
        });
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: itemsDelta });
    } else if (act.skill === 'cartography') {
      const chart = CARTOGRAPHY_CHARTS.find((c) => c.id === act.targetId);
      if (!chart) { state.activeAction = null; break; }
      const prog = state.cartography[chart.id] ?? { knowledge: 0, minorUnlocked: 0, majorUnlocked: 0 };
      const kBonus = 1 + prog.minorUnlocked * 0.04;
      prog.knowledge = +(prog.knowledge + chart.knowledgePerStudy * kBonus).toFixed(2);
      state.cartography[chart.id] = prog;
      const xp = grantSkillXp(state, 'cartography', chart.xpPerStudy, events, silent);
      state.totalActions += 1;
      bumpMetric(state, 'skill_actions:cartography', 1);
      if (!silent) {
        audioEngine.playCraftDone();
        events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} Cartography XP`, color: '#5b72d6', createdAt: Date.now(), x: 50 });
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: 0, items: {} });
    } else if (act.skill === 'expedition') {
      let target = null;
      for (const r of EXPEDITION_REGIONS) {
        const t = r.targets.find((x) => x.id === act.targetId);
        if (t) { target = t; break; }
      }
      if (!target) { state.activeAction = null; break; }
      const phase = act.expeditionPhase ?? 'surveying';
      const prog = state.expeditionProgress[target.id] ?? { level: 1, xp: 0 };

      if (phase === 'surveying') {
        act.expeditionPhase = 'tracking';
        act.durationMs = Math.round(target.trackMinMs + Math.random() * (target.trackMaxMs - target.trackMinMs));
        if (!silent) audioEngine.playClick();
      } else if (phase === 'tracking') {
        act.expeditionPhase = 'harvesting';
        act.durationMs = Math.round(target.harvestMinMs + Math.random() * (target.harvestMaxMs - target.harvestMinMs));
        prog.xp += 1;
        state.expeditionProgress[target.id] = prog;
        if (!silent) audioEngine.playClick();
      } else {
        // Harvesting complete!
        const hasSatchel = target.satchelItemId && (state.bank[target.satchelItemId] ?? 0) > 0;
        const successPct = Math.min(98, target.baseSuccessPct + (hasSatchel ? 14 : 0) + prog.level * 1.2);
        const success = Math.random() * 100 < successPct;
        const gained: Record<string, number> = {};
        let gpVal = 0;

        if (success) {
          const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
          for (const o of target.outputs) {
            const qty = Math.floor(o.minQty + Math.random() * (o.maxQty - o.minQty + 1)) * doubled;
            addItemToBank(state, o.itemId, qty);
            gained[o.itemId] = (gained[o.itemId] ?? 0) + qty;
            gpVal += (ITEMS[o.itemId]?.value ?? 0) * qty;
            if (!silent) {
              events.toasts.push({
                id: nextUid('toast'),
                itemId: o.itemId,
                label: `+${qty} ${ITEMS[o.itemId]?.name}`,
                sublabel: `${(state.bank[o.itemId] ?? 0).toLocaleString()} in Bank`,
                accent: target.accent,
                createdAt: Date.now()
              });
            }
          }
          prog.xp += 10;
          if (prog.xp >= prog.level * 35) {
            prog.xp = 0;
            prog.level = Math.min(25, prog.level + 1);
          }
          state.expeditionProgress[target.id] = prog;
        }

        const rawXp = Math.round(target.minXp + Math.random() * (target.maxXp - target.minXp));
        const xp = grantSkillXp(state, 'expedition', success ? rawXp : Math.round(rawXp * 0.4), events, silent);
        state.totalActions += 1;
        bumpMetric(state, 'skill_actions:expedition', 1);

        if (!silent) {
          audioEngine.playCraftDone();
          events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} Expedition XP`, color: '#b57b3d', createdAt: Date.now(), x: 68 });
        }
        events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: gained });

        // Reset to surveying for next expedition cycle
        act.expeditionPhase = 'surveying';
        act.durationMs = Math.round(target.surveyMinMs + Math.random() * (target.surveyMaxMs - target.surveyMinMs));
      }
    } else if (act.skill === 'trading') {
      let target = null;
      for (const d of TRADING_DISTRICTS) {
        const t = d.targets.find((x) => x.id === act.targetId);
        if (t) { target = t; break; }
      }
      if (!target) { state.activeAction = null; break; }
      const levelBonus = Math.max(0, state.skills.trading.level - target.levelReq) * 0.8;
      const successPct = Math.min(100, target.baseSuccessPct + levelBonus);
      const ok = Math.random() * 100 < successPct;
      const gained: Record<string, number> = {};
      let gpVal = 0;

      if (ok) {
        const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
        const gp = Math.floor((target.gpMin + Math.random() * (target.gpMax - target.gpMin + 1)) * doubled);
        state.gp += gp;
        state.totalGpEarned += gp;
        gpVal += gp;
        for (const d of target.drops) {
          if (Math.random() * 100 < d.chancePct) {
            addItemToBank(state, d.itemId, d.qty);
            gained[d.itemId] = (gained[d.itemId] ?? 0) + d.qty;
            gpVal += (ITEMS[d.itemId]?.value ?? 0) * d.qty;
          }
        }
        const xp = grantSkillXp(state, 'trading', target.xp, events, silent);
        state.totalActions += 1;
        bumpMetric(state, 'skill_actions:trading', 1);
        if (!silent) {
          audioEngine.playCraftDone();
          events.toasts.push({
            id: nextUid('toast'),
            label: `+${gp} GP`,
            sublabel: `${target.name} deal closed`,
            accent: '#d4a02b',
            createdAt: Date.now()
          });
        }
        events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpVal, items: gained });
      } else {
        const fatigue = Math.max(4, Math.round(target.maxHit * (0.4 + Math.random() * 0.6)));
        state.playerHp = Math.max(0, state.playerHp - fatigue);
        if (!silent) {
          audioEngine.playCombatHit(false);
          events.hitsplats.push({
            id: nextUid('hs'),
            target: 'player',
            amount: fatigue,
            kind: 'hit',
            createdAt: Date.now(),
            xOffset: 0
          });
        }
        maybeAutoEat(state, events, silent);
        if (state.playerHp <= 0) {
          state.playerHp = Math.round(state.playerMaxHp * 0.5);
          state.activeAction = null;
          events.logs.push({
            id: nextUid('log'),
            timestamp: Date.now(),
            category: 'system',
            text: `Stepped back from ${target.name} to recover Stamina.`
          });
          break;
        }
      }
    } else {
      // ARTISAN SKILLS (smithing, fletching, cooking, crafting, herbalism)
      const recipe = ARTISAN_RECIPES.find((r) => r.id === act.targetId);
      if (!recipe) { state.activeAction = null; break; }

      // Verify inputs exist
      const hasAll = recipe.inputs.every((inp) => (state.bank[inp.itemId] ?? 0) >= inp.qty);
      if (!hasAll) {
        state.activeAction = null;
        events.logs.push({
          id: nextUid('log'),
          timestamp: Date.now(),
          category: 'system',
          text: `Stopped creating ${recipe.name}: insufficient materials.`
        });
        break;
      }

      const preserved = Math.random() * 100 < mods.preservationPct;
      const itemsDelta: Record<string, number> = {};
      let gpNet = 0;

      if (!preserved) {
        for (const inp of recipe.inputs) {
          consumeItemFromBank(state, inp.itemId, inp.qty);
          itemsDelta[inp.itemId] = (itemsDelta[inp.itemId] ?? 0) - inp.qty;
          gpNet -= (ITEMS[inp.itemId]?.value ?? 0) * inp.qty;
        }
      }

      const doubled = Math.random() * 100 < mods.doublingPct ? 2 : 1;
      const outQty = recipe.outputQty * doubled;
      addItemToBank(state, recipe.outputItemId, outQty);
      itemsDelta[recipe.outputItemId] = (itemsDelta[recipe.outputItemId] ?? 0) + outQty;
      gpNet += (ITEMS[recipe.outputItemId]?.value ?? 0) * outQty;

      const xp = grantSkillXp(state, recipe.skill, recipe.xp, events, silent);
      state.totalActions += 1;
      bumpMetric(state, `skill_actions:${recipe.skill}`, 1);
      bumpMetric(state, `craft:${recipe.id}`, outQty);

      act.batchDone = (act.batchDone ?? 0) + 1;

      if (!silent) {
        audioEngine.playCraftDone();
        events.craftPulse = true;
        events.toasts.push({
          id: nextUid('toast'),
          itemId: recipe.outputItemId,
          label: `+${outQty} ${ITEMS[recipe.outputItemId]?.name}`,
          sublabel: `${(state.bank[recipe.outputItemId] ?? 0).toLocaleString()} in Bank`,
          accent: ITEMS[recipe.outputItemId]?.accent ?? '#d97736',
          createdAt: Date.now()
        });
        events.floatingXps.push({ id: nextUid('fxp'), text: `+${xp} ${recipe.skill} XP`, color: '#d97736', createdAt: Date.now(), x: 78 });
      }
      events.telemetry.push({ timestamp: Date.now(), xp, gpValue: gpNet, items: itemsDelta });

      // Check if next iteration has enough materials
      const canContinue = recipe.inputs.every((inp) => (state.bank[inp.itemId] ?? 0) >= inp.qty);
      if (!canContinue) {
        state.activeAction = null;
        break;
      }
    }
  }

  return events;
}

function simulateOffline(state: GameState, elapsedSeconds: number): OfflineSummary | null {
  if (!state.activeAction) return null;
  const skill = state.activeAction.skill;
  const actionName = getActionDisplayName(state.activeAction);
  const startXp = state.skills[skill].xp;
  const startLevel = state.skills[skill].level;
  const startGp = state.gp;
  const startActions = state.totalActions;
  const itemsGained: Record<string, number> = {};

  // Simulate in 2-second chunks (fast, accurate, max 21,600 chunks = ~15ms)
  const stepMs = 2000;
  let remainingMs = elapsedSeconds * 1000;
  let maxSteps = 22000;
  while (remainingMs > 0 && state.activeAction && maxSteps > 0) {
    maxSteps -= 1;
    const dt = Math.min(stepMs, remainingMs);
    remainingMs -= dt;
    const ev = stepGameTick(state, dt, true);
    for (const t of ev.telemetry) {
      for (const [k, v] of Object.entries(t.items)) {
        if (v > 0) itemsGained[k] = (itemsGained[k] ?? 0) + v;
      }
    }
  }

  const xpGained = state.skills[skill].xp - startXp;
  const gpGained = state.gp - startGp;
  const actionsCompleted = state.totalActions - startActions;
  const levelsGained = state.skills[skill].level - startLevel;
  if (xpGained <= 0 && actionsCompleted <= 0 && gpGained <= 0) return null;

  return {
    elapsedSeconds,
    skill,
    actionName,
    actionsCompleted,
    xpGained,
    gpGained,
    itemsGained,
    levelsGained
  };
}
