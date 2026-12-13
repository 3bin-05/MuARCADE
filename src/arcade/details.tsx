import { useMemo } from 'react';
import {
  bannerTexture,
  lanternTexture,
  norenTexture,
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
        <meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={0.18} toneMapped={false} />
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
