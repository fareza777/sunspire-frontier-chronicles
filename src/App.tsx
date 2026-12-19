import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ITEMS } from './data/items';
import {
  ARTISAN_RECIPES,
  CARTOGRAPHY_CHARTS,
  COMBAT_AREAS,
  EXPEDITION_REGIONS,
  FIREMAKING_LOGS,
  FISHING_LOCATIONS,
  MINING_NODES,
  QUESTS,
  SHOP_ITEMS,
  SKILL_ORDER,
  TRADING_DISTRICTS,
  WOODCUTTING_TREES
} from './data/skills';
import { ACHIEVEMENTS, DAILY_REWARD_SCHEDULE } from './engine/achievements';
import { audioEngine } from './engine/audio';
import { crazyGames } from './engine/crazygames';
import { computePlayerCombatStats, findEnemyById, getShopItemCost, levelForXp } from './engine/formulas';
import {
  createInitialState,
  importSaveString,
  loadGameState,
  nextUid,
  OfflineSummary,
  saveGameState,
  stepGameTick
} from './engine/gameEngine';
import {
  AttackStance,
  EquipSlot,
  EventLogEntry,
  FloatingXp,
  GameState,
  Hitsplat,
  LootToast,
  ScreenId,
  SkillId,
  TelemetrySample,
  ThemeMode
} from './types/game';
import {
  AchievementsModal,
  DailyRewardsModal,
  MasteryGuildModal,
  OfflineSummaryModal,
  UtilityModal
} from './components/modals/GameModals';
import { DualSplashScreen, OnboardingModal } from './components/modals/SplashAndOnboarding';
import { ArtisanScreen } from './components/screens/ArtisanScreen';
import { BankScreen, CompletionScreen, ShopScreen } from './components/screens/BankShopCompletionScreen';
import { CartographyScreen } from './components/screens/CartographyScreen';
import { CombatScreen } from './components/screens/CombatScreen';
import { ExpeditionScreen, TradingScreen } from './components/screens/ExpeditionTradingScreen';
import { FishingScreen } from './components/screens/FishingScreen';
import { MiningScreen } from './components/screens/MiningScreen';
import { QuestsScreen } from './components/screens/QuestsScreen';
import { FiremakingScreen, WoodcuttingScreen } from './components/screens/WoodcuttingFiremakingScreen';
import { GameShell } from './components/shell/GameShell';

type OpenModal =
  | null
  | 'mastery'
  | 'guide'
  | 'stats'
  | 'unlocks'
  | 'settings'
  | 'daily'
  | 'achievements'
  | 'modifiers'
  | 'eventlog'
  | 'menu';

