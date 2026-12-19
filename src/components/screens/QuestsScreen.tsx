import React, { useState } from 'react';
import { CheckCircle2, Coins, Lock, ScrollText, Shield } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { QUESTS, SKILLS } from '../../data/skills';
import { GameState, SkillId } from '../../types/game';
import { ItemIconSvg } from '../ui/ItemArtwork';

interface QuestsScreenProps {
  state: GameState;
  onAdvanceQuestStep: (questId: string) => void;
}

// Faceless cloaked-emblem portrait badge (100% Prinsip Salaf compliant — zero eyes/faces)
const FacelessGuildEmblem: React.FC<{ speaker: string }> = ({ speaker }) => {
  const palette: Record<string, [string, string]> = {
    'Guildmaster Tariq': ['#b88224', '#5c3c0e'],
    'Quartermaster Layla': ['#1f8a80', '#0e4742'],
    'Navigator Zayd': ['#455bc2', '#1d2966'],
    You: ['#3e9960', '#1c4d2e']
  };
  const [c1, c2] = palette[speaker] ?? ['#8a7c68', '#423a2f'];
  return (
    <svg width="36" height="36" viewBox="0 0 40 40" style={{ flexShrink: 0 }} aria-hidden="true">
      <circle cx="20" cy="20" r="18" fill={c2} stroke={c1} strokeWidth="2" />
      {/* Stylized faceless hooded cloak silhouette */}
      <path d="M11,33 C11,24 14,19 20,19 C26,19 29,24 29,33" fill={c1} />
      <path d="M14,18 C14,11 16.5,8 20,8 C23.5,8 26,11 26,18 C24,20 16,20 14,18 Z" fill={c1} />
      <ellipse cx="20" cy="15.5" rx="4" ry="4.5" fill="#171412" opacity="0.72" />
    </svg>
  );
};

