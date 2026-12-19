import React from 'react';
import { Anchor, Clock, Lock } from 'lucide-react';
import { ITEMS } from '../../data/items';
import { FISHING_LOCATIONS } from '../../data/skills';
import { GameState } from '../../types/game';
import { FishingDioramaCanvas } from '../three/FishingDioramaCanvas';
import { ItemIconSvg } from '../ui/ItemArtwork';

interface FishingScreenProps {
  state: GameState;
  onSelectLocation: (locId: string, spotId: string) => void;
  onSelectPriority: (itemId: string | null) => void;
  onSelectBait: (baitId: string | null) => void;
  onStartFishing: (locId: string, spotId: string) => void;
  onStopAction: () => void;
}

export const FishingScreen: React.FC<FishingScreenProps> = ({
  state,
  onSelectLocation,
  onSelectPriority,
  onSelectBait,
  onStartFishing,
  onStopAction
}) => {
  const fishLevel = state.skills.fishing.level;
  const active = state.activeAction?.skill === 'fishing' ? state.activeAction : null;

  const selectedLoc =
    FISHING_LOCATIONS.find((l) => l.id === state.selectedFishingLocationId) ?? FISHING_LOCATIONS[0];
  const selectedSpot =
    selectedLoc.spots.find((s) => s.id === state.selectedFishingSpotId) ?? selectedLoc.spots[0];

  const isFishingHere =
    active?.targetId === selectedLoc.id && active?.subId === selectedSpot.id;
  const progRatio = active ? Math.min(1, active.elapsedMs / Math.max(1, active.durationMs)) : 0;

  const totalWeight = selectedSpot.catches.reduce(
    (s, c) => s + c.weight * (c.itemId === state.selectedFishingPriorityId ? 1.8 : 1),
    0
  );

  return (
    <div className="fishing-screen">
      {/* AAA Hand-Painted Underwater Reef Backdrop */}
      <img src="./art/bg_fishing_reef.jpg" alt="" className="fishing-bg-img" aria-hidden="true" />
      {/* Live 60fps Animated Boat, Bobber, Bubbles & Fish Overlay */}
      <FishingDioramaCanvas
        location={selectedLoc}
        isFishing={Boolean(active)}
        progressRatio={progRatio}
      />

      {/* Top Horizontal Location Strip (Exact Melvor Idle 2 Layout) */}
      <div className="fishing-loc-strip">
        {FISHING_LOCATIONS.map((loc) => {
          const unlocked = fishLevel >= loc.levelReq;
          const isSel = loc.id === selectedLoc.id;
          const unlockedSpots = loc.spots.filter((s) => fishLevel >= s.levelReq).length;
          return (
            <button
              key={loc.id}
              className={`fishing-loc-card ${isSel ? 'active' : ''} ${!unlocked ? 'locked' : ''}`}
              onClick={() => {
                if (!unlocked) return;
                onSelectLocation(loc.id, loc.spots[0].id);
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 13 }}>{loc.name}</div>
              {unlocked ? (
                <>
                  <div style={{ fontSize: 10.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                    Spots Unlocked: <strong>{unlockedSpots} / {loc.spots.length}</strong>
                  </div>
                  <div style={{ display: 'flex', gap: 4, marginTop: 5 }}>
                    {loc.spots[0].catches.map((c) => (
                      <ItemIconSvg key={c.itemId} itemId={c.itemId} size={20} />
                    ))}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 11, color: '#e05a4d', fontWeight: 700, marginTop: 6, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <Lock size={12} /> Fishing Lv {loc.levelReq}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Right Floating Spot & Catch Table Card */}
      <div className="m-panel fishing-float-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span className="telemetry-chip">Fish {selectedSpot.fishChancePct}%</span>
          <span className="telemetry-chip gold">Special {selectedSpot.specialChancePct}%</span>
          <span className="telemetry-chip positive">+{selectedSpot.baseXp} XP</span>
        </div>

        <label style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)' }}>Select Spot</label>
        <select
          value={selectedSpot.id}
          onChange={(e) => onSelectLocation(selectedLoc.id, e.target.value)}
          style={{
            width: '100%',
            padding: '6px 8px',
            borderRadius: 7,
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-card)',
            color: 'var(--text-primary)',
            fontWeight: 700,
            marginTop: 3,
            marginBottom: 8
          }}
        >
          {selectedLoc.spots.map((s) => (
            <option key={s.id} value={s.id} disabled={fishLevel < s.levelReq}>
              {s.name} {fishLevel < s.levelReq ? `(Lv ${s.levelReq})` : ''}
            </option>
          ))}
        </select>

        {/* Catch Table */}
        <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 4 }}>Output Table</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {selectedSpot.catches.map((c) => {
            const pct = ((c.weight * (c.itemId === state.selectedFishingPriorityId ? 1.8 : 1)) / totalWeight) * 100;
            return (
              <div
                key={c.itemId}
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
                  <ItemIconSvg itemId={c.itemId} size={20} />
                  {ITEMS[c.itemId]?.name}
                </span>
                <span className="font-mono" style={{ fontSize: 11 }}>
                  {pct.toFixed(1)}% • <strong>{(state.bank[c.itemId] ?? 0).toLocaleString()}</strong>
                </span>
              </div>
            );
          })}
        </div>

        {/* Special Items */}
        <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--accent-gold)', marginTop: 8, marginBottom: 4 }}>
          Special Reef Finds
        </div>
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
            <ItemIconSvg itemId={selectedSpot.specialItemId} size={20} />
            {ITEMS[selectedSpot.specialItemId]?.name}
          </span>
          <span className="font-mono">{selectedSpot.specialRatePct}%</span>
        </div>

        {/* Priority & Bait Selectors */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 9 }}>
          <div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>Priority Catch</div>
            <select
              value={state.selectedFishingPriorityId ?? ''}
              onChange={(e) => onSelectPriority(e.target.value || null)}
              style={{
                width: '100%',
                padding: '4px 6px',
                borderRadius: 6,
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                fontSize: 11
              }}
            >
              <option value="">None</option>
              {selectedSpot.catches.map((c) => (
                <option key={c.itemId} value={c.itemId}>{ITEMS[c.itemId]?.name}</option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 10, color: 'var(--text-muted)', marginBottom: 2 }}>Reef Bait</div>
            <select
              value={state.selectedFishingBaitId ?? ''}
              onChange={(e) => onSelectBait(e.target.value || null)}
              style={{
                width: '100%',
                padding: '4px 6px',
                borderRadius: 6,
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                fontSize: 11
              }}
            >
              <option value="">None</option>
              <option value="spice_bait">
                Reef Bait ({state.bank.spice_bait ?? 0})
              </option>
            </select>
          </div>
        </div>

        {/* Active Progress Bar */}
        <div style={{ marginTop: 10 }}>
          <div className="bar-track" style={{ height: 8 }}>
            <div className="bar-fill speed" style={{ width: `${isFishingHere ? progRatio * 100 : 0}%` }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--text-muted)', marginTop: 4 }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Clock size={11} /> {(selectedSpot.minMs / 1000).toFixed(1)}s – {(selectedSpot.maxMs / 1000).toFixed(1)}s
            </span>
            <span>{isFishingHere ? 'Line Cast...' : 'Ready'}</span>
          </div>
        </div>

        <div style={{ marginTop: 10 }}>
          {isFishingHere ? (
            <button className="btn btn-red btn-full" onClick={onStopAction}>
              Stop Fishing
            </button>
          ) : (
            <button
              className="btn btn-green btn-full"
              disabled={fishLevel < selectedSpot.levelReq}
              onClick={() => onStartFishing(selectedLoc.id, selectedSpot.id)}
            >
              <Anchor size={14} /> Start Fishing
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
