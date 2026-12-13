import { useMemo } from 'react';
import {
  bambooFenceTexture,
  bannerTexture,
  lanternTexture,
  norenTexture,
  scrollTexture,
  shojiTexture,
  tatamiTexture,
  vendingTexture,
  woodTexture,
} from './textures';

const AMBER = '#E89B2D';
const HONEY = '#F0C078';
const DARK_WOOD = '#241a12';

/** Hanging paper lantern (chochin) with a dark cord and warm glow. */
export function Chochin({
  position,
  scale = 1,
  light = false,
}: {
  position: [number, number, number];
  scale?: number;
  light?: boolean;
}) {
  const paper = useMemo(() => lanternTexture(), []);

  return (
    <group position={position} scale={scale}>
      {/* Cord to the ceiling */}
      <mesh position={[0, 0.72, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.7, 5]} />
        <meshStandardMaterial color="#12100e" roughness={0.9} />
      </mesh>
      {/* Paper body */}
      <mesh scale={[1, 1.28, 1]}>
        <sphereGeometry args={[0.19, 18, 14]} />
        <meshStandardMaterial
          map={paper}
          emissive={HONEY}
          emissiveMap={paper}
          emissiveIntensity={1.05}
          roughness={0.85}
          toneMapped={false}
        />
      </mesh>
      {/* Wooden caps */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.05, 12]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.05, 12]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      {light && <pointLight position={[0, -0.1, 0]} intensity={3.5} distance={4.5} color={HONEY} decay={2} />}
    </group>
  );
}

/** Paper screen set into the wall, softly lit from behind. */
export function ShojiPanel({
  position,
  rotationY,
  width = 1.7,
  height = 1.15,
  glow = 0.3,
}: {
  position: [number, number, number];
  rotationY: number;
  width?: number;
  height?: number;
  glow?: number;
}) {
  const paper = useMemo(() => shojiTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Dark wooden frame */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[width + 0.1, height + 0.1, 0.05]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.75} />
      </mesh>
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial
          map={paper}
          emissive={HONEY}
          emissiveMap={paper}
          emissiveIntensity={glow}
          roughness={0.9}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/** Indigo curtain split into three strips above a doorway. */
export function Noren({ position }: { position: [number, number, number] }) {
  const cloth = useMemo(() => norenTexture(), []);

  const strips = useMemo(
    () =>
      [0, 1, 2].map((index) => {
        const texture = cloth.clone();
        texture.needsUpdate = true;
        texture.repeat.set(1 / 3, 1);
        texture.offset.set(index / 3, 0);
        return texture;
      }),
    [cloth],
  );

  return (
    <group position={position}>
      <mesh position={[0, 0.58, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.022, 0.022, 2.1, 8]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      {strips.map((texture, index) => (
        <mesh key={index} position={[-0.62 + index * 0.62, -0.02, index % 2 ? 0.012 : 0]}>
          <planeGeometry args={[0.6, 1.05]} />
          <meshStandardMaterial map={texture} roughness={0.95} side={2} />
        </mesh>
      ))}
    </group>
  );
}

/** Cloth banner hanging from a wall bracket. */
export function Banner({
  position,
  rotationY = 0,
  scale = 1,
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}) {
  const cloth = useMemo(() => bannerTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.86, 0]}>
        <boxGeometry args={[0.72, 0.05, 0.05]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.2, 0.01]}>
        <planeGeometry args={[0.52, 1.32]} />
        <meshStandardMaterial map={cloth} roughness={0.95} side={2} />
      </mesh>
    </group>
  );
}

/** Drinks machine: the small glowing landmark of a Japanese street at night. */
export function VendingMachine({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  const face = useMemo(() => vendingTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[0.82, 1.9, 0.78]} />
        <meshStandardMaterial color="#18181f" roughness={0.5} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.88, 0.18, 0.84]} />
        <meshStandardMaterial color="#0b0b0f" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.98, 0.4]}>
        <planeGeometry args={[0.62, 1.24]} />
        <meshStandardMaterial map={face} emissive="#F5EDE0" emissiveMap={face} emissiveIntensity={0.75} toneMapped={false} />
      </mesh>
      {/* Amber side panel */}
      <mesh position={[0.42, 0.98, 0.1]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.3, 1.2]} />
        <meshStandardMaterial color="#7a4a18" emissive={AMBER} emissiveIntensity={0.14} />
      </mesh>
      <pointLight position={[0, 1.3, 0.9]} intensity={6} distance={5} color="#F5EDE0" decay={2} />
    </group>
  );
}

