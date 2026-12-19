import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Lock,
  ScrollText,
  Shield
} from 'lucide-react';
import { ITEMS } from '../../data/items';
import { QUESTS, SKILLS } from '../../data/skills';
import { GameState, ScreenId, SkillId } from '../../types/game';
import { ItemIconSvg, SkillIconSvg, UiEmblemIcon } from '../ui/ItemArtwork';

interface QuestsScreenProps {
  state: GameState;
  onAdvanceQuestStep: (questId: string) => void;
  onJumpToScreen: (screen: ScreenId) => void;
}

const QUEST_BANNERS: Record<string, string> = {
  act1_pointy_prep: './art/bg_cavern.jpg',
  act1_harbor_nets: './art/bg_fishing_reef.jpg',
  act1_charting_pass: './art/bg_canyon.jpg',
  act1_saffron_trail: './art/splash_hero.jpg',
  act1_damascus_horizon: './art/bg_workshop.jpg',
  act1_bazaar_charter: './art/splash_hero.jpg',
  act1_colossus_trial: './art/bg_canyon.jpg',
  act1_sanctum_sovereign: './art/bg_cavern.jpg'
};

const SPEAKER_META: Record<string, { role: string; c1: string; c2: string }> = {
  'Guildmaster Tariq': { role: 'Foundry Guildmaster', c1: '#e0a93b', c2: '#5c3c0e' },
  'Quartermaster Layla': { role: 'Harbor Quartermaster', c1: '#28baa9', c2: '#0e4742' },
  'Navigator Zayd': { role: 'Chief Astrolabist', c1: '#6580f0', c2: '#1d2966' },
  You: { role: 'Sunspire Artisan', c1: '#3bc47d', c2: '#184d30' }
};

// Ornate Faceless Cloaked-Crest Medallion Portrait (100% Prinsip Salaf — zero eyes/faces)
const FacelessGuildEmblem: React.FC<{ speaker: string }> = ({ speaker }) => {
  const m = SPEAKER_META[speaker] ?? { role: 'Guild Envoy', c1: '#b89660', c2: '#3d3326' };
  return (
    <svg width="44" height="44" viewBox="0 0 48 48" style={{ flexShrink: 0, filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.4))' }} aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill={m.c2} stroke={m.c1} strokeWidth="2.4" />
      <circle cx="24" cy="24" r="17.5" fill="none" stroke="rgba(255,244,210,0.28)" strokeWidth="1" strokeDasharray="3 2" />
      {/* Faceless cloaked hood & geometric collar mantle */}
      <path d="M12,40 C12,29 16,23 24,23 C32,23 36,29 36,40" fill={m.c1} />
      <path d="M16,22 C16,12 19.5,8.5 24,8.5 C28.5,8.5 32,12 32,22 C29,24.5 19,24.5 16,22 Z" fill={m.c1} />
      <ellipse cx="24" cy="18.5" rx="4.8" ry="5.5" fill="#14110f" opacity="0.82" />
      <polygon points="24,25 27,29 24,33 21,29" fill="#faf0d7" opacity="0.85" />
    </svg>
  );
};

function inferTargetScreen(step: (typeof QUESTS)[number]['steps'][number]): ScreenId {
  if (step.kind === 'kill') return 'combat';
  if (step.kind === 'level') return step.targetId as SkillId;
  if (step.targetId === 'sandstone' || step.targetId === 'iron_ore' || step.targetId === 'copper_ore') return 'mining';
  if (step.targetId === 'bronze_bar' || step.targetId === 'iron_bar' || step.targetId === 'steel_bar' || step.targetId === 'orichalcum_bar') return 'smithing';
  if (step.targetId === 'roasted_sardine' || step.targetId === 'grilled_mullet') return 'cooking';
  if (step.targetId === 'charcoal') return 'firemaking';
  if (step.targetId === 'wild_mint' || step.targetId === 'saffron_thread') return 'expedition';
  if (step.targetId === 'expedition_satchel' || step.targetId === 'linen_twine') return 'crafting';
  if (step.targetId === 'mint_infusion') return 'herbalism';
  return 'mining';
}

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];

