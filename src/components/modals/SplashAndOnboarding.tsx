import React, { useEffect, useRef, useState } from 'react';
import { Compass, Pickaxe, Sparkles, Swords } from 'lucide-react';
import { ThemeMode } from '../../types/game';

export const DualSplashScreen: React.FC<{ onFinished: () => void }> = ({ onFinished }) => {
  // Phase 1: Game Splash -> Phase 2: F7 Developer Brand Ident -> Done
  const [phase, setPhase] = useState<'game' | 'f7'>('game');
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const onKey = () => {
      if (phase === 'game') setPhase('f7');
      else onFinished();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onFinished]);

  useEffect(() => {
    if (phase === 'game') {
      const t = window.setTimeout(() => setPhase('f7'), 2200);
      return () => window.clearTimeout(t);
    } else {
      const safety = window.setTimeout(() => onFinished(), 4300);
      videoRef.current?.play().catch(() => {});
      return () => window.clearTimeout(safety);
    }
  }, [phase, onFinished]);

  if (phase === 'game') {
    return (
      <div className="splash-overlay" onClick={() => setPhase('f7')}>
        <div className="splash-hero-bg" style={{ backgroundImage: 'url(./art/splash_hero.jpg)' }} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(16,14,12,0.45) 0%, rgba(16,14,12,0.72) 100%)'
          }}
        />
        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: 24, maxWidth: 620 }}>
          <img
            src="./art/app_icon.jpg"
            alt="Sunspire Emblem"
            width={104}
            height={104}
            style={{
              borderRadius: 24,
              border: '2px solid #e5b53c',
              boxShadow: '0 12px 36px rgba(0,0,0,0.55)',
              marginBottom: 14
            }}
          />
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(28px, 5vw, 46px)',
              margin: 0,
              letterSpacing: '0.08em',
              color: '#fff6e0',
              textShadow: '0 4px 18px rgba(0,0,0,0.6)'
            }}
          >
            SUNSPIRE
          </h1>
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: '#f0c465',
              textTransform: 'uppercase',
              marginTop: 4
            }}
          >
            Frontier Chronicles
          </div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)', marginTop: 18 }}>
            Click or press any key to continue
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="splash-overlay" onClick={onFinished} style={{ background: '#07060C' }}>
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={onFinished}
        onError={onFinished}
        style={{ width: '100%', height: '100%', objectFit: 'contain', maxWidth: 1280 }}
      >
        <source src="./brand/f7_splash.webm" type="video/webm" />
        <source src="./brand/f7_splash.mp4" type="video/mp4" />
      </video>
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          right: 22,
          fontSize: 11,
          color: 'rgba(255,255,255,0.55)',
          letterSpacing: '0.06em'
        }}
      >
        F7 DEVELOPER • Click to skip
      </div>
    </div>
  );
};

export const OnboardingModal: React.FC<{
  theme: ThemeMode;
  onSelectTheme: (t: ThemeMode) => void;
  onComplete: (startScreen: 'mining' | 'quests' | 'combat') => void;
}> = ({ theme, onSelectTheme, onComplete }) => {
  return (
    <div className="modal-backdrop">
      <div className="modal-box" style={{ maxWidth: 620 }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./art/app_icon.jpg" alt="Sunspire" width={34} height={34} style={{ borderRadius: 8 }} />
            <div>
              <strong className="font-display" style={{ fontSize: 16 }}>Welcome to Sunspire: Frontier Chronicles</strong>
              <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Silk-Road Artisan & Expedition Idle RPG</div>
            </div>
          </div>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p className="narrative-text" style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
            Master 13 interconnected disciplines — quarry canyon veins in 3D, smelt Damascus steel, cast nets across turquoise reefs, chart astrolabe trade routes, and outfit your vanguard for Sandstone Pass. Every skill continues progressing even while you are offline.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <div className="m-card" style={{ textAlign: 'center' }}>
              <Pickaxe size={22} color="#4c93b8" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 800, fontSize: 12 }}>Gather & Craft</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>
                Mine ore, chop cedar, smelt ingots & forge gear.
              </div>
            </div>
            <div className="m-card" style={{ textAlign: 'center' }}>
              <Compass size={22} color="#5b72d6" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 800, fontSize: 12 }}>Chart & Trade</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>
                Unlock Major Routes to open high-tier tiers.
              </div>
            </div>
            <div className="m-card" style={{ textAlign: 'center' }}>
              <Swords size={22} color="#d4483b" style={{ marginBottom: 4 }} />
              <div style={{ fontWeight: 800, fontSize: 12 }}>Tactical Combat</div>
              <div style={{ fontSize: 10.5, color: 'var(--text-muted)', marginTop: 2 }}>
                Swap loadouts, stances & battle 3D constructs.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', borderRadius: 8, background: 'var(--bg-inset)' }}>
            <span style={{ fontSize: 12, fontWeight: 700 }}>Choose Interface Theme (changeable anytime):</span>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                className={`btn btn-sm ${theme === 'light' ? 'btn-gold' : 'btn-neutral'}`}
                onClick={() => onSelectTheme('light')}
              >
                Sandstone Light
              </button>
              <button
                className={`btn btn-sm ${theme === 'dark' ? 'btn-gold' : 'btn-neutral'}`}
                onClick={() => onSelectTheme('dark')}
              >
                Obsidian Dark
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 4 }}>
            <button className="btn btn-green" onClick={() => onComplete('mining')}>
              <Sparkles size={14} /> Start in Mining Quarry
            </button>
            <button className="btn btn-gold" onClick={() => onComplete('quests')}>
              Begin Act 1 Story Quest
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