export const App: React.FC = () => {
  const initialLoad = useMemo(() => loadGameState(), []);
  const stateRef = useRef<GameState>(initialLoad.state);
  const [state, setState] = useState<GameState>(initialLoad.state);
  const [offlineSummary, setOfflineSummary] = useState<OfflineSummary | null>(initialLoad.offlineSummary);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('mining');
  const [openModal, setOpenModal] = useState<OpenModal>(null);

  // Visual FX states
  const [toasts, setToasts] = useState<LootToast[]>([]);
  const [floatingXps, setFloatingXps] = useState<FloatingXp[]>([]);
  const [hitsplats, setHitsplats] = useState<Hitsplat[]>([]);
  const [telemetry, setTelemetry] = useState<TelemetrySample[]>([]);
  const [telemetryWindowMin, setTelemetryWindowMin] = useState<10 | 60>(10);
  const [logs, setLogs] = useState<EventLogEntry[]>([
    { id: 'init', timestamp: Date.now(), category: 'system', text: 'Arrived at Sunspire Harbor. Select any skill to begin.' }
  ]);
  const [unreadLogs, setUnreadLogs] = useState(0);
  const [mineStrikeNonce, setMineStrikeNonce] = useState(0);
  const [lastMineBreak, setLastMineBreak] = useState(false);
  const [enemyHitNonce, setEnemyHitNonce] = useState(0);
  const [playerHitNonce, setPlayerHitNonce] = useState(0);
  const [lastHitCrit, setLastHitCrit] = useState(false);
  const [lastEnemySpecial, setLastEnemySpecial] = useState(false);
  const [levelUpBanner, setLevelUpBanner] = useState<{ skill: SkillId; level: number } | null>(null);
  const [clockMinutes, setClockMinutes] = useState(12 * 60 + 35); // Starts 12:35 PM sunlit

  const commitState = useCallback((mutator: (draft: GameState) => void) => {
    const next: GameState = {
      ...stateRef.current,
      bank: { ...stateRef.current.bank },
      bankPlaceholders: { ...stateRef.current.bankPlaceholders },
      equipped: { ...stateRef.current.equipped },
      skills: { ...stateRef.current.skills },
      cartography: { ...stateRef.current.cartography },
      expeditionProgress: { ...stateRef.current.expeditionProgress },
      shopPurchases: { ...stateRef.current.shopPurchases },
      questProgress: { ...stateRef.current.questProgress },
      metrics: { ...stateRef.current.metrics },
      claimedAchievements: { ...stateRef.current.claimedAchievements },
      discoveredItems: { ...stateRef.current.discoveredItems },
      activeAction: stateRef.current.activeAction ? { ...stateRef.current.activeAction } : null
    };
    mutator(next);
    stateRef.current = next;
    setState(next);
  }, []);

  // Apply theme attribute to document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    audioEngine.setEnabled(state.soundEnabled);
    audioEngine.setAmbient(state.ambientEnabled);
  }, [state.theme, state.soundEnabled, state.ambientEnabled]);

  // CrazyGames SDK init
  useEffect(() => {
    crazyGames.init();
  }, []);

  // 60fps Game Loop with smooth 30fps UI bar commits + FX dispatch
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let uiAccum = 0;
    let saveAccum = 0;
    let clockAccum = 0;

    const frame = (now: number) => {
      rafId = requestAnimationFrame(frame);
      const dt = Math.min(250, now - lastTime);
      lastTime = now;
      uiAccum += dt;
      saveAccum += dt;
      clockAccum += dt;

      const ev = stepGameTick(stateRef.current, dt, false);

      if (ev.mineHit) {
        setMineStrikeNonce((n) => n + 1);
        setLastMineBreak(ev.mineHit.isBreak);
      }
      if (ev.combatStrike?.target === 'enemy') {
        setEnemyHitNonce((n) => n + 1);
        setLastHitCrit(ev.combatStrike.crit);
      } else if (ev.combatStrike?.target === 'player') {
        setPlayerHitNonce((n) => n + 1);
        setLastEnemySpecial(ev.combatStrike.crit);
      }
      if (ev.levelUps.length > 0) {
        crazyGames.happytime();
        const last = ev.levelUps[ev.levelUps.length - 1];
        setLevelUpBanner({ skill: last.skill, level: last.newLevel });
      }
      if (ev.toasts.length > 0) {
        setToasts((prev) => [...prev.slice(-6), ...ev.toasts]);
      }
      if (ev.floatingXps.length > 0) {
        setFloatingXps((prev) => [...prev.slice(-8), ...ev.floatingXps]);
      }
      if (ev.hitsplats.length > 0) {
        setHitsplats((prev) => [...prev.slice(-10), ...ev.hitsplats]);
      }
      if (ev.telemetry.length > 0) {
        setTelemetry((prev) => {
          const cutoff = Date.now() - 60 * 60 * 1000;
          const pruned = prev.length > 1500 ? prev.filter((s) => s.timestamp > cutoff) : prev;
          return [...pruned, ...ev.telemetry];
        });
      }
      if (ev.logs.length > 0) {
        setLogs((prev) => [...ev.logs, ...prev].slice(0, 80));
        setUnreadLogs((u) => u + ev.logs.length);
      }

      // Advance in-game day/night clock smoothly (1 in-game min per 1.5s)
      if (clockAccum >= 1500) {
        clockAccum = 0;
        setClockMinutes((m) => (m + 1) % (24 * 60));
      }

      // Sync UI at true 60fps during active Combat or ~30fps for skilling so attack bars ALWAYS hit 100% smoothly
      const syncThreshold = stateRef.current.activeAction?.skill === 'combat' ? 14 : 28;
      if (uiAccum >= syncThreshold || ev.toasts.length > 0 || ev.hitsplats.length > 0 || ev.levelUps.length > 0) {
        uiAccum = 0;
        setState({ ...stateRef.current });
      }

      // Auto-save every 8 seconds
      if (saveAccum >= 8000) {
        saveAccum = 0;
        saveGameState(stateRef.current);
      }
    };

    rafId = requestAnimationFrame(frame);

    const onPersist = () => saveGameState(stateRef.current);
    window.addEventListener('beforeunload', onPersist);
    document.addEventListener('visibilitychange', onPersist);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('beforeunload', onPersist);
      document.removeEventListener('visibilitychange', onPersist);
    };
  }, []);

  // Clean up expired transient toasts/hitsplats/floating XP every 600ms
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = Date.now();
      setToasts((p) => p.filter((t) => now - t.createdAt < 3400));
      setFloatingXps((p) => p.filter((f) => now - f.createdAt < 1300));
      setHitsplats((p) => p.filter((h) => now - h.createdAt < 1000));
    }, 500);
    return () => window.clearInterval(id);
  }, []);

  // === ACTION HANDLERS ===
  const handleStopAction = useCallback(() => {
    audioEngine.playClick();
    crazyGames.gameplayStop();
    commitState((s) => {
      s.activeAction = null;
    });
  }, [commitState]);

  const handleEatFood = useCallback(() => {
    commitState((s) => {
      const food = ITEMS[s.selectedFoodId];
      if (!food?.healAmount) return;
      const qty = s.bank[s.selectedFoodId] ?? 0;
      if (qty <= 0 || s.playerHp >= s.playerMaxHp) return;
      const next = qty - 1;
      if (next <= 0 && !s.bankPlaceholders[s.selectedFoodId]) delete s.bank[s.selectedFoodId];
      else s.bank[s.selectedFoodId] = next;
      s.playerHp = Math.min(s.playerMaxHp, s.playerHp + food.healAmount);
      audioEngine.playClick();
      setHitsplats((prev) => [
        ...prev,
        { id: nextUid('heal'), target: 'player', amount: food.healAmount!, kind: 'heal', createdAt: Date.now(), xOffset: 0 }
      ]);
    });
  }, [commitState]);

  // Global Keyboard Shortcuts (Enter = Eat, Space = Pause Combat, Esc = Close Modal)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === 'Escape' && openModal) {
        setOpenModal(null);
      } else if (e.key === 'Enter' && (activeScreen === 'combat' || activeScreen === 'trading')) {
        handleEatFood();
      } else if (e.key === ' ' && activeScreen === 'combat' && stateRef.current.activeAction?.skill === 'combat') {
        e.preventDefault();
        commitState((s) => {
          if (s.activeAction) s.activeAction.combatPaused = !s.activeAction.combatPaused;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeScreen, openModal, handleEatFood, commitState]);

  const startMining = (nodeId: string) => {
    const node = MINING_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.activeAction = {
        skill: 'mining',
        targetId: nodeId,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: node.intervalMs,
        veinHp: node.maxHp,
        veinMaxHp: node.maxHp
      };
    });
  };

  const startWoodcutting = (treeId: string) => {
    const tree = WOODCUTTING_TREES.find((t) => t.id === treeId);
    if (!tree) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.activeAction = {
        skill: 'woodcutting',
        targetId: treeId,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: tree.intervalMs
      };
    });
  };

  const startFishing = (locId: string, spotId: string) => {
    const loc = FISHING_LOCATIONS.find((l) => l.id === locId);
    const spot = loc?.spots.find((sp) => sp.id === spotId) ?? loc?.spots[0];
    if (!loc || !spot) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.selectedFishingLocationId = loc.id;
      s.selectedFishingSpotId = spot.id;
      s.activeAction = {
        skill: 'fishing',
        targetId: loc.id,
        subId: spot.id,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: Math.round((spot.minMs + spot.maxMs) / 2)
      };
    });
  };

  const startArtisan = (recipeId: string) => {
    const r = ARTISAN_RECIPES.find((x) => x.id === recipeId);
    if (!r) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.activeAction = {
        skill: r.skill,
        targetId: r.id,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: r.intervalMs,
        batchDone: 0
      };
    });
  };

  const startFiremaking = (logDefId: string) => {
    const l = FIREMAKING_LOGS.find((x) => x.id === logDefId);
    if (!l) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.activeAction = {
        skill: 'firemaking',
        targetId: l.id,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: l.burnMs
      };
    });
  };

  const startCartography = (chartId: string) => {
    const c = CARTOGRAPHY_CHARTS.find((x) => x.id === chartId);
    if (!c) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.selectedCartographyChartId = c.id;
      s.activeAction = {
        skill: 'cartography',
        targetId: c.id,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: c.studyMs
      };
    });
  };

  const unlockCartographyNode = (chartId: string, kind: 'minor' | 'major') => {
    const chart = CARTOGRAPHY_CHARTS.find((c) => c.id === chartId);
    if (!chart) return;
    commitState((s) => {
      const prog = s.cartography[chartId] ?? { knowledge: 0, minorUnlocked: 0, majorUnlocked: 0 };
      if (kind === 'minor') {
        const cost = Math.round(chart.minorCostBase * Math.pow(1.45, prog.minorUnlocked));
        const maxMinors = chart.nodes.filter((n) => n.kind === 'minor').length;
        if (prog.minorUnlocked < maxMinors && prog.knowledge >= cost) {
          prog.knowledge = +(prog.knowledge - cost).toFixed(2);
          prog.minorUnlocked += 1;
          audioEngine.playMilestone();
        }
      } else {
        const maxMajors = chart.nodes.filter((n) => n.kind === 'major').length;
        if (prog.majorUnlocked < maxMajors && prog.minorUnlocked >= (prog.majorUnlocked + 1) * 3) {
          prog.majorUnlocked += 1;
          audioEngine.playMilestone();
          crazyGames.happytime();
        }
      }
      s.cartography[chartId] = { ...prog };
    });
  };

  const startExpedition = (targetId: string) => {
    let target = null;
    for (const r of EXPEDITION_REGIONS) {
      const f = r.targets.find((t) => t.id === targetId);
      if (f) { target = f; break; }
    }
    if (!target) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.selectedExpeditionTargetId = targetId;
      s.activeAction = {
        skill: 'expedition',
        targetId,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: target.surveyMinMs,
        expeditionPhase: 'surveying'
      };
    });
  };

  const startTrading = (targetId: string) => {
    let target = null;
    for (const d of TRADING_DISTRICTS) {
      const f = d.targets.find((t) => t.id === targetId);
      if (f) { target = f; break; }
    }
    if (!target) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.activeAction = {
        skill: 'trading',
        targetId,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: target.intervalMs
      };
    });
  };

  const startCombat = (areaId: string, enemyId: string) => {
    const area = COMBAT_AREAS.find((a) => a.id === areaId);
    if (area?.permitShopId && (stateRef.current.shopPurchases[area.permitShopId] ?? 0) <= 0) {
      return;
    }
    const enemy = findEnemyById(enemyId);
    if (!enemy) return;
    audioEngine.playClick();
    crazyGames.gameplayStart();
    commitState((s) => {
      s.selectedCombatAreaId = areaId;
      s.selectedEnemyId = enemyId;
      s.activeAction = {
        skill: 'combat',
        targetId: enemyId,
        subId: areaId,
        startedAt: Date.now(),
        elapsedMs: 0,
        durationMs: enemy.attackMs,
        enemyHp: enemy.maxHp,
        enemyMaxHp: enemy.maxHp,
        playerAttackElapsedMs: 0,
        enemyAttackElapsedMs: 0,
        enemyAttackCount: 0,
        combatPaused: false
      };
    });
  };

  const handleAdvanceQuestStep = (questId: string) => {
    const q = QUESTS.find((x) => x.id === questId);
    if (!q) return;
    commitState((s) => {
      const p = s.questProgress[questId] ?? { started: true, stepIndex: 0, count: 0, completed: false };
      if (p.completed) return;
      const step = q.steps[p.stepIndex];
      if (!step) return;
      if (step.kind === 'deliver') {
        const have = s.bank[step.targetId] ?? 0;
        if (have < step.requiredQty) return;
        const left = have - step.requiredQty;
        if (left <= 0 && !s.bankPlaceholders[step.targetId]) delete s.bank[step.targetId];
        else s.bank[step.targetId] = left;
      } else if (step.kind === 'kill') {
        if ((s.metrics[`kill:${step.targetId}`] ?? 0) < step.requiredQty) return;
      } else if (step.kind === 'level') {
        if ((s.skills[step.targetId as SkillId]?.level ?? 1) < step.requiredQty) return;
      }

      if (p.stepIndex + 1 >= q.steps.length) {
        p.completed = true;
        if (q.rewards.gp) {
          s.gp += q.rewards.gp;
          s.totalGpEarned += q.rewards.gp;
        }
        if (q.rewards.items) {
          for (const ri of q.rewards.items) {
            s.bank[ri.itemId] = (s.bank[ri.itemId] ?? 0) + ri.qty;
            s.discoveredItems[ri.itemId] = true;
          }
        }
        if (q.rewards.xp) {
          const sk = s.skills[q.rewards.xp.skill];
          sk.xp += q.rewards.xp.amount;
          sk.level = levelForXp(sk.xp);
        }
        audioEngine.playMilestone();
        crazyGames.happytime();
        setLogs((prev) => [
          { id: nextUid('qlog'), timestamp: Date.now(), category: 'quest', text: `Completed Quest: ${q.title}!` },
          ...prev
        ]);
      } else {
        p.stepIndex += 1;
        audioEngine.playCraftDone();
      }
      s.questProgress[questId] = { ...p };
    });
  };

  const handleEquipItem = (itemId: string) => {
    const item = ITEMS[itemId];
    if (!item?.equipSlot) return;
    audioEngine.playClick();
    commitState((s) => {
      if ((s.bank[itemId] ?? 0) <= 0) return;
      const slot = item.equipSlot!;
      const prevId = s.equipped[slot];
      // Take 1 from bank (keep stack if arrows)
      if (slot !== 'quiver') {
        const left = (s.bank[itemId] ?? 0) - 1;
        if (left <= 0 && !s.bankPlaceholders[itemId]) delete s.bank[itemId];
        else s.bank[itemId] = left;
        if (prevId) s.bank[prevId] = (s.bank[prevId] ?? 0) + 1;
      }
      s.equipped[slot] = itemId;
      s.loadouts[s.activeLoadoutIndex] = { ...s.equipped };
      const stats = computePlayerCombatStats(s);
      s.playerMaxHp = stats.maxHp;
    });
  };

  const handleUnequipSlot = (slot: EquipSlot) => {
    audioEngine.playClick();
    commitState((s) => {
      const id = s.equipped[slot];
      if (!id) return;
      if (slot !== 'quiver') {
        s.bank[id] = (s.bank[id] ?? 0) + 1;
      }
      delete s.equipped[slot];
      s.loadouts[s.activeLoadoutIndex] = { ...s.equipped };
    });
  };

  const handleSellItem = (itemId: string, qty: number) => {
    const item = ITEMS[itemId];
    if (!item || qty <= 0) return;
    audioEngine.playClick();
    commitState((s) => {
      const have = s.bank[itemId] ?? 0;
      const sellQty = Math.min(have, qty);
      if (sellQty <= 0) return;
      const left = have - sellQty;
      if (left <= 0 && !s.bankPlaceholders[itemId]) delete s.bank[itemId];
      else s.bank[itemId] = left;
      const earned = sellQty * item.value;
      s.gp += earned;
      s.totalGpEarned += earned;
    });
  };

  const handleBuyShopItem = (shopId: string) => {
    const def = SHOP_ITEMS.find((x) => x.id === shopId);
    if (!def) return;
    commitState((s) => {
      const owned = s.shopPurchases[shopId] ?? 0;
      if (owned >= def.maxPurchases) return;
      const cost = getShopItemCost(shopId, def.costGp, owned);
      if (s.gp < cost) return;
      s.gp -= cost;
      s.shopPurchases[shopId] = owned + 1;
      if (shopId === 'bank_slot_20') s.bankMaxSlots += 16;
      if (shopId === 'pack_rations') s.bank.roasted_sardine = (s.bank.roasted_sardine ?? 0) + 20;
      audioEngine.playMilestone();
    });
  };

  // Daily Reward check
  const todayStr = new Date().toISOString().slice(0, 10);
  const dailyClaimable = state.dailyReward.lastClaimDate !== todayStr;

  const handleClaimDaily = () => {
    if (!dailyClaimable) return;
    commitState((s) => {
      const idx = s.dailyReward.streak % DAILY_REWARD_SCHEDULE.length;
      const rew = DAILY_REWARD_SCHEDULE[idx];
      s.gp += rew.gp;
      s.totalGpEarned += rew.gp;
      s.bank[rew.itemId] = (s.bank[rew.itemId] ?? 0) + rew.qty;
      s.discoveredItems[rew.itemId] = true;
      s.dailyReward = { streak: s.dailyReward.streak + 1, lastClaimDate: todayStr };
      audioEngine.playMilestone();
      crazyGames.happytime();
    });
  };

  const claimableAchievements = ACHIEVEMENTS.filter((a) => {
    if (state.claimedAchievements[a.id]) return false;
    const { current, target } = a.check(state);
    return current >= target;
  }).length;

  const handleClaimAchievement = (id: string) => {
    const a = ACHIEVEMENTS.find((x) => x.id === id);
    if (!a) return;
    commitState((s) => {
      if (s.claimedAchievements[id]) return;
      const { current, target } = a.check(s);
      if (current < target) return;
      s.claimedAchievements[id] = true;
      s.gp += a.rewardGp;
      s.totalGpEarned += a.rewardGp;
      audioEngine.playMilestone();
      crazyGames.happytime();
    });
  };

  const handleRewardedBoost = () => {
    crazyGames.requestRewardedBoost(() => {
      commitState((s) => {
        const base = Math.max(Date.now(), s.boostExpiresAt);
        s.boostExpiresAt = base + 10 * 60 * 1000;
      });
      audioEngine.playMilestone();
    });
  };

  const handleRemoveAds = () => {
    commitState((s) => {
      s.adsRemoved = true;
    });
    audioEngine.playMilestone();
  };

  // Backdrop art selector per screen
  const getBackdropUrl = (): string | undefined => {
    if (activeScreen === 'fishing' || activeScreen === 'cartography') return undefined;
    if (activeScreen === 'mining') return './art/bg_cavern.jpg';
    if (activeScreen === 'combat') return './art/bg_canyon.jpg';
    if (activeScreen === 'woodcutting' || activeScreen === 'trading') return './art/splash_hero.jpg';
    if (activeScreen === 'quests' || activeScreen === 'completion' || activeScreen === 'expedition') return './art/bg_archive.jpg';
    return './art/bg_workshop.jpg';
  };

  // Format in-game clock
  const hrs24 = Math.floor(clockMinutes / 60);
  const mins = clockMinutes % 60;
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  const clockLabel = `${hrs12}:${mins.toString().padStart(2, '0')} ${hrs24 >= 12 ? 'PM' : 'AM'}`;
  const isNight = hrs24 >= 19 || hrs24 < 6;

  const activeSkillForModal: SkillId = (SKILL_ORDER as string[]).includes(activeScreen)
    ? (activeScreen as SkillId)
    : state.activeAction?.skill ?? 'mining';

  return (
    <>
      {showSplash && <DualSplashScreen onFinished={() => setShowSplash(false)} />}

      {levelUpBanner && (
        <div className="levelup-banner" onAnimationEnd={() => setTimeout(() => setLevelUpBanner(null), 2600)}>
          <strong className="font-display" style={{ fontSize: 15, color: '#f5cd73' }}>LEVEL UP!</strong>
          <span style={{ fontSize: 13.5, fontWeight: 700, textTransform: 'capitalize' }}>
            {levelUpBanner.skill} reached Level {levelUpBanner.level}
          </span>
        </div>
      )}

      <GameShell
        state={state}
        activeScreen={activeScreen}
        onSelectScreen={(sc) => {
          audioEngine.playClick();
          setActiveScreen(sc);
        }}
        onToggleTheme={() => {
          audioEngine.playClick();
          commitState((s) => {
            s.theme = s.theme === 'light' ? 'dark' : 'light';
          });
        }}
        onToggleSound={() => {
          commitState((s) => {
            s.soundEnabled = !s.soundEnabled;
          });
        }}
        onOpenModal={(m) => {
          audioEngine.playClick();
          if (m === 'eventlog') setUnreadLogs(0);
          setOpenModal(m);
        }}
        toasts={toasts}
        floatingXps={floatingXps}
        telemetry={telemetry}
        telemetryWindowMin={telemetryWindowMin}
        onToggleTelemetryWindow={() => setTelemetryWindowMin((w) => (w === 10 ? 60 : 10))}
        logs={logs}
        unreadLogs={unreadLogs}
        dailyClaimable={dailyClaimable}
        claimableAchievements={claimableAchievements}
        inGameClockLabel={clockLabel}
        isNight={isNight}
        backdropUrl={getBackdropUrl()}
        noPadStage={activeScreen === 'fishing' || activeScreen === 'cartography'}
      >
        {activeScreen === 'mining' && (
          <MiningScreen
            state={state}
            onStartMining={startMining}
            onStopAction={handleStopAction}
            onSetFilter={(f) => commitState((s) => { s.selectedMiningFilter = f; })}
            onOpenModifiers={() => setOpenModal('modifiers')}
            strikeNonce={mineStrikeNonce}
            lastStrikeWasBreak={lastMineBreak}
          />
        )}

        {activeScreen === 'woodcutting' && (
          <WoodcuttingScreen
            state={state}
            onStartWoodcutting={startWoodcutting}
            onStopAction={handleStopAction}
          />
        )}

        {activeScreen === 'fishing' && (
          <FishingScreen
            state={state}
            onSelectLocation={(locId, spotId) =>
              commitState((s) => {
                s.selectedFishingLocationId = locId;
                s.selectedFishingSpotId = spotId;
              })
            }
            onSelectPriority={(id) => commitState((s) => { s.selectedFishingPriorityId = id; })}
            onSelectBait={(id) => commitState((s) => { s.selectedFishingBaitId = id; })}
            onStartFishing={startFishing}
            onStopAction={handleStopAction}
          />
        )}

        {(activeScreen === 'smithing' ||
          activeScreen === 'fletching' ||
          activeScreen === 'cooking' ||
          activeScreen === 'crafting' ||
          activeScreen === 'herbalism') && (
          <ArtisanScreen
            skill={activeScreen}
            state={state}
            onStartCraft={startArtisan}
            onStopAction={handleStopAction}
            onOpenModifiers={() => setOpenModal('modifiers')}
          />
        )}

        {activeScreen === 'firemaking' && (
          <FiremakingScreen
            state={state}
            onStartFiremaking={startFiremaking}
            onStopAction={handleStopAction}
          />
        )}

        {activeScreen === 'cartography' && (
          <CartographyScreen
            state={state}
            onSelectChart={(id) => commitState((s) => { s.selectedCartographyChartId = id; })}
            onStartStudy={startCartography}
            onStopAction={handleStopAction}
            onUnlockNode={unlockCartographyNode}
          />
        )}

        {activeScreen === 'expedition' && (
          <ExpeditionScreen
            state={state}
            onSelectRegion={(rId, tId) =>
              commitState((s) => {
                s.selectedExpeditionRegionId = rId;
                s.selectedExpeditionTargetId = tId;
              })
            }
            onStartExpedition={startExpedition}
            onStopAction={handleStopAction}
          />
        )}

        {activeScreen === 'trading' && (
          <TradingScreen
            state={state}
            onSelectDistrict={(id) => commitState((s) => { s.selectedTradingDistrictId = id; })}
            onStartTrading={startTrading}
            onStopAction={handleStopAction}
            onEatFood={handleEatFood}
          />
        )}

        {activeScreen === 'combat' && (
          <CombatScreen
            state={state}
            hitsplats={hitsplats}
            enemyHitNonce={enemyHitNonce}
            playerHitNonce={playerHitNonce}
            lastHitCrit={lastHitCrit}
            lastEnemySpecial={lastEnemySpecial}
            onOpenShop={() => {
              audioEngine.playClick();
              setActiveScreen('shop');
            }}
            onSelectAreaEnemy={(aId, eId) =>
              commitState((s) => {
                s.selectedCombatAreaId = aId;
                s.selectedEnemyId = eId;
              })
            }
            onStartCombat={startCombat}
            onStopCombat={handleStopAction}
            onTogglePause={() =>
              commitState((s) => {
                if (s.activeAction?.skill === 'combat') {
                  s.activeAction.combatPaused = !s.activeAction.combatPaused;
                }
              })
            }
            onEatFood={handleEatFood}
            onSelectFood={(id) => commitState((s) => { s.selectedFoodId = id; })}
            onSelectTonic={(id) => commitState((s) => { s.selectedTonicId = id; })}
            onSetStance={(st: AttackStance) => commitState((s) => { s.combatStance = st; })}
            onToggleResolve={() => commitState((s) => { s.resolveFocusActive = !s.resolveFocusActive; })}
            onSwitchLoadout={(idx) =>
              commitState((s) => {
                s.activeLoadoutIndex = idx;
                s.equipped = { ...(s.loadouts[idx] ?? {}) };
              })
            }
            onUnequipSlot={handleUnequipSlot}
          />
        )}

        {activeScreen === 'quests' && (
          <QuestsScreen
            state={state}
            onAdvanceQuestStep={handleAdvanceQuestStep}
            onJumpToScreen={(sc) => {
              audioEngine.playClick();
              setActiveScreen(sc);
            }}
          />
        )}

        {activeScreen === 'bank' && (
          <BankScreen
            state={state}
            onSellItem={handleSellItem}
            onEquipItem={handleEquipItem}
            onTogglePlaceholder={(id) =>
              commitState((s) => {
                s.bankPlaceholders[id] = !s.bankPlaceholders[id];
              })
            }
            onSelectFood={(id) => commitState((s) => { s.selectedFoodId = id; })}
          />
        )}

        {activeScreen === 'shop' && (
          <ShopScreen
            state={state}
            onBuyShopItem={handleBuyShopItem}
            onTriggerRewardedBoost={handleRewardedBoost}
            onTriggerRemoveAds={handleRemoveAds}
          />
        )}

        {activeScreen === 'completion' && <CompletionScreen state={state} />}
      </GameShell>

      {/* === MODALS === */}
      {!showSplash && !state.onboardingComplete && (
        <OnboardingModal
          theme={state.theme}
          onSelectTheme={(t: ThemeMode) => commitState((s) => { s.theme = t; })}
          onComplete={(startSc) => {
            commitState((s) => { s.onboardingComplete = true; });
            setActiveScreen(startSc);
          }}
        />
      )}

      {!showSplash && offlineSummary && (
        <OfflineSummaryModal summary={offlineSummary} onClose={() => setOfflineSummary(null)} />
      )}

      {openModal === 'mastery' && (
        <MasteryGuildModal skill={activeSkillForModal} state={state} onClose={() => setOpenModal(null)} />
      )}

      {openModal === 'daily' && (
        <DailyRewardsModal
          state={state}
          canClaim={dailyClaimable}
          onClaim={handleClaimDaily}
          onClose={() => setOpenModal(null)}
        />
      )}

      {openModal === 'achievements' && (
        <AchievementsModal
          state={state}
          onClaim={handleClaimAchievement}
          onClose={() => setOpenModal(null)}
        />
      )}

      {(openModal === 'guide' ||
        openModal === 'stats' ||
        openModal === 'unlocks' ||
        openModal === 'settings' ||
        openModal === 'modifiers' ||
        openModal === 'eventlog' ||
        openModal === 'menu') && (
        <UtilityModal
          kind={openModal}
          skill={activeSkillForModal}
          state={state}
          logs={logs}
          onClose={() => setOpenModal(null)}
          onToggleTheme={() => commitState((s) => { s.theme = s.theme === 'light' ? 'dark' : 'light'; })}
          onToggleSound={() => commitState((s) => { s.soundEnabled = !s.soundEnabled; })}
          onToggleAmbient={() => commitState((s) => { s.ambientEnabled = !s.ambientEnabled; })}
          onImportSave={(encoded) => {
            const imported = importSaveString(encoded);
            if (imported) {
              stateRef.current = imported;
              setState(imported);
              saveGameState(imported);
            }
          }}
          onResetSave={() => {
            const fresh = createInitialState();
            fresh.onboardingComplete = true;
            stateRef.current = fresh;
            setState(fresh);
            saveGameState(fresh);
            setOpenModal(null);
          }}
          onTriggerRemoveAds={handleRemoveAds}
          onReopenOnboarding={() => {
            setOpenModal(null);
            commitState((s) => { s.onboardingComplete = false; });
          }}
        />
      )}
    </>
  );
};

export default App;
