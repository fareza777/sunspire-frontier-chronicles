import React from 'react';
import { Clock, Lock, Pickaxe, Sparkles } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { MINING_NODES } from '../../data/skills';
import { computeModifiers } from '../../engine/formulas';
import { GameState } from '../../types/game';
import { MiningOreScene } from '../three/MiningOreScene';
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

export const MiningScreen: React.FC<MiningScreenProps> = ({
  state,
  onStartMining,
  onStopAction,
  onSetFilter,
  onOpenModifiers,
  strikeNonce,
  lastStrikeWasBreak
}) => {
  const miningLevel = state.skills.mining.level;
  const mods = computeModifiers(state, 'mining');
  const active = state.activeAction?.skill === 'mining' ? state.activeAction : null;
  const activeNode = MINING_NODES.find((n) => n.id === active?.targetId) ?? MINING_NODES[2];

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
                className={`m-card ${isActive ? 'active-gold' : ''} ${!unlocked ? 'locked' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 6, textAlign: 'center' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', padding: '4px 0' }}>
                  <ItemIconSvg itemId={node.onBreakItemId} size={46} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{node.name}</div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: 5, fontSize: 10, color: 'var(--text-muted)' }}>
                  <span className="telemetry-chip" style={{ padding: '1px 5px' }}>
                    {node.type.toUpperCase()}
                  </span>
                  <span className="telemetry-chip" style={{ padding: '1px 5px' }}>
                    <Clock size={10} /> {effInterval.toFixed(2)}s
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, padding: '0 4px' }}>
                  <span style={{ color: 'var(--accent-gold)', fontWeight: 700 }}>
                    {localVeinPct.toFixed(0)}% HP
                  </span>
                  <span style={{ color: 'var(--accent-teal)', fontWeight: 700 }}>
                    +{node.xpPerHit}/{node.xpPerBreak} XP
                  </span>
                </div>

                <div className="bar-track" style={{ height: 5 }}>
                  <div className="bar-fill vein" style={{ width: `${localVeinPct}%` }} />
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-around', padding: '4px 0', background: 'var(--bg-inset)', borderRadius: 6 }}>
                  <div>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>On Hit</div>
                    {onHitItem ? (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                        <ItemIconSvg itemId={onHitItem.id} size={18} />
                        <span style={{ fontSize: 9.5 }}>{Math.round((node.onHitChance ?? 0) * 100)}%</span>
                      </div>
                    ) : (
                      <span style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>—</span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 9, color: 'var(--text-muted)' }}>On Break</div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
                      <ItemIconSvg itemId={onBreakItem.id} size={18} />
                      <span style={{ fontSize: 10, fontWeight: 700 }}>x{node.onBreakQty}</span>
                    </div>
                  </div>
                </div>

                {unlocked ? (
                  isActive ? (
                    <button className="btn btn-red btn-sm btn-full" onClick={onStopAction}>
                      Stop
                    </button>
                  ) : (
                    <button className="btn btn-green btn-sm btn-full" onClick={() => onStartMining(node.id)}>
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

      {/* Right Floating 3D Interactive Three.js Ore Cluster Diorama */}
      <div className="mining-right-stage">
        <div className="m-panel" style={{ width: '100%', padding: 12 }}>
          <MiningOreScene
            rockColors={activeNode.rockColors}
            strikeNonce={strikeNonce}
            lastStrikeWasBreak={lastStrikeWasBreak}
            isMining={Boolean(active)}
          />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
            <strong style={{ fontSize: 15 }}>{activeNode.name}</strong>
            <span className="telemetry-chip gold">
              +{activeNode.xpPerBreak} Break XP
            </span>
          </div>

          {/* Melvor 2 Dual Progress Bars (Vein HP + Hit Timer) */}
          <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                <span>Vein Integrity</span>
                <span className="font-mono" style={{ fontWeight: 700 }}>{veinHpPct.toFixed(1)}%</span>
              </div>
              <div className="bar-track" style={{ height: 9 }}>
                <div className="bar-fill vein" style={{ width: `${veinHpPct}%` }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 3 }}>
                <span>Swing Timer</span>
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
              <button className="btn btn-green btn-sm" style={{ flex: 1 }} onClick={() => onStartMining(activeNode.id)}>
                Start Mining
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
