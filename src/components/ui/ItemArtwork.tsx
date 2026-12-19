import React from 'react';
import { ITEMS } from '../../data/items';
import {
  Anchor,
  Axe,
  BookOpen,
  Coins,
  Compass,
  Flame,
  FlaskConical,
  Hammer,
  Pickaxe,
  Scissors,
  Swords,
  Target,
  Utensils
} from 'lucide-react';
import { SkillId } from '../../types/game';

export const SkillIconSvg: React.FC<{ skill: SkillId; size?: number; color?: string }> = ({
  skill,
  size = 18,
  color = 'currentColor'
}) => {
  const props = { size, color, strokeWidth: 2.2 };
  switch (skill) {
    case 'combat': return <Swords {...props} />;
    case 'mining': return <Pickaxe {...props} />;
    case 'woodcutting': return <Axe {...props} />;
    case 'fishing': return <Anchor {...props} />;
    case 'smithing': return <Hammer {...props} />;
    case 'fletching': return <Target {...props} />;
    case 'cooking': return <Utensils {...props} />;
    case 'firemaking': return <Flame {...props} />;
    case 'cartography': return <Compass {...props} />;
    case 'expedition': return <BookOpen {...props} />;
    case 'trading': return <Coins {...props} />;
    case 'crafting': return <Scissors {...props} />;
    case 'herbalism': return <FlaskConical {...props} />;
  }
};