/** Potted bamboo, used to soften the corridor corners. */
export function BambooPlant({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const canes: Array<[number, number, number, number]> = [
    [-0.12, 0.9, 0.05, 0.06],
    [0.08, 1.15, -0.06, 0.05],
    [0.02, 0.75, 0.1, 0.045],
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.24, 0.19, 0.48, 14]} />
        <meshStandardMaterial color="#2a2622" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.49, 0]}>
        <cylinderGeometry args={[0.21, 0.21, 0.04, 14]} />
        <meshStandardMaterial color="#0f0f12" roughness={0.95} />
      </mesh>
      {canes.map(([x, height, z, radius], index) => (
        <group key={index} position={[x, 0.4, z]}>
          <mesh position={[0, height / 2, 0]}>
            <cylinderGeometry args={[radius, radius, height, 7]} />
            <meshStandardMaterial color={index % 2 ? '#5d6244' : '#4b5038'} roughness={0.8} />
          </mesh>
          {[0.35, 0.62, 0.86].map((t, leaf) => (
            <mesh
              key={leaf}
              position={[((leaf % 2) * 2 - 1) * 0.16, height * t, ((leaf + index) % 2) * 0.1 - 0.05]}
              rotation={[0.5, (index + leaf) * 1.2, 0.4]}
              scale={[0.22, 0.03, 0.07]}
            >
              <icosahedronGeometry args={[1, 0]} />
              <meshStandardMaterial color={leaf % 2 ? '#6b7350' : '#565e40'} roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/** Wooden bench with a sakura cushion. */
export function Bench({
  position,
  rotationY = 0,
  width = 1.5,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[width, 0.1, 0.58]} />
        <meshStandardMaterial color="#2f241a" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[width - 0.14, 0.07, 0.48]} />
        <meshStandardMaterial color="#9c7166" roughness={0.95} />
      </mesh>
      {[-1, 1].map((side) => (
        <mesh key={side} position={[(side * (width - 0.24)) / 2, 0.21, 0]}>
          <boxGeometry args={[0.1, 0.42, 0.5]} />
          <meshStandardMaterial color="#1e1610" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[width - 0.3, 0.05, 0.3]} />
        <meshStandardMaterial color="#1e1610" roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Low lacquer table with a tea set, for the lounge. */
export function LowTable({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]}>
        <boxGeometry args={[1.3, 0.08, 0.8]} />
        <meshStandardMaterial color="#2b1c14" roughness={0.35} metalness={0.25} />
      </mesh>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.16, 0.02, 0.66]} />
        <meshStandardMaterial color="#7a5222" emissive={AMBER} emissiveIntensity={0.07} />
      </mesh>
      {[
        [-0.5, -0.28],
        [0.5, -0.28],
        [-0.5, 0.28],
        [0.5, 0.28],
      ].map(([x, z], index) => (
        <mesh key={index} position={[x, 0.17, z]}>
          <boxGeometry args={[0.07, 0.34, 0.07]} />
          <meshStandardMaterial color="#1d130d" roughness={0.7} />
        </mesh>
      ))}
      {[-0.3, 0.3].map((x) => (
        <group key={x} position={[x, 0.43, 0.05]}>
          <mesh>
            <cylinderGeometry args={[0.055, 0.045, 0.07, 12]} />
            <meshStandardMaterial color="#e8dcc8" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.035, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.005, 12]} />
            <meshStandardMaterial color="#5c7a4a" roughness={0.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** A woven mat with a dark border. */
export function Tatami({
  position,
  rotationY = 0,
  width = 1.7,
  depth = 0.85,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  depth?: number;
}) {
  const weave = useMemo(() => tatamiTexture(), []);

  const map = useMemo(() => {
    const texture = weave.clone();
    texture.needsUpdate = true;
    texture.repeat.set(width / 1.7, depth / 0.85);
    return texture;
  }, [weave, width, depth]);

  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, rotationY]}>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial map={map} roughness={0.95} />
    </mesh>
  );
}

/** Small round wooden stool, left out for the players. */
export function Stool({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.21, 0.19, 0.06, 14]} />
        <meshStandardMaterial color="#3a2a1c" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.46, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.03, 14]} />
        <meshStandardMaterial color="#8f6a5e" roughness={0.95} />
      </mesh>
      {[0, 1, 2].map((index) => {
        const angle = (index / 3) * Math.PI * 2 + 0.4;
        return (
          <mesh key={index} position={[Math.cos(angle) * 0.13, 0.2, Math.sin(angle) * 0.13]} rotation={[Math.sin(angle) * 0.06, 0, -Math.cos(angle) * 0.06]}>
            <cylinderGeometry args={[0.022, 0.026, 0.4, 6]} />
            <meshStandardMaterial color="#1e1610" roughness={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Sakura cushion for sitting on the floor. */
export function Zabuton({
  position,
  color = '#3f4a5c',
  rotationY = 0,
}: {
  position: [number, number, number];
  color?: string;
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.045, 0]}>
        <boxGeometry args={[0.56, 0.09, 0.56]} />
        <meshStandardMaterial color={color} roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.092, 0]}>
        <boxGeometry args={[0.44, 0.012, 0.44]} />
        <meshStandardMaterial color="#8c5a4c" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.098, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.014, 8]} />
        <meshStandardMaterial color={HONEY} roughness={0.8} />
      </mesh>
    </group>
  );
}

/** Wooden deck for the resting corner of the entrance court. */
export function WoodenDeck({
  position,
  width = 2.2,
  depth = 2.6,
}: {
  position: [number, number, number];
  width?: number;
  depth?: number;
}) {
  const planks = useMemo(() => woodTexture(), []);

  const map = useMemo(() => {
    const texture = planks.clone();
    texture.needsUpdate = true;
    texture.repeat.set(width / 1.4, depth / 1.4);
    return texture;
  }, [planks, width, depth]);

  return (
    <group position={position}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[width, 0.3, depth]} />
        <meshStandardMaterial map={map} roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <boxGeometry args={[width + 0.06, 0.04, depth + 0.06]} />
        <meshStandardMaterial color="#3a2a1e" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.12, depth / 2]}>
        <boxGeometry args={[width, 0.06, 0.04]} />
        <meshStandardMaterial color="#6b4a20" emissive={AMBER} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}

