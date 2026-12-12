import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MACHINES, MACHINE_FRONT_X, LOUNGE } from '../data/machines';
import { EYE_HEIGHT, MOVE_INPUT, clampPosition, player } from './player';

export type Nearby =
  | { kind: 'machine'; id: string; title: string; playable: boolean; accent: string }
  | { kind: 'join' }
  | null;

const INTERACT_RANGE = 2.9;

export function Player({
  onNearChange,
  onSectionChange,
}: {
  onNearChange: (near: Nearby) => void;
  onSectionChange: (section: string) => void;
}) {
  const { camera } = useThree();
  const keys = useRef<Record<string, boolean>>({});
  const lastNear = useRef<string>('');
  const lastSection = useRef<string>('');

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        event.preventDefault();
      }
      keys.current[key] = true;
    };
    const up = (event: KeyboardEvent) => {
      keys.current[event.key.toLowerCase()] = false;
    };
    const blur = () => {
      keys.current = {};
    };

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, []);

  useFrame((_, delta) => {
    const step = 3.3 * Math.min(delta, 0.05);
    const k = keys.current;

    let forward = 0;
    let strafe = 0;
    if (k.w || k.arrowup || MOVE_INPUT.forward) forward += 1;
    if (k.s || k.arrowdown || MOVE_INPUT.back) forward -= 1;
    if (k.d || k.arrowright || MOVE_INPUT.right) strafe += 1;
    if (k.a || k.arrowleft || MOVE_INPUT.left) strafe -= 1;

    if (forward !== 0 || strafe !== 0) {
      const forwardX = -Math.sin(player.yaw);
      const forwardZ = -Math.cos(player.yaw);
      const rightX = Math.cos(player.yaw);
      const rightZ = -Math.sin(player.yaw);
      const next = clampPosition(
        player.x + (forwardX * forward + rightX * strafe) * step,
        player.z + (forwardZ * forward + rightZ * strafe) * step,
      );
      player.x = next.x;
      player.z = next.z;
    }

    // Ease the eye height a little while walking, for a calmer camera.
    camera.position.set(player.x, EYE_HEIGHT, player.z);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');

    let near: Nearby = null;
    let bestDistance = INTERACT_RANGE;

    for (const machine of MACHINES) {
      const distance = Math.hypot(player.x - machine.side * MACHINE_FRONT_X, player.z - machine.z);
      if (distance < bestDistance) {
        bestDistance = distance;
        near = {
          kind: 'machine',
          id: machine.id,
          title: machine.title.join(' '),
          playable: machine.playable,
          accent: machine.accent,
        };
      }
    }

    const loungeDistance = Math.hypot(player.x - LOUNGE.x, player.z - LOUNGE.z);
    if (loungeDistance < 3.4) {
      near = { kind: 'join' };
    }

    const nearKey = near ? (near.kind === 'machine' ? near.id : 'join') : '';
    if (nearKey !== lastNear.current) {
      lastNear.current = nearKey;
      onNearChange(near);
    }

    const section =
      player.z > 1.6 ? 'Street Entrance' : player.z < -33.4 ? 'Learning Circle Lounge' : player.z < -18 ? 'Deeper Arcade' : 'Main Hall';
    if (section !== lastSection.current) {
      lastSection.current = section;
      onSectionChange(section);
    }
  });

  return null;
}
