import { AchievementDef } from '../types/game';
import { getTotalSkillLevel } from './formulas';

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'ach_first_steps', title: 'First Charter', description: 'Complete 25 total skilling or combat actions.',
    rewardGp: 250, icon: 'compass',
    check: (s) => ({ current: s.totalActions, target: 25 })
  },
  {
    id: 'ach_quarry_hand', title: 'Quarry Master', description: 'Reach Mining Level 15.',
    rewardGp: 500, icon: 'pickaxe',
    check: (s) => ({ current: s.skills.mining.level, target: 15 })
  },
  {
    id: 'ach_master_smith', title: 'Sunspire Forgemaster', description: 'Reach Smithing Level 20.',
    rewardGp: 900, icon: 'hammer',
    check: (s) => ({ current: s.skills.smithing.level, target: 20 })
  },
  {
    id: 'ach_harbor_captain', title: 'Reef Captain', description: 'Reach Fishing Level 18.',
    rewardGp: 750, icon: 'anchor',
    check: (s) => ({ current: s.skills.fishing.level, target: 18 })
  },
  {
    id: 'ach_sentinel_bane', title: 'Pass Guardian', description: 'Defeat 15 frontier constructs or outriders.',
    rewardGp: 1100, icon: 'swords',
    check: (s) => ({ current: s.totalKills, target: 15 })
  },
  {
    id: 'ach_navigator', title: 'Astrolabe Scholar', description: 'Reach Cartography Level 15.',
    rewardGp: 1000, icon: 'compass',
    check: (s) => ({ current: s.skills.cartography.level, target: 15 })
  },
  {
    id: 'ach_merchant_prince', title: 'Silk-Road Magnate', description: 'Earn 10,000 total Gold Pieces across your journey.',
    rewardGp: 2000, icon: 'coins',
    check: (s) => ({ current: Math.floor(s.totalGpEarned), target: 10000 })
  },
  {
    id: 'ach_polymath', title: 'Grand Frontier Polymath', description: 'Reach a Total Skill Level of 120 across all disciplines.',
    rewardGp: 3500, icon: 'trophy',
    check: (s) => ({ current: getTotalSkillLevel(s), target: 120 })
  }
];

export const DAILY_REWARD_SCHEDULE = [
  { day: 1, label: '350 GP + 12 Spiced Sardines', gp: 350, itemId: 'roasted_sardine', qty: 12 },
  { day: 2, label: '600 GP + 15 Copper & Tin', gp: 600, itemId: 'bronze_bar', qty: 8 },
  { day: 3, label: '950 GP + 8 Mint Focus Tonics', gp: 950, itemId: 'mint_infusion', qty: 8 },
  { day: 4, label: '1,400 GP + 12 Aromatic Bait', gp: 1400, itemId: 'spice_bait', qty: 12 },
  { day: 5, label: '2,000 GP + 10 Iron Ingots', gp: 2000, itemId: 'iron_bar', qty: 10 },
  { day: 6, label: '3,000 GP + 4 Sun Amber', gp: 3000, itemId: 'amber_gem', qty: 4 },
  { day: 7, label: '5,000 GP + 2 Reef Turquoise', gp: 5000, itemId: 'turquoise_gem', qty: 2 }
];
