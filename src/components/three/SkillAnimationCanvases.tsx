import React, { useEffect, useRef } from 'react';
import { ArtisanRecipeDef } from '../../types/game';

// === 1. ARTISAN WORKSTATION 60FPS FX CANVAS (Smithing, Fletching, Cooking, Crafting, Herbalism) ===
export const ArtisanWorkstationCanvas: React.FC<{
  skill: ArtisanRecipeDef['skill'];
  active: boolean;
  progressRatio: number;
}> = ({ skill, active, progressRatio }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ skill, active, progressRatio });
  st.current = { skill, active, progressRatio };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; col: string }[] = [];
    let lastProg = 0;

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const { skill: sk, active: isAct, progressRatio: prog } = st.current;
      const w = 220;
      const h = 165;
      ctx.clearRect(0, 0, w, h);

      if (!isAct) return;

      const wrapped = lastProg > 0.85 && prog < 0.25;
      lastProg = prog;

      // Spawn skill-specific particles continuously + burst on completion
      if (sk === 'smithing') {
        if (wrapped || Math.random() < 0.38) {
          const count = wrapped ? 18 : 2;
          for (let i = 0; i < count; i++) {
            const ang = -Math.PI * (0.15 + Math.random() * 0.7);
            const spd = wrapped ? 70 + Math.random() * 110 : 30 + Math.random() * 60;
            particles.push({
              x: w / 2 + (Math.random() - 0.5) * 18,
              y: h / 2 + 12,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              r: 1.5 + Math.random() * 2.2,
              life: 0.65,
              max: 0.65,
              col: i % 2 === 0 ? '#ffe580' : '#ff7b29'
            });
          }
        }
      } else if (sk === 'cooking') {
        if (Math.random() < 0.45) {
          particles.push({
            x: w / 2 + (Math.random() - 0.5) * 44,
            y: h * 0.76,
            vx: (Math.random() - 0.5) * 14,
            vy: -28 - Math.random() * 26,
            r: 5 + Math.random() * 7,
            life: 1.4,
            max: 1.4,
            col: 'rgba(255, 240, 210, 0.42)'
          });
        }
      } else if (sk === 'herbalism') {
        if (Math.random() < 0.42) {
          particles.push({
            x: w / 2 + (Math.random() - 0.5) * 52,
            y: h * 0.78,
            vx: (Math.random() - 0.5) * 16,
            vy: -32 - Math.random() * 34,
            r: 2.5 + Math.random() * 4,
            life: 1.25,
            max: 1.25,
            col: Math.random() > 0.4 ? '#4ce8a5' : '#f5c451'
          });
        }
      } else if (sk === 'fletching') {
        if (wrapped || Math.random() < 0.25) {
          particles.push({
            x: 16,
            y: h * (0.28 + Math.random() * 0.44),
            vx: 160 + Math.random() * 90,
            vy: -8 + Math.random() * 16,
            r: 2,
            life: 0.7,
            max: 0.7,
            col: '#d6f5c9'
          });
        }
      } else {
        // Crafting: twinkling lapidary diamond glints
        if (wrapped || Math.random() < 0.3) {
          const ang = Math.random() * Math.PI * 2;
          const rad = 36 + Math.random() * 34;
          particles.push({
            x: w / 2 + Math.cos(ang) * rad,
            y: h / 2 + Math.sin(ang) * rad,
            vx: Math.cos(ang) * 14,
            vy: Math.sin(ang) * 14 - 8,
            r: 2.2 + Math.random() * 2.5,
            life: 0.85,
            max: 0.85,
            col: Math.random() > 0.5 ? '#ffe38a' : '#80f0e6'
          });
        }
      }

      // Update & draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        if (sk === 'smithing') p.vy += 210 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const a = Math.max(0, p.life / p.max);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = p.col;
        if (sk === 'fletching') {
          ctx.strokeStyle = p.col;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.x - 14, p.y);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        } else if (sk === 'crafting') {
          // 4-point star glint
          ctx.translate(p.x, p.y);
          ctx.beginPath();
          ctx.moveTo(0, -p.r * 2);
          ctx.lineTo(p.r * 0.5, -p.r * 0.5);
          ctx.lineTo(p.r * 2, 0);
          ctx.lineTo(p.r * 0.5, p.r * 0.5);
          ctx.lineTo(0, p.r * 2);
          ctx.lineTo(-p.r * 0.5, p.r * 0.5);
          ctx.lineTo(-p.r * 2, 0);
          ctx.lineTo(-p.r * 0.5, -p.r * 0.5);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (sk === 'cooking' ? 1.5 - a * 0.5 : 1), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Subtle glowing orbiting energy arc around center
      ctx.save();
      ctx.strokeStyle = sk === 'smithing' ? '#ff9d3b' : sk === 'herbalism' ? '#3be096' : '#40d6c6';
      ctx.globalAlpha = 0.25 + Math.sin(t * 4) * 0.1;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 68, t * 2, t * 2 + 1.4);
      ctx.stroke();
      ctx.restore();
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={ref}
      width={220}
      height={165}
      style={{ position: 'absolute', inset: '0 auto auto 50%', transform: 'translateX(-50%)', pointerEvents: 'none', zIndex: 2 }}
      aria-hidden="true"
    />
  );
};

