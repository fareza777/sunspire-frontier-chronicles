import { AchievementDef } from '../types/game';
import { getTotalSkillLevel } from './formulas';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_first_steps', title: 'First Charter', description: 'Complete 25 total skilling or combat actions.',
    rewardGp: 150, icon: 'compass',
    check: (s) => ({ current: s.totalActions, target: 25 })
  },
  {
    id: 'ach_quarry_hand', title: 'Quarry Master', description: 'Reach Mining Level 15.',
    rewardGp: 350, icon: 'pickaxe',
    check: (s) => ({ current: s.skills.mining.level, target: 15 })
  },
  {
    id: 'ach_master_smith', title: 'Sunspire Forgemaster', description: 'Reach Smithing Level 20.',
    rewardGp: 650, icon: 'hammer',
    check: (s) => ({ current: s.skills.smithing.level, target: 20 })
  },
  {
    id: 'ach_harbor_captain', title: 'Reef Captain', description: 'Reach Fishing Level 18.',
    rewardGp: 500, icon: 'anchor',
    check: (s) => ({ current: s.skills.fishing.level, target: 18 })
  },
  {
    id: 'ach_sentinel_bane', title: 'Pass Guardian', description: 'Defeat 20 frontier constructs or outriders.',
    rewardGp: 750, icon: 'swords',
    check: (s) => ({ current: s.totalKills, target: 20 })
  },
  {
    id: 'ach_warden_slayer', title: 'Warden Breaker', description: 'Defeat Dune-Hammer Warden (Sandstone Pass Boss) 3 times.',
    rewardGp: 1500, icon: 'swords',
    check: (s) => ({ current: s.metrics['kill:boss_dune_warden'] ?? 0, target: 3 })
  },
  {
    id: 'ach_navigator', title: 'Astrolabe Scholar', description: 'Reach Cartography Level 15.',
    rewardGp: 700, icon: 'compass',
    check: (s) => ({ current: s.skills.cartography.level, target: 15 })
  },
  {
    id: 'ach_merchant_prince', title: 'Silk-Road Magnate', description: 'Earn 25,000 total Gold Pieces across your journey.',
    rewardGp: 2500, icon: 'coins',
    check: (s) => ({ current: Math.floor(s.totalGpEarned), target: 25000 })
  },
  {
    id: 'ach_polymath', title: 'Grand Frontier Polymath', description: 'Reach a Total Skill Level of 200 across all disciplines.',
    rewardGp: 5000, icon: 'trophy',
    check: (s) => ({ current: getTotalSkillLevel(s), target: 200 })
  },
  {
    id: 'ach_colossus_victor', title: 'Sunspire Prime Conqueror', description: 'Defeat the Level 99 Final Boss: Sunspire Prime Colossus.',
    rewardGp: 25000, icon: 'trophy',
    check: (s) => ({ current: s.metrics['kill:sun_colossus'] ?? 0, target: 1 })
  }
];

export const DAILY_REWARD_SCHEDULE = [
  { day: 1, label: '180 GP + 10 Spiced Sardines', gp: 180, itemId: 'roasted_sardine', qty: 10 },
  { day: 2, label: '320 GP + 6 Bronze Ingots', gp: 320, itemId: 'bronze_bar', qty: 6 },
  { day: 3, label: '520 GP + 6 Mint Focus Tonics', gp: 520, itemId: 'mint_infusion', qty: 6 },
  { day: 4, label: '800 GP + 10 Aromatic Bait', gp: 800, itemId: 'spice_bait', qty: 10 },
  { day: 5, label: '1,200 GP + 8 Iron Ingots', gp: 1200, itemId: 'iron_bar', qty: 8 },
  { day: 6, label: '1,800 GP + 3 Sun Amber', gp: 1800, itemId: 'amber_gem', qty: 3 },
  { day: 7, label: '2,800 GP + 2 Reef Turquoise', gp: 2800, itemId: 'turquoise_gem', qty: 2 }
];
