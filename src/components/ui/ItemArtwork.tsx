import React, { useId } from 'react';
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

// AAA Multi-Layered Painterly Vector Item Art (Gradients, Rim Lighting, Specular Glints, Crisp Ink Outlines — ZERO Eyes/Faces)
export const ItemIconSvg: React.FC<{ itemId: string; size?: number }> = ({ itemId, size = 34 }) => {
  const uid = useId().replace(/:/g, '');
  const item = ITEMS[itemId];
  const primary = item?.accent ?? '#d49a3a';
  const secondary = item?.secondary ?? '#6e4e1c';
  const kind = item?.icon ?? 'rock';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className="item-svg-art"
      style={{ filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.34))', flexShrink: 0 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`g1_${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.48" />
          <stop offset="28%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
        <linearGradient id={`gRock_${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
          <stop offset="0%" stopColor="#6b6870" />
          <stop offset="55%" stopColor="#3f3d44" />
          <stop offset="100%" stopColor="#222026" />
        </linearGradient>
        <radialGradient id={`gGlow_${uid}`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.82" />
          <stop offset="40%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </radialGradient>
      </defs>

      {kind === 'ore' ? (
        /* Multi-crystal sculpted Melvor-2 style Ore Cluster */
        <g>
          <polygon points="9,47 16,24 31,18 49,24 55,44 41,54 20,54" fill={`url(#gRock_${uid})`} stroke="#141218" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="16,24 31,18 37,33 21,39" fill="#57545e" opacity="0.65" />
          {/* Protruding gleaming metallic ore crystal spires */}
          <polygon points="22,28 29,9 38,24 31,34" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="29,9 33,22 25,26" fill="#ffffff" opacity="0.42" />
          <polygon points="36,33 48,14 52,30 43,39" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.4" strokeLinejoin="round" />
          <polygon points="12,37 19,21 26,33 19,43" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.3" strokeLinejoin="round" />
          <polygon points="28,45 36,35 45,44 37,51" fill={primary} stroke="#141218" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="30" cy="15" r="2.2" fill="#fff9db" />
        </g>
      ) : kind === 'rock' || kind === 'coal' || kind === 'clay' ? (
        <g>
          <polygon points="10,46 17,19 34,12 52,22 55,44 38,55 18,53" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="17,19 34,12 41,28 24,35" fill="#ffffff" opacity="0.22" />
          <polygon points="24,35 41,28 52,43 37,52" fill="#000000" opacity="0.24" />
          <path d="M21,26 L32,21 L37,30" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.38" />
        </g>
      ) : kind === 'gem' ? (
        <g>
          <polygon points="32,7 51,23 44,54 20,54 13,23" fill={`url(#gGlow_${uid})`} stroke="#141218" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,7 41,24 32,49 23,24" fill="#ffffff" opacity="0.28" />
          <polygon points="32,7 51,23 41,24" fill="#000000" opacity="0.18" />
          <polygon points="13,23 23,24 20,54" fill="#000000" opacity="0.26" />
          <path d="M25,16 L32,12 L35,19" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
        </g>
      ) : kind === 'pearl' ? (
        <g>
          <path d="M10,39 C12,24 22,18 32,18 C42,18 52,24 54,39 L45,51 L19,51 Z" fill="#5e5248" stroke="#141218" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="34" r="13.5" fill={`url(#gGlow_${uid})`} stroke="#141218" strokeWidth="2.4" />
          <ellipse cx="27" cy="28" rx="4.5" ry="3" transform="rotate(-25 27 28)" fill="#ffffff" opacity="0.82" />
        </g>
      ) : kind === 'bar' ? (
        /* Beveled 3D smelted metallic ingot */
        <g>
          <polygon points="8,41 19,21 48,18 56,34 43,49 12,49" fill={secondary} stroke="#141218" strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="19,21 48,18 41,34 12,37" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="48,18 56,34 43,49 41,34" fill="#000000" opacity="0.32" />
          <polygon points="22,24 44,21 39,31 17,33" fill="#ffffff" opacity="0.32" />
        </g>
      ) : kind === 'log' ? (
        <g>
          <g transform="rotate(-20 32 32)">
            <rect x="9" y="21" width="38" height="22" rx="7" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.8" />
            <path d="M14,27 L36,27 M17,34 L38,34" stroke={secondary} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
            <ellipse cx="47" cy="32" rx="7" ry="11" fill="#ebd5a7" stroke="#141218" strokeWidth="2.6" />
            <ellipse cx="47" cy="32" rx="4" ry="6.5" fill="none" stroke="#9e7844" strokeWidth="1.6" />
            <circle cx="47" cy="32" r="1.8" fill="#6e4b22" />
          </g>
        </g>
      ) : kind === 'fish' ? (
        /* Stylized multi-fin eye-less reef silhouette with metallic sheen */
        <g>
          <polygon points="18,32 6,18 11,32 6,46" fill={secondary} stroke="#141218" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M27,20 L35,10 L40,21" fill={secondary} stroke="#141218" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M15,32 C21,17 41,15 55,32 C41,49 21,47 15,32 Z" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M25,25 Q37,20 47,27" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" opacity="0.62" />
          <path d="M33,24 Q30,32 33,40" stroke={secondary} strokeWidth="2" strokeLinecap="round" opacity="0.55" />
        </g>
      ) : kind === 'food' ? (
        <g>
          <ellipse cx="32" cy="41" rx="23" ry="12" fill="#4f3e2e" stroke="#141218" strokeWidth="2.6" />
          <ellipse cx="32" cy="37" rx="19" ry="10" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.2" />
          <ellipse cx="29" cy="34" rx="10" ry="4" fill="#fff2cc" opacity="0.42" />
          <path d="M22,22 Q24,15 21,10 M32,20 Q34,13 31,8 M42,22 Q44,15 41,10" stroke="#f0b64a" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        </g>
      ) : kind === 'sword' ? (
        /* Curved Silk-Road Shamshir / Kilij Scimitar */
        <g>
          <path d="M15,48 L24,38 C34,27 41,17 48,8 C54,15 51,29 39,40 L29,44 L19,53 Z" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M27,36 C36,27 42,19 46,13" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
          <path d="M16,37 L29,49" stroke="#f0be54" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M16,37 L29,49" stroke="#141218" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="12" y1="53" x2="21" y2="44" stroke="#593a1d" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="11" cy="54" r="3.6" fill="#f0be54" stroke="#141218" strokeWidth="1.8" />
        </g>
      ) : kind === 'bow' ? (
        <g>
          <path d="M20,10 C45,14 47,50 20,54" stroke={`url(#g1_${uid})`} strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M20,10 C45,14 47,50 20,54" stroke="#141218" strokeWidth="1.6" fill="none" />
          <line x1="20" y1="11" x2="20" y2="53" stroke="#f2e6cf" strokeWidth="2" />
          <line x1="14" y1="32" x2="50" y2="32" stroke="#6e4b26" strokeWidth="3" strokeLinecap="round" />
          <polygon points="55,32 45,26 45,38" fill="#f0be54" stroke="#141218" strokeWidth="1.8" strokeLinejoin="round" />
        </g>
      ) : kind === 'arrow' ? (
        <g>
          <line x1="12" y1="52" x2="48" y2="16" stroke="#785430" strokeWidth="3.8" strokeLinecap="round" />
          <polygon points="54,10 38,14 50,26" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M12,52 L8,41 L16,45 Z M12,52 L23,56 L19,48 Z" fill="#f2ead9" stroke="#141218" strokeWidth="1.6" />
        </g>
      ) : kind === 'shield' ? (
        /* Ornate Domed Kalkan Shield */
        <g>
          <circle cx="32" cy="32" r="22" fill={secondary} stroke="#141218" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="16.5" fill={`url(#gGlow_${uid})`} stroke="#f0be54" strokeWidth="2" />
          <circle cx="32" cy="32" r="6" fill="#f7d277" stroke="#141218" strokeWidth="2" />
          <circle cx="30" cy="30" r="2" fill="#ffffff" opacity="0.7" />
        </g>
      ) : kind === 'helm' ? (
        /* Smooth Faceless Domed Visor Helm (Zero eyes/faces) */
        <g>
          <polygon points="32,6 36,15 28,15" fill="#f0be54" stroke="#141218" strokeWidth="2" />
          <path d="M15,41 C15,21 21,14 32,14 C43,14 49,21 49,41 L46,52 L18,52 Z" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <rect x="22" y="31" width="20" height="4" rx="2" fill="#141218" />
          <path d="M23,21 Q32,17 41,21" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
        </g>
      ) : kind === 'chest' || kind === 'cape' ? (
        <g>
          <path d="M17,15 L25,12 L32,18 L39,12 L47,15 L54,29 L46,33 L44,53 L20,53 L18,33 L10,29 Z" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <line x1="32" y1="19" x2="32" y2="52" stroke="#f0be54" strokeWidth="3" />
          <path d="M22,28 L42,28 M23,37 L41,37" stroke="#141218" strokeWidth="1.6" opacity="0.4" />
        </g>
      ) : kind === 'vial' ? (
        <g>
          <rect x="26" y="8" width="12" height="8" rx="2.5" fill="#a87544" stroke="#141218" strokeWidth="2.2" />
          <path d="M26,16 L26,24 L14,42 C11,48 15,54 21,54 L43,54 C49,54 53,48 50,42 L38,24 L38,16 Z" fill="#29323d" stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M17,42 L47,42 C50,47 47,51 42,51 L22,51 C17,51 14,47 17,42 Z" fill={`url(#gGlow_${uid})`} />
          <path d="M23,31 L19,40" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.55" />
        </g>
      ) : kind === 'leaf' || kind === 'resin' || kind === 'truffle' ? (
        <g>
          <path d="M13,50 C13,24 31,11 52,11 C52,33 39,50 13,50 Z" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" strokeLinejoin="round" />
          <path d="M13,50 L43,20" stroke={secondary} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M24,39 L26,29 M33,30 L42,28" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" />
        </g>
      ) : kind === 'compass' ? (
        <g>
          <circle cx="32" cy="32" r="21" fill="#b88224" stroke="#141218" strokeWidth="2.8" />
          <circle cx="32" cy="32" r="15.5" fill="#faf0d7" stroke="#6e4b14" strokeWidth="1.8" />
          <polygon points="32,16 37,32 32,48 27,32" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="3" fill="#141218" />
        </g>
      ) : (
        <g>
          <rect x="13" y="16" width="38" height="34" rx="8" fill={`url(#g1_${uid})`} stroke="#141218" strokeWidth="2.6" />
          <path d="M13,27 L51,27" stroke="#141218" strokeWidth="2.2" />
          <rect x="26" y="23" width="12" height="10" rx="3" fill="#f0be54" stroke="#141218" strokeWidth="2" />
        </g>
      )}
    </svg>
  );
};
