import { useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { MACHINES, LOUNGE, type Machine } from '../data/machines';
import { courtTexture, floorTexture, gravelTexture, makePanelTexture } from './textures';
import {
  BambooFence,
  BambooPlant,
  Banner,
  Bench,
  Chochin,
  HangingScroll,
  Ikebana,
  LowTable,
  Noren,
  PostLantern,
  ShojiPanel,
  SideTable,
  StepStone,
  StoneBasin,
  StoneLantern,
  Stool,
  Tatami,
  Torii,
  VendingMachine,
  WindChime,
  WoodenChair,
  WoodenCrate,
  WoodenDeck,
  WoodWainscot,
  Zabuton,
} from './details';

const STONE = '#23232b';
const STONE_DARK = '#1a1a21';
const TRIM = '#E89B2D';

function SoftPool({ position, radius, color = TRIM }: { position: [number, number, number]; radius: number; color?: string }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[radius, 24]} />
      <meshBasicMaterial color={color} transparent opacity={0.09} depthWrite={false} />
    </mesh>
  );
}

function SakuraTree({ position }: { position: [number, number, number] }) {
  const petals: Array<[number, number, number, number]> = [
    [0, 2.5, 0, 0.95],
    [0.75, 2.2, 0.25, 0.72],
    [-0.72, 2.25, -0.2, 0.68],
    [0.1, 2.95, -0.35, 0.6],
    [-0.3, 2.15, 0.6, 0.55],
    [0.45, 2.9, 0.35, 0.52],
  ];

  return (
    <group position={position}>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.24, 0.38, 2.4, 8]} />
        <meshStandardMaterial color="#5a463a" roughness={0.8} />
      </mesh>
      {petals.map(([x, y, z, r], index) => (
        <mesh key={index} position={[x, y, z]}>
          <icosahedronGeometry args={[r, 1]} />
          <meshStandardMaterial color={index % 2 ? '#E8B4A0' : '#d99c8c'} roughness={0.85} />
        </mesh>
      ))}
      <pointLight position={[0, 2.2, 0.2]} intensity={7} distance={6} color="#E8B4A0" decay={2} />
    </group>
  );
}

function StreetLamp({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.7, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 3.4, 6]} />
        <meshStandardMaterial color="#191a1f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 3.45, 0]}>
        <boxGeometry args={[0.46, 0.42, 0.46]} />
        <meshStandardMaterial color="#2a241c" emissive="#E89B2D" emissiveIntensity={1.15} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 3.2, 0]} intensity={12} color="#F0C078" decay={2} />
    </group>
  );
}

