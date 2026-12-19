import React, { useEffect, useRef } from 'react';
import { FishingLocationDef } from '../../types/game';

interface FishingDioramaCanvasProps {
  location: FishingLocationDef;
  isFishing: boolean;
  progressRatio: number; // 0..1
}

interface FishSilhouette {
  x: number;
  y: number;
  vx: number;
  size: number;
  color: string;
  phase: number;
}

// Melvor Idle 2 Underwater Reef Diorama (stylized geometric fish silhouettes — ZERO eyes/faces)
export const FishingDioramaCanvas: React.FC<FishingDioramaCanvasProps> = ({
  location,
  isFishing,
  progressRatio
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stateRef = useRef({ isFishing, progressRatio, location });
  stateRef.current = { isFishing, progressRatio, location };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fishColors = ['#e0b052', '#70c4d4', '#d97e54', '#98d9c2', '#e8d8a8'];
    const fishes: FishSilhouette[] = Array.from({ length: 16 }, (_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      return {
        x: Math.random(),
        y: 0.48 + Math.random() * 0.42,
        vx: dir * (0.015 + Math.random() * 0.025),
        size: 11 + Math.random() * 11,
        color: fishColors[i % fishColors.length],
        phase: Math.random() * Math.PI * 2
      };
    });

    const bubbles = Array.from({ length: 22 }, () => ({
      x: Math.random(),
      y: 0.45 + Math.random() * 0.52,
      r: 1.5 + Math.random() * 3.2,
      vy: 0.02 + Math.random() * 0.03
    }));

    let rafId = 0;
    let last = performance.now();
    let t = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(320, Math.floor(rect.width * dpr));
      canvas.height = Math.max(240, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      const { location: loc, isFishing: active, progressRatio: prog } = stateRef.current;
      const w = canvas.getBoundingClientRect().width || 800;
      const h = canvas.getBoundingClientRect().height || 500;
      const waterline = h * 0.42;

      // Sky gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, waterline);
      skyGrad.addColorStop(0, loc.skyTop);
      skyGrad.addColorStop(1, loc.skyHorizon);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, waterline);

      // Soft glowing sun disc
      const sunX = w * 0.22;
      const sunY = waterline * 0.62;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 120);
      sunGrad.addColorStop(0, 'rgba(255, 244, 200, 0.85)');
      sunGrad.addColorStop(0.4, 'rgba(255, 210, 130, 0.35)');
      sunGrad.addColorStop(1, 'rgba(255, 200, 120, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 120, 0, Math.PI * 2);
      ctx.fill();

      // Distant layered sandstone headland silhouettes
      ctx.fillStyle = 'rgba(72, 52, 42, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, waterline);
      ctx.lineTo(w * 0.14, waterline - 46);
      ctx.lineTo(w * 0.32, waterline - 24);
      ctx.lineTo(w * 0.55, waterline - 54);
      ctx.lineTo(w * 0.78, waterline - 18);
      ctx.lineTo(w, waterline - 38);
      ctx.lineTo(w, waterline);
      ctx.closePath();
      ctx.fill();

      // Underwater gradient
      const waterGrad = ctx.createLinearGradient(0, waterline, 0, h);
      waterGrad.addColorStop(0, loc.waterTop);
      waterGrad.addColorStop(1, loc.waterDeep);
      ctx.fillStyle = waterGrad;
      ctx.fillRect(0, waterline, w, h - waterline);

      // Volumetric sunbeams underwater
      ctx.save();
      for (let i = 0; i < 4; i++) {
        const bx = w * (0.12 + i * 0.22) + Math.sin(t * 0.4 + i) * 18;
        const beamGrad = ctx.createLinearGradient(bx, waterline, bx + 60, h);
        beamGrad.addColorStop(0, 'rgba(255, 245, 210, 0.13)');
        beamGrad.addColorStop(1, 'rgba(255, 245, 210, 0)');
        ctx.fillStyle = beamGrad;
        ctx.beginPath();
        ctx.moveTo(bx, waterline);
        ctx.lineTo(bx + 54, waterline);
        ctx.lineTo(bx + 130, h);
        ctx.lineTo(bx + 26, h);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Animated wooden fishing skiff + fishing rod
      const boatX = w * 0.25;
      const boatBob = Math.sin(t * 2.1) * 3.5;
      const boatTilt = Math.cos(t * 1.7) * 0.035;
      ctx.save();
      ctx.translate(boatX, waterline + boatBob - 2);
      ctx.rotate(boatTilt);
      // Hull
      ctx.fillStyle = '#c4834b';
      ctx.beginPath();
      ctx.moveTo(-42, -10);
      ctx.lineTo(42, -10);
      ctx.lineTo(28, 8);
      ctx.lineTo(-28, 8);
      ctx.closePath();
      ctx.fill();
      // Trim stripe
      ctx.fillStyle = '#f5ebd6';
      ctx.fillRect(-37, -13, 74, 4);
      // Curved Fishing Rod
      ctx.strokeStyle = '#6b4222';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(26, -10);
      ctx.quadraticCurveTo(44, -42, 64, -36);
      ctx.stroke();
      ctx.restore();

      // Fishing line & bobber
      const tipX = boatX + 64;
      const tipY = waterline + boatBob - 38;
      const hookX = boatX + 74 + Math.sin(t * 1.4) * 5;
      const biteDip = active && prog > 0.82 ? Math.sin(t * 24) * 5 : 0;
      const hookY = waterline + (active ? 75 + Math.sin(t * 2) * 4 + biteDip : 12);

      ctx.strokeStyle = 'rgba(240, 246, 250, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.quadraticCurveTo(tipX + 6, waterline + 12, hookX, hookY);
      ctx.stroke();

      // Surface bobber & ripple
      const rippleR = ((t * 18) % 24) + 5;
      ctx.strokeStyle = `rgba(255,255,255,${Math.max(0, 0.45 - rippleR / 60)})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(hookX, waterline + 2, rippleR, rippleR * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#e0533c';
      ctx.beginPath();
      ctx.arc(hookX, waterline + 2 + biteDip * 0.35, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Subtle seabed & swaying kelp
      ctx.fillStyle = '#15303d';
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 48) {
        ctx.lineTo(x, h - 22 - Math.sin(x * 0.025) * 9);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Swaying kelp strands
      for (let i = 0; i < 9; i++) {
        const kx = w * (0.06 + i * 0.11);
        const kh = 46 + (i % 3) * 24;
        ctx.strokeStyle = i % 2 === 0 ? '#2b7a5e' : '#3d8f69';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(kx, h - 14);
        ctx.quadraticCurveTo(kx + Math.sin(t * 1.8 + i) * 14, h - 14 - kh * 0.5, kx + Math.sin(t * 2.2 + i) * 18, h - 14 - kh);
        ctx.stroke();
      }

      // Swimming eye-less geometric fish silhouettes
      for (const f of fishes) {
        f.x += f.vx * dt;
        if (f.x > 1.06) f.x = -0.06;
        if (f.x < -0.06) f.x = 1.06;
        const fx = f.x * w;
        const fy = f.y * h + Math.sin(t * 2.2 + f.phase) * 5;
        const dir = f.vx >= 0 ? 1 : -1;
        const wag = Math.sin(t * 8 + f.phase) * 3;

        ctx.save();
        ctx.translate(fx, fy);
        ctx.scale(dir, 1);
        ctx.fillStyle = f.color;
        ctx.globalAlpha = 0.85;
        // Clean geometric fish body (no eyes, stylized paper-cut silhouette)
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        // Tail fin
        ctx.beginPath();
        ctx.moveTo(-f.size * 0.85, 0);
        ctx.lineTo(-f.size * 1.55, -f.size * 0.42 + wag);
        ctx.lineTo(-f.size * 1.55, f.size * 0.42 + wag);
        ctx.closePath();
        ctx.fill();
        // Dorsal stripe accent
        ctx.fillStyle = 'rgba(255,255,255,0.28)';
        ctx.beginPath();
        ctx.ellipse(2, -f.size * 0.14, f.size * 0.52, f.size * 0.12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Rising bubbles
      ctx.fillStyle = 'rgba(225, 250, 255, 0.35)';
      for (const b of bubbles) {
        b.y -= b.vy * dt;
        if (b.y < 0.43) {
          b.y = 0.96;
          b.x = Math.random();
        }
        ctx.beginPath();
        ctx.arc(b.x * w + Math.sin(t * 3 + b.r) * 3, b.y * h, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Water surface shimmer line
      ctx.strokeStyle = 'rgba(255, 245, 215, 0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const y = waterline + Math.sin(x * 0.03 + t * 2.4) * 2.2;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fishing-diorama-canvas" aria-label="Sunspire Reef Diorama" />;
};
