import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Crosshair,
  Crown,
  Flame,
  Lock,
  Pause,
  Play,
  Shield,
  ShoppingBag,
  Swords,
  Utensils
} from 'lucide-react';
import { ITEMS } from '../../data/items';
import { COMBAT_AREAS } from '../../data/skills';
import {
  calcHitChance,
  computePlayerCombatStats,
  findEnemyById
} from '../../engine/formulas';
import { AttackStance, EnemyDef, EquipSlot, GameState, Hitsplat } from '../../types/game';
import { SpriteFxOverlay } from '../three/SpriteFxOverlay';
import { ItemIconSvg } from '../ui/ItemArtwork';

interface CombatScreenProps {
  state: GameState;
  hitsplats: Hitsplat[];
  enemyHitNonce: number;
  playerHitNonce: number;
  lastHitCrit: boolean;
  lastEnemySpecial: boolean;
  onOpenShop: () => void;
  onSelectAreaEnemy: (areaId: string, enemyId: string) => void;
  onStartCombat: (areaId: string, enemyId: string) => void;
  onStopCombat: () => void;
  onTogglePause: () => void;
  onEatFood: () => void;
  onSelectFood: (itemId: string) => void;
  onSelectTonic: (itemId: string | null) => void;
  onSetStance: (stance: AttackStance) => void;
  onToggleResolve: () => void;
  onSwitchLoadout: (idx: number) => void;
  onUnequipSlot: (slot: EquipSlot) => void;
}

const PAPERDOLL_SLOTS: (EquipSlot | null)[] = [
  null, 'helmet', null,
  'cape', 'amulet', 'quiver',
  'weapon', 'chest', 'offhand',
  'gloves', 'legs', 'ring',
  null, 'boots', null,
];

function getEnemyArtwork(enemy: EnemyDef): { src: string; filter: string } {
  // Unique visual palette per zone & boss so all 7 zones & 20 enemies feel visually distinct
  if (enemy.areaId === 'coral_causeway') {
    return {
      src: enemy.archetype === 'scarab' ? './art/enemy_drone.png' : './art/enemy_colossus.png',
      filter: 'hue-rotate(138deg) saturate(1.25) brightness(1.04)'
    };
  }
  if (enemy.areaId === 'saffron_badlands') {
    return {
      src: enemy.archetype === 'scarab' || enemy.archetype === 'raider' ? './art/enemy_drone.png' : './art/enemy_colossus.png',
      filter: 'hue-rotate(-24deg) saturate(1.42) contrast(1.06)'
    };
  }
  if (enemy.areaId === 'citadel_vaults') {
    return {
      src: './art/enemy_colossus.png',
      filter: enemy.isBoss
        ? 'hue-rotate(-42deg) saturate(1.65) contrast(1.18) brightness(0.98)'
        : 'hue-rotate(-32deg) saturate(1.25) brightness(0.86) contrast(1.16)'
    };
  }
  if (enemy.areaId === 'meridian_observatory') {
    return {
      src: enemy.archetype === 'scarab' ? './art/enemy_drone.png' : './art/enemy_colossus.png',
      filter: 'hue-rotate(192deg) saturate(1.38) brightness(1.06)'
    };
  }
  if (enemy.areaId === 'sunspire_sanctum') {
    return {
      src: './art/enemy_colossus.png',
      filter: enemy.isBoss
        ? 'saturate(1.48) brightness(1.12) contrast(1.1)'
        : 'sepia(0.32) saturate(1.4) brightness(1.06)'
    };
  }
  switch (enemy.archetype) {
    case 'scarab':
      return { src: './art/enemy_drone.png', filter: 'none' };
    case 'sentinel':
      return { src: './art/enemy_colossus.png', filter: 'sepia(0.45) saturate(1.15) hue-rotate(-18deg) brightness(1.06)' };
    case 'raider':
      return { src: './art/enemy_drone.png', filter: 'hue-rotate(155deg) saturate(1.15) contrast(1.08)' };
    case 'golem':
      return { src: './art/enemy_colossus.png', filter: 'saturate(0.45) hue-rotate(-30deg) brightness(0.92) contrast(1.15)' };
    case 'automaton':
      return { src: './art/enemy_colossus.png', filter: 'hue-rotate(-140deg) saturate(1.25)' };
    case 'colossus':
    default:
      return { src: './art/enemy_colossus.png', filter: 'none' };
  }
}

