export type PlayerState = {
  x: number;
  z: number;
  yaw: number;
  pitch: number;
};

/** Player position survives arcade panels and re-entry within one page load. */
export const player: PlayerState = { x: 0, z: 8.8, yaw: 0, pitch: 0 };

export const MOVE_INPUT = { forward: false, back: false, left: false, right: false };

export const EYE_HEIGHT = 1.62;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** Keep the visitor inside the street, the corridor and the lounge. */
export function clampPosition(x: number, z: number) {
  const nz = clamp(z, -40.6, 11.9);
  let minX: number;
  let maxX: number;

  if (nz > 1.6) {
    minX = -5.2;
    maxX = 5.2;
  } else if (nz > -33.4) {
    minX = -2.3;
    maxX = 2.3;
  } else {
    minX = -4.3;
    maxX = 4.3;
  }

  return { x: clamp(x, minX, maxX), z: nz };
}

export function look(deltaX: number, deltaY: number) {
  player.yaw -= deltaX * 0.0032;
  player.pitch = clamp(player.pitch - deltaY * 0.0028, -1.05, 1.05);
}

/** Pointer lock deltas already track real mouse movement, so they need less gain. */
export function lookMouse(deltaX: number, deltaY: number) {
  player.yaw -= deltaX * 0.0021;
  player.pitch = clamp(player.pitch - deltaY * 0.0019, -1.05, 1.05);
}

export function resetPlayer() {
  player.x = 0;
  player.z = 8.8;
  player.yaw = 0;
  player.pitch = 0;
}