/** Stone lantern (toro) with a warm light box and a stone cap. */
export function StoneLantern({
  position,
  light = false,
  scale = 1,
}: {
  position: [number, number, number];
  light?: boolean;
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.09, 0]}>
        <cylinderGeometry args={[0.3, 0.36, 0.18, 8]} />
        <meshStandardMaterial color="#33343a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.56, 0]}>
        <cylinderGeometry args={[0.1, 0.13, 0.8, 8]} />
        <meshStandardMaterial color="#3a3b42" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.02, 0]}>
        <cylinderGeometry args={[0.28, 0.24, 0.12, 8]} />
        <meshStandardMaterial color="#3a3b42" roughness={0.85} />
      </mesh>
      <mesh position={[0, 1.28, 0]}>
        <boxGeometry args={[0.38, 0.34, 0.38]} />
        <meshStandardMaterial color="#4a4234" emissive={HONEY} emissiveIntensity={1.15} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.56, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.44, 0.26, 4]} />
        <meshStandardMaterial color="#2e2f35" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.74, 0]}>
        <sphereGeometry args={[0.07, 8, 8]} />
        <meshStandardMaterial color="#3a3b42" roughness={0.8} />
      </mesh>
      {light && <pointLight position={[0, 1.32, 0]} intensity={4.5} distance={5.5} color={HONEY} decay={2} />}
    </group>
  );
}

/** Wooden post with an arm and a hanging lantern, for the court path. */
export function PostLantern({
  position,
  rotationY = 0,
  light = false,
}: {
  position: [number, number, number];
  rotationY?: number;
  light?: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 2.5, 8]} />
        <meshStandardMaterial color="#2a2019" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.42, 0.25]}>
        <boxGeometry args={[0.09, 0.09, 0.6]} />
        <meshStandardMaterial color="#2a2019" roughness={0.8} />
      </mesh>
      <Chochin position={[0, 2.12, 0.48]} scale={0.95} light={light} />
    </group>
  );
}