export const CombatScreen: React.FC<CombatScreenProps> = ({
  state,
  hitsplats,
  enemyHitNonce,
  playerHitNonce,
  lastHitCrit,
  lastEnemySpecial,
  onOpenShop,
  onSelectAreaEnemy,
  onStartCombat,
  onStopCombat,
  onTogglePause,
  onEatFood,
  onSelectFood,
  onSelectTonic,
  onSetStance,
  onToggleResolve,
  onSwitchLoadout,
  onUnequipSlot
}) => {
  const [hitFlash, setHitFlash] = useState(false);
  const [enemyLunge, setEnemyLunge] = useState(false);
  const [playerHurt, setPlayerHurt] = useState(false);
  const [slashKey, setSlashKey] = useState(0);

  useEffect(() => {
    if (enemyHitNonce === 0) return;
    setHitFlash(true);
    setSlashKey((k) => k + 1);
    const t = window.setTimeout(() => setHitFlash(false), 300);
    return () => window.clearTimeout(t);
  }, [enemyHitNonce]);

  useEffect(() => {
    if (playerHitNonce === 0) return;
    setEnemyLunge(true);
    setPlayerHurt(true);
    const t = window.setTimeout(() => {
      setEnemyLunge(false);
      setPlayerHurt(false);
    }, lastEnemySpecial ? 440 : 320);
    return () => window.clearTimeout(t);
  }, [playerHitNonce, lastEnemySpecial]);

  const pStats = computePlayerCombatStats(state);
  const active = state.activeAction?.skill === 'combat' ? state.activeAction : null;
  const currentArea =
    COMBAT_AREAS.find((a) => a.id === state.selectedCombatAreaId) ?? COMBAT_AREAS[0];
  const enemy =
    findEnemyById(active?.targetId ?? state.selectedEnemyId) ?? currentArea.enemies[0];
  const enemyArt = getEnemyArtwork(enemy);

  const areaLocked = Boolean(
    currentArea.permitShopId && (state.shopPurchases[currentArea.permitShopId] ?? 0) <= 0
  );

  const isFighting = Boolean(active);
  const isRespawning = isFighting && (active?.enemyRespawnMs ?? 0) > 0;
  const respawnPct = isRespawning
    ? Math.min(100, (1 - (active!.enemyRespawnMs! / Math.max(1, active!.enemyRespawnMaxMs ?? 1350))) * 100)
    : 0;

  const bossChargeStep = enemy.isBoss && isFighting && !isRespawning ? (active?.enemyAttackCount ?? 0) % 3 : 0;
  const isBossSpecialNext = Boolean(enemy.isBoss && isFighting && !isRespawning && bossChargeStep === 2);

  const enemyHp = isFighting ? active?.enemyHp ?? enemy.maxHp : enemy.maxHp;
  const enemyMaxHp = isFighting ? active?.enemyMaxHp ?? enemy.maxHp : enemy.maxHp;

  const pHpPct = Math.max(0, Math.min(100, (state.playerHp / Math.max(1, state.playerMaxHp)) * 100));
  const eHpPct = Math.max(0, Math.min(100, (enemyHp / Math.max(1, enemyMaxHp)) * 100));

  // Crisp 0% -> 100% progress with guaranteed 100% hold frame during strike!
  const pAtkPct = !isFighting || isRespawning
    ? 0
    : (active?.playerStrikeHoldMs ?? 0) > 0
      ? 100
      : Math.min(100, ((active?.playerAttackElapsedMs ?? 0) / Math.max(1, pStats.attackMs)) * 100);

  const eAtkPct = !isFighting || isRespawning
    ? 0
    : (active?.enemyStrikeHoldMs ?? 0) > 0
      ? 100
      : Math.min(100, ((active?.enemyAttackElapsedMs ?? 0) / Math.max(1, enemy.attackMs)) * 100);

  const enemyEva =
    state.combatStance === 'stab'
      ? enemy.evasionStab
      : state.combatStance === 'slash'
        ? enemy.evasionSlash
        : enemy.evasionBlock;
  const playerHitChance = Math.round(calcHitChance(pStats.accuracyRating, enemyEva) * 100);
  const pEvaForEnemy =
    enemy.stance === 'stab'
      ? pStats.evasionStab
      : enemy.stance === 'slash'
        ? pStats.evasionSlash
        : pStats.evasionBlock;
  const enemyHitChance = Math.round(calcHitChance(enemy.accuracyRating, pEvaForEnemy) * 100);

  const foodsInBank = Object.keys(state.bank).filter((id) => ITEMS[id]?.healAmount && (state.bank[id] ?? 0) > 0);
  const tonicsInBank = Object.keys(state.bank).filter((id) => ITEMS[id]?.isTonic && (state.bank[id] ?? 0) > 0);
  const selectedFood = ITEMS[state.selectedFoodId];
  const selectedFoodQty = state.bank[state.selectedFoodId] ?? 0;
  const contractEnemy = state.activeContract ? findEnemyById(state.activeContract.enemyId) : null;
  const equippedWeaponId = state.equipped.weapon ?? 'bronze_scimitar';

  return (
    <div className="combat-screen">
      {/* === TOP MIRRORED UNIT BARS === */}
      <div className="combat-top-bars">
        <div
          className="m-panel"
          style={{
            padding: '10px 14px',
            position: 'relative',
            borderColor: playerHurt ? '#ef5348' : undefined,
            boxShadow: playerHurt ? '0 0 26px rgba(239, 83, 72, 0.55)' : undefined,
            transition: 'box-shadow 0.18s ease, border-color 0.18s ease'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span className="telemetry-chip" style={{ fontWeight: 800 }}>Lv {pStats.combatLevel}</span>
              <strong style={{ fontSize: 16 }}>{state.playerName}</strong>
            </div>
            <span className="font-mono" style={{ fontSize: 14, fontWeight: 800 }}>
              {Math.ceil(state.playerHp)} / {state.playerMaxHp} HP
            </span>
          </div>
          <div className="bar-track" style={{ height: 14 }}>
            <div className="bar-fill hp-trail" style={{ width: `${pHpPct}%` }} />
            <div className="bar-fill hp" style={{ width: `${pHpPct}%` }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <span className="font-mono" style={{ fontSize: 12.5, color: 'var(--text-secondary)', minWidth: 124 }}>
              {(pStats.attackMs / 1000).toFixed(2)}s {pStats.style === 'ranged' ? 'Bow Shot' : 'Blade Strike'}
            </span>
            <div className="bar-track" style={{ height: 8, flex: 1 }}>
              <div
                className="bar-fill speed"
                style={{
                  width: `${pAtkPct}%`,
                  filter: pAtkPct >= 99 ? 'brightness(1.4)' : undefined
                }}
              />
            </div>
            <span className="font-mono" style={{ fontSize: 11.5, minWidth: 36, textAlign: 'right', color: 'var(--accent-teal)', fontWeight: 700 }}>
              {Math.round(pAtkPct)}%
            </span>
          </div>

          {hitsplats.filter((h) => h.target === 'player').map((h) => (
            <div key={h.id} className={`hitsplat ${h.kind}`} style={{ left: `calc(50% + ${h.xOffset}px)`, top: '30%' }}>
              {h.kind === 'heal' ? `+${h.amount}` : h.amount}
            </div>
          ))}
        </div>

        <div
          className="m-panel"
          style={{
            padding: '10px 14px',
            borderColor: enemy.isBoss ? (isBossSpecialNext ? '#ff4d42' : 'var(--border-gold)') : undefined,
            boxShadow: isBossSpecialNext ? '0 0 22px rgba(255, 77, 66, 0.4)' : undefined
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5, gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
              <span className="telemetry-chip" style={{ fontWeight: 800, color: '#ef5f53' }}>Lv {enemy.combatLevel}</span>
              {enemy.isBoss && (
                <span className="boss-tag-pill">
                  <Crown size={11} /> BOSS
                </span>
              )}
              <strong style={{ fontSize: 15.5, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {enemy.name}
              </strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexShrink: 0 }}>
              <span className="font-mono" style={{ fontSize: 14, fontWeight: 800 }}>
                {isRespawning ? 'DEFEATED' : `${Math.ceil(enemyHp).toLocaleString()} / ${enemyMaxHp.toLocaleString()} HP`}
              </span>
              <span className="telemetry-chip negative" title="Physical Resistance">
                <Shield size={12} /> {enemy.resistancePct}%
              </span>
            </div>
          </div>
          <div className="bar-track" style={{ height: 14 }}>
            <div className="bar-fill hp-trail" style={{ width: `${eHpPct}%` }} />
            <div className="bar-fill hp" style={{ width: `${eHpPct}%` }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <span
              className="font-mono"
              style={{
                fontSize: 12.5,
                color: isRespawning
                  ? 'var(--accent-gold)'
                  : isBossSpecialNext
                    ? '#ff5f52'
                    : 'var(--text-secondary)',
                fontWeight: isBossSpecialNext ? 800 : 600,
                minWidth: 142
              }}
            >
              {isRespawning
                ? 'Respawning...'
                : isBossSpecialNext
                  ? `⚡ ${enemy.specialAttackName ?? 'Boss Special'}`
                  : `${(enemy.attackMs / 1000).toFixed(2)}s ${enemy.attackName}`}
            </span>
            <div className="bar-track" style={{ height: 9, flex: 1 }}>
              <div
                className={
                  isRespawning
                    ? 'bar-fill respawn-speed'
                    : `bar-fill enemy-speed ${eAtkPct >= 80 || isBossSpecialNext ? 'telegraph' : ''}`
                }
                style={{
                  width: `${isRespawning ? respawnPct : eAtkPct}%`
                }}
              />
            </div>
            {enemy.isBoss && !isRespawning && (
              <span
                className="font-mono"
                title="Boss Special Attack Charge (Triggers every 3rd strike)"
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  padding: '1px 6px',
                  borderRadius: 5,
                  background: isBossSpecialNext ? 'rgba(235,64,52,0.22)' : 'var(--bg-inset)',
                  color: isBossSpecialNext ? '#ff6457' : 'var(--accent-gold)',
                  border: `1px solid ${isBossSpecialNext ? '#ff6457' : 'var(--border-subtle)'}`
                }}
              >
                {bossChargeStep}/3
              </span>
            )}
            <span className="font-mono" style={{ fontSize: 11.5, minWidth: 36, textAlign: 'right', color: 'var(--accent-gold)', fontWeight: 700 }}>
              {Math.round(isRespawning ? respawnPct : eAtkPct)}%
            </span>
          </div>
        </div>
      </div>

      {/* === MAIN 3-COLUMN COMBAT ARENA === */}
      <div className="combat-main-grid">
        {/* LEFT CARD: Loadout, Paperdoll, Stance, Stats & Contract */}
        <div className="m-panel ornate-panel" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 'calc(100vh - 332px)', overflowY: 'auto', position: 'relative', zIndex: 10 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                className={`btn btn-sm ${state.activeLoadoutIndex === idx ? 'btn-gold' : 'btn-neutral'}`}
                style={{ flex: 1 }}
                onClick={() => onSwitchLoadout(idx)}
              >
                Loadout {idx + 1}
              </button>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 9 }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 4 }}>
                Equipment
              </div>
              <div className="paperdoll-grid">
                {PAPERDOLL_SLOTS.map((slot, i) => {
                  if (!slot) return <div key={i} />;
                  const itemId = state.equipped[slot];
                  return (
                    <button
                      key={slot}
                      className={`equip-slot-box ${itemId ? 'filled' : ''}`}
                      title={itemId ? `${ITEMS[itemId]?.name} (${slot}) — Click to unequip` : `${slot} (Empty)`}
                      onClick={() => itemId && onUnequipSlot(slot)}
                    >
                      {itemId ? (
                        <ItemIconSvg itemId={itemId} size={34} />
                      ) : (
                        <span style={{ fontSize: 9.5, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                          {slot.slice(0, 4)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div style={{ marginTop: 6 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 3 }}>Toolbelt Tonic</div>
                <select
                  className="rpg-select"
                  value={state.selectedTonicId ?? ''}
                  onChange={(e) => onSelectTonic(e.target.value || null)}
                >
                  <option value="">No Tonic</option>
                  {tonicsInBank.map((id) => (
                    <option key={id} value={id}>
                      {ITEMS[id].name} ({state.bank[id]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4.5, fontSize: 12.5 }}>
              <div style={{ fontWeight: 800, color: 'var(--accent-gold)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 3 }}>
                Offensive Stats
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Style</span>
                <strong style={{ textTransform: 'capitalize' }}>{pStats.style}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Damage</span>
                <strong className="font-mono">{pStats.minHit} – {pStats.maxHit}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Accuracy</span>
                <strong className="font-mono">{pStats.accuracyRating.toLocaleString()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Hit Chance</span>
                <strong className="font-mono" style={{ color: 'var(--cta-green)' }}>{playerHitChance}%</strong>
              </div>

              <div style={{ fontWeight: 800, color: 'var(--accent-teal)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 3, marginTop: 3 }}>
                Evasion & Defence
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Stab Eva.</span>
                <strong className="font-mono">{pStats.evasionStab.toLocaleString()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Slash Eva.</span>
                <strong className="font-mono">{pStats.evasionSlash.toLocaleString()}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Resistance</span>
                <strong className="font-mono">{pStats.resistancePct}%</strong>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>
            {(['stab', 'slash', 'block'] as const).map((st) => (
              <button
                key={st}
                className={`btn btn-sm ${state.combatStance === st ? 'btn-green' : 'btn-neutral'}`}
                onClick={() => onSetStance(st)}
                style={{ textTransform: 'capitalize' }}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            className={`btn btn-sm btn-full ${state.resolveFocusActive ? 'btn-gold' : 'btn-neutral'}`}
            onClick={onToggleResolve}
          >
            <Flame size={14} /> Tactical Resolve {state.resolveFocusActive ? 'ACTIVE (+10%)' : '(Toggle Focus)'}
          </button>

          {state.activeContract && contractEnemy && (
            <div style={{ padding: 8, borderRadius: 9, background: 'var(--bg-inset)', border: '1px solid var(--border-strong)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div>
                <div style={{ fontSize: 10.5, fontWeight: 800, color: 'var(--accent-gold)' }}>WARDEN CONTRACT</div>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{contractEnemy.name}</div>
                <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                  {state.activeContract.killed} / {state.activeContract.target} defeated
                </div>
              </div>
              <button
                className="btn btn-green btn-sm"
                onClick={() => onStartCombat(state.activeContract!.areaId, state.activeContract!.enemyId)}
              >
                <Crosshair size={13} /> Jump
              </button>
            </div>
          )}
        </div>

        {/* CENTER STAGE: HUGE Imposing Enemy / Boss + Special Telegraph + Weapon Sweep */}
        <div className="combat-center-stage">
          {isBossSpecialNext && (
            <div className="boss-warning-banner">
              <AlertTriangle size={15} />
              <span>INCOMING BOSS SPECIAL: {enemy.specialAttackName}</span>
            </div>
          )}

          <div className={`enemy-stage-wrap ${enemy.isBoss ? 'is-boss' : ''}`}>
            <div
              className={`enemy-ground-shadow ${enemy.isBoss ? 'boss' : ''}`}
              style={{ opacity: isRespawning ? 0.25 : 1 }}
            />
            {enemy.isBoss && !isRespawning && (
              <div
                className={`enemy-boss-halo ${isBossSpecialNext ? 'enraged' : ''}`}
                style={{
                  borderColor: isBossSpecialNext ? '#ff4e42' : enemy.colors[2],
                  boxShadow: `0 0 42px ${isBossSpecialNext ? 'rgba(255,68,54,0.65)' : `${enemy.colors[2]}66`}`
                }}
              />
            )}
            <div
              className="ore-aura-glow"
              style={{
                width: enemy.isBoss ? 360 : 300,
                height: enemy.isBoss ? 360 : 300,
                background: `radial-gradient(circle, ${isBossSpecialNext ? '#ff4a3d99' : `${enemy.colors[2]}77`} 0%, transparent 72%)`,
                opacity: isRespawning ? 0.1 : enemy.isBoss ? 0.68 : 0.52
              }}
            />

            <img
              src={enemyArt.src}
              alt={enemy.name}
              className={`enemy-sprite-img ${enemy.isBoss ? 'boss' : ''} ${
                isRespawning
                  ? 'respawning'
                  : hitFlash
                    ? 'hit'
                    : enemyLunge
                      ? lastEnemySpecial
                        ? 'boss-special-lunge'
                        : 'lunge'
                      : isBossSpecialNext
                        ? 'boss-charging'
                        : ''
              }`}
              style={{
                filter:
                  !hitFlash && !enemyLunge && !isRespawning && enemyArt.filter !== 'none'
                    ? `${enemyArt.filter} drop-shadow(0 22px 32px rgba(0,0,0,0.65))`
                    : undefined
              }}
            />

            {/* Respawn Overlay Banner */}
            {isRespawning && (
              <div className="respawn-badge">
                <div className="font-display" style={{ fontSize: 15, color: '#f5cd73', fontWeight: 800 }}>
                  {enemy.isBoss ? 'Zone Boss Vanquished!' : 'Opponent Defeated'}
                </div>
                <div style={{ fontSize: 12.5, marginTop: 3 }}>Next {enemy.name} arriving...</div>
                <div className="bar-track" style={{ height: 8, marginTop: 8, width: 200 }}>
                  <div className="xp-bar-fill" style={{ width: `${respawnPct}%` }} />
                </div>
              </div>
            )}

            <SpriteFxOverlay
              accentColor={enemy.colors[2]}
              secondaryColor={lastHitCrit ? '#ffd666' : '#ff7b5c'}
              burstNonce={enemyHitNonce}
              bigBurst={lastHitCrit || Boolean(enemy.isBoss)}
              ambientActive={isFighting && !active?.combatPaused && !isRespawning}
            />

            {/* Animated Equipped Weapon Swing / Arrow Projectile + Slash Arc on Player Strike */}
            {slashKey > 0 && (
              <>
                {pStats.style === 'ranged' ? (
                  <div key={`a_${slashKey}`} className="combat-arrow-fx">
                    <ItemIconSvg itemId={state.equipped.quiver ?? 'bronze_arrows'} size={58} />
                  </div>
                ) : (
                  <div key={`w_${slashKey}`} className="weapon-swing-fx">
                    <ItemIconSvg itemId={equippedWeaponId} size={82} />
                  </div>
                )}
                <svg key={`s_${slashKey}`} className="combat-slash-arc" viewBox="0 0 120 120" fill="none">
                  <path
                    d="M16,96 Q58,34 106,18 Q68,54 24,104 Z"
                    fill={lastHitCrit ? '#ffe17a' : '#fff7e6'}
                    opacity="0.92"
                  />
                </svg>
              </>
            )}

            {/* Spiky Hitsplats */}
            {hitsplats.filter((h) => h.target === 'enemy').map((h) => (
              <div key={h.id} className={`hitsplat ${h.kind}`} style={{ left: `calc(50% + ${h.xOffset}px)` }}>
                {h.amount}
              </div>
            ))}
          </div>

          <div className="m-pill-header" style={{ marginTop: 2 }}>
            {currentArea.name} • {currentArea.biome} (Rec. Lv {currentArea.recommendedLevel})
          </div>
          {hitsplats.length > 0 && (() => {
            const latest = hitsplats[hitsplats.length - 1];
            const msg =
              latest.kind === 'heal'
                ? `Ate rations: +${latest.amount} HP restored`
                : latest.target === 'enemy'
                  ? latest.kind === 'miss'
                    ? `${enemy.name} evaded your strike!`
                    : latest.kind === 'crit'
                      ? `CRITICAL STRIKE! ${latest.amount} damage to ${enemy.name}!`
                      : `You struck ${enemy.name} for ${latest.amount} damage`
                  : latest.kind === 'miss'
                    ? `Blocked ${enemy.name}'s ${enemy.attackName}!`
                    : latest.kind === 'crit'
                      ? `BOSS SPECIAL! ${enemy.name} dealt ${latest.amount} heavy damage!`
                      : `${enemy.name} hit you with ${enemy.attackName} (-${latest.amount} HP)`;
            return <div className="combat-feed-pill">{msg}</div>;
          })()}
        </div>

        {/* RIGHT CARD: Enemy Stats, Boss Special & Drops */}
        <div className="m-panel ornate-panel" style={{ padding: 11, display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 'calc(100vh - 332px)', overflowY: 'auto', position: 'relative', zIndex: 10 }}>
          <div style={{ textAlign: 'center' }}>
            <span className="m-pill-header">{enemy.isBoss ? 'Boss Intel' : 'Opponent Intel'}</span>
          </div>

          {enemy.isBoss && enemy.specialAttackName && (
            <div
              style={{
                padding: '7px 9px',
                borderRadius: 8,
                background: 'rgba(217, 56, 46, 0.16)',
                border: '1px solid rgba(242, 100, 88, 0.55)',
                fontSize: 12
              }}
            >
              <div style={{ fontWeight: 800, color: '#ff6f61', fontSize: 11, display: 'flex', alignItems: 'center', gap: 5 }}>
                <Crown size={12} /> BOSS SPECIAL (Every 3rd Hit)
              </div>
              <div style={{ fontWeight: 800, marginTop: 2 }}>{enemy.specialAttackName}</div>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 4.5, fontSize: 12.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Combat Level</span>
              <strong className="font-mono">{enemy.combatLevel}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Attack Stance</span>
              <strong style={{ textTransform: 'capitalize' }}>{enemy.stance}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Hit Range</span>
              <strong className="font-mono">{enemy.minHit} – {enemy.maxHit}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Accuracy</span>
              <strong className="font-mono">{enemy.accuracyRating.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Hit Chance vs You</span>
              <strong className="font-mono" style={{ color: '#ef5f53' }}>{enemyHitChance}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Resistance</span>
              <strong className="font-mono">{enemy.resistancePct}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Kill XP</span>
              <strong className="font-mono" style={{ color: 'var(--accent-teal)' }}>+{enemy.xpReward.toLocaleString()}</strong>
            </div>
          </div>

          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-gold)', marginTop: 4 }}>
            Drops (+{enemy.gpMin.toLocaleString()}–{enemy.gpMax.toLocaleString()} GP)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            {enemy.drops.map((d) => {
              const dropItem = ITEMS[d.itemId];
              const isRelic = (dropItem?.value ?? 0) >= 1200;
              return (
                <div
                  key={d.itemId}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '5px 8px',
                    borderRadius: 7,
                    background: isRelic ? 'rgba(229, 178, 68, 0.14)' : 'var(--bg-inset)',
                    border: isRelic ? '1px solid rgba(229, 178, 68, 0.55)' : '1px solid transparent',
                    fontSize: 12
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: isRelic ? 800 : 600 }}>
                    <ItemIconSvg itemId={d.itemId} size={24} />
                    {dropItem?.name}
                  </span>
                  <span className="font-mono" style={{ fontWeight: 800, color: isRelic ? 'var(--accent-gold)' : undefined }}>
                    {d.chancePct}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* === 7-ZONE & BOSS SELECTOR STRIP === */}
      <div className="zone-selector-bar m-panel">
        <div className="zone-pills-row">
          {COMBAT_AREAS.map((area) => {
            const locked = Boolean(area.permitShopId && (state.shopPurchases[area.permitShopId] ?? 0) <= 0);
            const selected = area.id === currentArea.id;
            return (
              <button
                key={area.id}
                className={`zone-pill ${selected ? 'active' : ''} ${locked ? 'locked' : ''}`}
                onClick={() => {
                  const firstEnemy = area.enemies[0];
                  onSelectAreaEnemy(area.id, firstEnemy.id);
                  if (isFighting && !locked) onStartCombat(area.id, firstEnemy.id);
                }}
              >
                {locked && <Lock size={11} />}
                <span>{area.name}</span>
                <span className="zone-lv">Lv {area.recommendedLevel}</span>
              </button>
            );
          })}
        </div>

        <div className="zone-enemies-row">
          {currentArea.enemies.map((en) => {
            const isSel = en.id === enemy.id;
            return (
              <button
                key={en.id}
                className={`enemy-chip-btn ${isSel ? 'selected' : ''} ${en.isBoss ? 'boss' : ''}`}
                onClick={() => {
                  onSelectAreaEnemy(currentArea.id, en.id);
                  if (isFighting && !areaLocked) onStartCombat(currentArea.id, en.id);
                }}
              >
                {en.isBoss && <Crown size={12} />}
                <span>{en.name}</span>
                <span className="font-mono" style={{ opacity: 0.85, fontSize: 11 }}>
                  Lv {en.combatLevel} • {en.maxHp.toLocaleString()} HP
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* === BOTTOM COMBAT CONTROL DOCK === */}
      <div className="m-panel combat-bottom-bar" style={{ position: 'relative', zIndex: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Utensils size={16} color="var(--accent-gold)" />
          <select
            className="rpg-select"
            style={{ width: 'auto', minWidth: 195 }}
            value={state.selectedFoodId}
            onChange={(e) => onSelectFood(e.target.value)}
          >
            {foodsInBank.length === 0 ? (
              <option value={state.selectedFoodId}>No Food in Bank</option>
            ) : (
              foodsInBank.map((id) => (
                <option key={id} value={id}>
                  {ITEMS[id].name} (+{ITEMS[id].healAmount} HP • {state.bank[id]})
                </option>
              ))
            )}
          </select>

          <button
            className="btn btn-green"
            disabled={selectedFoodQty <= 0 || state.playerHp >= state.playerMaxHp}
            onClick={onEatFood}
          >
            Eat [Enter] +{selectedFood?.healAmount ?? 0}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {areaLocked ? (
            <button className="btn btn-gold" onClick={onOpenShop}>
              <ShoppingBag size={14} /> Requires Sanctum Charter (Shop • 180K GP)
            </button>
          ) : isFighting ? (
            <>
              <button className="btn btn-neutral" onClick={onTogglePause}>
                {active?.combatPaused ? <><Play size={14} /> Resume [Space]</> : <><Pause size={14} /> Pause [Space]</>}
              </button>
              <button className="btn btn-red" onClick={onStopCombat}>
                Run from Combat
              </button>
            </>
          ) : (
            <button
              className={`btn ${enemy.isBoss ? 'btn-gold' : 'btn-green'}`}
              onClick={() => onStartCombat(currentArea.id, enemy.id)}
            >
              {enemy.isBoss ? <Crown size={15} /> : <Swords size={15} />}
              {enemy.isBoss ? `Challenge Boss: ${enemy.name}` : `Engage ${enemy.name}`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
