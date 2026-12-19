import React, { useState } from 'react';
import {
  Check,
  Coins,
  Pin,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tv
} from 'lucide-react';
import { ITEM_LIST, ITEMS } from '../../data/items';
import { SHOP_ITEMS, SKILL_ORDER, SKILLS } from '../../data/skills';
import {
  formatNumber,
  getBankSlotsUsed,
  getShopItemCost,
  getTotalBankValue,
  getTotalSkillLevel
} from '../../engine/formulas';
import { GameState } from '../../types/game';
import { ItemIconSvg, SkillIconSvg, UiEmblemIcon } from '../ui/ItemArtwork';

function getRarityClass(value: number): string {
  if (value >= 1200) return 'rarity-epic';
  if (value >= 280) return 'rarity-rare';
  if (value >= 65) return 'rarity-uncommon';
  return 'rarity-common';
}

// === BANK VAULT SCREEN ===
export const BankScreen: React.FC<{
  state: GameState;
  onSellItem: (itemId: string, qty: number) => void;
  onEquipItem: (itemId: string) => void;
  onTogglePlaceholder: (itemId: string) => void;
  onSelectFood: (itemId: string) => void;
}> = ({ state, onSellItem, onEquipItem, onTogglePlaceholder, onSelectFood }) => {
  const [search, setSearch] = useState('');
  const [tab, setTab] = useState<'all' | 'materials' | 'gear' | 'food' | 'relics'>('all');
  const [sortByValue, setSortByValue] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const bankKeys = Array.from(
    new Set([
      ...Object.keys(state.bank).filter((k) => (state.bank[k] ?? 0) > 0),
      ...Object.keys(state.bankPlaceholders).filter((k) => state.bankPlaceholders[k])
    ])
  ).filter((id) => {
    const it = ITEMS[id];
    if (!it) return false;
    if (search && !it.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (tab === 'materials') return ['ore', 'bar', 'log', 'fish', 'herb', 'botanical', 'component'].includes(it.category);
    if (tab === 'gear') return ['weapon', 'armour', 'ammo', 'tool'].includes(it.category);
    if (tab === 'food') return ['food', 'tonic'].includes(it.category);
    if (tab === 'relics') return ['gem', 'relic'].includes(it.category);
    return true;
  }).sort((a, b) => {
    if (!sortByValue) return (ITEMS[a]?.name ?? a).localeCompare(ITEMS[b]?.name ?? b);
    return ((ITEMS[b]?.value ?? 0) * (state.bank[b] ?? 0)) - ((ITEMS[a]?.value ?? 0) * (state.bank[a] ?? 0));
  });

  const activeId = selectedId && ITEMS[selectedId] ? selectedId : bankKeys[0] ?? null;
  const activeItem = activeId ? ITEMS[activeId] : null;
  const activeQty = activeId ? state.bank[activeId] ?? 0 : 0;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 290px', gap: 12, height: '100%', alignItems: 'start' }}>
      <div className="m-panel" style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {(['all', 'materials', 'gear', 'food', 'relics'] as const).map((t) => (
              <button
                key={t}
                className={`filter-pill ${tab === t ? 'active' : ''}`}
                onClick={() => setTab(t)}
                style={{ textTransform: 'capitalize' }}
              >
                {t}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="btn btn-neutral btn-sm" onClick={() => setSortByValue((v) => !v)}>
              Sort: {sortByValue ? 'Value' : 'A–Z'}
            </button>
            <span className="telemetry-chip gold">
              <Coins size={13} /> Vault: {formatNumber(getTotalBankValue(state.bank))} GP
            </span>
            <span className="telemetry-chip">
              {getBankSlotsUsed(state.bank, state.bankPlaceholders)} / {state.bankMaxSlots}
            </span>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: 9, color: 'var(--text-muted)' }} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bank items..."
            style={{
              width: '100%',
              padding: '7px 10px 7px 30px',
              borderRadius: 7,
              border: '1px solid var(--border-subtle)',
              background: 'var(--bg-card)',
              color: 'var(--text-primary)',
              fontSize: 12
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(88px, 1fr))', gap: 9 }}>
          {bankKeys.map((id) => {
            const qty = state.bank[id] ?? 0;
            const isSel = id === activeId;
            const rarity = getRarityClass(ITEMS[id]?.value ?? 0);
            return (
              <button
                key={id}
                className={`m-card ${isSel ? 'active-gold' : rarity}`}
                style={{
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  opacity: qty > 0 ? 1 : 0.45,
                  cursor: 'pointer'
                }}
                onClick={() => setSelectedId(id)}
                title={`${ITEMS[id]?.name} (${ITEMS[id]?.value} GP)`}
              >
                <ItemIconSvg itemId={id} size={44} />
                <span className="font-mono" style={{ fontSize: 12, fontWeight: 800 }}>
                  {formatNumber(qty)}
                </span>
              </button>
            );
          })}
          {bankKeys.length === 0 && (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: 28, color: 'var(--text-muted)', fontSize: 12 }}>
              No matching items in vault. Gather resources or craft gear to fill your Bank!
            </div>
          )}
        </div>
      </div>

      {/* Right Selected Item Inspector */}
      <div className="m-panel" style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ textAlign: 'center' }}><span className="m-pill-header">Item Inspector</span></div>
        {activeItem ? (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <ItemIconSvg itemId={activeItem.id} size={48} />
              <div>
                <div style={{ fontWeight: 800, fontSize: 14 }}>{activeItem.name}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'capitalize' }}>
                  {activeItem.category} • {activeItem.value} GP each
                </div>
              </div>
            </div>
            <p className="narrative-text" style={{ fontSize: 12, margin: 0, color: 'var(--text-secondary)' }}>
              {activeItem.description}
            </p>
            <div className="telemetry-chip gold" style={{ justifyContent: 'space-between' }}>
              <span>Stack Value ({activeQty.toLocaleString()})</span>
              <strong>{formatNumber(activeItem.value * activeQty)} GP</strong>
            </div>

            {activeItem.equipSlot && activeQty > 0 && (
              <button className="btn btn-green btn-full" onClick={() => onEquipItem(activeItem.id)}>
                Equip ({activeItem.equipSlot})
              </button>
            )}

            {activeItem.healAmount && activeQty > 0 && (
              <button className="btn btn-green btn-full" onClick={() => onSelectFood(activeItem.id)}>
                Set as Active Food (+{activeItem.healAmount} HP)
              </button>
            )}

            <button
              className="btn btn-neutral btn-sm btn-full"
              onClick={() => onTogglePlaceholder(activeItem.id)}
            >
              <Pin size={12} /> {state.bankPlaceholders[activeItem.id] ? 'Remove Placeholder' : 'Pin Placeholder Slot'}
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
              <button className="btn btn-red btn-sm" disabled={activeQty < 1} onClick={() => onSellItem(activeItem.id, 1)}>
                Sell 1
              </button>
              <button className="btn btn-red btn-sm" disabled={activeQty < 2} onClick={() => onSellItem(activeItem.id, Math.floor(activeQty / 2))}>
                Sell ½
              </button>
              <button className="btn btn-red btn-sm" disabled={activeQty < 1} onClick={() => onSellItem(activeItem.id, activeQty)}>
                Sell All
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 12, padding: 20 }}>
            Select any item to inspect, equip, or sell.
          </div>
        )}
      </div>
    </div>
  );
};

