import React from 'react';
import {
  Archive,
  Award,
  BarChart3,
  BookOpen,
  Gift,
  HelpCircle,
  LockOpen,
  Maximize2,
  Menu,
  Moon,
  ScrollText,
  Settings,
  Shield,
  ShoppingBag,
  Sun,
  Swords,
  Trophy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { SKILL_ORDER, SKILLS } from '../../data/skills';
import {
  formatDuration,
  formatNumber,
  getBankSlotsUsed,
  xpProgressInLevel
} from '../../engine/formulas';
import { getActionDisplayName } from '../../engine/gameEngine';
import {
  EventLogEntry,
  FloatingXp,
  GameState,
  LootToast,
  ScreenId,
  SkillId,
  TelemetrySample
} from '../../types/game';
import { ItemIconSvg, SkillIconSvg, UiEmblemIcon } from '../ui/ItemArtwork';

interface GameShellProps {
  state: GameState;
  activeScreen: ScreenId;
  onSelectScreen: (s: ScreenId) => void;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onOpenModal: (modal: 'mastery' | 'guide' | 'stats' | 'unlocks' | 'settings' | 'daily' | 'achievements' | 'modifiers' | 'eventlog' | 'menu') => void;
  toasts: LootToast[];
  floatingXps: FloatingXp[];
  telemetry: TelemetrySample[];
  telemetryWindowMin: 10 | 60;
  onToggleTelemetryWindow: () => void;
  logs: EventLogEntry[];
  unreadLogs: number;
  dailyClaimable: boolean;
  claimableAchievements: number;
  inGameClockLabel: string;
  isNight: boolean;
  backdropUrl?: string;
  noPadStage?: boolean;
  children: React.ReactNode;
}

export const GameShell: React.FC<GameShellProps> = ({
  state,
  activeScreen,
  onSelectScreen,
  onToggleTheme,
  onToggleSound,
  onOpenModal,
  toasts,
  floatingXps,
  telemetry,
  telemetryWindowMin,
  onToggleTelemetryWindow,
  unreadLogs,
  dailyClaimable,
  claimableAchievements,
  inGameClockLabel,
  isNight,
  backdropUrl,
  noPadStage,
  children
}) => {
  const bankUsed = getBankSlotsUsed(state.bank, state.bankPlaceholders);
  const isSkillScreen = (SKILL_ORDER as string[]).includes(activeScreen);
  const headerSkill: SkillId = isSkillScreen ? (activeScreen as SkillId) : state.activeAction?.skill ?? 'mining';
  const skillMeta = SKILLS[headerSkill];
  const xpInfo = xpProgressInLevel(state.skills[headerSkill].xp);

  // Compute real-time telemetry rates over recent active samples
  const now = Date.now();
  const windowMs = telemetryWindowMin * 60 * 1000;
  const recent = telemetry.filter((s) => now - s.timestamp <= windowMs);
  let xpPerHr = 0;
  let gpPerHr = 0;
  let dps = 0;
  const itemRates: Record<string, number> = {};

  if (recent.length > 0) {
    const oldest = recent[0].timestamp;
    const spanSec = Math.max(8, (now - oldest) / 1000);
    const mult = 3600 / spanSec;
    let sumXp = 0;
    let sumGp = 0;
    let sumDmg = 0;
    for (const s of recent) {
      sumXp += s.xp;
      sumGp += s.gpValue;
      sumDmg += s.damageDealt ?? 0;
      for (const [k, v] of Object.entries(s.items)) {
        itemRates[k] = (itemRates[k] ?? 0) + v;
      }
    }
    xpPerHr = Math.round(sumXp * mult);
    gpPerHr = Math.round(sumGp * mult);
    dps = +(sumDmg / spanSec).toFixed(1);
    for (const k of Object.keys(itemRates)) {
      itemRates[k] = Math.round(itemRates[k] * mult);
    }
  }

  const activeSkill = state.activeAction?.skill;
  const activeXpInfo = activeSkill ? xpProgressInLevel(state.skills[activeSkill].xp) : null;
  const secToNextLevel =
    activeXpInfo && xpPerHr > 0
      ? ((activeXpInfo.neededForNext - activeXpInfo.currentInLevel) / xpPerHr) * 3600
      : 0;

  const topItemChips = Object.entries(itemRates)
    .sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]))
    .slice(0, 3);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  return (
    <div className="game-shell">
      {/* === TOP NAVIGATION BAR === */}
      <header className="top-nav">
        <div className="top-nav-left">
          <button
            className={`top-quick-btn ${activeScreen === 'bank' ? 'active' : ''}`}
            onClick={() => onSelectScreen('bank')}
            title="Vault & Inventory"
          >
            <UiEmblemIcon kind="bank" size={22} />
            <span className="btn-label">Bank</span>
            <span className="btn-sub">{bankUsed}/{state.bankMaxSlots}</span>
          </button>

          <button
            className={`top-quick-btn ${activeScreen === 'shop' ? 'active' : ''}`}
            onClick={() => onSelectScreen('shop')}
            title="Guild Shop & Upgrades"
          >
            <UiEmblemIcon kind="shop" size={22} />
            <span className="btn-label">Shop</span>
            <span className="btn-sub">{formatNumber(state.gp)} GP</span>
          </button>

          <button
            className={`top-quick-btn ${activeScreen === 'combat' ? 'active' : ''}`}
            onClick={() => onSelectScreen('combat')}
            title="Frontier Combat"
          >
            <SkillIconSvg skill="combat" size={22} />
            <span className="btn-label">Combat</span>
            <span className="btn-sub">Lv {state.skills.combat.level}</span>
          </button>

          <button
            className={`top-quick-btn ${activeScreen === 'quests' ? 'active' : ''}`}
            onClick={() => onSelectScreen('quests')}
            title="Story Quests"
          >
            <UiEmblemIcon kind="quests" size={22} />
            <span className="btn-label">Quests</span>
            <span className="btn-sub">Act 1</span>
          </button>

          <button
            className={`top-quick-btn hide-mobile ${activeScreen === 'completion' ? 'active' : ''}`}
            onClick={() => onSelectScreen('completion')}
            title="Completion Log"
          >
            <UiEmblemIcon kind="trophy" size={22} />
            <span className="btn-label">Log</span>
            <span className="btn-sub">{Object.keys(state.discoveredItems).length}</span>
          </button>
        </div>

        {/* Center Beveled Skill Header Pill */}
        <div className="center-skill-pill">
          <div className="center-skill-title-wrap">
            <div className="center-skill-icon" style={{ background: `radial-gradient(circle, ${skillMeta.ringColor}44, #14181f)` }}>
              <SkillIconSvg skill={headerSkill} size={26} />
            </div>
            <div>
              <div className="center-skill-name">
                {isSkillScreen
                  ? skillMeta.name
                  : activeScreen.charAt(0).toUpperCase() + activeScreen.slice(1)}
              </div>
              <div className="center-skill-ver">Sunspire v1.0</div>
            </div>
          </div>

          <div className="center-xp-wrap hide-mobile">
            <div className="center-xp-meta">
              <span>Skill XP</span>
              <span>
                {formatNumber(xpInfo.currentInLevel)} / {formatNumber(xpInfo.neededForNext)}
              </span>
            </div>
            <div className="xp-bar-track">
              <div className="xp-bar-fill" style={{ width: `${xpInfo.pct}%` }} />
            </div>
          </div>

          <div className="level-ring-badge" title={`${skillMeta.name} Level`}>
            <strong>{xpInfo.level}</strong>
            <span>/ 99</span>
          </div>
        </div>

        {/* Right Skill Sub-Buttons & Utilities */}
        <div className="top-nav-right">
          <button className="top-quick-btn hide-mobile" onClick={() => onOpenModal('unlocks')} title="Skill Unlocks">
            <LockOpen size={15} color="#d98a36" />
            <span className="btn-label">Unlocks</span>
          </button>
          <button className="top-quick-btn" onClick={() => onOpenModal('mastery')} title="Mastery Guild">
            <Trophy size={15} color="#e5b53c" />
            <span className="btn-label">Mastery</span>
          </button>
          <button className="top-quick-btn hide-mobile" onClick={() => onOpenModal('stats')} title="Statistics">
            <BarChart3 size={15} color="#4da8d6" />
            <span className="btn-label">Stats</span>
          </button>
          <button className="top-quick-btn hide-mobile" onClick={() => onOpenModal('guide')} title="Skill Guide">
            <HelpCircle size={15} color="#5b72d6" />
            <span className="btn-label">Guide</span>
          </button>

          <button
            className="top-quick-btn"
            onClick={() => onOpenModal('daily')}
            title="Daily Rewards"
          >
            <Gift size={16} color="#d4483b" />
            <span className="btn-label">Daily</span>
            {dailyClaimable && <span className="notif-dot">!</span>}
          </button>

          <button
            className="top-quick-btn"
            onClick={onToggleTheme}
            title={`Switch to ${state.theme === 'light' ? 'Obsidian Dark' : 'Sandstone Light'} Theme`}
          >
            {state.theme === 'light' ? <Moon size={15} /> : <Sun size={15} color="#f0b840" />}
            <span className="btn-label">{state.theme === 'light' ? 'Dark' : 'Light'}</span>
          </button>

          <div className="clock-pill hide-mobile" title="In-game Sunspire Clock">
            {isNight ? <Moon size={12} color="#8ab4f8" /> : <Sun size={12} color="#e5a024" />}
            <span>{inGameClockLabel}</span>
          </div>

          <button className="top-quick-btn" onClick={() => onOpenModal('menu')} title="Game Menu & Info">
            <Menu size={17} />
          </button>
        </div>
      </header>

      {/* === LEFT COLLAPSED SKILL RAIL === */}
      <aside className="skill-rail" aria-label="Skills Navigation">
        {SKILL_ORDER.map((id) => {
          const meta = SKILLS[id];
          const isRunning = state.activeAction?.skill === id;
          const isSelected = activeScreen === id;
          return (
            <button
              key={id}
              className={`rail-skill-btn ${isSelected ? 'selected' : ''} ${isRunning ? 'running' : ''}`}
              style={{ ['--ring-color' as string]: meta.ringColor }}
              onClick={() => onSelectScreen(id)}
              aria-label={`${meta.name} Level ${state.skills[id].level}`}
              title={`${meta.name} (Lv ${state.skills[id].level}/99)${isRunning ? ' — Active' : ''}`}
            >
              <SkillIconSvg skill={id} size={26} />
              <span className="rail-lvl-tag">{state.skills[id].level}</span>
            </button>
          );
        })}
      </aside>

      {/* === MAIN STAGE VIEWPORT === */}
      <main className="stage-viewport">
        {backdropUrl && (
          <div className="stage-backdrop" style={{ backgroundImage: `url(${backdropUrl})` }} />
        )}

        <div className={`stage-content ${noPadStage ? 'no-pad' : ''}`}>{children}</div>

        {/* Right Floating Micro-Dock */}
        <div className="right-micro-dock">
          <button className="dock-icon-btn" onClick={() => onOpenModal('settings')} title="Settings & Save">
            <Settings size={16} />
          </button>
          <button className="dock-icon-btn" onClick={() => onOpenModal('modifiers')} title="Active Modifiers & Boosts">
            <Shield size={16} color={state.boostExpiresAt > now ? '#268755' : undefined} />
          </button>
          <button className="dock-icon-btn" onClick={() => onOpenModal('achievements')} title="Achievements">
            <Trophy size={16} color="#d49a3a" />
            {claimableAchievements > 0 && <span className="notif-dot">{claimableAchievements}</span>}
          </button>
          <button className="dock-icon-btn" onClick={onToggleSound} title="Toggle Tactile Audio">
            {state.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>

        {/* Floating XP Numbers */}
        <div className="floating-xp-layer">
          {floatingXps.map((f) => (
            <div key={f.id} className="floating-xp-badge" style={{ left: `${f.x}%`, color: f.color }}>
              {f.text}
            </div>
          ))}
        </div>

        {/* Floating Bottom-Right Loot Toasts */}
        <div className="toast-stack">
          {toasts.slice(-4).map((t) => (
            <div key={t.id} className="loot-toast" style={{ borderLeft: `4px solid ${t.accent}` }}>
              {t.itemId ? <ItemIconSvg itemId={t.itemId} size={24} /> : <Award size={20} color={t.accent} />}
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {t.label}
                </div>
                <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>{t.sublabel}</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* === BOTTOM REAL-TIME TELEMETRY FOOTER === */}
      <footer className="telemetry-footer">
        <div className="telemetry-left">
          <button className="telemetry-chip" onClick={onToggleTelemetryWindow} style={{ cursor: 'pointer' }}>
            {telemetryWindowMin}m window
          </button>
          {state.activeAction ? (
            <span className="telemetry-chip" style={{ borderColor: SKILLS[state.activeAction.skill].ringColor }}>
              <SkillIconSvg skill={state.activeAction.skill} size={12} color={SKILLS[state.activeAction.skill].ringColor} />
              <strong>{SKILLS[state.activeAction.skill].name}</strong>
              <span style={{ opacity: 0.6 }}>|</span>
              <span>{getActionDisplayName(state.activeAction)}</span>
            </span>
          ) : (
            <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Tracker waiting for action...
            </span>
          )}
        </div>

        <div className="telemetry-center hide-mobile">
          {state.activeAction && activeSkill && (
            <>
              <span className="telemetry-chip">
                Lv {state.skills[activeSkill].level}
                {secToNextLevel > 0 ? ` • ${formatDuration(secToNextLevel)} to Lv ${state.skills[activeSkill].level + 1}` : ''}
              </span>
              <span className="telemetry-chip">{formatNumber(xpPerHr)} XP/hr</span>
              <span className={`telemetry-chip ${gpPerHr >= 0 ? 'gold' : 'negative'}`}>
                {gpPerHr >= 0 ? '+' : ''}
                {formatNumber(gpPerHr)} GP/hr
              </span>
              {activeSkill === 'combat' && dps > 0 && (
                <span className="telemetry-chip">DMG {dps}/s</span>
              )}
              {topItemChips.map(([itemId, rate]) => (
                <span key={itemId} className={`telemetry-chip ${rate >= 0 ? 'positive' : 'negative'}`}>
                  <ItemIconSvg itemId={itemId} size={13} />
                  {rate >= 0 ? '+' : ''}
                  {formatNumber(rate)}/hr
                </span>
              ))}
            </>
          )}
        </div>

        <div className="telemetry-right">
          {state.boostExpiresAt > now && (
            <span className="telemetry-chip positive">
              Boost {formatDuration((state.boostExpiresAt - now) / 1000)}
            </span>
          )}
          <button className="telemetry-chip" onClick={toggleFullscreen} style={{ cursor: 'pointer' }} title="Toggle Fullscreen">
            <Maximize2 size={12} />
          </button>
          <button
            className="telemetry-chip"
            onClick={() => onOpenModal('eventlog')}
            style={{ cursor: 'pointer', position: 'relative' }}
            title="Event Log"
          >
            <BookOpen size={12} />
            <span>Log</span>
            {unreadLogs > 0 && (
              <span
                style={{
                  background: 'var(--cta-green)',
                  color: '#fff',
                  borderRadius: 4,
                  padding: '0 4px',
                  fontSize: 9,
                  fontWeight: 800
                }}
              >
                New
              </span>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};
