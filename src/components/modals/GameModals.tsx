import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Gift,
  Share2,
  ShieldCheck,
  Star,
  Trophy,
  X
} from 'lucide-react';
import { ITEMS } from '../../data/items';
import { MASTERY_TASKS, SKILLS } from '../../data/skills';
import { ACHIEVEMENTS, DAILY_REWARD_SCHEDULE } from '../../engine/achievements';
import {
  computeModifiers,
  formatDuration,
  getMasteryRank,
  getMetricValue
} from '../../engine/formulas';
import { exportSaveString, OfflineSummary } from '../../engine/gameEngine';
import { EventLogEntry, GameState, SkillId } from '../../types/game';
import { ItemIconSvg, UiEmblemIcon } from '../ui/ItemArtwork';

// === 1. MASTERY GUILD MODAL (Exact Melvor Idle 2 Screenshot #8 Layout!) ===
export const MasteryGuildModal: React.FC<{
  skill: SkillId;
  state: GameState;
  onClose: () => void;
}> = ({ skill, state, onClose }) => {
  const meta = SKILLS[skill];
  const rank = getMasteryRank(skill, state);
  const tasks = MASTERY_TASKS.filter((t) => t.skill === skill);
  const tiers = ['Novice', 'Easy', 'Adept', 'Intermediate', 'Hard', 'Expert'] as const;
  const [selectedTier, setSelectedTier] = useState<(typeof tiers)[number] | 'All'>('All');

  const visibleTasks = selectedTier === 'All' ? tasks : tasks.filter((t) => t.tier === selectedTier);
  const radius = 50;
  const circ = 2 * Math.PI * radius;
  const offset = circ * (1 - rank.pct / 100);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={18} color="var(--accent-gold)" />
            <strong className="font-display" style={{ fontSize: 16 }}>
              {meta.name} Mastery Guild
            </strong>
          </div>
          <button className="btn btn-red btn-sm" onClick={onClose}><X size={14} /></button>
        </div>

        <div className="modal-body" style={{ display: 'grid', gridTemplateColumns: '230px 180px 1fr', gap: 14 }}>
          {/* Col 1: Radial Mastery Progress & Unlocks */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
            <div style={{ position: 'relative', width: 120, height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="120" height="120" viewBox="0 0 120 120" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
                <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--bg-inset)" strokeWidth="8" />
                <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--accent-gold)" strokeWidth="8" strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round" />
              </svg>
              <UiEmblemIcon kind="trophy" size={56} />
            </div>
            <div className="font-mono" style={{ fontWeight: 800, fontSize: 14 }}>{rank.pct.toFixed(1)}%</div>
            <div style={{ fontWeight: 800, color: 'var(--accent-gold)', fontSize: 14 }}>
              {rank.rankName} {meta.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center' }}>
              {rank.points} / {rank.nextRankPoints} Points until {rank.nextRankName}
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 6, marginTop: 6, fontSize: 11 }}>
              {[
                { name: 'Apprentice (2 pts)', bonus: '+5% Skill XP', req: 2 },
                { name: 'Journeyman (6 pts)', bonus: '+10% XP, +4% Dbl & Pres', req: 6 },
                { name: 'Skilled (14 pts)', bonus: '+14% XP, +7% Dbl & Pres', req: 14 },
                { name: 'Veteran (26 pts)', bonus: '+18% XP, +10% Dbl & Pres', req: 26 },
                { name: 'Prime Master (45 pts)', bonus: '+25% XP, +15% Dbl & Pres', req: 45 }
              ].map((u) => {
                const ok = rank.points >= u.req;
                return (
                  <div key={u.name} style={{ padding: '6px 8px', borderRadius: 7, background: 'var(--bg-inset)', opacity: ok ? 1 : 0.55 }}>
                    <div style={{ fontWeight: 700, color: ok ? 'var(--cta-green)' : 'var(--text-primary)' }}>
                      {ok ? '✓ ' : ''}{u.name}
                    </div>
                    <div style={{ fontSize: 10.5, color: 'var(--accent-teal)' }}>{u.bonus}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Col 2: Task Categories */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <button
              className={`artisan-tier-btn ${selectedTier === 'All' ? 'active' : ''}`}
              onClick={() => setSelectedTier('All')}
            >
              <strong style={{ fontSize: 12 }}>All Tiers ({tasks.length})</strong>
            </button>
            {tiers.map((tier) => {
              const list = tasks.filter((t) => t.tier === tier);
              const done = list.filter((t) => getMetricValue(t.metricKey, state) >= t.target).length;
              return (
                <button
                  key={tier}
                  className={`artisan-tier-btn ${selectedTier === tier ? 'active' : ''}`}
                  onClick={() => setSelectedTier(tier)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 12 }}>{tier}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                      {done} / {list.length} completed
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Col 3: Task Progress Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {visibleTasks.map((t) => {
              const cur = getMetricValue(t.metricKey, state);
              const pct = Math.min(100, (cur / t.target) * 100);
              const done = cur >= t.target;
              return (
                <div key={t.id} className="m-card" style={{ padding: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                    <span>{t.label}</span>
                    <span style={{ color: done ? 'var(--cta-green)' : 'var(--accent-gold)' }}>
                      {done ? 'Completed ✓' : `+${t.points} pts`}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div className="bar-track" style={{ flex: 1, height: 8 }}>
                      <div className={done ? 'xp-bar-fill' : 'bar-fill vein'} style={{ width: `${pct}%` }} />
                    </div>
                    <span className="font-mono" style={{ fontSize: 11, minWidth: 72, textAlign: 'right' }}>
                      {Math.min(cur, t.target)} / {t.target}
                    </span>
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

// === 2. OFFLINE REWARDS MODAL ===
export const OfflineSummaryModal: React.FC<{
  summary: OfflineSummary;
  onClose: () => void;
}> = ({ summary, onClose }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal-box" style={{ maxWidth: 500 }} onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={18} color="var(--accent-teal)" />
          <strong className="font-display">Welcome Back to Sunspire!</strong>
        </div>
        <button className="btn btn-neutral btn-sm" onClick={onClose}><X size={14} /></button>
      </div>
      <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <p className="narrative-text" style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>
          While you were away for <strong>{formatDuration(summary.elapsedSeconds)}</strong>, your guild kept working on{' '}
          <strong>{summary.actionName}</strong> ({SKILLS[summary.skill].name}).
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div className="m-card">
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>XP Gained</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: 'var(--cta-green)' }}>+{summary.xpGained.toLocaleString()}</div>
          </div>
          <div className="m-card">
            <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>Actions / Levels</div>
            <div style={{ fontSize: 18, fontWeight: 800 }}>{summary.actionsCompleted} (+{summary.levelsGained} Lv)</div>
          </div>
        </div>
        {Object.keys(summary.itemsGained).length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {Object.entries(summary.itemsGained).map(([id, qty]) => (
              <span key={id} className="telemetry-chip positive">
                <ItemIconSvg itemId={id} size={16} /> +{qty} {ITEMS[id]?.name}
              </span>
            ))}
          </div>
        )}
        <button className="btn btn-green btn-full" onClick={onClose}>Continue Adventure</button>
      </div>
    </div>
  </div>
);

// === 3. DAILY REWARDS MODAL ===
export const DailyRewardsModal: React.FC<{
  state: GameState;
  canClaim: boolean;
  onClaim: () => void;
  onClose: () => void;
}> = ({ state, canClaim, onClaim, onClose }) => {
  const nextDayIdx = state.dailyReward.streak % 7;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 640 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Gift size={18} color="#d4483b" />
            <strong className="font-display">Daily Caravan Stipend (Streak: {state.dailyReward.streak})</strong>
          </div>
          <button className="btn btn-neutral btn-sm" onClick={onClose}><X size={14} /></button>
        </div>
        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: 8 }}>
            {DAILY_REWARD_SCHEDULE.map((r, idx) => {
              const isToday = idx === nextDayIdx;
              const claimed = idx < nextDayIdx;
              return (
                <div key={r.day} className={`m-card ${isToday && canClaim ? 'active-gold' : ''}`} style={{ opacity: claimed ? 0.55 : 1 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 800, color: 'var(--accent-gold)' }}>DAY {r.day}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
                    <ItemIconSvg itemId={r.itemId} size={28} />
                    <span style={{ fontSize: 11, fontWeight: 700 }}>{r.label}</span>
                  </div>
                  {claimed && <span style={{ fontSize: 10, color: 'var(--cta-green)', fontWeight: 700 }}>Claimed ✓</span>}
                </div>
              );
            })}
          </div>
          <button className="btn btn-green btn-full" disabled={!canClaim} onClick={onClaim}>
            {canClaim ? `Claim Day ${nextDayIdx + 1} Reward!` : 'Already Claimed Today — Return Tomorrow'}
          </button>
        </div>
      </div>
    </div>
  );
};

// === 4. ACHIEVEMENTS MODAL ===
export const AchievementsModal: React.FC<{
  state: GameState;
  onClaim: (id: string) => void;
  onClose: () => void;
}> = ({ state, onClaim, onClose }) => (
  <div className="modal-backdrop" onClick={onClose}>
    <div className="modal-box" style={{ maxWidth: 680 }} onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Trophy size={18} color="var(--accent-gold)" />
          <strong className="font-display">Sunspire Guild Achievements</strong>
        </div>
        <button className="btn btn-neutral btn-sm" onClick={onClose}><X size={14} /></button>
      </div>
      <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ACHIEVEMENTS.map((a) => {
          const { current, target } = a.check(state);
          const done = current >= target;
          const claimed = Boolean(state.claimedAchievements[a.id]);
          return (
            <div key={a.id} className="m-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 13 }}>{a.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>{a.description}</div>
                <div className="bar-track" style={{ height: 6, marginTop: 6 }}>
                  <div className="xp-bar-fill" style={{ width: `${Math.min(100, (current / target) * 100)}%` }} />
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="font-mono" style={{ fontSize: 11, marginBottom: 4 }}>
                  {Math.min(current, target)} / {target}
                </div>
                {claimed ? (
                  <span className="telemetry-chip positive"><CheckCircle2 size={12} /> Claimed</span>
                ) : (
                  <button className="btn btn-gold btn-sm" disabled={!done} onClick={() => onClaim(a.id)}>
                    <Coins size={12} /> +{a.rewardGp} GP
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

// === 5. UTILITY MODAL (Settings, Menu/About/Rate/Share, Guide, Modifiers, Stats, Event Log) ===
export const UtilityModal: React.FC<{
  kind: 'guide' | 'stats' | 'unlocks' | 'settings' | 'modifiers' | 'eventlog' | 'menu';
  skill: SkillId;
  state: GameState;
  logs: EventLogEntry[];
  onClose: () => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onToggleAmbient: () => void;
  onImportSave: (encoded: string) => void;
  onResetSave: () => void;
  onTriggerRemoveAds: () => void;
  onReopenOnboarding: () => void;
}> = ({
  kind,
  skill,
  state,
  logs,
  onClose,
  onToggleTheme,
  onToggleSound,
  onToggleAmbient,
  onImportSave,
  onResetSave,
  onTriggerRemoveAds,
  onReopenOnboarding
}) => {
  const [importText, setImportText] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const meta = SKILLS[skill];
  const mods = computeModifiers(state, skill);

  const copyExport = () => {
    const str = exportSaveString(state);
    navigator.clipboard?.writeText(str).catch(() => {});
    setStatusMsg('Save string copied to clipboard!');
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: 'Sunspire: Frontier Chronicles', text: 'Play this Silk-Road Idle RPG!', url }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(url).catch(() => {});
      setStatusMsg('Game link copied to clipboard!');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ maxWidth: 580 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <strong className="font-display" style={{ textTransform: 'capitalize' }}>
            {kind === 'guide'
              ? `${meta.name} Guide`
              : kind === 'modifiers'
                ? `${meta.name} Active Modifiers`
                : kind === 'eventlog'
                  ? 'Chronicle Event Log'
                  : kind === 'menu'
                    ? 'Sunspire Menu & F7 Developer'
                    : kind === 'unlocks'
                      ? `${meta.name} Level Unlocks`
                      : kind === 'stats'
                        ? 'Chronicle Statistics'
                        : 'Settings & Save Data'}
          </strong>
          <button className="btn btn-neutral btn-sm" onClick={onClose}><X size={14} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {kind === 'guide' && (
            <>
              <p className="narrative-text" style={{ margin: 0, fontSize: 13 }}>{meta.description}</p>
              <p className="narrative-text" style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>{meta.guideText}</p>
            </>
          )}

          {kind === 'modifiers' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div className="m-card"><strong>Bonus XP</strong><div style={{ fontSize: 18, color: 'var(--cta-green)' }}>+{mods.xpPct}%</div></div>
              <div className="m-card"><strong>Action Speed</strong><div style={{ fontSize: 18, color: 'var(--accent-teal)' }}>+{mods.speedPct}%</div></div>
              <div className="m-card"><strong>Output Doubling</strong><div style={{ fontSize: 18, color: 'var(--accent-gold)' }}>+{mods.doublingPct}%</div></div>
              <div className="m-card"><strong>Input Preservation</strong><div style={{ fontSize: 18, color: 'var(--accent-gold)' }}>+{mods.preservationPct}%</div></div>
            </div>
          )}

          {kind === 'unlocks' && (
            <p className="narrative-text" style={{ fontSize: 12.5, margin: 0 }}>
              Leveling <strong>{meta.name}</strong> unlocks higher-tier resources, recipes, and Mastery Guild ranks every 5–10 levels up to Level 99. Pair {meta.name} with <strong>Cartography</strong> Major Routes to open rare Damascus and Star-Cobalt frontier tiers.
            </p>
          )}

          {kind === 'stats' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <div className="m-card"><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Actions</div><strong>{state.totalActions.toLocaleString()}</strong></div>
              <div className="m-card"><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Foes Defeated</div><strong>{state.totalKills.toLocaleString()}</strong></div>
              <div className="m-card"><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Lifetime Gold Earned</div><strong>{Math.floor(state.totalGpEarned).toLocaleString()} GP</strong></div>
              <div className="m-card"><div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Items Discovered</div><strong>{Object.keys(state.discoveredItems).length}</strong></div>
            </div>
          )}

          {kind === 'eventlog' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 5, maxHeight: 340, overflowY: 'auto' }}>
              {logs.length === 0 ? (
                <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>No recorded chronicle events yet.</div>
              ) : (
                logs.slice(0, 40).map((l) => (
                  <div key={l.id} style={{ fontSize: 12, padding: '6px 8px', borderRadius: 6, background: 'var(--bg-inset)' }}>
                    <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)', marginRight: 8 }}>
                      {new Date(l.timestamp).toLocaleTimeString()}
                    </span>
                    <span>{l.text}</span>
                  </div>
                ))
              )}
            </div>
          )}

          {(kind === 'settings' || kind === 'menu') && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                <button className="btn btn-neutral" onClick={onToggleTheme}>
                  Theme: {state.theme === 'light' ? 'Sandstone Light' : 'Obsidian Dark'}
                </button>
                <button className="btn btn-neutral" onClick={onToggleSound}>
                  Tactile SFX: {state.soundEnabled ? 'ON' : 'OFF'}
                </button>
                <button className="btn btn-neutral" onClick={onToggleAmbient}>
                  Wind Ambience: {state.ambientEnabled ? 'ON' : 'OFF'}
                </button>
                <button className="btn btn-neutral" onClick={onReopenOnboarding}>
                  Replay Onboarding Tour
                </button>
              </div>

              {kind === 'menu' && (
                <div className="m-card" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src="./brand/f7_mark.svg" alt="F7 Developer" width={36} height={36} style={{ borderRadius: 8, background: '#07060c', padding: 4 }} />
                    <div>
                      <strong style={{ fontSize: 14 }}>Sunspire: Frontier Chronicles</strong>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Crafted by F7 Developer • CrazyGames Web Edition v1.0</div>
                    </div>
                  </div>
                  <p className="narrative-text" style={{ fontSize: 11.5, margin: 0, color: 'var(--text-secondary)' }}>
                    A lightweight, AAA web idle RPG featuring 13 interconnected frontier disciplines, Three.js interactive dioramas, live telemetry, offline progression, and zero musical instruments.
                  </p>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button className="btn btn-gold btn-sm" onClick={() => setStatusMsg('Thank you for rating Sunspire 5 Stars!')}>
                      <Star size={13} /> Rate Game
                    </button>
                    <button className="btn btn-neutral btn-sm" onClick={handleShare}>
                      <Share2 size={13} /> Share Game
                    </button>
                    <button className="btn btn-green btn-sm" disabled={state.adsRemoved} onClick={onTriggerRemoveAds}>
                      <ShieldCheck size={13} /> {state.adsRemoved ? 'Ads Removed ✓' : 'Remove Ads ($4.99)'}
                    </button>
                  </div>
                </div>
              )}

              <div className="m-card" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <strong style={{ fontSize: 12 }}>Cloud / Local Save Portability</strong>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button className="btn btn-neutral btn-sm" onClick={copyExport}>
                    <Copy size={12} /> Copy Export String
                  </button>
                  <button
                    className="btn btn-red btn-sm"
                    onClick={() => {
                      if (window.confirm('Reset your entire Sunspire save? This cannot be undone.')) {
                        onResetSave();
                      }
                    }}
                  >
                    Reset Save
                  </button>
                </div>
                <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                  <input
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                    placeholder="Paste save string here..."
                    style={{ flex: 1, padding: '5px 8px', borderRadius: 6, border: '1px solid var(--border-subtle)', background: 'var(--bg-panel-solid)', color: 'var(--text-primary)', fontSize: 11 }}
                  />
                  <button
                    className="btn btn-green btn-sm"
                    disabled={!importText.trim()}
                    onClick={() => {
                      onImportSave(importText);
                      setImportText('');
                    }}
                  >
                    Import
                  </button>
                </div>
              </div>

              {statusMsg && (
                <div style={{ fontSize: 12, color: 'var(--cta-green)', fontWeight: 700 }}>{statusMsg}</div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
