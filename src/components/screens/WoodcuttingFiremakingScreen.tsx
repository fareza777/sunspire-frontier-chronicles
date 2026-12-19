import React from 'react';
import { Axe, Clock, Flame, Lock } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { FIREMAKING_LOGS, WOODCUTTING_TREES } from '../../data/skills';
import { computeModifiers } from '../../engine/formulas';
import { GameState } from '../../types/game';
import { AmbientParticlesCanvas } from '../three/AmbientParticlesCanvas';
import { ItemIconSvg } from '../ui/ItemArtwork';

export const WoodcuttingScreen: React.FC<{
  state: GameState;
  onStartWoodcutting: (treeId: string) => void;
  onStopAction: () => void;
}> = ({ state, onStartWoodcutting, onStopAction }) => {
  const lvl = state.skills.woodcutting.level;
  const mods = computeModifiers(state, 'woodcutting');
  const active = state.activeAction?.skill === 'woodcutting' ? state.activeAction : null;
  const pct = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="m-panel" style={{ padding: '10px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <strong style={{ fontSize: 15 }}>Sunspire Timberlands</strong>
          <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
            Fell oasis palms, fragrant highland cedars, and dense mountain ironwood.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <span className="telemetry-chip positive">+{mods.xpPct}% XP</span>
          <span className="telemetry-chip">-{mods.speedPct}% Interval</span>
          <span className="telemetry-chip gold">+{mods.doublingPct}% Double</span>
        </div>
      </div>

      <div className="mining-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))' }}>
        {WOODCUTTING_TREES.map((tree) => {
          const unlocked = lvl >= tree.levelReq;
          const isActive = active?.targetId === tree.id;
          const sec = (tree.intervalMs * (1 - mods.speedPct / 100)) / 1000;
          const have = state.bank[tree.logItemId] ?? 0;

          return (
            <div
              key={tree.id}
              className={`m-card ${isActive ? 'active-teal' : ''} ${!unlocked ? 'locked' : ''}`}
              style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="telemetry-chip">{tree.biome}</span>
                <span className="telemetry-chip positive">+{tree.xp} XP</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 12,
                    background: `radial-gradient(circle at 35% 30%, ${tree.foliageColor}, ${tree.trunkColor})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.25)'
                  }}
                >
                  <ItemIconSvg itemId={tree.logItemId} size={36} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{tree.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    <Clock size={11} /> {sec.toFixed(2)}s • Bank: <strong>{have.toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              <div className="bar-track" style={{ height: 8 }}>
                <div className="bar-fill speed" style={{ width: `${isActive ? pct : 0}%` }} />
              </div>

              {unlocked ? (
                isActive ? (
                  <button className="btn btn-red btn-sm btn-full" onClick={onStopAction}>
                    Stop Cutting
                  </button>
                ) : (
                  <button className="btn btn-green btn-sm btn-full" onClick={() => onStartWoodcutting(tree.id)}>
                    <Axe size={13} /> Chop Timber
                  </button>
                )
              ) : (
                <button className="btn btn-neutral btn-sm btn-full" disabled>
                  <Lock size={12} /> Woodcutting Lv {tree.levelReq}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const FiremakingScreen: React.FC<{
  state: GameState;
  onStartFiremaking: (logDefId: string) => void;
  onStopAction: () => void;
}> = ({ state, onStartFiremaking, onStopAction }) => {
  const lvl = state.skills.firemaking.level;
  const active = state.activeAction?.skill === 'firemaking' ? state.activeAction : null;
  const activeLog = FIREMAKING_LOGS.find((l) => l.id === active?.targetId) ?? FIREMAKING_LOGS[0];
  const pct = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;
  const warmthBonus = Math.min(12, Math.floor((lvl - 1) / 5));

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(260px, 340px) 1fr', gap: 14, position: 'relative' }}>
      <div className="m-panel" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ textAlign: 'center' }}>
          <span className="m-pill-header">Choose Timber</span>
        </div>
        {FIREMAKING_LOGS.map((l) => {
          const unlocked = lvl >= l.levelReq;
          const have = state.bank[l.logItemId] ?? 0;
          const isAct = active?.targetId === l.id;
          return (
            <div
              key={l.id}
              className={`m-card ${isAct ? 'active-gold' : ''} ${!unlocked ? 'locked' : ''}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ItemIconSvg itemId={l.logItemId} size={30} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: 12.5 }}>{l.name}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                    +{l.xp} XP • {(l.burnMs / 1000).toFixed(1)}s • Have: <strong>{have}</strong>
                  </div>
                </div>
              </div>
              {unlocked ? (
                isAct ? (
                  <button className="btn btn-red btn-sm" onClick={onStopAction}>Stop</button>
                ) : (
                  <button
                    className="btn btn-green btn-sm"
                    disabled={have <= 0}
                    onClick={() => onStartFiremaking(l.id)}
                  >
                    Burn
                  </button>
                )
              ) : (
                <span className="telemetry-chip"><Lock size={10} /> Lv {l.levelReq}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Guild Kiln Hearth Visual Stage */}
      <div className="m-panel" style={{ padding: 18, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 360 }}>
        <AmbientParticlesCanvas mode="embers" accent={activeLog.flameColor} />
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>Sunspire Kiln Hearth</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Produces Kiln Charcoal and permanently warms every guild hall.
            </div>
          </div>
          <span className="telemetry-chip gold" style={{ fontSize: 12, padding: '4px 10px' }}>
            <Flame size={13} /> Hearth Warmth: +{warmthBonus}% Global XP
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '24px 0' }}>
          <div
            style={{
              width: 118,
              height: 118,
              margin: '0 auto 12px',
              borderRadius: '50%',
              background: active
                ? `radial-gradient(circle, #fff3c4 0%, ${activeLog.flameColor} 48%, rgba(224,93,45,0.08) 78%)`
                : 'radial-gradient(circle, rgba(160,120,80,0.3) 0%, transparent 72%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: active ? `0 0 42px ${activeLog.flameColor}88` : 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <Flame size={54} color={active ? '#fff7db' : 'var(--text-muted)'} />
          </div>

          <div style={{ fontWeight: 800, fontSize: 16 }}>
            {active ? `Burning ${activeLog.name}` : 'Kiln Hearth Ready'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
            Output: +{activeLog.charcoalQty} {ITEMS.charcoal.name} (In Bank: {(state.bank.charcoal ?? 0).toLocaleString()})
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="bar-track" style={{ height: 10 }}>
            <div className="bar-fill vein" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
