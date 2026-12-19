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
  finColor: string;
  phase: number;
  depth: number;
}

// Live 60fps Transparent Overlay Canvas on top of our AAA Nano Banana Painted Underwater Reef (`bg_fishing_reef.jpg`)
// Features a richly shaded wooden Silk-Road fishing skiff + glowing lantern, dynamic rod flex, surface ripples, caustics, bubbles, and graceful eye-less fish silhouettes!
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

    const palettes: [string, string][] = [
      ['#f2c464', '#b87c24'],
      ['#7de0e6', '#2c8a99'],
      ['#f09665', '#b04e2a'],
      ['#a6ebcc', '#389672'],
      ['#f7e6b7', '#ab9055']
    ];

    const fishes: FishSilhouette[] = Array.from({ length: 16 }, (_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      const [c, fc] = palettes[i % palettes.length];
      return {
        x: Math.random(),
        y: 0.50 + Math.random() * 0.36,
        vx: dir * (0.014 + Math.random() * 0.022),
        size: 13 + Math.random() * 11,
        color: c,
        finColor: fc,
        phase: Math.random() * Math.PI * 2,
        depth: 0.6 + Math.random() * 0.4
      };
    });

    const bubbles = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: 0.48 + Math.random() * 0.48,
      r: 1.5 + Math.random() * 3.4,
      vy: 0.018 + Math.random() * 0.028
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

      const { isFishing: active, progressRatio: prog } = stateRef.current;
      const w = canvas.getBoundingClientRect().width || 800;
      const h = canvas.getBoundingClientRect().height || 500;
      ctx.clearRect(0, 0, w, h);

      // Waterline aligns cleanly with bg_fishing_reef.jpg split (~45%)
      const waterline = h * 0.445;

      // Subtle animated golden sun shimmer on the water surface
      const shimmerGrad = ctx.createRadialGradient(w * 0.52, waterline, 12, w * 0.52, waterline, w * 0.32);
      shimmerGrad.addColorStop(0, `rgba(255, 232, 168, ${0.22 + Math.sin(t * 2) * 0.05})`);
      shimmerGrad.addColorStop(1, 'rgba(255, 232, 168, 0)');
      ctx.fillStyle = shimmerGrad;
      ctx.fillRect(0, waterline - 24, w, 48);

      // Detailed Hand-Crafted Wooden Silk-Road Fishing Skiff + Stern Lantern + Flexing Rod
      const boatX = w * 0.27;
      const boatBob = Math.sin(t * 2.0) * 4;
      const boatTilt = Math.cos(t * 1.65) * 0.032;
      const biteActive = active && prog > 0.8;
      const biteDip = biteActive ? Math.sin(t * 26) * 5.5 : 0;

      ctx.save();
      ctx.translate(boatX, waterline + boatBob - 3);
      ctx.rotate(boatTilt);

      // Underwater hull shadow
      ctx.fillStyle = 'rgba(8, 30, 42, 0.36)';
      ctx.beginPath();
      ctx.ellipse(0, 12, 54, 10, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hull lower planks (deep cedar)
      const hullGrad = ctx.createLinearGradient(0, -14, 0, 12);
      hullGrad.addColorStop(0, '#c77e40');
      hullGrad.addColorStop(0.55, '#8f5022');
      hullGrad.addColorStop(1, '#542c10');
      ctx.fillStyle = hullGrad;
      ctx.strokeStyle = '#241409';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-54, -14);
      ctx.quadraticCurveTo(-58, -18, -46, -15);
      ctx.lineTo(48, -14);
      ctx.quadraticCurveTo(60, -18, 56, -8);
      ctx.lineTo(36, 11);
      ctx.lineTo(-36, 11);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cream & Teal Sunspire trim band
      ctx.fillStyle = '#248f85';
      ctx.fillRect(-46, -12, 92, 5);
      ctx.fillStyle = '#f5e8cc';
      ctx.fillRect(-44, -15, 88, 3);

      // Plank seams
      ctx.strokeStyle = 'rgba(30, 14, 4, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-40, -1); ctx.lineTo(40, -1);
      ctx.moveTo(-36, 5); ctx.lineTo(36, 5);
      ctx.stroke();

      // Stern Brass Lantern Post & Warm Glow
      ctx.strokeStyle = '#3b2412';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-38, -14); ctx.lineTo(-42, -38); ctx.lineTo(-32, -38);
      ctx.stroke();
      const lGlow = ctx.createRadialGradient(-32, -31, 2, -32, -31, 24);
      lGlow.addColorStop(0, 'rgba(255, 224, 128, 0.95)');
      lGlow.addColorStop(0.5, 'rgba(255, 178, 66, 0.35)');
      lGlow.addColorStop(1, 'rgba(255, 160, 40, 0)');
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(-32, -31, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffdf85';
      ctx.strokeStyle = '#241409';
      ctx.lineWidth = 1.5;
      ctx.fillRect(-35, -35, 6, 8);
      ctx.strokeRect(-35, -35, 6, 8);

      // Curved Bamboo Fishing Rod (flexes during bite!)
      ctx.strokeStyle = '#4f2f15';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(34, -12);
      ctx.quadraticCurveTo(58, -54, 82, -44 + biteDip * 0.9);
      ctx.stroke();
      ctx.restore();

      // Fishing Line, Bobber & Ripples
      const tipX = boatX + 82;
      const tipY = waterline + boatBob - 46 + biteDip * 0.9;
      const hookX = boatX + 94 + Math.sin(t * 1.35) * 6;
      const hookY = waterline + (active ? 115 + Math.sin(t * 2.1) * 5 + biteDip : 14);

      ctx.strokeStyle = 'rgba(245, 250, 255, 0.8)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.quadraticCurveTo(tipX + 8, waterline + 16, hookX, hookY);
      ctx.stroke();

      // Two concentric surface ripples
      for (let rIdx = 0; rIdx < 2; rIdx++) {
        const rip = (((t * 22) + rIdx * 16) % 32) + 5;
        ctx.strokeStyle = `rgba(255, 252, 235, ${Math.max(0, 0.55 - rip / 58)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.ellipse(hookX, waterline + 2, rip, rip * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Red & gold painted bobber
      ctx.fillStyle = '#e64739';
      ctx.strokeStyle = '#1c1410';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(hookX, waterline + 2 + biteDip * 0.35, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffe599';
      ctx.beginPath();
      ctx.arc(hookX, waterline + 0.5 + biteDip * 0.35, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Animated Underwater Fish Silhouettes (Zero eyes, multi-fin, rim-lit)
      for (const f of fishes) {
        f.x += f.vx * dt;
        if (f.x > 1.07) f.x = -0.07;
        if (f.x < -0.07) f.x = 1.07;
        const fx = f.x * w;
        const fy = f.y * h + Math.sin(t * 2.1 + f.phase) * 5.5;
        const dir = f.vx >= 0 ? 1 : -1;
        const wag = Math.sin(t * 9 + f.phase) * 3.5;

        ctx.save();
        ctx.translate(fx, fy);
        ctx.scale(dir * f.depth, f.depth);
        ctx.globalAlpha = 0.72 + f.depth * 0.22;

        // Tail & dorsal fins
        ctx.fillStyle = f.finColor;
        ctx.beginPath();
        ctx.moveTo(-f.size * 0.85, 0);
        ctx.lineTo(-f.size * 1.65, -f.size * 0.48 + wag);
        ctx.lineTo(-f.size * 1.35, 0);
        ctx.lineTo(-f.size * 1.65, f.size * 0.48 + wag);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(-f.size * 0.1, -f.size * 0.35);
        ctx.lineTo(f.size * 0.22, -f.size * 0.76);
        ctx.lineTo(f.size * 0.45, -f.size * 0.32);
        ctx.closePath();
        ctx.fill();

        // Main smooth torpedo body (zero eyes!)
        ctx.fillStyle = f.color;
        ctx.strokeStyle = 'rgba(12, 26, 36, 0.55)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(0, 0, f.size, f.size * 0.42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Specular top highlight streak
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        ctx.beginPath();
        ctx.ellipse(f.size * 0.1, -f.size * 0.16, f.size * 0.55, f.size * 0.11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Sparkling rising bubbles
      for (const b of bubbles) {
        b.y -= b.vy * dt;
        if (b.y < 0.46) {
          b.y = 0.96;
          b.x = Math.random();
        }
        const bx = b.x * w + Math.sin(t * 3 + b.r) * 3.5;
        const by = b.y * h;
        ctx.strokeStyle = 'rgba(225, 250, 255, 0.48)';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, by - b.r * 0.3, b.r * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="fishing-diorama-canvas" aria-label="Sunspire Reef Diorama" />;
};