// Crisp bespoke dual-tone vector game item artwork (Zero eyes/faces, AAA clarity at every scale)
export const ItemIconSvg: React.FC<{ itemId: string; size?: number }> = ({ itemId, size = 32 }) => {
  const item = ITEMS[itemId];
  const primary = item?.accent ?? '#c9a66b';
  const secondary = item?.secondary ?? '#6e5630';
  const kind = item?.icon ?? 'rock';

  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" className="item-svg-art" aria-hidden="true">
      {kind === 'ore' || kind === 'rock' || kind === 'coal' || kind === 'clay' ? (
        <g>
          <polygon points="8,34 14,15 27,10 39,18 41,34 26,41" fill={secondary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="14,15 27,10 34,22 22,28" fill={primary} opacity="0.92" />
          <polygon points="22,28 34,22 39,33 26,38" fill={primary} opacity="0.65" />
          <polygon points="27,10 39,18 34,22" fill="#ffffff" opacity="0.32" />
          {kind === 'ore' && (
            <>
              <polygon points="19,20 24,14 27,21 22,25" fill="#fff3d1" opacity="0.7" />
              <polygon points="30,26 35,23 36,29 31,31" fill="#fff3d1" opacity="0.55" />
            </>
          )}
        </g>
      ) : kind === 'gem' || kind === 'pearl' ? (
        <g>
          {kind === 'pearl' ? (
            <>
              <circle cx="24" cy="24" r="14" fill={primary} stroke="#1c1917" strokeWidth="2.2" />
              <circle cx="20" cy="19" r="5" fill="#ffffff" opacity="0.65" />
            </>
          ) : (
            <>
              <polygon points="24,6 39,19 33,40 15,40 9,19" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
              <polygon points="24,6 32,20 24,38 16,20" fill="#ffffff" opacity="0.28" />
              <polygon points="24,6 39,19 32,20" fill={secondary} opacity="0.35" />
            </>
          )}
        </g>
      ) : kind === 'bar' ? (
        <g>
          <polygon points="7,31 15,17 37,15 41,26 31,37 9,37" fill={secondary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="15,17 37,15 31,26 10,27" fill={primary} />
          <polygon points="18,19 33,17 29,23 15,24" fill="#ffffff" opacity="0.35" />
        </g>
      ) : kind === 'log' ? (
        <g>
          <rect x="8" y="16" width="28" height="16" rx="5" transform="rotate(-18 22 24)" fill={secondary} stroke="#1c1917" strokeWidth="2.2" />
          <rect x="11" y="18" width="24" height="7" rx="3" transform="rotate(-18 22 24)" fill={primary} />
          <ellipse cx="36" cy="20" rx="5" ry="7.5" transform="rotate(-18 36 20)" fill="#e6cfa3" stroke="#1c1917" strokeWidth="2" />
          <ellipse cx="36" cy="20" rx="2" ry="3.2" transform="rotate(-18 36 20)" fill={secondary} />
        </g>
      ) : kind === 'fish' ? (
        /* Stylized eye-less reef silhouette */
        <g>
          <path d="M13,24 C17,14 31,13 39,24 C31,35 17,34 13,24 Z" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon points="15,24 6,16 8,24 6,32" fill={secondary} stroke="#1c1917" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22,19 Q28,17 33,21" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </g>
      ) : kind === 'food' ? (
        <g>
          <ellipse cx="24" cy="30" rx="17" ry="10" fill={secondary} stroke="#1c1917" strokeWidth="2.2" />
          <ellipse cx="24" cy="27" rx="14" ry="8" fill={primary} />
          <path d="M16,25 Q24,18 32,25" stroke="#fff3d1" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
          <path d="M19,14 Q20,10 18,7 M25,13 Q26,9 24,6 M31,14 Q32,10 30,7" stroke="#e09b2d" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      ) : kind === 'sword' ? (
        <g>
          <path d="M12,36 L20,28 L35,9 C39,14 37,22 28,31 L22,33 L15,39 Z" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="14" y1="26" x2="23" y2="35" stroke="#d9a648" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="11" y1="38" x2="17" y2="32" stroke={secondary} strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : kind === 'bow' ? (
        <g>
          <path d="M15,9 C34,12 36,36 15,39" stroke={primary} strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <path d="M15,9 C34,12 36,36 15,39" stroke="#1c1917" strokeWidth="1.2" fill="none" />
          <line x1="15" y1="10" x2="15" y2="38" stroke="#e8dec8" strokeWidth="1.8" />
          <line x1="12" y1="24" x2="36" y2="24" stroke={secondary} strokeWidth="2.2" />
          <polygon points="39,24 33,20 33,28" fill="#d9a648" />
        </g>
      ) : kind === 'arrow' ? (
        <g>
          <line x1="10" y1="38" x2="36" y2="12" stroke={secondary} strokeWidth="3" strokeLinecap="round" />
          <polygon points="39,9 29,11 37,19" fill={primary} stroke="#1c1917" strokeWidth="1.8" />
          <path d="M10,38 L7,31 M10,38 L17,41" stroke="#ebe2cf" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ) : kind === 'shield' ? (
        <g>
          <circle cx="24" cy="24" r="16" fill={secondary} stroke="#1c1917" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="11.5" fill={primary} />
          <circle cx="24" cy="24" r="4.5" fill="#f5d58c" stroke="#1c1917" strokeWidth="1.6" />
        </g>
      ) : kind === 'helm' ? (
        <g>
          <path d="M12,30 C12,16 17,10 24,10 C31,10 36,16 36,30 L34,37 L14,37 Z" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="17" y="23" width="14" height="3.2" rx="1.5" fill="#1c1917" />
          <polygon points="24,5 27,11 21,11" fill="#d9a648" />
        </g>
      ) : kind === 'chest' || kind === 'cape' ? (
        <g>
          <path d="M13,12 L19,10 L24,14 L29,10 L35,12 L40,22 L34,25 L33,39 L15,39 L14,25 L8,22 Z" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="24" y1="15" x2="24" y2="38" stroke={secondary} strokeWidth="2.4" />
        </g>
      ) : kind === 'vial' ? (
        <g>
          <rect x="20" y="7" width="8" height="6" rx="2" fill="#a87544" stroke="#1c1917" strokeWidth="1.8" />
          <path d="M20,13 L20,19 L11,32 C9,36 12,40 16,40 L32,40 C36,40 39,36 37,32 L28,19 L28,13 Z" fill={secondary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M14,33 L34,33 C36,36 34,38 31,38 L17,38 C14,38 12,36 14,33 Z" fill={primary} />
          <circle cx="21" cy="31" r="2.2" fill="#ffffff" opacity="0.55" />
        </g>
      ) : kind === 'leaf' || kind === 'resin' || kind === 'truffle' ? (
        <g>
          <path d="M11,37 C11,18 24,9 39,9 C39,24 30,37 11,37 Z" fill={primary} stroke="#1c1917" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M11,37 L32,16" stroke={secondary} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      ) : kind === 'compass' ? (
        <g>
          <circle cx="24" cy="24" r="15" fill={secondary} stroke="#1c1917" strokeWidth="2.2" />
          <circle cx="24" cy="24" r="11" fill="#f7eed7" />
          <polygon points="24,13 28,24 24,35 20,24" fill={primary} stroke="#1c1917" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="2.2" fill="#1c1917" />
        </g>
      ) : (
        <g>
          <rect x="11" y="13" width="26" height="24" rx="6" fill={primary} stroke="#1c1917" strokeWidth="2.2" />
          <rect x="16" y="18" width="16" height="10" rx="3" fill={secondary} />
          <circle cx="24" cy="23" r="2.5" fill="#f5d58c" />
        </g>
      )}
    </svg>
  );
};