function Poster({ position, rotationY, lines, footer }: { position: [number, number, number]; rotationY: number; lines: string[]; footer: string }) {
  const texture = useMemo(() => makePanelTexture({ lines, footer, accent: TRIM, width: 384, height: 512 }), [lines, footer]);

  return (
    <mesh position={position} rotation={[0, rotationY, 0]}>
      <planeGeometry args={[0.86, 1.2]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

/** Fallen petals that drift over the court paving. */
function Petals() {
  const petals = useMemo(() => {
    let seed = 5;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    return Array.from({ length: 26 }, () => ({
      x: -4.5 + rand() * 9,
      z: 2.3 + rand() * 9.8,
      size: 0.06 + rand() * 0.06,
      turn: rand() * Math.PI,
      opacity: 0.3 + rand() * 0.35,
    }));
  }, []);

  return (
    <group>
      {petals.map((petal, index) => (
        <mesh
          key={index}
          position={[petal.x, 0.052, petal.z]}
          rotation={[-Math.PI / 2, 0, petal.turn]}
          scale={[petal.size, petal.size * 0.7, 1]}
        >
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial color="#E8B4A0" transparent opacity={petal.opacity} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/** The Japanese rest court where the visitor first stands. */
function RestCourt({ reduced }: { reduced: boolean }) {
  const paving = useMemo(() => {
    const map = courtTexture().clone();
    map.needsUpdate = true;
    map.repeat.set(5, 5);
    return map;
  }, []);

  const path = useMemo(() => {
    const map = courtTexture().clone();
    map.needsUpdate = true;
    map.repeat.set(2.2, 8);
    return map;
  }, []);

  const gravel = useMemo(() => {
    const map = gravelTexture().clone();
    map.needsUpdate = true;
    map.repeat.set(2.4, 3.2);
    return map;
  }, []);

  const notice = useMemo(
    () =>
      makePanelTexture({
        lines: ['REST', 'COURT'],
        footer: 'Game Dev LC',
        width: 384,
        height: 512,
      }),
    [],
  );

  return (
    <group>
      {/* Paved court over the street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.014, 8.85]}>
        <planeGeometry args={[11.2, 14.1]} />
        <meshStandardMaterial map={paving} roughness={0.38} metalness={0.26} />
      </mesh>

      {/* Central stone path from the gate to the door */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.028, 8.85]}>
        <planeGeometry args={[3, 14]} />
        <meshStandardMaterial map={path} roughness={0.32} metalness={0.3} />
      </mesh>
      {[-1.58, 1.58].map((x) => (
        <mesh key={`path-edge-${x}`} position={[x, 0.05, 8.85]}>
          <boxGeometry args={[0.14, 0.08, 14]} />
          <meshStandardMaterial color="#2c2d36" roughness={0.7} />
        </mesh>
      ))}

      {/* Step at the arcade door */}
      <mesh position={[0, 0.06, 2.02]}>
        <boxGeometry args={[4, 0.12, 0.5]} />
        <meshStandardMaterial color="#2a2b33" roughness={0.6} />
      </mesh>

      {/* Raked gravel beds */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.52, 0.022, 4.4]}>
        <planeGeometry args={[3.55, 4.4]} />
        <meshStandardMaterial map={gravel} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.52, 0.022, 4.4]}>
        <planeGeometry args={[3.55, 4.4]} />
        <meshStandardMaterial map={gravel} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-3.6, 0.022, 9.6]}>
        <planeGeometry args={[3.4, 5.2]} />
        <meshStandardMaterial map={gravel} roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[3.52, 0.022, 10.1]}>
        <planeGeometry args={[3.55, 4.2]} />
        <meshStandardMaterial map={gravel} roughness={0.95} />
      </mesh>

      {/* Stone borders around the beds */}
      {[-1.74, 5.32].map((x) => (
        <mesh key={`border-${x}`} position={[x, 0.045, 8.85]}>
          <boxGeometry args={[0.1, 0.07, 13.8]} />
          <meshStandardMaterial color="#2c2d36" roughness={0.75} />
        </mesh>
      ))}

      {/* Bamboo fences close the court */}
      <BambooFence position={[-5.32, 0.8, 8.85]} rotationY={Math.PI / 2} length={13.6} />
      <BambooFence position={[5.32, 0.8, 8.85]} rotationY={-Math.PI / 2} length={13.6} />

      {/* Resting deck with a low table and cushions */}
      <WoodenDeck position={[-3.45, 0, 8.6]} width={2.2} depth={2.6} />
      <LowTable position={[-3.45, 0.24, 8.6]} />
      <Zabuton position={[-3.45, 0.24, 9.5]} />
      <Zabuton position={[-3.45, 0.24, 7.7]} />
      <PostLantern position={[-4.85, 0, 7]} rotationY={Math.PI / 2} light={!reduced} />
      <PostLantern position={[4.85, 0, 6.6]} rotationY={-Math.PI / 2} />

      {/* Stone lanterns and plants in the beds */}
      <StoneLantern position={[-2.5, 0, 3.4]} light={!reduced} />
      <StoneLantern position={[2.5, 0, 3.4]} light={!reduced} />
      <StoneLantern position={[3.4, 0, 10.5]} scale={1.2} light={!reduced} />
      <BambooPlant position={[4.3, 0, 6]} scale={1.05} />
      <BambooPlant position={[4.5, 0, 11.7]} scale={1.1} />
      <BambooPlant position={[-4.7, 0, 11.5]} scale={0.95} />
      <StoneBasin position={[-2.55, 0, 11]} />

      {/* Tea seat on the right of the path: two chairs around a small table */}
      <SideTable position={[3.35, 0, 7.35]} rotationY={0.3} />
      <WoodenChair position={[2.55, 0, 6.8]} rotationY={0.42} />
      <WoodenChair position={[3.4, 0, 8.15]} rotationY={Math.PI - 0.2} />
      <WoodenChair position={[4.25, 0, 7.3]} rotationY={-Math.PI / 2} cushion="#5b4a52" />

      {/* Bench against the right fence, facing the court */}
      <Bench position={[4.9, 0, 9.1]} rotationY={-Math.PI / 2} width={1.4} />

      {/* Crates beside the notice stand */}
      <WoodenCrate position={[4.55, 0, 3.15]} rotationY={-0.35} scale={0.95} />
      <WoodenCrate position={[4.05, 0, 3.35]} rotationY={0.55} scale={0.8} />

      {/* Wind chimes under the gate and the garden eave */}
      <WindChime position={[-1.25, 2.72, 12.16]} />
      <WindChime position={[1.25, 2.72, 12.16]} scale={0.9} />
      <WindChime position={[-2.1, 3.32, 15.72]} scale={0.85} />
      <WindChime position={[2.1, 3.32, 15.72]} scale={0.85} />

      {/* Stepping stones through the raked gravel */}
      <StepStone position={[1.95, 0.05, 9.5]} rotationY={0.3} />
      <StepStone position={[2.45, 0.05, 9.85]} rotationY={1.1} />
      <StepStone position={[2.95, 0.05, 10.2]} rotationY={0.6} radius={0.24} />
      <StepStone position={[-1.95, 0.05, 10.4]} rotationY={0.8} radius={0.24} />
      <StepStone position={[-2.35, 0.05, 10.75]} rotationY={0.2} />

      {/* Sign stand by the door */}
      <group position={[3.6, 0, 2.6]} rotation={[0, -0.42, 0]}>
        {[-0.26, 0.26].map((x) => (
          <mesh key={`notice-leg-${x}`} position={[x, 0.5, 0]}>
            <boxGeometry args={[0.07, 1, 0.07]} />
            <meshStandardMaterial color="#2a2019" roughness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[0.78, 1.05, 0.06]} />
          <meshStandardMaterial color="#2b2118" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.15, 0.04]}>
          <planeGeometry args={[0.68, 0.95]} />
          <meshBasicMaterial map={notice} toneMapped={false} />
        </mesh>
      </group>

      {/* Torii gate behind the visitor */}
      <Torii position={[0, 0, 12.05]} />

      {/* Garden wall past the gate, so the view does not end in black */}
      <mesh position={[0, 1.7, 16.2]}>
        <boxGeometry args={[19, 3.4, 0.5]} />
        <meshStandardMaterial color="#1b1b21" roughness={0.95} />
      </mesh>
      <mesh position={[0, 3.5, 16.2]}>
        <boxGeometry args={[19.4, 0.22, 0.72]} />
        <meshStandardMaterial color="#2b2c34" roughness={0.8} />
      </mesh>
      <ShojiPanel position={[-3.4, 2.1, 15.93]} rotationY={Math.PI} width={1.7} height={1.5} glow={reduced ? 0.16 : 0.28} />
      <ShojiPanel position={[0, 2.1, 15.93]} rotationY={Math.PI} width={1.7} height={1.5} glow={reduced ? 0.16 : 0.28} />
      <ShojiPanel position={[3.4, 2.1, 15.93]} rotationY={Math.PI} width={1.7} height={1.5} glow={reduced ? 0.16 : 0.28} />
      {[-6.4, -1.7, 1.7, 6.4].map((x) => (
        <mesh key={`wall-post-${x}`} position={[x, 1.7, 15.9]}>
          <boxGeometry args={[0.2, 3.4, 0.14]} />
          <meshStandardMaterial color="#241a12" roughness={0.8} />
        </mesh>
      ))}
      <StoneLantern position={[-4.9, 0, 14.4]} scale={1.15} light={!reduced} />
      <StoneLantern position={[4.9, 0, 14.4]} scale={1.15} />
      <pointLight position={[0, 2.8, 14.6]} intensity={reduced ? 10 : 16} distance={9} color="#F0C078" decay={2} />

      {/* Lit shoji on the walls beside the court */}
      {[5.4, 9.6].map((z) => (
        <ShojiPanel key={`court-shoji-left-${z}`} position={[-5.94, 2.65, z]} rotationY={Math.PI / 2} width={2.2} height={1.5} glow={reduced ? 0.16 : 0.3} />
      ))}
      {[5.4, 9.6].map((z) => (
        <ShojiPanel key={`court-shoji-right-${z}`} position={[5.44, 2.65, z]} rotationY={-Math.PI / 2} width={2.2} height={1.5} glow={reduced ? 0.16 : 0.3} />
      ))}
      {[-5.96, 5.46].map((x) =>
        [3.2, 7.5, 11.7].map((z) => (
          <mesh key={`court-wall-post-${x}-${z}`} position={[x, 1.9, z]}>
            <boxGeometry args={[0.14, 3.8, 0.2]} />
            <meshStandardMaterial color="#241a12" roughness={0.85} />
          </mesh>
        )),
      )}

      <Petals />

      {/* Warm light over the court */}
      <pointLight position={[0, 2.5, 6.4]} intensity={reduced ? 20 : 30} distance={15} color="#F0C078" decay={2} />
      <pointLight position={[0, 2.6, 11.4]} intensity={reduced ? 8 : 12} distance={9} color="#E8B4A0" decay={2} />
      <SoftPool position={[-3.45, 0.055, 8.6]} radius={1.9} color="#F0C078" />
      <SoftPool position={[0, 0.06, 9.4]} radius={1.4} />
      <pointLight position={[3.6, 2.2, 7.5]} intensity={reduced ? 6 : 8} distance={6.5} color="#F0C078" decay={2} />
    </group>
  );
}

function Street() {
  return (
    <group>
      {/* Wet asphalt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]}>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#101015" roughness={0.48} metalness={0.25} />
      </mesh>

      {/* Buildings that frame the district */}
      <mesh position={[-10, 7, 4]}>
        <boxGeometry args={[8, 14, 26]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.92} />
      </mesh>
      <mesh position={[10, 8, -2]}>
        <boxGeometry args={[9, 16, 30]} />
        <meshStandardMaterial color={STONE} roughness={0.92} />
      </mesh>

      {/* Lit windows, so the buildings are not empty slabs */}
      {[
        { p: [-7.98, 3.4, 7.6] as [number, number, number], r: Math.PI / 2 },
        { p: [-7.98, 5.2, 3.6] as [number, number, number], r: Math.PI / 2 },
        { p: [7.98, 2.6, 7.2] as [number, number, number], r: -Math.PI / 2 },
        { p: [7.98, 4.4, -3.2] as [number, number, number], r: -Math.PI / 2 },
      ].map(({ p, r }, index) => (
        <mesh key={index} position={p} rotation={[0, r, 0]}>
          <planeGeometry args={[1.5, 0.9]} />
          <meshStandardMaterial color="#1b150c" emissive="#E89B2D" emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 9, 20]}>
        <boxGeometry args={[24, 18, 6]} />
        <meshStandardMaterial color={STONE_DARK} roughness={0.95} />
      </mesh>

      {/* Shutters and pipes */}
      <mesh position={[-7.9, 1.7, 6.5]}>
        <boxGeometry args={[0.16, 3.2, 4]} />
        <meshStandardMaterial color="#26262e" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh position={[7.9, 2.1, 3.2]}>
        <boxGeometry args={[0.16, 4, 3.4]} />
        <meshStandardMaterial color="#28272e" roughness={0.55} metalness={0.45} />
      </mesh>
      <mesh position={[-7.7, 3.1, 6.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 4, 8]} />
        <meshStandardMaterial color="#25232a" roughness={0.6} metalness={0.6} />
      </mesh>

      <SakuraTree position={[-7.3, 0, 4.6]} />
      <SakuraTree position={[7.1, 0, 2.6]} />
      <SakuraTree position={[-7.6, 0, 12]} />

      <StreetLamp position={[-5.4, 0, 13.4]} />
      <StreetLamp position={[5.4, 0, 13.4]} />
    </group>
  );
}

function ArcadeFront() {
  const sign = useMemo(
    () =>
      makePanelTexture({
        lines: ['μARCADE'],
        footer: 'The Obsidian District',
        width: 1024,
        height: 256,
      }),
    [],
  );

  return (
    <group>
      {/* Facade around the entrance */}
      <mesh position={[-6.2, 3.6, 1.7]}>
        <boxGeometry args={[7.6, 7.2, 0.4]} />
        <meshStandardMaterial color="#282830" roughness={0.9} />
      </mesh>
      <mesh position={[6.2, 3.6, 1.7]}>
        <boxGeometry args={[7.6, 7.2, 0.4]} />
        <meshStandardMaterial color="#282830" roughness={0.9} />
      </mesh>
      <mesh position={[0, 4.9, 1.7]}>
        <boxGeometry args={[4.8, 4.6, 0.4]} />
        <meshStandardMaterial color="#202027" roughness={0.9} />
      </mesh>

      {/* Door frame */}
      <mesh position={[-1.95, 1.7, 1.6]}>
        <boxGeometry args={[0.14, 3.4, 0.24]} />
        <meshStandardMaterial color="#2b2318" emissive="#E89B2D" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[1.95, 1.7, 1.6]}>
        <boxGeometry args={[0.14, 3.4, 0.24]} />
        <meshStandardMaterial color="#2b2318" emissive="#E89B2D" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 3.42, 1.6]}>
        <boxGeometry args={[4.05, 0.12, 0.24]} />
        <meshStandardMaterial color="#2b2318" emissive="#E89B2D" emissiveIntensity={0.5} />
      </mesh>

      {/* The sign */}
      <mesh position={[0, 3.52, 1.94]}>
        <planeGeometry args={[4.6, 1.15]} />
        <meshBasicMaterial map={sign} toneMapped={false} transparent />
      </mesh>
      <pointLight position={[0, 3.4, 2.6]} intensity={16} color="#F0C078" decay={2} />

      {/* Lanterns either side of the door */}
      {[-2.55, 2.55].map((x) => (
        <group key={x} position={[x, 2.15, 1.96]}>
          <mesh>
            <cylinderGeometry args={[0.14, 0.14, 0.42, 10]} />
            <meshStandardMaterial color="#E8B4A0" emissive="#F0C078" emissiveIntensity={1.3} toneMapped={false} />
          </mesh>
          <pointLight intensity={4} distance={4} color="#F0C078" decay={2} />
        </group>
      ))}
    </group>
  );
}

