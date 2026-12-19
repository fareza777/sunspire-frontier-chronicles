import React from 'react';
import { ITEMS } from '../../data/items';
import { SkillId } from '../../types/game';

// Real 3D Blender 4.5 LTS PBR Studio-Baked Transparent PNG Icons (160x160 AgX)
export const SkillIconSvg: React.FC<{ skill: SkillId; size?: number; color?: string }> = ({
  skill,
  size = 24
}) => {
  return (
    <img
      src={`./icons/skill_${skill}.png`}
      alt={skill}
      width={size}
      height={size}
      draggable={false}
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.45))',
        flexShrink: 0,
        display: 'block'
      }}
    />
  );
};

export const UiEmblemIcon: React.FC<{ kind: 'bank' | 'shop' | 'quests' | 'trophy'; size?: number }> = ({
  kind,
  size = 22
}) => (
  <img
    src={`./icons/ui_${kind}.png`}
    alt={kind}
    width={size}
    height={size}
    draggable={false}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.42))',
      flexShrink: 0,
      display: 'block'
    }}
  />
);

export const ItemIconSvg: React.FC<{ itemId: string; size?: number }> = ({ itemId, size = 38 }) => {
  const item = ITEMS[itemId];
  return (
    <img
      src={`./icons/item_${itemId}.png`}
      alt={item?.name ?? itemId}
      width={size}
      height={size}
      draggable={false}
      className="item-baked-img"
      style={{
        width: size,
        height: size,
        objectFit: 'contain',
        filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.42))',
        flexShrink: 0,
        display: 'block'
      }}
    />
  );
};
