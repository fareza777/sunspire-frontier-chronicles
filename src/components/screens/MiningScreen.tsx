import React, { useEffect, useState } from 'react';
import { Clock, Lock, Pickaxe, Sparkles } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { MINING_NODES } from '../../data/skills';
import { computeModifiers } from '../../engine/formulas';
import { GameState, MiningNodeDef } from '../../types/game';
import { SpriteFxOverlay } from '../three/SpriteFxOverlay';
import { ItemIconSvg } from '../ui/ItemArtwork';

interface MiningScreenProps {
  state: GameState;
  onStartMining: (nodeId: string) => void;
  onStopAction: () => void;
  onSetFilter: (f: GameState['selectedMiningFilter']) => void;
  onOpenModifiers: () => void;
  strikeNonce: number;
  lastStrikeWasBreak: boolean;
}

function getOreSpriteConfig(node: MiningNodeDef): { src: string; filter: string } {
  if (node.id === 'damascus_vein' || node.id === 'cobalt_vein' || node.id === 'lapis_vein' || node.id === 'emerald_vein') {
    return {
      src: './art/ore_cluster_crystal.png',
      filter:
        node.id === 'lapis_vein'
          ? 'hue-rotate(18deg) saturate(1.25)'
          : node.id === 'emerald_vein'
            ? 'hue-rotate(-58deg) saturate(1.35) brightness(1.05)'
            : 'none'
    };
  }
  if (
    node.id === 'copper_vein' ||
    node.id === 'gold_vein' ||
    node.id === 'amber_vein' ||
    node.id === 'sandstone_vein' ||
    node.id === 'orichalcum_vein'
  ) {
    return {
      src: './art/ore_cluster_gold.png',
      filter:
        node.id === 'copper_vein'
          ? 'hue-rotate(-14deg) saturate(1.15)'
          : node.id === 'sandstone_vein'
            ? 'saturate(0.65) brightness(1.05)'
            : node.id === 'orichalcum_vein'
              ? 'saturate(1.45) brightness(1.12) contrast(1.08)'
              : 'none'
    };
  }
  return {
    src: './art/ore_cluster_iron.png',
    filter:
      node.id === 'coal_vein'
        ? 'brightness(0.75) contrast(1.18)'
        : node.id === 'obsidian_vein'
          ? 'brightness(0.65) contrast(1.32) hue-rotate(245deg) saturate(1.4)'
          : node.id === 'silver_vein'
            ? 'brightness(1.15) saturate(0.4)'
            : 'none'
  };
}