/** Torii gate in dark timber with amber trim. */
export function Torii({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {[-1.8, 1.8].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.26, 0.3, 0.24, 10]} />
            <meshStandardMaterial color="#2e2f35" roughness={0.85} />
          </mesh>
          <mesh position={[0, 2, 0]}>
            <cylinderGeometry args={[0.16, 0.21, 3.8, 12]} />
            <meshStandardMaterial color="#2b1f18" roughness={0.7} />
          </mesh>
        </group>
      ))}

      {/* Top lintels */}
      <mesh position={[0, 4.06, 0]}>
        <boxGeometry args={[4.7, 0.24, 0.44]} />
        <meshStandardMaterial color="#241a14" roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.82, 0]}>
        <boxGeometry args={[4.15, 0.14, 0.32]} />
        <meshStandardMaterial color="#2b1f18" roughness={0.7} />
      </mesh>
      {/* Tie beam */}
      <mesh position={[0, 2.78, 0]}>
        <boxGeometry args={[4, 0.16, 0.26]} />
        <meshStandardMaterial color="#2b1f18" roughness={0.7} />
      </mesh>
      <mesh position={[0, 2.78, 0.14]}>
        <boxGeometry args={[4, 0.05, 0.02]} />
        <meshStandardMaterial color="#6b4a20" emissive={AMBER} emissiveIntensity={0.22} />
      </mesh>
      {/* Center strut */}
      <mesh position={[0, 3.3, 0]}>
        <boxGeometry args={[0.24, 0.9, 0.22]} />
        <meshStandardMaterial color="#2b1f18" roughness={0.7} />
      </mesh>

      <Chochin position={[0, 3.24, 0.12]} scale={0.72} light />
    </group>
  );
}

/** Stone water basin with a bamboo spout, a quiet corner of the court. */
export function StoneBasin({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.26, 0]}>
        <cylinderGeometry args={[0.34, 0.38, 0.52, 12]} />
        <meshStandardMaterial color="#33343a" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.525, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 0.02, 12]} />
        <meshStandardMaterial color="#1b2a2e" roughness={0.15} metalness={0.45} />
      </mesh>
      <mesh position={[0, 0.7, -0.28]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.6, 8]} />
        <meshStandardMaterial color="#5d6244" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.75, -0.13]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.028, 0.028, 0.34, 8]} />
        <meshStandardMaterial color="#5d6244" roughness={0.8} />
      </mesh>
      <mesh position={[0.22, 0.55, 0.06]} rotation={[0, 0.4, 0]}>
        <boxGeometry args={[0.16, 0.03, 0.06]} />
        <meshStandardMaterial color="#8f6a5e" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** See-through bamboo fence that closes the court on both sides. */
export function BambooFence({
  position,
  rotationY = 0,
  length = 10.6,
  height = 1.6,
}: {
  position: [number, number, number];
  rotationY?: number;
  length?: number;
  height?: number;
}) {
  const fence = useMemo(() => bambooFenceTexture(), []);

  const map = useMemo(() => {
    const texture = fence.clone();
    texture.needsUpdate = true;
    texture.repeat.set(length / 1.7, 1);
    return texture;
  }, [fence, length]);

  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[length, height]} />
      <meshStandardMaterial map={map} transparent alphaTest={0.25} roughness={0.92} side={2} />
    </mesh>
  );
}

/** Paper scroll with dark rods, hung on the wall. */
export function HangingScroll({
  position,
  rotationY = 0,
  width = 0.62,
  height = 1.7,
}: {
  position: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
}) {
  const paper = useMemo(() => scrollTexture(), []);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, height / 2 + 0.03, 0]}>
        <boxGeometry args={[width + 0.2, 0.05, 0.05]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.03, 0]}>
        <boxGeometry args={[width + 0.2, 0.05, 0.05]} />
        <meshStandardMaterial color={DARK_WOOD} roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0.015]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial map={paper} roughness={0.95} side={2} />
      </mesh>
    </group>
  );
}

