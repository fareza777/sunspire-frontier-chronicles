import React from 'react';
import { CheckCircle2, Coins, Heart, Lock, Play, Square } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { EXPEDITION_REGIONS, TRADING_DISTRICTS } from '../../data/skills';
import { GameState } from '../../types/game';
import { ExpeditionTrailCanvas, TradingCoinCanvas } from '../three/SkillAnimationCanvases';
import { ItemIconSvg } from '../ui/ItemArtwork';

// === EXPEDITION SCREEN (Exact Melvor Idle 2 Hunting Leather-and-Parchment Book!) ===
export const ExpeditionScreen: React.FC<{
  state: GameState;
  onSelectRegion: (regionId: string, targetId: string) => void;
  onStartExpedition: (targetId: string) => void;
  onStopAction: () => void;
}> = ({ state, onSelectRegion, onStartExpedition, onStopAction }) => {
  const lvl = state.skills.expedition.level;
  const region =
    EXPEDITION_REGIONS.find((r) => r.id === state.selectedExpeditionRegionId) ?? EXPEDITION_REGIONS[0];
  const target =
    region.targets.find((t) => t.id === state.selectedExpeditionTargetId) ?? region.targets[0];

  const active = state.activeAction?.skill === 'expedition' ? state.activeAction : null;
  const isRunningHere = active?.targetId === target.id;
  const phase = active?.expeditionPhase ?? 'surveying';
  const pct = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;

  const prog = state.expeditionProgress[target.id] ?? { level: 1, xp: 0 };
  const hasSatchel = Boolean(target.satchelItemId && (state.bank[target.satchelItemId] ?? 0) > 0);
  const effSuccess = Math.min(98, target.baseSuccessPct + (hasSatchel ? 14 : 0) + prog.level * 1.2);

  return (
    <div className="journal-book-shell">
      <div className="journal-pages">
        {/* LEFT PARCHMENT PAGE: Regions & Targets */}
        <div style={{ display: 'grid', gridTemplateColumns: '145px 1fr', gap: 10 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div className="font-display" style={{ fontWeight: 700, fontSize: 13, marginBottom: 2 }}>Regions</div>
            {EXPEDITION_REGIONS.map((r) => {
              const unlocked = lvl >= r.levelReq;
              const isSel = r.id === region.id;
              return (
                <button
                  key={r.id}
                  className={`artisan-tier-btn ${isSel ? 'active' : ''}`}
                  style={{ opacity: unlocked ? 1 : 0.58 }}
                  onClick={() => unlocked && onSelectRegion(r.id, r.targets[0].id)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 11.5 }}>{r.name}</div>
                    <div style={{ fontSize: 9.5, color: 'var(--text-muted)' }}>
                      {unlocked ? `${r.targets.length} Sites` : `Lv ${r.levelReq}`}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-display" style={{ fontWeight: 700, fontSize: 13 }}>
              {region.name} — Field Sites
            </div>
            {region.targets.map((t) => {
              const unlocked = lvl >= t.levelReq;
              const isSel = t.id === target.id;
              return (
                <div
                  key={t.id}
                  className={`m-card ${isSel ? 'active-teal' : ''} ${!unlocked ? 'locked' : ''}`}
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <ItemIconSvg itemId={t.outputs[0].itemId} size={38} />
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 13 }}>{t.name}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--text-secondary)' }}>
                        Tool: <strong>{t.toolName}</strong> • +{t.minXp}–{t.maxXp} XP
                      </div>
                    </div>
                  </div>
                  <button
                    className={`btn btn-sm ${isSel ? 'btn-green' : 'btn-neutral'}`}
                    disabled={!unlocked}
                    onClick={() => onSelectRegion(region.id, t.id)}
                  >
                    {unlocked ? 'Select' : <><Lock size={10} /> Lv {t.levelReq}</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PARCHMENT PAGE: Selected Target + Active 3-Stage Vertical Pipeline */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.95fr', gap: 10 }}>
          <div className="m-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ textAlign: 'center' }}><span className="m-pill-header">Selected Site</span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ItemIconSvg itemId={target.outputs[0].itemId} size={42} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{target.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                  Site Rank {prog.level}/25 • Success: <strong style={{ color: 'var(--cta-green)' }}>{effSuccess.toFixed(0)}%</strong>
                </div>
              </div>
            </div>

            <div style={{ fontSize: 11, background: 'var(--bg-inset)', padding: 8, borderRadius: 7, display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Surveying</span>
                <span className="font-mono">{(target.surveyMinMs / 1000).toFixed(1)}s–{(target.surveyMaxMs / 1000).toFixed(1)}s</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Tracking</span>
                <span className="font-mono">{(target.trackMinMs / 1000).toFixed(1)}s–{(target.trackMaxMs / 1000).toFixed(1)}s</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Harvesting</span>
                <span className="font-mono">{(target.harvestMinMs / 1000).toFixed(1)}s–{(target.harvestMaxMs / 1000).toFixed(1)}s</span>
              </div>
            </div>

            <div style={{ fontSize: 11, padding: '6px 8px', borderRadius: 7, border: '1px solid var(--border-subtle)' }}>
              <strong>Satchel:</strong> {target.satchelName}{' '}
              <span style={{ color: hasSatchel ? 'var(--cta-green)' : 'var(--text-muted)', fontWeight: 700 }}>
                ({hasSatchel ? 'Equipped +14% Success' : 'Craft in Crafting'})
              </span>
            </div>

            <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)' }}>Expected Yields</div>
            {target.outputs.map((o) => (
              <div key={o.itemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 11.5, background: 'var(--bg-inset)', padding: '4px 8px', borderRadius: 6 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ItemIconSvg itemId={o.itemId} size={18} /> {ITEMS[o.itemId]?.name}
                </span>
                <span className="font-mono">{o.minQty}–{o.maxQty}</span>
              </div>
            ))}

            <div style={{ marginTop: 'auto' }}>
              {isRunningHere ? (
                <button className="btn btn-red btn-full" onClick={onStopAction}>
                  <Square size={12} /> Stop Expedition
                </button>
              ) : (
                <button className="btn btn-green btn-full" onClick={() => onStartExpedition(target.id)}>
                  <Play size={12} /> Begin Expedition
                </button>
              )}
            </div>
          </div>

          {/* Active 3-Stage Vertical Node Pipeline + Animated Expedition Compass */}
          <div className={`m-card ${active ? 'active-teal' : ''}`} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ textAlign: 'center' }}><span className="m-pill-header">Field Pipeline</span></div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '6px 0' }}>
              <img
                src="./icons/skill_cartography.png"
                alt=""
                aria-hidden="true"
                className={active ? 'expedition-compass-scan' : ''}
                style={{ width: 46, height: 46, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))' }}
              />
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 800 }}>
                  {active ? `Active: ${phase.charAt(0).toUpperCase() + phase.slice(1)}...` : 'Expedition Ready'}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                  {active ? 'Scanning oasis trail markers' : 'Begin Expedition to start 3-stage cycle'}
                </div>
              </div>
            </div>
            <ExpeditionTrailCanvas phase={phase} active={Boolean(active)} />
            {(['surveying', 'tracking', 'harvesting'] as const).map((step, idx) => {
              const order = { surveying: 0, tracking: 1, harvesting: 2 };
              const isDone = active && order[phase] > idx;
              const isCurr = active && phase === step;
              return (
                <div key={step} className={`pipeline-step ${isCurr ? 'active' : ''}`}>
                  <CheckCircle2
                    size={20}
                    color={isDone ? 'var(--cta-green)' : isCurr ? 'var(--accent-teal)' : 'var(--text-muted)'}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 12.5, textTransform: 'capitalize' }}>
                      {idx + 1}. {step}
                    </div>
                    <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
                      {step === 'surveying'
                        ? 'Scan terrain & oasis signs'
                        : step === 'tracking'
                          ? '+1 Site XP per trail'
                          : `${effSuccess.toFixed(0)}% Harvest Chance`}
                    </div>
                    {isCurr && (
                      <div className="bar-track" style={{ height: 6, marginTop: 5 }}>
                        <div className="bar-fill speed" style={{ width: `${pct}%` }} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

// === TRADING SCREEN (Exact Melvor Idle 2 Thieving 4-Column Board — Honest Caravan Trading!) ===
export const TradingScreen: React.FC<{
  state: GameState;
  onSelectDistrict: (id: string) => void;
  onStartTrading: (targetId: string) => void;
  onStopAction: () => void;
  onEatFood: () => void;
}> = ({ state, onSelectDistrict, onStartTrading, onStopAction, onEatFood }) => {
  const lvl = state.skills.trading.level;
  const district =
    TRADING_DISTRICTS.find((d) => d.id === state.selectedTradingDistrictId) ?? TRADING_DISTRICTS[0];
  const active = state.activeAction?.skill === 'trading' ? state.activeAction : null;
  const pct = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;

  const food = ITEMS[state.selectedFoodId];
  const foodQty = state.bank[state.selectedFoodId] ?? 0;
  const hpPct = Math.max(0, Math.min(100, (state.playerHp / Math.max(1, state.playerMaxHp)) * 100));

  const cols: { key: 'merchants' | 'stalls' | 'contracts' | 'ventures'; label: string }[] = [
    { key: 'merchants', label: 'Merchants' },
    { key: 'stalls', label: 'Market Stalls' },
    { key: 'contracts', label: 'Trade Contracts' },
    { key: 'ventures', label: 'Caravan Ventures' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* Sub-header with District Selector + Live Stamina/HP Bar + Animated Bazaar Crest + Eat */}
      <div className="m-panel ornate-panel" style={{ padding: '12px 16px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img
            src="./icons/skill_trading.png"
            alt=""
            aria-hidden="true"
            className={active ? 'trade-coin-pulse' : ''}
            style={{ width: 38, height: 38, filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.4))' }}
          />
          <TradingCoinCanvas active={Boolean(active)} />
          <span style={{ fontSize: 13.5, fontWeight: 800 }}>District:</span>
          <select
            className="rpg-select"
            style={{ width: 'auto', minWidth: 195 }}
            value={district.id}
            onChange={(e) => onSelectDistrict(e.target.value)}
          >
            {TRADING_DISTRICTS.map((d) => (
              <option key={d.id} value={d.id} disabled={lvl < d.levelReq}>
                {d.name} {lvl < d.levelReq ? `(Lv ${d.levelReq})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: '1 1 280px', maxWidth: 460 }}>
          <Heart size={16} color="#cf3c32" />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 2 }}>
              <strong>Stamina / HP</strong>
              <span className="font-mono">{Math.ceil(state.playerHp)} / {state.playerMaxHp}</span>
            </div>
            <div className="bar-track" style={{ height: 9 }}>
              <div className="bar-fill hp" style={{ width: `${hpPct}%` }} />
            </div>
          </div>
          <button
            className="btn btn-green btn-sm"
            disabled={foodQty <= 0 || state.playerHp >= state.playerMaxHp}
            onClick={onEatFood}
          >
            Eat ({foodQty}) +{food?.healAmount ?? 0}
          </button>
        </div>
      </div>

      {/* 4-Column Board */}
      <div className="trading-board">
        {cols.map((col) => {
          const items = district.targets.filter((t) => t.column === col.key);
          return (
            <div key={col.key} className="m-panel" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ textAlign: 'center' }}><span className="m-pill-header">{col.label}</span></div>
              {items.map((t) => {
                const unlocked = lvl >= t.levelReq;
                const isAct = active?.targetId === t.id;
                const success = Math.min(100, t.baseSuccessPct + Math.max(0, lvl - t.levelReq) * 0.8);
                return (
                  <div
                    key={t.id}
                    className={`m-card ${isAct ? 'active-gold' : ''} ${!unlocked ? 'locked' : ''}`}
                    style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: 13 }}>{t.name}</strong>
                      <span className="telemetry-chip positive">+{t.xp} XP</span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, fontSize: 10.5, background: 'var(--bg-inset)', padding: 6, borderRadius: 6 }}>
                      <span>Success: <strong style={{ color: 'var(--cta-green)' }}>{success.toFixed(0)}%</strong></span>
                      <span>Fatigue: <strong style={{ color: 'var(--cta-red)' }}>{t.maxHit}</strong></span>
                      <span>Perception: <strong>{t.perception}</strong></span>
                      <span>Gold: <strong style={{ color: 'var(--accent-gold)' }}>{t.gpMin}–{t.gpMax}</strong></span>
                    </div>

                    <div style={{ display: 'flex', gap: 4, alignItems: 'center', fontSize: 10, color: 'var(--text-muted)' }}>
                      <span>Bonus Goods:</span>
                      {t.drops.map((d) => (
                        <ItemIconSvg key={d.itemId} itemId={d.itemId} size={18} />
                      ))}
                    </div>

                    <div className="bar-track" style={{ height: 6 }}>
                      <div className="bar-fill speed" style={{ width: `${isAct ? pct : 0}%` }} />
                    </div>

                    {unlocked ? (
                      isAct ? (
                        <button className="btn btn-red btn-sm btn-full" onClick={onStopAction}>Stop</button>
                      ) : (
                        <button className="btn btn-green btn-sm btn-full" onClick={() => onStartTrading(t.id)}>
                          <Coins size={12} /> Negotiate ({(t.intervalMs / 1000).toFixed(1)}s)
                        </button>
                      )
                    ) : (
                      <button className="btn btn-neutral btn-sm btn-full" disabled>
                        <Lock size={11} /> Trading Lv {t.levelReq}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