export const MiningScreen: React.FC<MiningScreenProps> = ({
  state,
  onStartMining,
  onStopAction,
  onSetFilter,
  onOpenModifiers,
  strikeNonce,
  lastStrikeWasBreak
}) => {
  const [animClass, setAnimClass] = useState<'idle' | 'recoil' | 'shatter'>('idle');
  const [selectedPreviewId, setSelectedPreviewId] = useState<string>('copper_vein');

  useEffect(() => {
    if (strikeNonce === 0) return;
    setAnimClass(lastStrikeWasBreak ? 'shatter' : 'recoil');
    const t = window.setTimeout(() => setAnimClass('idle'), lastStrikeWasBreak ? 360 : 240);
    return () => window.clearTimeout(t);
  }, [strikeNonce, lastStrikeWasBreak]);

  const miningLevel = state.skills.mining.level;
  const mods = computeModifiers(state, 'mining');
  const active = state.activeAction?.skill === 'mining' ? state.activeAction : null;
  const activeNode =
    MINING_NODES.find((n) => n.id === (active?.targetId ?? selectedPreviewId)) ?? MINING_NODES[2];
  const spriteCfg = getOreSpriteConfig(activeNode);

  const filtered = MINING_NODES.filter((n) =>
    state.selectedMiningFilter === 'all' ? true : n.type === state.selectedMiningFilter
  );

  const swingRatio = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;
  const veinHpPct = active
    ? Math.max(0, Math.min(100, ((active.veinHp ?? activeNode.maxHp) / (active.veinMaxHp ?? activeNode.maxHp)) * 100))
    : 100;

  return (
    <div className="mining-layout">
      <div>
        <div className="filter-bar">
          {(['all', 'ore', 'mineral', 'gem'] as const).map((f) => (
            <button
              key={f}
              className={`filter-pill ${state.selectedMiningFilter === f ? 'active' : ''}`}
              onClick={() => onSetFilter(f)}
            >
              {f === 'all' ? 'All Veins' : f === 'ore' ? 'Ore Vein' : f === 'mineral' ? 'Mineral Vein' : 'Gem Vein'}
            </button>
          ))}
        </div>

        <div className="mining-grid">
          {filtered.map((node) => {
            const unlocked = miningLevel >= node.levelReq;
            const isActive = active?.targetId === node.id;
            const effInterval = (node.intervalMs * (1 - mods.speedPct / 100)) / 1000;
            const onBreakItem = ITEMS[node.onBreakItemId];
            const onHitItem = node.onHitItemId ? ITEMS[node.onHitItemId] : null;
            const localVeinPct = isActive ? veinHpPct : 100;

            return (
              <div
                key={node.id}
                onClick={() => setSelectedPreviewId(node.id)}
                className={`m-card ${isActive ? 'active-gold' : ''} ${!unlocked ? 'locked' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 5, textAlign: 'center', cursor: 'pointer' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', padding: '2px 0' }}>
                  <ItemIconSvg itemId={node.onBreakItemId} size={46} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{node.name}</div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 4, fontSize: 10 }}>
                  <span
                    className="telemetry-chip"
                    style={{
                      padding: '1px 6px',
                      borderColor: node.type === 'gem' ? '#38b5d6' : node.type === 'ore' ? '#d98a36' : undefined
                    }}
                  >
                    {node.type.toUpperCase()}
                  </span>
                  <span className="telemetry-chip" style={{ padding: '1px 6px' }}>
                    <Clock size={10} /> {effInterval.toFixed(2)}s
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, padding: '0 2px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 800 }}>{localVeinPct.toFixed(0)}%</span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 800 }}>
                    +{node.xpPerHit}/{node.xpPerBreak} XP
                  </span>
                </div>

                <div className="bar-track" style={{ height: 5 }}>
                  <div className="bar-fill vein" style={{ width: `${localVeinPct}%` }} />
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    padding: '4px 0',
                    background: 'var(--bg-inset)',
                    borderRadius: 6,
                    border: '1px solid var(--border-subtle)'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 700 }}>On Hit</div>
                    {onHitItem ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                        <ItemIconSvg itemId={onHitItem.id} size={18} />
                        <span style={{ fontSize: 10, fontWeight: 700 }}>{Math.round((node.onHitChance ?? 0) * 100)}%</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>—</span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)', fontWeight: 700 }}>On Break</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>
                      <ItemIconSvg itemId={onBreakItem.id} size={18} />
                      <span style={{ fontSize: 10.5, fontWeight: 800 }}>x{node.onBreakQty}</span>
                    </div>
                  </div>
                </div>

                {unlocked ? (
                  isActive ? (
                    <button
                      className="btn btn-red btn-sm btn-full"
                      onClick={(e) => { e.stopPropagation(); onStopAction(); }}
                    >
                      Stop
                    </button>
                  ) : (
                    <button
                      className="btn btn-green btn-sm btn-full"
                      onClick={(e) => { e.stopPropagation(); onStartMining(node.id); }}
                    >
                      <Pickaxe size={12} /> Start Mining
                    </button>
                  )
                ) : (
                  <button className="btn btn-neutral btn-sm btn-full" disabled>
                    <Lock size={11} /> Mining Lv {node.levelReq}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Open-Stage Floating Hand-Painted Ore Diorama + Three.js Spark FX (Exact Melvor 2 Style!) */}
      <div className="mining-right-stage">
        <div className="ore-diorama-wrap">
          <div
            className="ore-aura-glow"
            style={{
              background: `radial-gradient(circle, ${activeNode.rockColors[1]}cc 0%, ${activeNode.rockColors[2]}44 45%, transparent 72%)`,
              transform: animClass !== 'idle' ? 'scale(1.22)' : 'scale(1)'
            }}
          />
          <img
            src={spriteCfg.src}
            alt={activeNode.name}
            className={`ore-sprite-img ${animClass !== 'idle' ? animClass : ''}`}
            style={{ filter: spriteCfg.filter !== 'none' ? `${spriteCfg.filter} drop-shadow(0 18px 26px rgba(0,0,0,0.58))` : undefined }}
          />
          {/* Animated Swinging Blender 3D Pickaxe when Mining */}
          {active && (
            <img
              src="./icons/skill_mining.png"
              alt=""
              aria-hidden="true"
              className={`mining-pickaxe-swing ${animClass !== 'idle' ? 'strike' : ''}`}
            />
          )}
          <SpriteFxOverlay
            accentColor={activeNode.rockColors[1]}
            secondaryColor={activeNode.rockColors[2]}
            burstNonce={strikeNonce}
            bigBurst={lastStrikeWasBreak}
            ambientActive={Boolean(active)}
          />
        </div>

        <div className="m-panel" style={{ width: '100%', padding: 13 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ItemIconSvg itemId={activeNode.onBreakItemId} size={28} />
              <strong style={{ fontSize: 15.5 }}>{activeNode.name}</strong>
            </div>
            <span className="telemetry-chip gold">+{activeNode.xpPerBreak} Break XP</span>
          </div>

          <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 7 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                <span style={{ fontWeight: 700 }}>Vein Integrity</span>
                <span className="font-mono" style={{ fontWeight: 800, color: 'var(--accent-gold)' }}>
                  {veinHpPct.toFixed(1)}%
                </span>
              </div>
              <div className="bar-track" style={{ height: 10 }}>
                <div className="bar-fill vein" style={{ width: `${veinHpPct}%` }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                <span style={{ fontWeight: 700 }}>Pickaxe Swing</span>
                <span className="font-mono">
                  {((activeNode.intervalMs * (1 - mods.speedPct / 100)) / 1000).toFixed(2)}s
                </span>
              </div>
              <div className="bar-track" style={{ height: 8 }}>
                <div className="bar-fill speed" style={{ width: `${swingRatio}%` }} />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button className="btn btn-neutral btn-sm" style={{ flex: 1 }} onClick={onOpenModifiers}>
              <Sparkles size={13} /> Modifiers
            </button>
            {active ? (
              <button className="btn btn-red btn-sm" style={{ flex: 1 }} onClick={onStopAction}>
                Stop Mining
              </button>
            ) : (
              <button
                className="btn btn-green btn-sm"
                style={{ flex: 1 }}
                disabled={miningLevel < activeNode.levelReq}
                onClick={() => onStartMining(activeNode.id)}
              >
                {miningLevel < activeNode.levelReq ? `Requires Lv ${activeNode.levelReq}` : 'Start Mining'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
