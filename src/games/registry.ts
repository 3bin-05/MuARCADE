import type { ComponentType } from 'react';
import { ReflexGame } from './ReflexGame';
import { LanternGame } from './LanternGame';
import type { GameProps } from './types';

export type GameDef = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  controls: string[];
  creator: string;
  Component: ComponentType<GameProps>;
};

export const GAMES: Record<string, GameDef> = {
  reflex: {
    id: 'reflex',
    title: 'Amber Reflex',
    tagline: 'Reaction / timing',
    description:
      'A light sweeps across the cabinet. Stop it inside the gold zone. Five rounds, one steady hand.',
    controls: ['Space or tap Strike', 'Mouse or arrow keys to restart'],
    creator: 'Game Dev LC · μARCADE team',
    Component: ReflexGame,
  },
  lantern: {
    id: 'lantern',
    title: 'Lantern Sequence',
    tagline: 'Pattern / memory',
    description:
      'Four lanterns flash an order. Repeat it. Each round adds one more lantern, up to eight.',
    controls: ['Tap or click a lantern', 'Touch friendly'],
    creator: 'Game Dev LC · μARCADE team',
    Component: LanternGame,
  },
};
