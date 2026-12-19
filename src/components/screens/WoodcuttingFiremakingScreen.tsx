import React, { useEffect, useRef } from 'react';
import { Axe, Clock, Flame, Lock } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { FIREMAKING_LOGS, WOODCUTTING_TREES } from '../../data/skills';
import { computeModifiers } from '../../engine/formulas';
import { GameState } from '../../types/game';
import { AmbientParticlesCanvas } from '../three/AmbientParticlesCanvas';
import { FiremakingKilnCanvas, WoodcuttingForestCanvas } from '../three/SkillAnimationCanvases';
import { ItemIconSvg } from '../ui/ItemArtwork';

// Animated 60fps Woodcutting Tree Clearing Stage (swaying tree, swinging axe, flying woodchips & leaves!)
const WoodcuttingAnimationStage: React.FC<{
  foliageColor: string;
  trunkColor: string;
  isChopping: boolean;
  progressRatio: number;
  treeName: string;
}> = ({ foliageColor, trunkColor, isChopping, progressRatio, treeName }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ foliageColor, trunkColor, isChopping, progressRatio });
  stateRef.current = { foliageColor, trunkColor, isChopping, progressRatio };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const chips: { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number }[] = [];
    const leaves: { x: number; y: number; vx: number; vy: number; rot: number; life: number }[] = [];
    let lastProg = 0;
    let shudder = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(240, Math.floor(r.width * dpr));
      canvas.height = Math.max(220, Math.floor(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const { foliageColor: fc, trunkColor: tc, isChopping: active, progressRatio: prog } = stateRef.current;
      const w = canvas.getBoundingClientRect().width || 300;
      const h = canvas.getBoundingClientRect().height || 260;
      ctx.clearRect(0, 0, w, h);

      // Detect chop impact when progress wraps or crosses midpoint
      if (active && ((lastProg > 0.85 && prog < 0.25) || (lastProg < 0.45 && prog >= 0.45))) {
        shudder = 1;
        for (let i = 0; i < 12; i++) {
          chips.push({
            x: w * 0.5 + 14,
            y: h * 0.68,
            vx: 50 + Math.random() * 110,
            vy: -40 - Math.random() * 110,
            life: 0.75,
            color: i % 2 === 0 ? '#ebd3a4' : tc,
            size: 3 + Math.random() * 4
          });
        }
        for (let i = 0; i < 6; i++) {
          leaves.push({
            x: w * 0.5 + (Math.random() - 0.5) * 90,
            y: h * 0.32 + Math.random() * 40,
            vx: (Math.random() - 0.5) * 36,
            vy: 18 + Math.random() * 28,
            rot: Math.random() * Math.PI * 2,
            life: 1.6
          });
        }
      }
      lastProg = prog;
      shudder = Math.max(0, shudder - dt * 4.5);

      // Sunlit ground mound
      const mound = ctx.createRadialGradient(w * 0.5, h * 0.86, 12, w * 0.5, h * 0.86, 110);
      mound.addColorStop(0, 'rgba(28, 22, 14, 0.55)');
      mound.addColorStop(1, 'rgba(28, 22, 14, 0)');
      ctx.fillStyle = mound;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.86, 105, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Tree with wind sway + impact shudder
      const sway = Math.sin(t * 2.1) * 0.03 + Math.sin(shudder * Math.PI * 5) * shudder * 0.09;
      ctx.save();
      ctx.translate(w * 0.5, h * 0.84);
      ctx.rotate(sway);

      // Trunk
      ctx.fillStyle = tc;
      ctx.strokeStyle = '#1f160e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-22, 0);
      ctx.quadraticCurveTo(-14, -60, -13, -110);
      ctx.lineTo(13, -110);
      ctx.quadraticCurveTo(14, -60, 22, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Chop notch
      ctx.fillStyle = '#ebd3a4';
      ctx.beginPath();
      ctx.moveTo(15, -42);
      ctx.lineTo(3, -36);
      ctx.lineTo(17, -28);
      ctx.closePath();
      ctx.fill();

      // Layered Stylized Canopy Crowns
      const tiers = [
        { x: 0, y: -110, rx: 64, ry: 34, shade: 0.85 },
        { x: -24, y: -135, rx: 46, ry: 28, shade: 1.0 },
        { x: 24, y: -132, rx: 44, ry: 26, shade: 0.92 },
        { x: 0, y: -160, rx: 48, ry: 28, shade: 1.12 }
      ];
      for (const tier of tiers) {
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.ellipse(tier.x, tier.y, tier.rx, tier.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#182419';
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 248, 210, 0.18)';
        ctx.beginPath();
        ctx.ellipse(tier.x - 10, tier.y - 8, tier.rx * 0.55, tier.ry * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Animated Swinging Felling Axe on the right side
      const swingAngle = active ? -0.95 + Math.pow(Math.sin(prog * Math.PI * 2), 2) * 1.18 : -0.45;
      ctx.save();
      ctx.translate(w * 0.5 + 54, h * 0.72);
      ctx.rotate(swingAngle);
      ctx.fillStyle = '#8c5930';
      ctx.strokeStyle = '#1a120a';
      ctx.lineWidth = 2;
      ctx.fillRect(-4, -56, 8, 56);
      ctx.strokeRect(-4, -56, 8, 56);
      ctx.fillStyle = '#d0dce8';
      ctx.beginPath();
      ctx.moveTo(-4, -52);
      ctx.lineTo(-32, -62);
      ctx.quadraticCurveTo(-36, -45, -28, -32);
      ctx.lineTo(-4, -40);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Woodchips & Leaves physics
      for (let i = chips.length - 1; i >= 0; i--) {
        const c = chips[i];
        c.life -= dt;
        c.vy += 320 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        ctx.fillStyle = c.color;
        ctx.globalAlpha = Math.max(0, c.life);
        ctx.fillRect(c.x, c.y, c.size, c.size * 0.6);
        if (c.life <= 0) chips.splice(i, 1);
      }
      for (let i = leaves.length - 1; i >= 0; i--) {
        const l = leaves[i];
        l.life -= dt;
        l.x += l.vx * dt + Math.sin(t * 4 + l.rot) * 18 * dt;
        l.y += l.vy * dt;
        ctx.fillStyle = fc;
        ctx.globalAlpha = Math.max(0, l.life * 0.65);
        ctx.beginPath();
        ctx.ellipse(l.x, l.y, 5, 2.8, l.rot + t * 2, 0, Math.PI * 2);
        ctx.fill();
        if (l.life <= 0) leaves.splice(i, 1);
      }
      ctx.globalAlpha = 1;
    };

    raf = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: 245, display: 'block' }} aria-label={treeName} />;
};

export const WoodcuttingScreen: React.FC<{
  state: GameState;
  onStartWoodcutting: (treeId: string) => void;
  onStopAction: () => void;
}> = ({ state, onStartWoodcutting, onStopAction }) => {
  const lvl = state.skills.woodcutting.level;
  const mods = computeModifiers(state, 'woodcutting');
  const active = state.activeAction?.skill === 'woodcutting' ? state.activeAction : null;
  const activeTree = WOODCUTTING_TREES.find((t) => t.id === active?.targetId) ?? WOODCUTTING_TREES[0];
  const pct = active ? Math.min(100, (active.elapsedMs / Math.max(1, active.durationMs)) * 100) : 0;

  return (
    <div className="mining-layout">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="m-panel" style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <strong className="font-display" style={{ fontSize: 17 }}>Sunspire Timberlands</strong>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              Fell oasis palms, fragrant highland cedars, and dense mountain ironwood.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 7 }}>
            <span className="telemetry-chip positive">+{mods.xpPct}% XP</span>
            <span className="telemetry-chip">-{mods.speedPct}% Interval</span>
            <span className="telemetry-chip gold">+{mods.doublingPct}% Double</span>
          </div>
        </div>

        <div className="mining-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))' }}>
          {WOODCUTTING_TREES.map((tree) => {
            const unlocked = lvl >= tree.levelReq;
            const isActive = active?.targetId === tree.id;
            const sec = (tree.intervalMs * (1 - mods.speedPct / 100)) / 1000;
            const have = state.bank[tree.logItemId] ?? 0;

            return (
              <div
                key={tree.id}
                className={`m-card ${isActive ? 'active-teal' : ''} ${!unlocked ? 'locked' : ''}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 9 }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span className="telemetry-chip">{tree.biome}</span>
                  <span className="telemetry-chip positive">+{tree.xp} XP</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 0' }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 12,
                      background: `radial-gradient(circle at 35% 30%, ${tree.foliageColor}, ${tree.trunkColor})`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.28), 0 4px 10px rgba(0,0,0,0.25)'
                    }}
                  >
                    <ItemIconSvg itemId={tree.logItemId} size={42} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 15 }}>{tree.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 5, marginTop: 3 }}>
                      <Clock size={12} /> {sec.toFixed(2)}s • <strong>{have.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                <div className="bar-track" style={{ height: 9 }}>
                  <div className="bar-fill speed" style={{ width: `${isActive ? pct : 0}%` }} />
                </div>

                {unlocked ? (
                  isActive ? (
                    <button className="btn btn-red btn-full" onClick={onStopAction}>
                      Stop Cutting
                    </button>
                  ) : (
                    <button className="btn btn-green btn-full" onClick={() => onStartWoodcutting(tree.id)}>
                      <Axe size={14} /> Chop Timber
                    </button>
                  )
                ) : (
                  <button className="btn btn-neutral btn-full" disabled>
                    <Lock size={13} /> Woodcutting Lv {tree.levelReq}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Animated Timber Clearing Stage */}
      <div className="mining-right-stage">
        <div className="m-panel ornate-panel" style={{ width: '100%', padding: 14 }}>
          <div style={{ textAlign: 'center', marginBottom: 4 }}>
            <span className="m-pill-header">{activeTree.biome}</span>
          </div>
          <WoodcuttingForestCanvas
            foliageColor={activeTree.foliageColor}
            trunkColor={activeTree.trunkColor}
            isChopping={Boolean(active)}
            progressRatio={pct / 100}
            treeName={activeTree.name}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
            <strong style={{ fontSize: 15.5 }}>{activeTree.name}</strong>
            <span className="telemetry-chip positive">+{activeTree.xp} XP / log</span>
          </div>
          <div className="bar-track" style={{ height: 10, marginTop: 8 }}>
            <div className="bar-fill speed" style={{ width: `${pct}%` }} />
          </div>
          <div style={{ marginTop: 12 }}>
            {active ? (
              <button className="btn btn-red btn-full" onClick={onStopAction}>Stop Cutting</button>
            ) : (
              <button className="btn btn-green btn-full" onClick={() => onStartWoodcutting(activeTree.id)}>
                <Axe size={14} /> Chop {activeTree.name}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Animated 60fps Roaring Kiln Campfire Canvas
const KilnFlameCanvas: React.FC<{ flameColor: string; active: boolean }> = ({ flameColor, active }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ flameColor, active });
  st.current = { flameColor, active };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    let last = performance.now();

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      const w = 260;
      const h = 210;
      ctx.clearRect(0, 0, w, h);

      // Crossed kiln logs
      ctx.save();
      ctx.translate(w / 2, h * 0.78);
      for (const ang of [-0.26, 0.26]) {
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = '#4f3119';
        ctx.strokeStyle = '#1c1008';
        ctx.lineWidth = 2.5;
        ctx.fillRect(-62, -10, 124, 20);
        ctx.strokeRect(-62, -10, 124, 20);
        ctx.restore();
      }
      ctx.restore();

      const scale = st.current.active ? 1.0 : 0.35;
      // Glowing hearth aura
      const glow = ctx.createRadialGradient(w / 2, h * 0.6, 8, w / 2, h * 0.6, 100 * scale);
      glow.addColorStop(0, `${st.current.flameColor}99`);
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(w / 2, h * 0.6, 100 * scale, 0, Math.PI * 2);
      ctx.fill();

      // 3 dancing organic flame tongues
      const tongues = [
        { ox: -24, h: 78, w: 32, phase: 0, col: st.current.flameColor },
        { ox: 22, h: 72, w: 30, phase: 2.1, col: st.current.flameColor },
        { ox: 0, h: 112, w: 46, phase: 1.1, col: '#ff9d2e' },
        { ox: 0, h: 68, w: 26, phase: 3.4, col: '#fff1a8' }
      ];
      for (const fl of tongues) {
        const flick = Math.sin(t * 9.5 + fl.phase) * 9 * scale;
        const fh = (fl.h + Math.cos(t * 7.2 + fl.phase) * 10) * scale;
        const fw = fl.w * scale;
        const bx = w / 2 + fl.ox * scale;
        const by = h * 0.74;

        ctx.fillStyle = fl.col;
        ctx.beginPath();
        ctx.moveTo(bx - fw, by);
        ctx.quadraticCurveTo(bx - fw * 0.7, by - fh * 0.55, bx + flick, by - fh);
        ctx.quadraticCurveTo(bx + fw * 0.7, by - fh * 0.55, bx + fw, by);
        ctx.closePath();
        ctx.fill();
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={260} height={210} style={{ margin: '0 auto', display: 'block' }} />;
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
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(290px, 380px) 1fr', gap: 14, position: 'relative' }}>
      <div className="m-panel ornate-panel" style={{ padding: 13, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Choose Timber</span></div>
        {FIREMAKING_LOGS.map((l) => {
          const unlocked = lvl >= l.levelReq;
          const have = state.bank[l.logItemId] ?? 0;
          const isAct = active?.targetId === l.id;
          return (
            <div
              key={l.id}
              className={`m-card ${isAct ? 'active-gold' : ''} ${!unlocked ? 'locked' : ''}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <ItemIconSvg itemId={l.logItemId} size={38} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{l.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    +{l.xp} XP • {(l.burnMs / 1000).toFixed(1)}s • Have: <strong>{have}</strong>
                  </div>
                </div>
              </div>
              {unlocked ? (
                isAct ? (
                  <button className="btn btn-red btn-sm" onClick={onStopAction}>Stop</button>
                ) : (
                  <button className="btn btn-green btn-sm" disabled={have <= 0} onClick={() => onStartFiremaking(l.id)}>
                    Burn
                  </button>
                )
              ) : (
                <span className="telemetry-chip"><Lock size={11} /> Lv {l.levelReq}</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Animated Roaring Kiln Hearth Stage */}
      <div className="m-panel ornate-panel" style={{ padding: 20, position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 380 }}>
        <AmbientParticlesCanvas mode="embers" accent={activeLog.flameColor} />
        <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>Sunspire Kiln Hearth</div>
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 2 }}>
              Produces Kiln Charcoal and permanently warms every guild hall.
            </div>
          </div>
          <span className="telemetry-chip gold" style={{ fontSize: 13, padding: '5px 12px' }}>
            <Flame size={14} /> Hearth Warmth: +{warmthBonus}% Global XP
          </span>
        </div>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '10px 0' }}>
          <FiremakingKilnCanvas flameColor={activeLog.flameColor} active={Boolean(active)} />
          <div style={{ fontWeight: 800, fontSize: 17, marginTop: 4 }}>
            {active ? `Burning ${activeLog.name}` : 'Kiln Hearth Smoldering — Select Timber'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
            Output: +{activeLog.charcoalQty} {ITEMS.charcoal.name} (In Bank: <strong>{(state.bank.charcoal ?? 0).toLocaleString()}</strong>)
          </div>
        </div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="bar-track" style={{ height: 12 }}>
            <div className="bar-fill vein" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>
    </div>
  );
};