function MachineBody({
  machine,
  onSelect,
  visited,
}: {
  machine: Machine;
  onSelect: (id: string) => void;
  visited: boolean;
}) {
  const screen = useMemo(
    () =>
      makePanelTexture({
        lines: machine.title,
        footer: machine.playable ? (visited ? 'Played · play again' : 'Press to play') : machine.tagline,
        accent: machine.accent,
        width: 512,
        height: 384,
      }),
    [machine, visited],
  );

  const handle = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onSelect(machine.id);
  };

  return (
    <group
      position={[machine.side * 2.78, 0, machine.z]}
      rotation={[0, machine.side === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}
      onClick={handle}
    >
      {/* Cabinet */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[1.16, 2.1, 0.82]} />
        <meshStandardMaterial color="#191a1f" roughness={0.55} metalness={0.35} />
      </mesh>
      {/* Plinth */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.24, 0.16, 0.9]} />
        <meshStandardMaterial color="#0c0c10" roughness={0.7} />
      </mesh>
      {/* Marquee */}
      <mesh position={[0, 2.16, 0.03]}>
        <boxGeometry args={[1.16, 0.34, 0.72]} />
        <meshStandardMaterial color="#14141a" emissive={machine.accent} emissiveIntensity={0.55} roughness={0.5} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 1.42, 0.43]}>
        <planeGeometry args={[0.92, 0.68]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      {/* Control deck */}
      <mesh position={[0, 0.98, 0.5]} rotation={[-0.32, 0, 0]}>
        <boxGeometry args={[1.02, 0.12, 0.36]} />
        <meshStandardMaterial color="#232028" roughness={0.5} metalness={0.4} />
      </mesh>
      <mesh position={[-0.24, 1.06, 0.55]}>
        <sphereGeometry args={[0.055, 10, 10]} />
        <meshStandardMaterial color="#E89B2D" emissive="#E89B2D" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[0.18, 1.05, 0.56]}>
        <cylinderGeometry args={[0.05, 0.05, 0.03, 12]} />
        <meshStandardMaterial color="#F0C078" emissive="#F0C078" emissiveIntensity={0.8} />
      </mesh>
      {/* Side light spill */}
      <pointLight position={[0, 1.6, 0.8]} intensity={machine.playable ? 10 : 4} distance={5} color={machine.accent} decay={2} />
      {/* Visited marker */}
      {visited && (
        <mesh position={[0.46, 2.16, 0.37]}>
          <circleGeometry args={[0.05, 12]} />
          <meshBasicMaterial color="#F0C078" toneMapped={false} />
        </mesh>
      )}
      <mesh position={[0, 0.02, 0.05]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.8, 20]} />
        <meshBasicMaterial color={machine.accent} transparent opacity={0.12} depthWrite={false} />
      </mesh>
      {/* Stool left out for the next player */}
      <Stool position={[0, 0, 1.08]} />
    </group>
  );
}

