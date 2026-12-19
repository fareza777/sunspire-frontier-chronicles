import React, { useEffect, useRef } from 'react';

interface AmbientParticlesCanvasProps {
  mode: 'embers' | 'dust' | 'stars';
  accent?: string;
}

export const AmbientParticlesCanvas: React.FC<AmbientParticlesCanvasProps> = ({
  mode,
  accent = '#f0a830'
}) => {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = mode === 'stars' ? 68 : 28;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: mode === 'stars' ? 0.8 + Math.random() * 1.8 : 1.5 + Math.random() * 3.0,
      vy: mode === 'embers' ? -(0.04 + Math.random() * 0.07) : mode === 'dust' ? -(0.008 + Math.random() * 0.015) : 0,
      vx: mode === 'stars' ? 0 : (Math.random() - 0.5) * 0.018,
      phase: Math.random() * Math.PI * 2
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(200, Math.floor(rect.width * dpr));
      canvas.height = Math.max(200, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      const w = canvas.getBoundingClientRect().width || 600;
      const h = canvas.getBoundingClientRect().height || 400;
      ctx.clearRect(0, 0, w, h);

      for (const p of pts) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.y < -0.05) { p.y = 1.05; p.x = Math.random(); }
        if (p.x < -0.05) p.x = 1.05;
        if (p.x > 1.05) p.x = -0.05;

        const alpha = mode === 'stars'
          ? 0.25 + 0.65 * Math.abs(Math.sin(t * 1.4 + p.phase))
          : 0.22 + 0.55 * Math.sin(t * 2 + p.phase) ** 2;

        ctx.fillStyle = mode === 'stars' ? '#e8f0ff' : accent;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, [mode, accent]);

  return <canvas ref={ref} className="ambient-particles-canvas" aria-hidden="true" />;
};
