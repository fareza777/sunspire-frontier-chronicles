import React, { useEffect, useState } from 'react';
import { Clock, Coins, Lock, Sparkles } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { ARTISAN_RECIPES } from '../../data/skills';
import { computeModifiers } from '../../engine/formulas';
import { ArtisanRecipeDef, GameState } from '../../types/game';
import { ArtisanWorkstationCanvas } from '../three/SkillAnimationCanvases';
import { ItemIconSvg } from '../ui/ItemArtwork';

interface ArtisanScreenProps {
  skill: ArtisanRecipeDef['skill'];
  state: GameState;
  onStartCraft: (recipeId: string) => void;
  onStopAction: () => void;
  onOpenModifiers: () => void;
}

// Exact Melvor Idle 2 4-Column Artisan Screen (Smithing, Fletching, Cooking, Crafting, Herbalism)
export const ArtisanScreen: React.FC<ArtisanScreenProps> = ({
  skill,
  state,
  onStartCraft,
  onStopAction,
  onOpenModifiers
}) => {
  const recipes = ARTISAN_RECIPES.filter((r) => r.skill === skill);
  const categories = Array.from(new Set(recipes.map((r) => r.category)));
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0] ?? '');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string>(recipes[0]?.id ?? '');

  useEffect(() => {
    const cats = Array.from(new Set(ARTISAN_RECIPES.filter((r) => r.skill === skill).map((r) => r.category)));
    setSelectedCategory(cats[0] ?? '');
    const first = ARTISAN_RECIPES.find((r) => r.skill === skill && r.category === cats[0]);
    if (first) setSelectedRecipeId(first.id);
  }, [skill]);

  const skillLevel = state.skills[skill].level;
  const mods = computeModifiers(state, skill);
  const active = state.activeAction?.skill === skill ? state.activeAction : null;
  const activeRecipe = active ? recipes.find((r) => r.id === active.targetId) : null;

  const catRecipes = recipes.filter((r) => r.category === selectedCategory);
  const selectedRecipe = recipes.find((r) => r.id === selectedRecipeId) ?? catRecipes[0] ?? recipes[0];

  const isRecipeUnlocked = (r: ArtisanRecipeDef) => {
    if (skillLevel < r.levelReq) return false;
    if (r.cartographyGate) {
      const prog = state.cartography[r.cartographyGate.chartId];
      if (!prog || prog.majorUnlocked < r.cartographyGate.majorRequired) return false;
    }
    return true;
  };

  const hasInputs = (r: ArtisanRecipeDef) =>
    r.inputs.every((i) => (state.bank[i.itemId] ?? 0) >= i.qty);

  const radialPct = active ? Math.min(1, active.elapsedMs / Math.max(1, active.durationMs)) : 0;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - radialPct);

  return (
    <div className="artisan-layout">
      {/* COL 1: Category / Metal Tier Rail */}
      <div className="m-panel artisan-col">
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <span className="m-pill-header">Categories</span>
        </div>
        {categories.map((cat) => {
          const list = recipes.filter((r) => r.category === cat);
          const unlockedCount = list.filter(isRecipeUnlocked).length;
          const allGated = list.length > 0 && list.every((r) => Boolean(r.cartographyGate));
          const gate = allGated ? list[0].cartographyGate : undefined;
          const gateLocked =
            gate && (state.cartography[gate.chartId]?.majorUnlocked ?? 0) < gate.majorRequired;
          const sample = list[0];

          return (
            <React.Fragment key={cat}>
              {gateLocked && (
                <div
                  style={{
                    fontSize: 10,
                    padding: '5px 8px',
                    borderRadius: 6,
                    background: 'rgba(217, 119, 54, 0.16)',
                    border: '1px solid rgba(217, 119, 54, 0.4)',
                    color: 'var(--accent-gold)',
                    fontWeight: 700
                  }}
                >
                  {gate.label}
                </div>
              )}
              <button
                className={`artisan-tier-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  if (list[0]) setSelectedRecipeId(list[0].id);
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {sample && <ItemIconSvg itemId={sample.outputItemId} size={24} />}
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{cat}</div>
                    <div style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                      Unlocked: {unlockedCount} / {list.length}
                    </div>
                  </div>
                </div>
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* COL 2: Choose Recipe 2-Column Grid */}
      <div className="m-panel artisan-col">
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <span className="m-pill-header">Choose Recipe</span>
        </div>
        <div style={{ textAlign: 'center', fontSize: 11, fontWeight: 700, color: 'var(--accent-teal)', marginBottom: 4 }}>
          {selectedCategory}
        </div>
        <div className="artisan-recipe-grid">
          {catRecipes.map((r) => {
            const unlocked = isRecipeUnlocked(r);
            const isSel = selectedRecipe?.id === r.id;
            return (
              <button
                key={r.id}
                className={`recipe-tile ${isSel ? 'selected' : ''} ${!unlocked ? 'locked' : ''}`}
                onClick={() => setSelectedRecipeId(r.id)}
              >
                <ItemIconSvg itemId={r.outputItemId} size={32} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.name}
                    </span>
                    <span style={{ fontSize: 10, color: 'var(--accent-teal)', fontWeight: 700 }}>+{r.xp}</span>
                  </div>
                  {unlocked ? (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                      {r.inputs.map((inp) => {
                        const have = state.bank[inp.itemId] ?? 0;
                        const ok = have >= inp.qty;
                        return (
                          <span
                            key={inp.itemId}
                            className="font-mono"
                            style={{
                              fontSize: 9.5,
                              padding: '1px 4px',
                              borderRadius: 4,
                              background: 'var(--bg-inset)',
                              color: ok ? 'var(--cta-green)' : 'var(--cta-red)',
                              fontWeight: 700
                            }}
                          >
                            {have}/{inp.qty}
                          </span>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ fontSize: 10, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                      <Lock size={10} /> Lv {r.levelReq}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* COL 3: Selected Recipe Details */}
      <div className="m-panel artisan-col">
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <span className="m-pill-header">Selected</span>
        </div>
        {selectedRecipe && (() => {
          const outItem = ITEMS[selectedRecipe.outputItemId];
          const unlocked = isRecipeUnlocked(selectedRecipe);
          const craftable = unlocked && hasInputs(selectedRecipe);
          const effSec = (selectedRecipe.intervalMs * (1 - mods.speedPct / 100)) / 1000;

          return (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 4px' }}>
                <ItemIconSvg itemId={selectedRecipe.outputItemId} size={46} />
                <div>
                  <div style={{ fontWeight: 800, fontSize: 14 }}>{selectedRecipe.name}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4, fontSize: 11 }}>
                    <span className="telemetry-chip gold">
                      <Coins size={11} /> {outItem?.value ?? 0}
                    </span>
                    <span className="telemetry-chip positive">+{selectedRecipe.xp} XP</span>
                    <span className="telemetry-chip">
                      <Clock size={11} /> {effSec.toFixed(2)}s
                    </span>
                  </div>
                </div>
              </div>

              <p className="narrative-text" style={{ fontSize: 11.5, color: 'var(--text-secondary)', margin: '4px 0 8px' }}>
                {outItem?.description}
              </p>

              {outItem?.equipSlot && (
                <div style={{ padding: 8, borderRadius: 7, background: 'var(--bg-inset)', fontSize: 11, marginBottom: 6 }}>
                  <div><strong>Slot:</strong> {outItem.equipSlot}</div>
                  {outItem.stats?.attackBonus && <div><strong>Attack Bonus:</strong> +{outItem.stats.attackBonus}</div>}
                  {outItem.stats?.strengthBonus && <div><strong>Strength Bonus:</strong> +{outItem.stats.strengthBonus}</div>}
                  {outItem.stats?.defenceBonus && <div><strong>Defence Bonus:</strong> +{outItem.stats.defenceBonus}</div>}
                </div>
              )}

              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginTop: 4 }}>Inputs Required</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                {selectedRecipe.inputs.map((inp) => {
                  const item = ITEMS[inp.itemId];
                  const have = state.bank[inp.itemId] ?? 0;
                  const ok = have >= inp.qty;
                  return (
                    <div
                      key={inp.itemId}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '5px 8px',
                        borderRadius: 6,
                        background: 'var(--bg-inset)',
                        fontSize: 11.5
                      }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <ItemIconSvg itemId={inp.itemId} size={18} />
                        {item?.name}
                      </span>
                      <span className="font-mono" style={{ fontWeight: 700, color: ok ? 'var(--cta-green)' : 'var(--cta-red)' }}>
                        {have.toLocaleString()} / {inp.qty}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', marginTop: 6 }}>Output</div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '5px 8px',
                  borderRadius: 6,
                  background: 'var(--bg-inset)',
                  fontSize: 11.5
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ItemIconSvg itemId={selectedRecipe.outputItemId} size={18} />
                  {outItem?.name} (x{selectedRecipe.outputQty})
                </span>
                <span className="font-mono" style={{ fontWeight: 700 }}>
                  {(state.bank[selectedRecipe.outputItemId] ?? 0).toLocaleString()} in Bank
                </span>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button className="btn btn-neutral btn-sm btn-full" onClick={onOpenModifiers}>
                  <Sparkles size={13} /> Modifiers ({mods.preservationPct}% Pres. / {mods.doublingPct}% Dbl.)
                </button>
                <button
                  className="btn btn-green btn-full"
                  disabled={!craftable}
                  onClick={() => onStartCraft(selectedRecipe.id)}
                >
                  {!unlocked ? `Requires Level ${selectedRecipe.levelReq}` : !hasInputs(selectedRecipe) ? 'Missing Materials' : 'Create'}
                </button>
              </div>
            </>
          );
        })()}
      </div>

      {/* COL 4: Creating Active Radial Card (Melvor Idle 2 Signature!) */}
      <div className={`m-panel artisan-col ${activeRecipe ? 'active-teal' : ''}`}>
        <div style={{ textAlign: 'center', marginBottom: 4 }}>
          <span className="m-pill-header">Creating</span>
        </div>
        {activeRecipe && active ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 14, textAlign: 'center', marginTop: 4 }}>
              {activeRecipe.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--accent-gold)', marginTop: 2 }}>
              Value: {ITEMS[activeRecipe.outputItemId]?.value ?? 0} • +{activeRecipe.xp} XP
            </div>

            {/* Smooth 60fps Radial Progress Ring + Live 60fps Skill Workstation Particle Canvas */}
            <div className="radial-ring-wrap" style={{ width: 165, height: 165 }}>
              <ArtisanWorkstationCanvas skill={skill} active={true} progressRatio={radialPct} />
              <svg className="radial-ring-svg" width="146" height="146" viewBox="0 0 132 132" style={{ left: 9, top: 9 }}>
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="var(--bg-inset)"
                  strokeWidth="8"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  fill="none"
                  stroke="var(--accent-teal)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="artisan-pulse-item">
                <ItemIconSvg itemId={activeRecipe.outputItemId} size={62} />
              </div>
              <img
                src={`./icons/skill_${skill}.png`}
                alt=""
                aria-hidden="true"
                className="artisan-tool-bob"
              />
            </div>

            <div className="telemetry-chip" style={{ marginBottom: 8 }}>
              Completed: <strong>{active.batchDone ?? 0}</strong>
            </div>

            <div className="bar-track" style={{ width: '100%', height: 7 }}>
              <div className="bar-fill speed" style={{ width: `${radialPct * 100}%` }} />
            </div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 6 }}>
              In Bank: <strong>{(state.bank[activeRecipe.outputItemId] ?? 0).toLocaleString()}</strong>
            </div>

            <div style={{ marginTop: 'auto', width: '100%', paddingTop: 12 }}>
              <button className="btn btn-red btn-full" onClick={onStopAction}>
                Stop
              </button>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center', padding: 14 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>No active recipe</div>
            <div style={{ fontSize: 11, marginTop: 4 }}>
              Select a recipe and click <strong>Create</strong> to begin continuous crafting.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