type CorridorProps = {
  reduced: boolean;
  onSelect: (id: string) => void;
  visited: string[];
};

function Corridor({ reduced, onSelect, visited }: CorridorProps) {
  const ceilingStrips = [-5, -12, -19, -26, -32];
  const beams = [-2.5, -9.5, -16.5, -23.5, -30.5];
  const posts = [-0.5, -4.5, -8.5, -12.5, -16.5, -20.5, -24.5, -28.5, -32.5];
  const shoji = [-3.2, -11.2, -19.2, -27.2];
  const lanterns: Array<[number, number, number]> = [
    [-1.5, 2.62, -5],
    [1.5, 2.62, -13],
    [-1.5, 2.62, -21],
    [1.5, 2.62, -29],
    [1.5, 2.62, -9.2],
    [-1.5, 2.62, -25.2],
  ];

  const floorMap = useMemo(() => {
    const map = floorTexture().clone();
    map.needsUpdate = true;
    map.repeat.set(3.3, 17.8);
    return map;
  }, []);

  return (
    <group>
      {/* Interior floor: polished stone tiles */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -16]}>
        <planeGeometry args={[6.6, 35.6]} />
        <meshStandardMaterial map={floorMap} roughness={0.22} metalness={0.42} />
      </mesh>

      {/* Inlaid lacquer runner with gold edges and cross bands */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.035, -16]}>
        <planeGeometry args={[1.9, 35]} />
        <meshStandardMaterial color="#121218" roughness={0.16} metalness={0.55} />
      </mesh>
      {[-0.94, 0.94].map((x) => (
        <mesh key={x} position={[x, 0.041, -16]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.028, 35]} />
          <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.1} />
        </mesh>
      ))}
      {Array.from({ length: 9 }, (_, index) => -0.5 - index * 4).map((z) => (
        <mesh key={`band-${z}`} position={[0, 0.041, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.86, 0.035]} />
          <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.1} />
        </mesh>
      ))}
      {/* Round stone medallions set into the floor */}
      {[-9, -20, -31].map((z) => (
        <group key={`medallion-${z}`} position={[0, 0.043, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <mesh>
            <ringGeometry args={[0.62, 0.7, 40]} />
            <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.12} />
          </mesh>
          <mesh>
            <ringGeometry args={[0.5, 0.53, 40]} />
            <meshBasicMaterial color="#C8BBA8" transparent opacity={0.28} />
          </mesh>
          <mesh>
            <circleGeometry args={[0.5, 32]} />
            <meshStandardMaterial color="#1d1d24" roughness={0.3} metalness={0.5} />
          </mesh>
        </group>
      ))}
      {/* Walls */}
      <mesh position={[-3.3, 1.9, -16]}>
        <boxGeometry args={[0.3, 3.8, 35.6]} />
        <meshStandardMaterial color={STONE} roughness={0.94} />
      </mesh>
      <mesh position={[3.3, 1.9, -16]}>
        <boxGeometry args={[0.3, 3.8, 35.6]} />
        <meshStandardMaterial color={STONE} roughness={0.94} />
      </mesh>
      {/* Ceiling */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 3.66, -16]}>
        <planeGeometry args={[6.6, 35.6]} />
        <meshStandardMaterial color="#121217" roughness={0.95} />
      </mesh>

      {/* Warm ceiling strips */}
      {ceilingStrips.map((z) => (
        <mesh key={z} position={[0, 3.58, z]}>
          <boxGeometry args={[1.5, 0.07, 0.22]} />
          <meshStandardMaterial color="#3a2c18" emissive="#F0C078" emissiveIntensity={2.2} toneMapped={false} />
        </mesh>
      ))}

      {/* A few lights only, to stay cheap on mobile */}
      {[...ceilingStrips, -1].map((z) => (
        <pointLight key={`light-${z}`} position={[0, 3.3, z]} intensity={reduced ? 14 : 26} distance={13} color="#F0C078" decay={2} />
      ))}

      {/* Wooden wainscot on both walls, with a gold rail on top */}
      <WoodWainscot position={[-3.10, 0, -16]} length={35} rotationY={Math.PI / 2} />
      <WoodWainscot position={[3.10, 0, -16]} length={35} rotationY={Math.PI / 2} />

      {/* Gold kick strip */}
      <mesh position={[-3.06, 0.11, -16]}>
        <boxGeometry args={[0.03, 0.05, 35]} />
        <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.14} />
      </mesh>
      <mesh position={[3.06, 0.11, -16]}>
        <boxGeometry args={[0.03, 0.05, 35]} />
        <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.14} />
      </mesh>

      {/* Dark wooden posts break the long walls into bays */}
      {posts.map((z) =>
        [-3.05, 3.05].map((x) => (
          <mesh key={`post-${x}-${z}`} position={[x, 1.85, z]}>
            <boxGeometry args={[0.14, 3.7, 0.16]} />
            <meshStandardMaterial color="#2a2019" roughness={0.8} />
          </mesh>
        )),
      )}

      {/* Shoji screens above the cabinets, warm paper light */}
      {shoji.map((z) => (
        <ShojiPanel key={`shoji-left-${z}`} position={[-3.12, 2.55, z]} rotationY={Math.PI / 2} glow={reduced ? 0.18 : 0.34} />
      ))}
      {shoji.map((z) => (
        <ShojiPanel key={`shoji-right-${z}`} position={[3.12, 2.55, z]} rotationY={-Math.PI / 2} glow={reduced ? 0.18 : 0.34} />
      ))}

      {/* Ceiling beams and long rails, so the roof reads as timber */}
      {beams.map((z) => (
        <mesh key={`beam-${z}`} position={[0, 3.5, z]}>
          <boxGeometry args={[6.5, 0.2, 0.22]} />
          <meshStandardMaterial color="#241c15" roughness={0.85} />
        </mesh>
      ))}
      {[-2.1, 2.1].map((x) => (
        <mesh key={`long-beam-${x}`} position={[x, 3.52, -16]}>
          <boxGeometry args={[0.16, 0.14, 34]} />
          <meshStandardMaterial color="#241c15" roughness={0.85} />
        </mesh>
      ))}
      {[-3.06, 3.06].map((x) => (
        <mesh key={`cornice-${x}`} position={[x, 3.46, -16]}>
          <boxGeometry args={[0.08, 0.1, 35]} />
          <meshStandardMaterial color="#6b4a20" emissive={TRIM} emissiveIntensity={0.16} />
        </mesh>
      ))}

      {/* Hanging paper lanterns */}
      {lanterns.map((position, index) => (
        <Chochin key={`chochin-${index}`} position={position} scale={1.15} light={!reduced && index % 2 === 0} />
      ))}

      {/* Wall banner */}
      <Banner position={[-3.02, 2.35, -25.4]} rotationY={Math.PI / 2} scale={0.95} />

      {/* Wall scrolls in dark niches, with a small shelf and flowers */}
      <HangingScroll position={[-3.12, 2.2, -14.2]} rotationY={Math.PI / 2} />
      <mesh position={[-3.02, 1.03, -14.2]}>
        <boxGeometry args={[0.18, 0.05, 0.94]} />
        <meshStandardMaterial color="#2f241a" roughness={0.7} />
      </mesh>
      <Ikebana position={[-3.0, 1.06, -14.2]} scale={0.9} />
      <HangingScroll position={[3.12, 2.2, -22.6]} rotationY={-Math.PI / 2} />

      {/* Drinks machine near the entrance */}
      <VendingMachine position={[2.62, 0, -1.6]} rotationY={-Math.PI / 2} />

      {/* Waiting nook just inside the door */}
      <SideTable position={[-2.6, 0, -2.1]} rotationY={-Math.PI / 2} />
      <WoodenChair position={[-2.62, 0, -1.15]} rotationY={Math.PI / 2 + 0.2} />
      <WoodenChair position={[-2.62, 0, -3.05]} rotationY={Math.PI / 2 - 0.2} cushion="#5b4a52" />
      <WoodenCrate position={[-2.7, 0, -4.1]} rotationY={Math.PI / 2} scale={0.85} />

      {/* Plants soften the corners */}
      <BambooPlant position={[-2.62, 0, -13.6]} />
      <BambooPlant position={[2.62, 0, -30.6]} scale={0.9} />

      {/* Bench along the left wall */}
      <Bench position={[-2.86, 0, -27]} rotationY={Math.PI / 2} width={1.6} />
      <WoodenChair position={[-2.68, 0, -25.9]} rotationY={Math.PI / 2 + 0.15} />

      {/* Machines */}
      {MACHINES.map((machine) => (
        <MachineBody key={machine.id} machine={machine} onSelect={onSelect} visited={visited.includes(machine.id)} />
      ))}

      {/* Environmental storytelling */}
      <Poster
        position={[-3.13, 2.1, -2.4]}
        rotationY={Math.PI / 2}
        lines={['MAKE', 'GAMES']}
        footer="Game Dev LC"
      />
      <Poster
        position={[3.13, 2.1, -10]}
        rotationY={-Math.PI / 2}
        lines={['PLAY', 'BUILD']}
        footer="Every Friday"
      />
      <Poster
        position={[-3.13, 2.1, -19]}
        rotationY={Math.PI / 2}
        lines={['HIGH', 'SCORES']}
        footer="This week"
      />
      <Poster
        position={[3.13, 2.1, -28]}
        rotationY={-Math.PI / 2}
        lines={['JOIN', 'US']}
        footer="Lounge ahead"
      />

      {/* Warm doorway to the lounge, so the end of the corridor reads as a place */}
      {/* Opening: the head and jambs only, so the lounge shows through */}
      <mesh position={[0, 3.92, -33.45]}>
        <boxGeometry args={[4.4, 0.7, 0.12]} />
        <meshStandardMaterial color="#1c1712" emissive="#E89B2D" emissiveIntensity={0.16} />
      </mesh>
      <pointLight position={[0, 2.6, -32.6]} intensity={9} color="#F0C078" decay={2} />

      {/* Timber door frame and indigo noren curtain */}
      {[-1.78, 1.78].map((x) => (
        <mesh key={`door-post-${x}`} position={[x, 1.9, -33.34]}>
          <boxGeometry args={[0.16, 3.8, 0.2]} />
          <meshStandardMaterial color="#2b2118" roughness={0.8} />
        </mesh>
      ))}
      <mesh position={[0, 3.76, -33.34]}>
        <boxGeometry args={[3.72, 0.2, 0.22]} />
        <meshStandardMaterial color="#2b2118" roughness={0.8} />
      </mesh>
      <Noren position={[0, 2.38, -33.3]} />
    </group>
  );
}

