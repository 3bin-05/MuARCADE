export type Machine = {
  id: string;
  /** Lines drawn on the machine marquee. */
  title: string[];
  tagline: string;
  /** -1 = left wall, 1 = right wall. */
  side: -1 | 1;
  z: number;
  accent: string;
  playable: boolean;
};

export const MACHINES: Machine[] = [
  {
    id: 'reflex',
    title: ['AMBER', 'REFLEX'],
    tagline: 'Reaction / timing',
    side: -1,
    z: -7,
    accent: '#E89B2D',
    playable: true,
  },
  {
    id: 'lantern',
    title: ['LANTERN', 'SEQUENCE'],
    tagline: 'Pattern / memory',
    side: 1,
    z: -15,
    accent: '#F0C078',
    playable: true,
  },
  {
    id: 'open-slot',
    title: ['OPEN', 'SLOT'],
    tagline: 'Reserved for the next LC game',
    side: -1,
    z: -23,
    accent: '#9B6B9E',
    playable: false,
  },
];

/** Front of each cabinet, where a visitor can interact with it. */
export const MACHINE_FRONT_X = 2.2;

export const LOUNGE = { x: 0, z: -39.5 };