// === 2. WOODCUTTING LUSH SUNLIT GROVE + BLENDER AXE CHOP CANVAS ===
export const WoodcuttingForestCanvas: React.FC<{
  foliageColor: string;
  trunkColor: string;
  isChopping: boolean;
  progressRatio: number;
  treeName: string;
}> = ({ foliageColor, trunkColor, isChopping, progressRatio, treeName }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ foliageColor, trunkColor, isChopping, progressRatio });
  st.current = { foliageColor, trunkColor, isChopping, progressRatio };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const axeImg = new Image();
    axeImg.src = './icons/skill_woodcutting.png';

    const chips: { x: number; y: number; vx: number; vy: number; life: number; rot: number; col: string }[] = [];
    const leaves: { x: number; y: number; vx: number; vy: number; rot: number; life: number }[] = [];
    let lastProg = 0;
    let shudder = 0;
    let flash = 0;

    const resize = () => {
      const r = c.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.max(260, Math.floor(r.width * dpr));
      c.height = Math.max(240, Math.floor(r.height * dpr));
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

      const { foliageColor: fc, trunkColor: tc, isChopping: active, progressRatio: prog } = st.current;
      const w = c.getBoundingClientRect().width || 320;
      const h = c.getBoundingClientRect().height || 260;
      ctx.clearRect(0, 0, w, h);

      // Trigger chop burst on wrap or midpoint
      if (active && ((lastProg > 0.85 && prog < 0.25) || (lastProg < 0.5 && prog >= 0.5))) {
        shudder = 1;
        flash = 1;
        for (let i = 0; i < 16; i++) {
          chips.push({
            x: w * 0.48 + 16,
            y: h * 0.70,
            vx: 55 + Math.random() * 140,
            vy: -55 - Math.random() * 130,
            life: 0.8,
            rot: Math.random() * Math.PI,
            col: i % 2 === 0 ? '#f5dfb3' : tc
          });
        }
        for (let i = 0; i < 9; i++) {
          leaves.push({
            x: w * 0.48 + (Math.random() - 0.5) * 110,
            y: h * 0.26 + Math.random() * 50,
            vx: (Math.random() - 0.5) * 44,
            vy: 20 + Math.random() * 34,
            rot: Math.random() * Math.PI * 2,
            life: 1.8
          });
        }
      }
      lastProg = prog;
      shudder = Math.max(0, shudder - dt * 4.2);
      flash = Math.max(0, flash - dt * 6.5);

      // Warm diagonal volumetric sunbeam behind tree
      const beam = ctx.createLinearGradient(w * 0.15, 0, w * 0.85, h);
      beam.addColorStop(0, 'rgba(255, 232, 168, 0.22)');
      beam.addColorStop(1, 'rgba(255, 232, 168, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w * 0.18, 0);
      ctx.lineTo(w * 0.55, 0);
      ctx.lineTo(w * 0.92, h);
      ctx.lineTo(w * 0.35, h);
      ctx.closePath();
      ctx.fill();

      // Ground shadow
      const sh = ctx.createRadialGradient(w * 0.48, h * 0.88, 12, w * 0.48, h * 0.88, 118);
      sh.addColorStop(0, 'rgba(18, 14, 10, 0.62)');
      sh.addColorStop(1, 'rgba(18, 14, 10, 0)');
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.ellipse(w * 0.48, h * 0.88, 112, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Swaying Tree
      const sway = Math.sin(t * 2.0) * 0.032 + Math.sin(shudder * Math.PI * 5) * shudder * 0.11;
      ctx.save();
      ctx.translate(w * 0.48, h * 0.86);
      ctx.rotate(sway);

      // Textured curved trunk with gradient
      const tGrad = ctx.createLinearGradient(-24, 0, 24, 0);
      tGrad.addColorStop(0, '#3a2414');
      tGrad.addColorStop(0.42, tc);
      tGrad.addColorStop(1, '#26170c');
      ctx.fillStyle = tGrad;
      ctx.strokeStyle = '#170f08';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.quadraticCurveTo(-15, -55, -14, -122);
      ctx.lineTo(14, -122);
      ctx.quadraticCurveTo(15, -55, 26, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bark ridges
      ctx.strokeStyle = 'rgba(255, 224, 175, 0.16)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-6, -12); ctx.quadraticCurveTo(-8, -58, -5, -105);
      ctx.moveTo(4, -8); ctx.quadraticCurveTo(6, -54, 4, -100);
      ctx.stroke();

      // Carved chop wedge
      ctx.fillStyle = '#f5dfb3';
      ctx.beginPath();
      ctx.moveTo(16, -46);
      ctx.lineTo(2, -38);
      ctx.lineTo(19, -28);
      ctx.closePath();
      ctx.fill();

      // Multi-frond Painterly Canopy Silhouette (Sunlit Cedar/Palm Crown)
      const fronds = [
        { ang: -2.55, len: 74, w: 22 },
        { ang: -2.05, len: 86, w: 26 },
        { ang: -1.55, len: 92, w: 28 },
        { ang: -1.05, len: 84, w: 25 },
        { ang: -0.52, len: 72, w: 22 },
        { ang: -2.85, len: 56, w: 18 },
        { ang: -0.22, len: 56, w: 18 }
      ];
      for (let idx = 0; idx < fronds.length; idx++) {
        const f = fronds[idx];
        const rustle = Math.sin(t * 2.8 + idx) * 0.05;
        ctx.save();
        ctx.translate(0, -118);
        ctx.rotate(f.ang + rustle);
        const fGrad = ctx.createLinearGradient(0, -f.w, f.len, f.w);
        fGrad.addColorStop(0, '#1e3824');
        fGrad.addColorStop(0.55, fc);
        fGrad.addColorStop(1, '#c8e884');
        ctx.fillStyle = fGrad;
        ctx.strokeStyle = '#122116';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(f.len * 0.55, -f.w, f.len, 0);
        ctx.quadraticCurveTo(f.len * 0.55, f.w * 0.72, 0, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      // Bright impact star flash when axe strikes notch
      if (flash > 0) {
        ctx.save();
        ctx.translate(w * 0.48 + 14, h * 0.70);
        ctx.globalAlpha = flash;
        ctx.fillStyle = '#fff5bd';
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(0, -2);
          ctx.lineTo(24 * flash, 0);
          ctx.lineTo(0, 2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }

      // Swinging Real Blender 3D Axe Sprite!
      const swing = active ? 0.55 - Math.pow(Math.sin(prog * Math.PI * 2), 2) * 1.15 : 0.25;
      if (axeImg.complete && axeImg.naturalWidth > 0) {
        ctx.save();
        ctx.translate(w * 0.48 + 72, h * 0.68);
        ctx.rotate(swing);
        ctx.scale(-1, 1);
        ctx.drawImage(axeImg, -46, -54, 76, 76);
        ctx.restore();
      }

      // Flying woodchips & leaves
      for (let i = chips.length - 1; i >= 0; i--) {
        const p = chips[i];
        p.life -= dt;
        p.vy += 340 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += dt * 9;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.col;
        ctx.fillRect(-4, -2, 8, 4);
        ctx.restore();
        if (p.life <= 0) chips.splice(i, 1);
      }
      for (let i = leaves.length - 1; i >= 0; i--) {
        const l = leaves[i];
        l.life -= dt;
        l.x += l.vx * dt + Math.sin(t * 4.5 + l.rot) * 24 * dt;
        l.y += l.vy * dt;
        ctx.save();
        ctx.translate(l.x, l.y);
        ctx.rotate(l.rot + t * 2.2);
        ctx.globalAlpha = Math.max(0, l.life * 0.65);
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.ellipse(0, 0, 6, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        if (l.life <= 0) leaves.splice(i, 1);
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} style={{ width: '100%', height: 255, display: 'block' }} aria-label={treeName} />;
};

// === 3. FIREMAKING MULTI-PARTICLE ADDITIVE KILN HEARTH CANVAS ===
export const FiremakingKilnCanvas: React.FC<{ flameColor: string; active: boolean }> = ({
  flameColor,
  active
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ flameColor, active });
  st.current = { flameColor, active };

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const flames: { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number }[] = [];
    const sparks: { x: number; y: number; vx: number; vy: number; life: number }[] = [];

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const w = 340;
      const h = 230;
      ctx.clearRect(0, 0, w, h);

      const isAct = st.current.active;
      const col = st.current.flameColor;

      // Stone Kiln Hearth Ring
      const stoneGrad = ctx.createRadialGradient(w / 2, h * 0.78, 12, w / 2, h * 0.78, 118);
      stoneGrad.addColorStop(0, isAct ? 'rgba(255, 130, 36, 0.55)' : 'rgba(120, 75, 40, 0.22)');
      stoneGrad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = stoneGrad;
      ctx.beginPath();
      ctx.ellipse(w / 2, h * 0.78, 118, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ring of kiln stones
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const sx = w / 2 + Math.cos(a) * 86;
        const sy = h * 0.78 + Math.sin(a) * 24;
        ctx.fillStyle = i % 2 === 0 ? '#575049' : '#403b36';
        ctx.strokeStyle = '#1a1714';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(sx, sy, 17, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Glowing crossed logs
      ctx.save();
      ctx.translate(w / 2, h * 0.76);
      for (const ang of [-0.26, 0.24, 0.02]) {
        ctx.save();
        ctx.rotate(ang);
        ctx.fillStyle = '#472a14';
        ctx.strokeStyle = '#1a0e06';
        ctx.lineWidth = 2;
        ctx.fillRect(-58, -9, 116, 18);
        ctx.strokeRect(-58, -9, 116, 18);
        if (isAct) {
          ctx.fillStyle = 'rgba(255, 132, 36, 0.55)';
          ctx.fillRect(-26, -7, 52, 14);
        }
        ctx.restore();
      }
      ctx.restore();

      // Spawn multi-layered flame orbs
      const spawnRate = isAct ? 4 : 1;
      for (let i = 0; i < spawnRate; i++) {
        flames.push({
          x: w / 2 + (Math.random() - 0.5) * (isAct ? 58 : 22),
          y: h * 0.74,
          vx: (Math.random() - 0.5) * 26,
          vy: -(isAct ? 68 + Math.random() * 74 : 26 + Math.random() * 24),
          r: isAct ? 16 + Math.random() * 18 : 8 + Math.random() * 8,
          life: isAct ? 0.85 + Math.random() * 0.4 : 0.55,
          max: 1.15
        });
      }
      if (isAct && Math.random() < 0.65) {
        sparks.push({
          x: w / 2 + (Math.random() - 0.5) * 65,
          y: h * 0.68,
          vx: (Math.random() - 0.5) * 45,
          vy: -90 - Math.random() * 100,
          life: 1.2
        });
      }

      // Additive glowing fire plume
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = flames.length - 1; i >= 0; i--) {
        const f = flames[i];
        f.life -= dt;
        if (f.life <= 0) { flames.splice(i, 1); continue; }
        f.x += f.vx * dt + Math.sin(t * 7 + i) * 14 * dt;
        f.y += f.vy * dt;
        const p = Math.max(0, f.life / f.max);
        const rad = f.r * (0.35 + p * 0.85);
        const g = ctx.createRadialGradient(f.x, f.y, 1, f.x, f.y, rad);
        g.addColorStop(0, `rgba(255, 250, 200, ${p * 0.85})`);
        g.addColorStop(0.45, `${col}${Math.floor(p * 190).toString(16).padStart(2, '0')}`);
        g.addColorStop(1, 'rgba(220, 60, 15, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(f.x, f.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Rising bright ember sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= dt;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        s.x += s.vx * dt + Math.sin(t * 8 + i) * 16 * dt;
        s.y += s.vy * dt;
        ctx.fillStyle = `rgba(255, 224, 118, ${Math.min(1, s.life)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={340} height={230} style={{ margin: '0 auto', display: 'block' }} />;
};

// === 4. EXPEDITION LIVE MARCHING TRAIL CANVAS ===
export const ExpeditionTrailCanvas: React.FC<{
  phase: 'surveying' | 'tracking' | 'harvesting';
  active: boolean;
}> = ({ phase, active }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const st = useRef({ phase, active });
  st.current = { phase, active };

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
      const h = 72;
      ctx.clearRect(0, 0, w, h);

      // Rolling golden dune ridge
      ctx.fillStyle = 'rgba(181, 123, 61, 0.22)';
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.quadraticCurveTo(w * 0.3, 28, w * 0.6, 52);
      ctx.quadraticCurveTo(w * 0.85, 30, w, 46);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Dotted surveyor trail across 3 waypoints
      const pts = [{ x: 36, y: 42 }, { x: 130, y: 28 }, { x: 224, y: 42 }];
      ctx.strokeStyle = 'rgba(217, 166, 72, 0.65)';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 5]);
      ctx.lineDashOffset = st.current.active ? -t * 28 : 0;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      ctx.quadraticCurveTo(85, 20, pts[1].x, pts[1].y);
      ctx.quadraticCurveTo(175, 20, pts[2].x, pts[2].y);
      ctx.stroke();
      ctx.setLineDash([]);

      const activeIdx = st.current.phase === 'surveying' ? 0 : st.current.phase === 'tracking' ? 1 : 2;
      pts.forEach((p, idx) => {
        const isCurr = st.current.active && idx === activeIdx;
        if (isCurr) {
          const pulse = ((t * 22) % 18) + 6;
          ctx.strokeStyle = `rgba(46, 204, 182, ${1 - pulse / 26})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulse, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = idx < activeIdx ? '#36b870' : isCurr ? '#2ec2b3' : '#b8893c';
        ctx.beginPath();
        ctx.arc(p.x, p.y, isCurr ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={260} height={72} style={{ width: '100%', height: 72, display: 'block' }} />;
};

// === 5. TRADING LIVE GOLD COIN SHOWER CANVAS ===
export const TradingCoinCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const actRef = useRef(active);
  actRef.current = active;

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    const coins = Array.from({ length: 14 }, () => ({
      x: Math.random() * 140,
      y: Math.random() * 44,
      vy: 18 + Math.random() * 24,
      phase: Math.random() * Math.PI * 2
    }));

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      ctx.clearRect(0, 0, 140, 44);
      if (!actRef.current) return;

      for (const co of coins) {
        co.y += co.vy * dt;
        if (co.y > 48) {
          co.y = -4;
          co.x = Math.random() * 134 + 3;
        }
        const spin = Math.abs(Math.cos(t * 5 + co.phase));
        ctx.fillStyle = '#f7c548';
        ctx.strokeStyle = '#8f5f0e';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(co.x, co.y, Math.max(1.5, 5 * spin), 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} width={140} height={44} style={{ display: 'block' }} />;
};