function Lounge({ reduced }: { reduced: boolean }) {
  const terminal = useMemo(
    () =>
      makePanelTexture({
        lines: ['μLEARN', 'SBCE'],
        footer: 'Game Development LC',
        accent: '#F0C078',
        width: 512,
        height: 384,
      }),
    [],
  );

  const welcome = useMemo(
    () =>
      makePanelTexture({
        lines: ['YOUR NEXT', 'ADVENTURE', 'STARTS HERE'],
        footer: 'Join the Game Dev LC',
        accent: '#F0C078',
        width: 768,
        height: 384,
      }),
    [],
  );

  const loungeFloor = useMemo(() => {
    const map = floorTexture().clone();
    map.needsUpdate = true;
    map.repeat.set(4.8, 3.7);
    return map;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.018, -37.4]}>
        <planeGeometry args={[9.6, 7.4]} />
        <meshStandardMaterial map={loungeFloor} roughness={0.24} metalness={0.4} />
      </mesh>
      <mesh position={[-4.8, 2.2, -37.4]}>
        <boxGeometry args={[0.3, 4.4, 7.4]} />
        <meshStandardMaterial color="#22222a" roughness={0.92} />
      </mesh>
      <mesh position={[4.8, 2.2, -37.4]}>
        <boxGeometry args={[0.3, 4.4, 7.4]} />
        <meshStandardMaterial color="#22222a" roughness={0.92} />
      </mesh>
      <mesh position={[0, 2.2, -41.1]}>
        <boxGeometry args={[9.9, 4.4, 0.3]} />
        <meshStandardMaterial color="#1e1e26" roughness={0.92} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.38, -37.4]}>
        <planeGeometry args={[9.6, 7.4]} />
        <meshStandardMaterial color="#121217" roughness={0.95} />
      </mesh>

      {/* Joining terminal */}
      <group position={[LOUNGE.x, 0, LOUNGE.z]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[1.5, 1.1, 0.7]} />
          <meshStandardMaterial color="#1b1b21" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 1.34, -0.06]} rotation={[-0.22, 0, 0]}>
          <planeGeometry args={[1.24, 0.82]} />
          <meshBasicMaterial map={terminal} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.34, -0.09]} rotation={[-0.22, 0, 0]}>
          <planeGeometry args={[1.36, 0.94]} />
          <meshBasicMaterial color="#F0C078" transparent opacity={0.16} toneMapped={false} />
        </mesh>
        <pointLight position={[0, 1.7, 0.6]} intensity={reduced ? 18 : 30} distance={9} color="#F0C078" decay={2} />
        <SoftPool position={[0, 0.03, 0.8]} radius={2.4} color="#F0C078" />
      </group>

      {/* Wall sign above the terminal */}
      <mesh position={[0, 3.34, -40.86]}>
        <boxGeometry args={[3.72, 1.9, 0.08]} />
        <meshStandardMaterial color="#2a2019" roughness={0.75} />
      </mesh>
      <mesh position={[0, 3.34, -40.81]}>
        <planeGeometry args={[3.56, 1.78]} />
        <meshBasicMaterial map={welcome} toneMapped={false} />
      </mesh>

      {/* Shoji screens flanking the terminal */}
      <ShojiPanel position={[-3.25, 2.36, -40.82]} rotationY={0} width={1.9} height={1.5} glow={reduced ? 0.18 : 0.3} />
      <ShojiPanel position={[3.25, 2.36, -40.82]} rotationY={0} width={1.9} height={1.5} glow={reduced ? 0.18 : 0.3} />

      {/* Lanterns in the side aisles */}
      <Chochin position={[-3.1, 2.72, -38.4]} scale={1.05} />
      <Chochin position={[3.1, 2.72, -38.4]} scale={1.05} />

      {/* Ceiling coffers */}
      {[-34.9, -37.3, -39.7].map((z) => (
        <mesh key={`lounge-beam-${z}`} position={[0, 4.29, z]}>
          <boxGeometry args={[9.5, 0.16, 0.18]} />
          <meshStandardMaterial color="#241c15" roughness={0.85} />
        </mesh>
      ))}

      {/* Warm rug over the tiles */}
      <mesh position={[0, 0.035, -36.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 3.2]} />
        <meshStandardMaterial color="#3a2a20" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.04, -36.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.2, 3]} />
        <meshStandardMaterial color="#241a14" roughness={0.9} />
      </mesh>

      {/* Tatami mats on both sides of the rug */}
      <Tatami position={[-3.35, 0.045, -37.9]} width={1.7} depth={0.9} />
      <Tatami position={[3.35, 0.045, -37.9]} width={1.7} depth={0.9} />
      <Tatami position={[-3.35, 0.045, -39]} width={1.7} depth={0.9} />
      <Tatami position={[3.35, 0.045, -39]} width={1.7} depth={0.9} />

      {/* Low tables and tea sets, clear of the walking line to the terminal */}
      <LowTable position={[-2.95, 0.04, -36.9]} />
      <LowTable position={[2.95, 0.04, -36.9]} />

      {/* Floor cushions around the tables */}
      <Zabuton position={[-2.95, 0.045, -36.24]} />
      <Zabuton position={[-2.95, 0.045, -37.56]} color="#4a3f44" />
      <Zabuton position={[2.95, 0.045, -36.24]} color="#4a3f44" />
      <Zabuton position={[2.95, 0.045, -37.56]} />

      {/* Tokonoma alcove on the left wall */}
      <mesh position={[-4.36, 0.11, -39.6]}>
        <boxGeometry args={[0.58, 0.22, 1.9]} />
        <meshStandardMaterial color="#2b1c14" roughness={0.45} metalness={0.2} />
      </mesh>
      <HangingScroll position={[-4.6, 2.4, -39.6]} rotationY={Math.PI / 2} />
      <Ikebana position={[-4.36, 0.22, -39.6]} scale={1.1} />

      {/* Shoji screens on the side walls */}
      <ShojiPanel position={[-4.62, 2.5, -37.2]} rotationY={Math.PI / 2} width={2.2} height={1.4} glow={reduced ? 0.18 : 0.3} />
      <ShojiPanel position={[4.62, 2.5, -37.2]} rotationY={-Math.PI / 2} width={2.2} height={1.4} glow={reduced ? 0.18 : 0.3} />

      {/* Hanging lanterns over the table */}
      <Chochin position={[-1.25, 2.9, -36.4]} scale={1.2} light={!reduced} />
      <Chochin position={[1.25, 2.9, -36.4]} scale={1.2} light={!reduced} />

      {/* Plants in the corners */}
      <BambooPlant position={[-4.2, 0, -34.2]} scale={1.1} />
      <BambooPlant position={[4.2, 0, -34.2]} scale={1.1} />

      {/* Benches */}
      <Bench position={[-2.6, 0, -39.6]} rotationY={Math.PI / 2} width={1.7} />
      <Bench position={[2.6, 0, -39.6]} rotationY={Math.PI / 2} width={1.7} />

      <pointLight position={[0, 3.6, -37]} intensity={reduced ? 22 : 32} color="#E89B2D" decay={2} />
      <mesh position={[0, 4.1, -36.4]}>
        <boxGeometry args={[2.4, 0.06, 0.5]} />
        <meshStandardMaterial color="#3a2c18" emissive="#F0C078" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function Scene({
  reduced,
  onSelect,
  visited,
}: {
  reduced: boolean;
  onSelect: (id: string) => void;
  visited: string[];
}) {
  return (
    <>
      <color attach="background" args={['#08080b']} />
      <fog attach="fog" args={['#0A0A0C', 14, reduced ? 50 : 64]} />
      <ambientLight intensity={2.1} color="#6f6278" />
      <hemisphereLight args={['#cdb08a', '#0d0c12', 1.45]} />
      <Street />
      <RestCourt reduced={reduced} />
      <ArcadeFront />
      <Corridor reduced={reduced} onSelect={onSelect} visited={visited} />
      <Lounge reduced={reduced} />
    </>
  );
}
