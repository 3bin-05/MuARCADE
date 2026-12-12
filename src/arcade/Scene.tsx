import { useMemo } from 'react';
import type { ThreeEvent } from '@react-three/fiber';
import { MACHINES, LOUNGE, type Machine } from '../data/machines';
import { makePanelTexture } from './textures';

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
      <mesh position={[0, 9, 16]}>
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

      <StreetLamp position={[-5, 0, 2.4]} />
      <StreetLamp position={[5, 0, 2.4]} />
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
  const title = machine.title.join('\n');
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

  return (
    <group>
      {/* Interior floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -16]}>
        <planeGeometry args={[6.6, 35.6]} />
        <meshStandardMaterial color="#191920" roughness={0.26} metalness={0.5} />
      </mesh>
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

      {/* Baseboard gold line */}
      <mesh position={[-3.13, 0.22, -16]}>
        <boxGeometry args={[0.04, 0.05, 35]} />
        <meshStandardMaterial color="#2a2013" emissive="#E89B2D" emissiveIntensity={0.9} />
      </mesh>
      <mesh position={[3.13, 0.22, -16]}>
        <boxGeometry args={[0.04, 0.05, 35]} />
        <meshStandardMaterial color="#2a2013" emissive="#E89B2D" emissiveIntensity={0.9} />
      </mesh>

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
      <mesh position={[0, 2.4, -33.45]}>
        <boxGeometry args={[4.4, 4.8, 0.1]} />
        <meshStandardMaterial color="#1c1712" emissive="#E89B2D" emissiveIntensity={0.22} />
      </mesh>
      <mesh position={[0, 1.85, -33.38]}>
        <planeGeometry args={[3.4, 3.7]} />
        <meshBasicMaterial color="#E89B2D" transparent opacity={0.1} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 2.6, -32.6]} intensity={18} color="#F0C078" decay={2} />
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

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -37.4]}>
        <planeGeometry args={[9.6, 7.4]} />
        <meshStandardMaterial color="#1a1820" roughness={0.3} metalness={0.45} />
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
      <mesh position={[0, 3.2, -40.88]}>
        <planeGeometry args={[4.6, 2.3]} />
        <meshBasicMaterial map={welcome} toneMapped={false} />
      </mesh>

      {/* Warm rug */}
      <mesh position={[0, 0.035, -38.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5, 3]} />
        <meshStandardMaterial color="#2b1f1a" roughness={0.95} />
      </mesh>

      {/* Benches */}
      <mesh position={[-2.7, 0.35, -36]}>
        <boxGeometry args={[1.6, 0.16, 0.6]} />
        <meshStandardMaterial color="#241c17" roughness={0.8} />
      </mesh>
      <mesh position={[2.7, 0.35, -36]}>
        <boxGeometry args={[1.6, 0.16, 0.6]} />
        <meshStandardMaterial color="#241c17" roughness={0.8} />
      </mesh>

      <pointLight position={[0, 3.6, -37]} intensity={reduced ? 30 : 48} color="#E89B2D" decay={2} />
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
      <ArcadeFront />
      <Corridor reduced={reduced} onSelect={onSelect} visited={visited} />
      <Lounge reduced={reduced} />
    </>
  );
}
