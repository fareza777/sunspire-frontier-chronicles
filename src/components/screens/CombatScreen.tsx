import React, { useEffect, useState } from 'react';
import {
  Crosshair,
  Flame,
  Pause,
  Play,
  Shield,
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
  lastHitCrit: boolean;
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
  null, 'boots', null
];

function getEnemyArtwork(enemy: EnemyDef): { src: string; filter: string } {
  switch (enemy.archetype) {
    case 'scarab':
      return { src: './art/enemy_drone.png', filter: 'none' };
    case 'sentinel':
      return { src: './art/enemy_colossus.png', filter: 'sepia(0.45) saturate(1.15) hue-rotate(-18deg) brightness(1.06)' };
    case 'raider':
      return { src: './art/enemy_drone.png', filter: 'hue-rotate(155deg) saturate(1.1) contrast(1.08)' };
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
  lastHitCrit,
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
  const [slashKey, setSlashKey] = useState(0);

  useEffect(() => {
    if (enemyHitNonce === 0) return;
    setHitFlash(true);
    setSlashKey((k) => k + 1);
    const t = window.setTimeout(() => setHitFlash(false), 280);
    return () => window.clearTimeout(t);
  }, [enemyHitNonce]);

  const pStats = computePlayerCombatStats(state);
  const active = state.activeAction?.skill === 'combat' ? state.activeAction : null;
  const currentArea =
    COMBAT_AREAS.find((a) => a.id === state.selectedCombatAreaId) ?? COMBAT_AREAS[0];
  const enemy =
    findEnemyById(active?.targetId ?? state.selectedEnemyId) ?? currentArea.enemies[0];
  const enemyArt = getEnemyArtwork(enemy);

  const isFighting = Boolean(active);
  const enemyHp = isFighting ? active?.enemyHp ?? enemy.maxHp : enemy.maxHp;
  const enemyMaxHp = isFighting ? active?.enemyMaxHp ?? enemy.maxHp : enemy.maxHp;

  const pHpPct = Math.max(0, Math.min(100, (state.playerHp / Math.max(1, state.playerMaxHp)) * 100));
  const eHpPct = Math.max(0, Math.min(100, (enemyHp / Math.max(1, enemyMaxHp)) * 100));

  const pAtkPct = isFighting
    ? Math.min(100, ((active?.playerAttackElapsedMs ?? 0) / Math.max(1, pStats.attackMs)) * 100)
    : 0;
  const eAtkPct = isFighting
    ? Math.min(100, ((active?.enemyAttackElapsedMs ?? 0) / Math.max(1, enemy.attackMs)) * 100)
    : 0;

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

  return (
    <div className="combat-screen">
      {/* === TOP MIRRORED UNIT BARS WITH DELAYED HP DRAIN TRAIL === */}
      <div className="combat-top-bars">
        <div className="m-panel" style={{ padding: '8px 13px', position: 'relative' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="telemetry-chip" style={{ fontWeight: 800 }}>Lv {pStats.combatLevel}</span>
              <strong style={{ fontSize: 14 }}>{state.playerName}</strong>
            </div>
            <span className="font-mono" style={{ fontSize: 12, fontWeight: 800 }}>
              {Math.ceil(state.playerHp)} / {state.playerMaxHp} HP
            </span>
          </div>
          <div className="bar-track" style={{ height: 12 }}>
            <div className="bar-fill hp-trail" style={{ width: `${pHpPct}%` }} />
            <div className="bar-fill hp" style={{ width: `${pHpPct}%` }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
            <span className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)', minWidth: 98 }}>
              {(pStats.attackMs / 1000).toFixed(2)}s {pStats.style === 'ranged' ? 'Bow Shot' : 'Blade Strike'}
            </span>
            <div className="bar-track" style={{ height: 6, flex: 1 }}>
              <div className="bar-fill speed" style={{ width: `${pAtkPct}%` }} />
            </div>
          </div>

          {hitsplats.filter((h) => h.target === 'player').map((h) => (
            <div key={h.id} className={`hitsplat ${h.kind}`} style={{ left: `calc(50% + ${h.xOffset}px)`, top: '30%' }}>
              {h.kind === 'heal' ? `+${h.amount}` : h.amount}
            </div>
          ))}
        </div>

        <div className="m-panel" style={{ padding: '8px 13px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="telemetry-chip" style={{ fontWeight: 800, color: '#e05a4d' }}>Lv {enemy.combatLevel}</span>
              <strong style={{ fontSize: 14 }}>{enemy.name}</strong>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span className="font-mono" style={{ fontSize: 12, fontWeight: 800 }}>
                {Math.ceil(enemyHp)} / {enemyMaxHp} HP
              </span>
              <span className="telemetry-chip negative" title="Physical Resistance">
                <Shield size={10} /> {enemy.resistancePct}%
              </span>
            </div>
          </div>
          <div className="bar-track" style={{ height: 12 }}>
            <div className="bar-fill hp-trail" style={{ width: `${eHpPct}%` }} />
            <div className="bar-fill hp" style={{ width: `${eHpPct}%` }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5 }}>
            <span className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)', minWidth: 108 }}>
              {(enemy.attackMs / 1000).toFixed(2)}s {enemy.attackName}
            </span>
            <div className="bar-track" style={{ height: 6, flex: 1 }}>
              <div className="bar-fill vein" style={{ width: `${eAtkPct}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* === MAIN 3-COLUMN COMBAT ARENA === */}
      <div className="combat-main-grid">
        {/* LEFT CARD: Loadout, Paperdoll, Stance, Stats & Contract */}
        <div className="m-panel" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 'calc(100vh - 245px)', overflowY: 'auto' }}>
          <div style={{ display: 'flex', gap: 4 }}>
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

          <div style={{ display: 'grid', gridTemplateColumns: '154px 1fr', gap: 8 }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'center', marginBottom: 4 }}>
                Equipment (Click to Unequip)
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
                        <ItemIconSvg itemId={itemId} size={32} />
                      ) : (
                        <span style={{ fontSize: 8.5, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                          {slot.slice(0, 4)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div style={{ marginTop: 6 }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 3 }}>Toolbelt Tonic</div>
                <select
                  value={state.selectedTonicId ?? ''}
                  onChange={(e) => onSelectTonic(e.target.value || null)}
                  style={{
                    width: '100%',
                    padding: '4px 6px',
                    borderRadius: 6,
                    background: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 10.5
                  }}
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11 }}>
              <div style={{ fontWeight: 800, color: 'var(--accent-gold)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 3 }}>
                Offensive Stats
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Style</span>
                <strong style={{ textTransform: 'capitalize' }}>{pStats.style}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Min / Max Hit</span>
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

              <div style={{ fontWeight: 800, color: 'var(--accent-teal)', borderBottom: '1px solid var(--border-subtle)', paddingBottom: 3, marginTop: 4 }}>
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
            <Flame size={13} /> Tactical Resolve {state.resolveFocusActive ? 'ACTIVE (+10%)' : '(Toggle Focus)'}
          </button>

          {state.activeContract && contractEnemy && (
            <div style={{ padding: 8, borderRadius: 8, background: 'var(--bg-inset)', border: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 800, color: 'var(--accent-gold)' }}>WARDEN CONTRACT</div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{contractEnemy.name}</div>
                <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                  {state.activeContract.killed} / {state.activeContract.target} defeated
                </div>
              </div>
              <button
                className="btn btn-green btn-sm"
                onClick={() => onStartCombat(state.activeContract!.areaId, state.activeContract!.enemyId)}
              >
                <Crosshair size={12} /> Jump
              </button>
            </div>
          )}
        </div>

        {/* CENTER STAGE: AAA Hand-Painted Faceless Construct Sprite + Three.js Hit Spark FX + Slash Arc */}
        <div className="combat-center-stage">
          <div className="enemy-stage-wrap">
            <div className="enemy-ground-shadow" />
            <div
              className="ore-aura-glow"
              style={{
                width: 240,
                height: 240,
                background: `radial-gradient(circle, ${enemy.colors[2]}66 0%, transparent 72%)`
              }}
            />
            <img
              src={enemyArt.src}
              alt={enemy.name}
              className={`enemy-sprite-img ${hitFlash ? 'hit' : ''}`}
              style={{
                filter:
                  !hitFlash && enemyArt.filter !== 'none'
                    ? `${enemyArt.filter} drop-shadow(0 18px 26px rgba(0,0,0,0.58))`
                    : undefined
              }}
            />
            {/* Three.js Spark & Shockwave Layer */}
            <SpriteFxOverlay
              accentColor={enemy.colors[2]}
              secondaryColor={lastHitCrit ? '#ffd666' : '#ff7b5c'}
              burstNonce={enemyHitNonce}
              bigBurst={lastHitCrit}
              ambientActive={isFighting && !active?.combatPaused}
            />

            {/* Animated Weapon Slash Arc on Strike */}
            {slashKey > 0 && (
              <svg key={slashKey} className="combat-slash-arc" viewBox="0 0 120 120" fill="none">
                <path
                  d="M16,96 Q58,34 106,18 Q68,54 24,104 Z"
                  fill={lastHitCrit ? '#ffe17a' : '#fff7e6'}
                  opacity="0.92"
                />
              </svg>
            )}

            {/* Spiky Hitsplats */}
            {hitsplats.filter((h) => h.target === 'enemy').map((h) => (
              <div key={h.id} className={`hitsplat ${h.kind}`} style={{ left: `calc(50% + ${h.xOffset}px)` }}>
                {h.amount}
              </div>
            ))}
          </div>

          <div className="m-pill-header" style={{ marginTop: 2 }}>
            {currentArea.name} • {currentArea.biome}
          </div>
        </div>

        {/* RIGHT CARD: Enemy Stats & Drops */}
        <div className="m-panel" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 'calc(100vh - 245px)', overflowY: 'auto' }}>
          <div style={{ textAlign: 'center' }}><span className="m-pill-header">Opponent Intel</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11.5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Combat Level</span>
              <strong className="font-mono">{enemy.combatLevel}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Attack Stance</span>
              <strong style={{ textTransform: 'capitalize' }}>{enemy.stance}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Min / Max Hit</span>
              <strong className="font-mono">{enemy.minHit} – {enemy.maxHit}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Accuracy</span>
              <strong className="font-mono">{enemy.accuracyRating.toLocaleString()}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Chance to Hit You</span>
              <strong className="font-mono" style={{ color: '#e05a4d' }}>{enemyHitChance}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Resistance</span>
              <strong className="font-mono">{enemy.resistancePct}%</strong>
            </div>
          </div>

          <div style={{ fontSize: 10.5, fontWeight: 800, color: 'var(--accent-gold)', marginTop: 6 }}>
            Possible Drops (+{enemy.gpMin}–{enemy.gpMax} GP)
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {enemy.drops.map((d) => (
              <div
                key={d.itemId}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '4px 7px',
                  borderRadius: 6,
                  background: 'var(--bg-inset)',
                  fontSize: 11
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ItemIconSvg itemId={d.itemId} size={20} />
                  {ITEMS[d.itemId]?.name}
                </span>
                <span className="font-mono">{d.chancePct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === BOTTOM COMBAT CONTROL DOCK === */}
      <div className="m-panel combat-bottom-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Utensils size={14} color="var(--accent-gold)" />
          <select
            value={state.selectedFoodId}
            onChange={(e) => onSelectFood(e.target.value)}
            style={{
              padding: '5px 8px',
              borderRadius: 7,
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
              fontSize: 11.5,
              fontWeight: 700
            }}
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
            className="btn btn-green btn-sm"
            disabled={selectedFoodQty <= 0 || state.playerHp >= state.playerMaxHp}
            onClick={onEatFood}
          >
            Eat [Enter] +{selectedFood?.healAmount ?? 0}
          </button>
        </div>

        <select
          value={`${currentArea.id}::${enemy.id}`}
          onChange={(e) => {
            const [aid, eid] = e.target.value.split('::');
            onSelectAreaEnemy(aid, eid);
            if (isFighting) onStartCombat(aid, eid);
          }}
          style={{
            padding: '6px 10px',
            borderRadius: 7,
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-strong)',
            fontSize: 12,
            fontWeight: 700
          }}
        >
          {COMBAT_AREAS.map((area) => (
            <optgroup key={area.id} label={`${area.name} (Rec. Lv ${area.recommendedLevel})`}>
              {area.enemies.map((en) => (
                <option key={en.id} value={`${area.id}::${en.id}`}>
                  {en.name} (Lv {en.combatLevel} • {en.maxHp} HP)
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        {isFighting ? (
          <>
            <button className="btn btn-neutral btn-sm" onClick={onTogglePause}>
              {active?.combatPaused ? <><Play size={13} /> Resume [Space]</> : <><Pause size={13} /> Pause [Space]</>}
            </button>
            <button className="btn btn-red btn-sm" onClick={onStopCombat}>
              Run from Combat
            </button>
          </>
        ) : (
          <button
            className="btn btn-green"
            onClick={() => onStartCombat(currentArea.id, enemy.id)}
          >
            <Swords size={14} /> Engage {enemy.name}
          </button>
        )}
      </div>
    </div>
  );
};