// Exact Melvor Idle 2 3-Column Quest Layout
export const QuestsScreen: React.FC<QuestsScreenProps> = ({ state, onAdvanceQuestStep }) => {
  const [selectedQuestId, setSelectedQuestId] = useState(QUESTS[0].id);
  const [dialoguePage, setDialoguePage] = useState(0);

  const selected = QUESTS.find((q) => q.id === selectedQuestId) ?? QUESTS[0];
  const completedCount = QUESTS.filter((q) => state.questProgress[q.id]?.completed).length;

  const isQuestUnlocked = (q: (typeof QUESTS)[number]) =>
    !q.prerequisiteQuestId || Boolean(state.questProgress[q.prerequisiteQuestId]?.completed);

  const prog = state.questProgress[selected.id] ?? { started: true, stepIndex: 0, count: 0, completed: false };
  const unlocked = isQuestUnlocked(selected);

  const getStepStatus = (step: (typeof selected.steps)[number]) => {
    if (step.kind === 'deliver') {
      const have = state.bank[step.targetId] ?? 0;
      return { current: have, ready: have >= step.requiredQty, label: `${ITEMS[step.targetId]?.name ?? step.targetId}` };
    }
    if (step.kind === 'kill') {
      const killed = state.metrics[`kill:${step.targetId}`] ?? 0;
      return { current: killed, ready: killed >= step.requiredQty, label: 'Defeated' };
    }
    if (step.kind === 'level') {
      const lv = state.skills[step.targetId as SkillId]?.level ?? 1;
      return { current: lv, ready: lv >= step.requiredQty, label: `${step.targetId} Level` };
    }
    const crafted = state.metrics[`craft:${step.targetId}`] ?? 0;
    return { current: crafted, ready: crafted >= step.requiredQty, label: 'Crafted' };
  };

  const pages = selected.dialoguePages;
  const safePage = Math.min(dialoguePage, pages.length - 1);

  return (
    <div className="quests-layout">
      {/* COL 1: Act 1 Quest List */}
      <div className="m-panel" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Quest</span></div>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
            <span>Act 1: Sunspire Harbor</span>
            <span className="font-mono">{completedCount} / {QUESTS.length}</span>
          </div>
          <div className="bar-track" style={{ height: 7 }}>
            <div className="xp-bar-fill" style={{ width: `${(completedCount / QUESTS.length) * 100}%` }} />
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
          {QUESTS.map((q) => {
            const qp = state.questProgress[q.id];
            const unl = isQuestUnlocked(q);
            const isSel = q.id === selected.id;
            return (
              <button
                key={q.id}
                className={`artisan-tier-btn ${isSel ? 'active' : ''}`}
                style={{ opacity: unl ? 1 : 0.55 }}
                onClick={() => {
                  setSelectedQuestId(q.id);
                  setDialoguePage(0);
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {qp?.completed ? (
                    <CheckCircle2 size={16} color="var(--cta-green)" />
                  ) : unl ? (
                    <ScrollText size={16} color="var(--accent-gold)" />
                  ) : (
                    <Lock size={15} color="var(--text-muted)" />
                  )}
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{q.title}</div>
                    <div style={{ fontSize: 10, color: qp?.completed ? 'var(--cta-green)' : 'var(--text-muted)' }}>
                      {qp?.completed ? 'Completed' : unl ? `Step ${(qp?.stepIndex ?? 0) + 1} / ${q.steps.length}` : 'Locked'}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* COL 2: Quest Details, Tasks & Rewards */}
      <div className="m-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Quest Details</span></div>
        <div>
          <div style={{ fontSize: 11, color: 'var(--accent-gold)', fontWeight: 700 }}>ACT {selected.act}</div>
          <div className="font-display" style={{ fontSize: 18, fontWeight: 700 }}>{selected.title}</div>
        </div>

        <div>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>Synopsis</div>
          <p className="narrative-text" style={{ fontSize: 12.5, margin: 0, color: 'var(--text-secondary)' }}>
            {selected.synopsis}
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 700 }}>
            <span>Tasks</span>
            <span style={{ color: prog.completed ? 'var(--cta-green)' : 'var(--accent-gold)' }}>
              {prog.completed ? 'Completed' : unlocked ? 'In Progress...' : 'Complete previous quest'}
            </span>
          </div>

          {selected.steps.map((step, idx) => {
            const isDone = prog.completed || idx < prog.stepIndex;
            const isCurr = !prog.completed && unlocked && idx === prog.stepIndex;
            const st = getStepStatus(step);
            return (
              <div
                key={step.id}
                className={`m-card ${isCurr ? 'active-gold' : ''}`}
                style={{ opacity: isDone || isCurr ? 1 : 0.55 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, fontWeight: 800, marginBottom: 4 }}>
                  <span>Step {idx + 1} / {selected.steps.length}</span>
                  {isDone && <span style={{ color: 'var(--cta-green)' }}>Complete ✓</span>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{step.description}</div>

                {(isCurr || isDone) && (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, gap: 8 }}>
                    <span className="telemetry-chip">
                      {step.kind === 'deliver' && <ItemIconSvg itemId={step.targetId} size={16} />}
                      <span>
                        {st.label}: <strong>{Math.min(st.current, step.requiredQty)} / {step.requiredQty}</strong>
                      </span>
                    </span>
                    {isCurr && (
                      <button
                        className="btn btn-green btn-sm"
                        disabled={!st.ready}
                        onClick={() => onAdvanceQuestStep(selected.id)}
                      >
                        {idx === selected.steps.length - 1 ? 'Complete & Claim' : step.kind === 'deliver' ? 'Deliver Items' : 'Complete Step'}
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Rewards Bar */}
        <div style={{ marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>Rewards</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {selected.rewards.gp && (
              <span className="telemetry-chip gold">
                <Coins size={12} /> +{selected.rewards.gp.toLocaleString()} GP
              </span>
            )}
            {selected.rewards.xp && (
              <span className="telemetry-chip positive">
                <Shield size={12} /> +{selected.rewards.xp.amount} {SKILLS[selected.rewards.xp.skill].name} XP
              </span>
            )}
            {selected.rewards.items?.map((ri) => (
              <span key={ri.itemId} className="telemetry-chip">
                <ItemIconSvg itemId={ri.itemId} size={16} /> +{ri.qty} {ITEMS[ri.itemId]?.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* COL 3: Paginated Quest Dialogue */}
      <div className="m-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Quest Dialogue</span></div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6 }}>
          {pages.map((_, idx) => (
            <button
              key={idx}
              className={`btn btn-sm ${safePage === idx ? 'btn-green' : 'btn-neutral'}`}
              onClick={() => setDialoguePage(idx)}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1, paddingRight: 4 }}>
          {pages[safePage]?.map((line, i) => {
            if (line.speaker === 'Narrator') {
              return (
                <p
                  key={i}
                  className="narrative-text"
                  style={{
                    fontSize: 12.5,
                    color: 'var(--text-secondary)',
                    fontStyle: 'italic',
                    padding: '6px 8px',
                    margin: 0
                  }}
                >
                  {line.text}
                </p>
              );
            }
            const isRight = line.side === 'right';
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: isRight ? 'row-reverse' : 'row',
                  alignItems: 'flex-start',
                  gap: 10,
                  padding: '9px 11px',
                  borderRadius: 10,
                  background: isRight ? 'var(--bg-active-tint)' : 'var(--bg-inset)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <FacelessGuildEmblem speaker={line.speaker} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent-gold)', textAlign: isRight ? 'right' : 'left' }}>
                    {line.speaker}
                  </div>
                  <p className="narrative-text" style={{ fontSize: 12, margin: '3px 0 0', color: 'var(--text-primary)' }}>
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