// === SHOP & UPGRADES SCREEN ===
export const ShopScreen: React.FC<{
  state: GameState;
  onBuyShopItem: (id: string) => void;
  onTriggerRewardedBoost: () => void;
  onTriggerRemoveAds: () => void;
}> = ({ state, onBuyShopItem, onTriggerRewardedBoost, onTriggerRemoveAds }) => {
  const [catFilter, setCatFilter] = useState<'all' | 'bank' | 'tools' | 'upgrades' | 'supplies'>('all');
  const boostActive = state.boostExpiresAt > Date.now();
  const getShopIconSrc = (icon: string): string => {
    switch (icon) {
      case 'vault': return './icons/ui_bank.png';
      case 'pickaxe': return './icons/skill_mining.png';
      case 'axe': return './icons/skill_woodcutting.png';
      case 'anchor': return './icons/skill_fishing.png';
      case 'shield': return './icons/item_damascus_shield.png';
      case 'book': return './icons/ui_quests.png';
      case 'hammer': return './icons/skill_smithing.png';
      case 'food': return './icons/item_roasted_sardine.png';
      default: return './icons/ui_shop.png';
    }
  };
  const visibleShopItems = SHOP_ITEMS.filter((item) => catFilter === 'all' || item.category === catFilter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="m-panel ornate-panel" style={{ padding: '14px 18px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="./icons/ui_shop.png" alt="Shop" width={46} height={46} style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.4))' }} />
          <div>
            <div className="font-display" style={{ fontSize: 20, fontWeight: 700 }}>Sunspire Guild Outfitter</div>
            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', marginTop: 2 }}>
              Invest hard-earned Gold Pieces into progressive Vault slots, Masterwork Tools, Auto-Eat Tiers, and Sanctum Charters.
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <span className="telemetry-chip gold" style={{ fontSize: 14, padding: '6px 14px' }}>
            <Coins size={15} /> {state.gp.toLocaleString()} GP
          </span>
          <button className="btn btn-green" onClick={onTriggerRewardedBoost}>
            <Tv size={14} /> {boostActive ? 'Extend +20% XP Boost' : 'Rewarded Boost (+20% XP)'}
          </button>
          <button
            className={`btn ${state.adsRemoved ? 'btn-neutral' : 'btn-gold'}`}
            disabled={state.adsRemoved}
            onClick={onTriggerRemoveAds}
          >
            <ShieldCheck size={14} /> {state.adsRemoved ? 'Ads Removed ✓' : 'Remove Ads ($4.99)'}
          </button>
        </div>
      </div>

      <div className="filter-bar" style={{ marginBottom: 0 }}>
        {(['all', 'bank', 'tools', 'upgrades', 'supplies'] as const).map((cat) => (
          <button
            key={cat}
            className={`filter-pill ${catFilter === cat ? 'active' : ''}`}
            onClick={() => setCatFilter(cat)}
            style={{ textTransform: 'capitalize' }}
          >
            {cat === 'all' ? `All Outfitter Goods (${SHOP_ITEMS.length})` : cat}
          </button>
        ))}
      </div>

      <div className="mining-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(265px, 1fr))', gap: 12 }}>
        {visibleShopItems.map((item) => {
          const owned = state.shopPurchases[item.id] ?? 0;
          const maxed = owned >= item.maxPurchases;
          const cost = getShopItemCost(item.id, item.costGp, owned);
          const canAfford = state.gp >= cost && !maxed;
          return (
            <div key={item.id} className="m-card ornate-panel" style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="telemetry-chip" style={{ textTransform: 'uppercase' }}>{item.category}</span>
                <span className="telemetry-chip positive">{item.effectText}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 54, height: 54, borderRadius: 12, background: 'var(--bg-inset-deep)', border: '1.5px solid var(--border-strong)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <img src={getShopIconSrc(item.icon)} alt={item.name} width={44} height={44} style={{ objectFit: 'contain' }} />
                </div>
                <div style={{ fontWeight: 800, fontSize: 15.5, lineHeight: 1.25 }}>{item.name}</div>
              </div>
              <p className="narrative-text" style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0, flex: 1 }}>
                {item.description}
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                <span>Owned: <strong>{owned} / {item.maxPurchases}</strong></span>
                <strong style={{ color: 'var(--accent-gold)', fontSize: 13.5 }}>{cost.toLocaleString()} GP</strong>
              </div>
              <button
                className={`btn btn-full ${maxed ? 'btn-neutral' : 'btn-green'}`}
                disabled={!canAfford}
                onClick={() => onBuyShopItem(item.id)}
              >
                {maxed ? <><Check size={14} /> Maxed</> : <><ShoppingBag size={14} /> Purchase ({cost.toLocaleString()} GP)</>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// === COMPLETION LOG SCREEN ===
export const CompletionScreen: React.FC<{ state: GameState }> = ({ state }) => {
  const discoveredCount = Object.keys(state.discoveredItems).length;
  const totalItems = ITEM_LIST.length;
  const totalLv = getTotalSkillLevel(state);
  const maxLv = SKILL_ORDER.length * 99;
  const pct = Math.round(((discoveredCount / totalItems) * 0.5 + (totalLv / maxLv) * 0.5) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div className="m-panel" style={{ padding: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
        <div className="m-card">
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Overall Completion</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-teal)' }}>{pct}%</div>
        </div>
        <div className="m-card">
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Skill Level</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{totalLv} / {maxLv}</div>
        </div>
        <div className="m-card">
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Items Discovered</div>
          <div style={{ fontSize: 22, fontWeight: 800, color: 'var(--accent-gold)' }}>{discoveredCount} / {totalItems}</div>
        </div>
        <div className="m-card">
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Total Actions / Kills</div>
          <div style={{ fontSize: 22, fontWeight: 800 }}>{state.totalActions.toLocaleString()} / {state.totalKills}</div>
        </div>
      </div>

      <div className="m-panel" style={{ padding: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <Sparkles size={15} color="var(--accent-gold)" />
          <strong style={{ fontSize: 14 }}>Sunspire Item Collection Log</strong>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(115px, 1fr))', gap: 8 }}>
          {ITEM_LIST.map((it) => {
            const found = Boolean(state.discoveredItems[it.id]);
            return (
              <div
                key={it.id}
                className="m-card"
                style={{
                  padding: 8,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 4,
                  opacity: found ? 1 : 0.35,
                  textAlign: 'center'
                }}
              >
                <ItemIconSvg itemId={it.id} size={32} />
                <div style={{ fontSize: 10.5, fontWeight: 700, lineHeight: 1.2 }}>{it.name}</div>
                {found && <span style={{ fontSize: 9.5, color: 'var(--cta-green)', fontWeight: 800 }}>Discovered ✓</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="m-panel ornate-panel" style={{ padding: 15 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <UiEmblemIcon kind="trophy" size={24} />
          <strong className="font-display" style={{ fontSize: 16 }}>Skill Levels Overview</strong>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: 9, marginTop: 10 }}>
          {SKILL_ORDER.map((id) => (
            <div key={id} className="m-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 13 }}>
                <SkillIconSvg skill={id} size={24} />
                {SKILLS[id].name}
              </span>
              <span className="font-mono" style={{ fontWeight: 800, fontSize: 13, color: SKILLS[id].ringColor }}>
                {state.skills[id].level} / 99
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
