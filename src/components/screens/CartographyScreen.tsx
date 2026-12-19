import React, { useState } from 'react';
import { Compass, Lock, Sparkles } from 'lucide-react';
import { CARTOGRAPHY_CHARTS } from '../../data/skills';
import { GameState } from '../../types/game';
import { AmbientParticlesCanvas } from '../three/AmbientParticlesCanvas';

interface CartographyScreenProps {
  state: GameState;
  onSelectChart: (chartId: string) => void;
  onStartStudy: (chartId: string) => void;
  onStopAction: () => void;
  onUnlockNode: (chartId: string, kind: 'minor' | 'major') => void;
}

// Melvor Idle 2 Constellation-Style Astrolabe & Coastal Navigation Screen (Halal Navigation/Geography)
export const CartographyScreen: React.FC<CartographyScreenProps> = ({
  state,
  onSelectChart,
  onStartStudy,
  onStopAction,
  onUnlockNode
}) => {
  const [showCompass, setShowCompass] = useState(true);
  const [showRoutes, setShowRoutes] = useState(true);

  const lvl = state.skills.cartography.level;
  const chart =
    CARTOGRAPHY_CHARTS.find((c) => c.id === state.selectedCartographyChartId) ?? CARTOGRAPHY_CHARTS[0];
  const prog = state.cartography[chart.id] ?? { knowledge: 0, minorUnlocked: 0, majorUnlocked: 0 };

  const active = state.activeAction?.skill === 'cartography' ? state.activeAction : null;
  const isStudyingHere = active?.targetId === chart.id;
  const studyPct = isStudyingHere ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;

  const minorNodes = chart.nodes.filter((n) => n.kind === 'minor');
  const majorNodes = chart.nodes.filter((n) => n.kind === 'major');
  const nextMinorCost = Math.round(chart.minorCostBase * Math.pow(1.45, prog.minorUnlocked));
  const canUnlockMinor = prog.minorUnlocked < minorNodes.length && prog.knowledge >= nextMinorCost;
  const neededMinorsForMajor = (prog.majorUnlocked + 1) * 3;
  const canUnlockMajor = prog.majorUnlocked < majorNodes.length && prog.minorUnlocked >= neededMinorsForMajor;

  let minorCounter = 0;
  let majorCounter = 0;

  return (
    <div className="cartography-screen">
      <AmbientParticlesCanvas mode="stars" />

      {/* Top-right Toggles (exact Melvor 2 style) */}
      <div style={{ position: 'absolute', right: 58, top: 14, zIndex: 6, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12 }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <input type="checkbox" checked={showCompass} onChange={(e) => setShowCompass(e.target.checked)} />
          Show Astrolabe
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
          <input type="checkbox" checked={showRoutes} onChange={(e) => setShowRoutes(e.target.checked)} />
          Show Trade Lines
        </label>
      </div>

      {/* Left Floating Study & Node Panel (Exact Melvor 2 Layout) */}
      <div className="cartography-float-left">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>{chart.name}</div>
            <div style={{ fontSize: 11, color: '#9bb4d9' }}>{chart.regionSubtitle} • +{chart.xpPerStudy} XP</div>
          </div>
          <select
            value={chart.id}
            onChange={(e) => onSelectChart(e.target.value)}
            style={{
              padding: '4px 6px',
              borderRadius: 6,
              background: '#111827',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.2)',
              fontSize: 11
            }}
          >
            {CARTOGRAPHY_CHARTS.map((c) => (
              <option key={c.id} value={c.id} disabled={lvl < c.levelReq}>
                {c.name} {lvl < c.levelReq ? `(Lv ${c.levelReq})` : ''}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 8, background: 'rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 11.5, color: '#b7c7e0' }}>
            Current Knowledge: <strong style={{ color: '#fff' }}>{prog.knowledge.toFixed(1)}</strong>{' '}
            <span style={{ color: '#5ce0d4' }}>(+{(chart.knowledgePerStudy * (1 + prog.minorUnlocked * 0.04)).toFixed(2)} / study)</span>
          </div>
        </div>

        {/* Minor Nodes Progress */}
        <div style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
            <strong>Minor Bearings ({prog.minorUnlocked}/{minorNodes.length})</strong>
            <span style={{ color: '#9bb4d9' }}>
              {prog.minorUnlocked < minorNodes.length ? `Cost: ${nextMinorCost}` : 'Maxed'}
            </span>
          </div>
          <div className="bar-track" style={{ height: 7, background: 'rgba(255,255,255,0.1)' }}>
            <div
              className="bar-fill speed"
              style={{ width: `${Math.min(100, (prog.knowledge / Math.max(1, nextMinorCost)) * 100)}%` }}
            />
          </div>
          {canUnlockMinor && (
            <button
              className="btn btn-gold btn-sm btn-full"
              style={{ marginTop: 6 }}
              onClick={() => onUnlockNode(chart.id, 'minor')}
            >
              <Sparkles size={12} /> Chart Minor Bearing (-{nextMinorCost} Know.)
            </button>
          )}
        </div>

        {/* Major Nodes Progress */}
        <div style={{ marginTop: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, marginBottom: 4 }}>
            <strong>Major Routes ({prog.majorUnlocked}/{majorNodes.length})</strong>
            <span style={{ color: '#e8b856' }}>
              {prog.majorUnlocked < majorNodes.length ? `Needs ${neededMinorsForMajor} Minor` : 'Maxed'}
            </span>
          </div>
          <div className="bar-track" style={{ height: 7, background: 'rgba(255,255,255,0.1)' }}>
            <div
              className="bar-fill vein"
              style={{ width: `${Math.min(100, (prog.minorUnlocked / Math.max(1, neededMinorsForMajor)) * 100)}%` }}
            />
          </div>
          {canUnlockMajor && (
            <button
              className="btn btn-gold btn-sm btn-full"
              style={{ marginTop: 6 }}
              onClick={() => onUnlockNode(chart.id, 'major')}
            >
              <Compass size={12} /> Unlock Major Route!
            </button>
          )}
        </div>

        {/* Study CTA & Progress */}
        <div style={{ marginTop: 12 }}>
          <div className="bar-track" style={{ height: 7, marginBottom: 8, background: 'rgba(255,255,255,0.1)' }}>
            <div className="bar-fill speed" style={{ width: `${studyPct}%` }} />
          </div>
          {isStudyingHere ? (
            <button className="btn btn-red btn-full" onClick={onStopAction}>
              Stop Studying
            </button>
          ) : (
            <button
              className="btn btn-green btn-full"
              disabled={lvl < chart.levelReq}
              onClick={() => onStartStudy(chart.id)}
            >
              {lvl < chart.levelReq ? (
                <><Lock size={12} /> Cartography Lv {chart.levelReq}</>
              ) : (
                <>Study Chart ({(chart.studyMs / 1000).toFixed(2)}s)</>
              )}
            </button>
          )}
        </div>

        <div style={{ marginTop: 10, fontSize: 11, color: '#7ee6dc', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: 8 }}>
          Active bonus: +{prog.minorUnlocked * 4}% Knowledge speed on {chart.name}
        </div>
      </div>

      {/* Central Interactive Astrolabe Route Map */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: 3 }}
      >
        {/* Animated Rotating Brass Astrolabe Rings */}
        {showCompass && (
          <g opacity="0.34" stroke={chart.accent} fill="none">
            <g className={isStudyingHere ? 'astrolabe-spin-fast' : 'astrolabe-spin-slow'} style={{ transformOrigin: '52px 48px' }}>
              <circle cx="52" cy="48" r="34" strokeWidth="0.45" strokeDasharray="2.2 1.4" />
              <circle cx="52" cy="48" r="31" strokeWidth="0.22" />
              <polygon points="52,13 53.5,16.5 50.5,16.5" fill={chart.accent} />
            </g>
            <g className={isStudyingHere ? 'astrolabe-spin-rev' : 'astrolabe-spin-slow'} style={{ transformOrigin: '52px 48px' }}>
              <circle cx="52" cy="48" r="24" strokeWidth="0.35" strokeDasharray="4 2" />
              <circle cx="52" cy="48" r="14" strokeWidth="0.25" />
            </g>
            <line x1="52" y1="12" x2="52" y2="84" strokeWidth="0.22" />
            <line x1="16" y1="48" x2="88" y2="48" strokeWidth="0.22" />
          </g>
        )}

        {/* Route Edges + Animated Light Pulses when Studying */}
        {showRoutes &&
          chart.edges.map(([a, b], idx) => {
            const na = chart.nodes[a];
            const nb = chart.nodes[b];
            if (!na || !nb) return null;
            return (
              <g key={idx}>
                <line
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke={chart.accent}
                  strokeWidth="0.5"
                  strokeOpacity="0.65"
                />
                {isStudyingHere && (
                  <circle r="0.85" fill="#fff2b8">
                    <animateMotion
                      dur={`${1.6 + (idx % 3) * 0.45}s`}
                      repeatCount="indefinite"
                      path={`M ${na.x} ${na.y} L ${nb.x} ${nb.y}`}
                    />
                  </circle>
                )}
              </g>
            );
          })}

        {/* Waypoint Nodes */}
        {chart.nodes.map((node) => {
          let unlocked = false;
          if (node.kind === 'minor') {
            minorCounter++;
            unlocked = minorCounter <= prog.minorUnlocked;
          } else {
            majorCounter++;
            unlocked = majorCounter <= prog.majorUnlocked;
          }
          const isMajor = node.kind === 'major';
          const r = isMajor ? 2.5 : 1.5;

          return (
            <g key={node.id}>
              <title>{`${node.label}: ${node.bonusText}${unlocked ? ' (Unlocked)' : ' (Locked)'}`}</title>
              {unlocked && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={r * 2.2}
                  fill={isMajor ? '#f0b840' : chart.accent}
                  opacity="0.26"
                />
              )}
              <circle
                cx={node.x}
                cy={node.y}
                r={r}
                fill={unlocked ? (isMajor ? '#ffd466' : '#8ef7ed') : '#29374f'}
                stroke={isMajor ? '#f0b840' : '#a9c7f0'}
                strokeWidth={isMajor ? '0.6' : '0.35'}
              />
              <text
                x={node.x}
                y={node.y + (isMajor ? 5.2 : 3.8)}
                textAnchor="middle"
                fill={unlocked ? '#ffffff' : '#8094b3'}
                fontSize={isMajor ? '2.2' : '1.75'}
                fontWeight={isMajor ? '700' : '500'}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Low-Poly Coastal Mountain Horizon along Bottom (Exact Melvor 2 Screenshot #4 Aesthetic!) */}
      <svg
        viewBox="0 0 1200 160"
        preserveAspectRatio="none"
        style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 110, zIndex: 4, pointerEvents: 'none' }}
      >
        <polygon points="0,160 80,68 175,112 290,46 410,104 540,52 670,118 810,38 945,98 1080,58 1200,108 1200,160" fill="#213a5e" />
        <polygon points="0,160 120,96 245,134 370,74 505,126 640,86 785,132 920,66 1055,116 1200,82 1200,160" fill="#325b8c" opacity="0.88" />
        <polygon points="0,160 65,122 210,148 340,108 485,146 615,114 760,150 905,102 1040,144 1200,118 1200,160" fill="#4f83ba" opacity="0.65" />
      </svg>
    </div>
  );
};