/** Small flower arrangement in a dark vase. */
export function Ikebana({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const branches: Array<[number, number, number]> = [
    [-0.14, 0.5, 0.24],
    [0.1, 0.62, -0.2],
    [0.0, 0.44, 0.08],
  ];

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.1, 0.07, 0.22, 12]} />
        <meshStandardMaterial color="#2c3438" roughness={0.4} />
      </mesh>
      {branches.map(([x, length, tilt], index) => (
        <group key={index} position={[0, 0.2, 0]} rotation={[tilt * 0.5, 0, x * 2]}>
          <mesh position={[0, length / 2, 0]}>
            <cylinderGeometry args={[0.008, 0.012, length, 5]} />
            <meshStandardMaterial color="#4b5038" roughness={0.85} />
          </mesh>
          {[0, 1].map((blossom) => (
            <mesh key={blossom} position={[x * 0.6, length - blossom * 0.12, 0]}> 
              <icosahedronGeometry args={[0.055, 0]} />
              <meshStandardMaterial color={blossom ? '#E8B4A0' : '#d99c8c'} roughness={0.85} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/** Low wooden chair with a slatted back, for the entrance seating. */
export function WoodenChair({
  position,
  rotationY = 0,
  cushion = '#6b5a50',
}: {
  position: [number, number, number];
  rotationY?: number;
  cushion?: string;
}) {
  const seat = 0.44;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Seat frame */}
      <mesh position={[0, seat, 0]}>
        <boxGeometry args={[0.48, 0.07, 0.46]} />
        <meshStandardMaterial color="#4a3424" roughness={0.68} />
      </mesh>
      {/* Thin cushion */}
      <mesh position={[0, seat + 0.055, 0]}>
        <boxGeometry args={[0.4, 0.035, 0.38]} />
        <meshStandardMaterial color={cushion} roughness={0.95} />
      </mesh>
      {/* Legs */}
      {[
        [-0.18, -0.17],
        [0.18, -0.17],
        [-0.18, 0.17],
        [0.18, 0.17],
      ].map(([x, z], index) => (
        <mesh key={`leg-${index}`} position={[x, seat / 2 - 0.02, z]}>
          <boxGeometry args={[0.05, seat - 0.04, 0.05]} />
          <meshStandardMaterial color="#241a12" roughness={0.8} />
        </mesh>
      ))}
      {/* Front and side stretchers */}
      <mesh position={[0, 0.16, 0.17]}>
        <boxGeometry args={[0.4, 0.03, 0.03]} />
        <meshStandardMaterial color="#241a12" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.16, -0.17]}>
        <boxGeometry args={[0.4, 0.03, 0.03]} />
        <meshStandardMaterial color="#241a12" roughness={0.8} />
      </mesh>
      {/* Back posts and slats */}
      {[-0.18, 0.18].map((x) => (
        <mesh key={`back-post-${x}`} position={[x, seat + 0.3, -0.19]}>
          <boxGeometry args={[0.05, 0.58, 0.05]} />
          <meshStandardMaterial color="#241a12" roughness={0.8} />
        </mesh>
      ))}
      {[0.2, 0.36].map((lift) => (
        <mesh key={`slat-${lift}`} position={[0, seat + lift, -0.19]}>
          <boxGeometry args={[0.42, 0.05, 0.03]} />
          <meshStandardMaterial color="#4a3424" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0, seat + 0.59, -0.19]}>
        <boxGeometry args={[0.48, 0.07, 0.06]} />
        <meshStandardMaterial color="#4a3424" roughness={0.65} />
      </mesh>
    </group>
  );
}

/** Small round tea table with a pot and a cup. */
export function SideTable({
  position,
  rotationY = 0,
}: {
  position: [number, number, number];
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.34, 0.32, 0.05, 18]} />
        <meshStandardMaterial color="#4a3424" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.548, 0]}>
        <cylinderGeometry args={[0.29, 0.29, 0.012, 18]} />
        <meshStandardMaterial color="#7a5222" roughness={0.5} emissive={AMBER} emissiveIntensity={0.06} />
      </mesh>
      <mesh position={[0, 0.27, 0]}>
        <cylinderGeometry args={[0.055, 0.075, 0.5, 10]} />
        <meshStandardMaterial color="#241a12" roughness={0.75} />
      </mesh>
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.22, 0.24, 0.05, 14]} />
        <meshStandardMaterial color="#241a12" roughness={0.8} />
      </mesh>
      {/* Teapot */}
      <group position={[0.09, 0.6, -0.02]}>
        <mesh>
          <sphereGeometry args={[0.075, 14, 10]} />
          <meshStandardMaterial color="#2c3438" roughness={0.45} />
        </mesh>
        <mesh position={[0.075, 0.01, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.012, 0.012, 0.09, 6]} />
          <meshStandardMaterial color="#2c3438" roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <cylinderGeometry args={[0.05, 0.055, 0.02, 12]} />
          <meshStandardMaterial color="#1f262a" roughness={0.5} />
        </mesh>
      </group>
      {/* Cup */}
      <mesh position={[-0.13, 0.58, 0.07]}>
        <cylinderGeometry args={[0.035, 0.03, 0.06, 12]} />
        <meshStandardMaterial color="#e8dcc8" roughness={0.7} />
      </mesh>
    </group>
  );
}