export const QuestsScreen: React.FC<QuestsScreenProps> = ({
  state,
  onAdvanceQuestStep,
  onJumpToScreen
}) => {
  const [selectedQuestId, setSelectedQuestId] = useState(QUESTS[0].id);
  const [dialoguePage, setDialoguePage] = useState(0);

  const selected = QUESTS.find((q) => q.id === selectedQuestId) ?? QUESTS[0];
  const selectedIdx = QUESTS.findIndex((q) => q.id === selected.id);
  const completedCount = QUESTS.filter((q) => state.questProgress[q.id]?.completed).length;

  const isQuestUnlocked = (q: (typeof QUESTS)[number]) =>
    !q.prerequisiteQuestId || Boolean(state.questProgress[q.prerequisiteQuestId]?.completed);

  const prog = state.questProgress[selected.id] ?? { started: true, stepIndex: 0, count: 0, completed: false };
  const unlocked = isQuestUnlocked(selected);

  const getStepStatus = (step: (typeof selected.steps)[number]) => {
    if (step.kind === 'deliver') {
      const have = state.bank[step.targetId] ?? 0;
      return { current: have, ready: have >= step.requiredQty, label: ITEMS[step.targetId]?.name ?? step.targetId };
    }
    if (step.kind === 'kill') {
      const killed = state.metrics[`kill:${step.targetId}`] ?? 0;
      return { current: killed, ready: killed >= step.requiredQty, label: 'Defeated' };
    }
    if (step.kind === 'level') {
      const sk = step.targetId as SkillId;
      const lv = state.skills[sk]?.level ?? 1;
      return { current: lv, ready: lv >= step.requiredQty, label: `${SKILLS[sk]?.name ?? sk} Level` };
    }
    const crafted = state.metrics[`craft:${step.targetId}`] ?? 0;
    return { current: crafted, ready: crafted >= step.requiredQty, label: 'Crafted' };
  };

  const pages = selected.dialoguePages;
  const safePage = Math.min(dialoguePage, pages.length - 1);

  return (
    <div className="quests-layout">
      {/* COL 1: Illuminated Act I Chapter Index */}
      <div className="m-panel ornate-panel" style={{ padding: 13, display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Chronicle</span></div>

        <div className="m-card" style={{ padding: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 6 }}>
            <UiEmblemIcon kind="quests" size={30} />
            <div style={{ flex: 1 }}>
              <div className="font-display" style={{ fontSize: 13.5, fontWeight: 700 }}>Act I: Sunspire</div>
              <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--accent-gold)', fontWeight: 700 }}>
                {completedCount} / {QUESTS.length} Sealed
              </div>
            </div>
          </div>
          <div className="bar-track" style={{ height: 8 }}>
            <div className="xp-bar-fill" style={{ width: `${(completedCount / QUESTS.length) * 100}%` }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, overflowY: 'auto', flex: 1 }}>
          {QUESTS.map((q, idx) => {
            const qp = state.questProgress[q.id];
            const unl = isQuestUnlocked(q);
            const isSel = q.id === selected.id;
            return (
              <button
                key={q.id}
                className={`artisan-tier-btn ${isSel ? 'active' : ''}`}
                style={{ opacity: unl ? 1 : 0.56, padding: '9px 10px' }}
                onClick={() => {
                  setSelectedQuestId(q.id);
                  setDialoguePage(0);
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                  {qp?.completed ? (
                    <CheckCircle2 size={18} color="#36c77c" style={{ flexShrink: 0 }} />
                  ) : unl ? (
                    <ScrollText size={18} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                  ) : (
                    <Lock size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 800, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {ROMAN[idx] ?? idx + 1}. {q.title}
                    </div>
                    <div style={{ fontSize: 11, color: qp?.completed ? 'var(--cta-green)' : unl ? 'var(--accent-gold)' : 'var(--text-muted)', fontWeight: 600 }}>
                      {qp?.completed ? 'Charter Sealed ✓' : unl ? `Step ${(qp?.stepIndex ?? 0) + 1} of ${q.steps.length}` : 'Complete previous'}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* COL 2: Illustrated Chapter Header, Interactive Objectives & Quick-Jump */}
      <div className="m-panel ornate-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 11, overflowY: 'auto' }}>
        <div
          className="quest-banner-hero"
          style={{ backgroundImage: `url(${QUEST_BANNERS[selected.id] ?? './art/splash_hero.jpg'})` }}
        >
          <span
            className="quest-wax-seal"
            style={{
              background: prog.completed
                ? 'linear-gradient(135deg, #2ca867, #196b40)'
                : unlocked
                  ? 'linear-gradient(135deg, #e0a030, #9c610d)'
                  : 'rgba(34, 38, 46, 0.9)',
              color: '#fff'
            }}
          >
            {prog.completed ? 'Sealed ✓' : unlocked ? 'Active Charter' : 'Locked'}
          </span>
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div style={{ fontSize: 11.5, fontWeight: 800, color: '#f5cd73', letterSpacing: '0.1em' }}>
              ACT {selected.act} • CHAPTER {ROMAN[selectedIdx] ?? selectedIdx + 1}
            </div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 800, color: '#fff8e8', textShadow: '0 2px 8px rgba(0,0,0,0.7)' }}>
              {selected.title}
            </div>
          </div>
        </div>

        <div className="m-card" style={{ padding: '10px 12px', background: 'var(--bg-inset)' }}>
          <div style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--accent-gold)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Guild Synopsis
          </div>
          <p className="narrative-text" style={{ fontSize: 13.5, margin: 0, color: 'var(--text-primary)' }}>
            {selected.synopsis}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 800 }}>
            <span>Charter Objectives</span>
            <span style={{ color: prog.completed ? 'var(--cta-green)' : 'var(--accent-gold)' }}>
              {prog.completed ? 'All Objectives Complete' : unlocked ? `Step ${prog.stepIndex + 1} / ${selected.steps.length}` : 'Locked'}
            </span>
          </div>

          {selected.steps.map((step, idx) => {
            const isDone = prog.completed || idx < prog.stepIndex;
            const isCurr = !prog.completed && unlocked && idx === prog.stepIndex;
            const st = getStepStatus(step);
            const pct = Math.min(100, (st.current / Math.max(1, step.requiredQty)) * 100);
            const targetScreen = inferTargetScreen(step);
            const targetSkillMeta = SKILLS[targetScreen as SkillId];

            return (
              <div
                key={step.id}
                className={`m-card ${isCurr ? 'active-gold' : ''}`}
                style={{ opacity: isDone || isCurr ? 1 : 0.56, padding: 12 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 800, marginBottom: 4 }}>
                  <span style={{ color: 'var(--accent-gold)' }}>OBJECTIVE {idx + 1}</span>
                  {isDone && <span style={{ color: 'var(--cta-green)' }}>Completed ✓</span>}
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-primary)' }}>{step.description}</div>

                {(isCurr || isDone) && (
                  <>
                    <div className="bar-track" style={{ height: 8, marginTop: 8 }}>
                      <div className={isDone || st.ready ? 'xp-bar-fill' : 'bar-fill vein'} style={{ width: `${isDone ? 100 : pct}%` }} />
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', marginTop: 9, gap: 8 }}>
                      <span className="telemetry-chip">
                        {step.kind === 'deliver' ? (
                          <ItemIconSvg itemId={step.targetId} size={20} />
                        ) : targetSkillMeta ? (
                          <SkillIconSvg skill={targetSkillMeta.id} size={18} />
                        ) : null}
                        <span>
                          {st.label}: <strong>{Math.min(st.current, step.requiredQty)} / {step.requiredQty}</strong>
                        </span>
                      </span>

                      {isCurr && (
                        <div style={{ display: 'flex', gap: 6 }}>
                          {!st.ready && (
                            <button
                              className="btn btn-neutral btn-sm"
                              onClick={() => onJumpToScreen(targetScreen)}
                            >
                              Go to {targetSkillMeta?.name ?? targetScreen} <ArrowRight size={13} />
                            </button>
                          )}
                          <button
                            className="btn btn-green btn-sm"
                            disabled={!st.ready}
                            onClick={() => onAdvanceQuestStep(selected.id)}
                          >
                            {idx === selected.steps.length - 1 ? 'Seal & Claim Rewards' : step.kind === 'deliver' ? 'Deliver Items' : 'Complete Step'}
                          </button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Rewards Showcase */}
        <div style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-gold)', marginBottom: 7, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Completion Rewards
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selected.rewards.gp && (
              <span className="telemetry-chip gold" style={{ padding: '5px 10px' }}>
                <Coins size={14} /> +{selected.rewards.gp.toLocaleString()} GP
              </span>
            )}
            {selected.rewards.xp && (
              <span className="telemetry-chip positive" style={{ padding: '5px 10px' }}>
                <Shield size={14} /> +{selected.rewards.xp.amount} {SKILLS[selected.rewards.xp.skill].name} XP
              </span>
            )}
            {selected.rewards.items?.map((ri) => (
              <span key={ri.itemId} className="telemetry-chip" style={{ padding: '4px 10px' }}>
                <ItemIconSvg itemId={ri.itemId} size={22} /> +{ri.qty} {ITEMS[ri.itemId]?.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COL 3: Illuminated Dialogue Chronicle */}
      <div className="m-panel ornate-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Guild Dialogue</span></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {pages.map((_, idx) => (
            <button
              key={idx}
              className={`btn btn-sm ${safePage === idx ? 'btn-gold' : 'btn-neutral'}`}
              onClick={() => setDialoguePage(idx)}
            >
              Page {idx + 1}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1, paddingRight: 4 }}>
          {pages[safePage]?.map((line, i) => {
            if (line.speaker === 'Narrator') {
              return (
                <div
                  key={i}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 9,
                    borderLeft: '3px solid var(--border-gold)',
                    background: 'var(--bg-inset)'
                  }}
                >
                  <p className="narrative-text" style={{ fontSize: 13.5, color: 'var(--text-secondary)', fontStyle: 'italic', margin: 0 }}>
                    {line.text}
                  </p>
                </div>
              );
            }
            const isRight = line.side === 'right';
            const role = SPEAKER_META[line.speaker]?.role ?? 'Guild Envoy';
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: isRight ? 'row-reverse' : 'row',
                  alignItems: 'flex-start',
                  gap: 11,
                  padding: '10px 12px',
                  borderRadius: 11,
                  background: isRight ? 'var(--bg-active-tint)' : 'var(--bg-card)',
                  border: `1.5px solid ${isRight ? 'var(--border-teal)' : 'var(--border-subtle)'}`,
                  boxShadow: 'var(--shadow-card)'
                }}
              >
                <FacelessGuildEmblem speaker={line.speaker} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: isRight ? 'flex-end' : 'flex-start', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--accent-gold)' }}>{line.speaker}</span>
                    <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>• {role}</span>
                  </div>
                  <p className="narrative-text" style={{ fontSize: 13.5, margin: '4px 0 0', color: 'var(--text-primary)' }}>
                    {line.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