/** Glass wind chime (furin) on a cord, for the gate and the eaves. */
export function WindChime({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.004, 0.004, 0.4, 4]} />
        <meshStandardMaterial color="#12100e" roughness={0.9} />
      </mesh>
      <mesh position={[0, -0.47, 0]}>
        <sphereGeometry args={[0.075, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
        <meshStandardMaterial
          color="#d7e2de"
          transparent
          opacity={0.65}
          emissive="#F5EDE0"
          emissiveIntensity={0.25}
          roughness={0.2}
          side={2}
        />
      </mesh>
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.075, 0.06, 0.04, 12]} />
        <meshStandardMaterial color="#d7e2de" transparent opacity={0.55} side={2} />
      </mesh>
      <mesh position={[0, -0.68, 0]}>
        <planeGeometry args={[0.1, 0.26]} />
        <meshStandardMaterial color="#F5EDE0" side={2} roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Slatted wooden crate, left by the sign for small goods. */
export function WoodenCrate({
  position,
  rotationY = 0,
  scale = 1,
}: {
  position: [number, number, number];
  rotationY?: number;
  scale?: number;
}) {
  const slats = [0.06, 0.16, 0.26, 0.36, 0.46];

  return (
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.26, 0]}>
        <boxGeometry args={[0.52, 0.5, 0.4]} />
        <meshStandardMaterial color="#2b2018" roughness={0.85} />
      </mesh>
      {slats.map((y) =>
        [-0.2, 0.2].map((z) => (
          <mesh key={`slat-${y}-${z}`} position={[0, y, z]}>
            <boxGeometry args={[0.54, 0.06, 0.02]} />
            <meshStandardMaterial color="#4c3724" roughness={0.8} />
          </mesh>
        )),
      )}
      {[-0.24, 0.24].map((x) =>
        [-0.18, 0.18].map((z) => (
          <mesh key={`post-${x}-${z}`} position={[x, 0.26, z]}>
            <boxGeometry args={[0.05, 0.52, 0.05]} />
            <meshStandardMaterial color="#3a2a1c" roughness={0.8} />
          </mesh>
        )),
      )}
      <mesh position={[0, 0.52, 0]}>
        <boxGeometry args={[0.5, 0.03, 0.38]} />
        <meshStandardMaterial color="#2b2018" roughness={0.85} />
      </mesh>
    </group>
  );
}

/** Flat stepping stone set into the gravel. */
export function StepStone({
  position,
  radius = 0.26,
  rotationY = 0,
}: {
  position: [number, number, number];
  radius?: number;
  rotationY?: number;
}) {
  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <cylinderGeometry args={[radius, radius + 0.02, 0.06, 9]} />
      <meshStandardMaterial color="#3b3c44" roughness={0.9} />
    </mesh>
  );
}

/** Dark wood paneling strip for the lower wall. */
export function WoodWainscot({
  position,
  length,
  height = 0.95,
  rotationY = 0,
}: {
  position: [number, number, number];
  length: number;
  height?: number;
  rotationY?: number;
}) {
  const planks = useMemo(() => woodTexture(), []);

  const map = useMemo(() => {
    const texture = planks.clone();
    texture.needsUpdate = true;
    texture.repeat.set(length / 2.4, 1);
    return texture;
  }, [planks, length]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[length, height, 0.06]} />
        <meshStandardMaterial map={map} roughness={0.75} />
      </mesh>
      <mesh position={[0, height + 0.02, 0]}>
        <boxGeometry args={[length, 0.05, 0.1]} />
        <meshStandardMaterial color="#6b4a20" emissive={AMBER} emissiveIntensity={0.12} />
      </mesh>
    </group>
  );
}
