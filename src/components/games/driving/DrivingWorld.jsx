import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createFacadeTexture, createRoadTexture, createSidewalkTexture } from './cityTextures';

export const CITY_COINS = [
  { id: 0, x: 0, z: 28 },
  { id: 1, x: 0, z: 10 },
  { id: 2, x: 0, z: -10 },
  { id: 3, x: -20, z: 0 },
  { id: 4, x: -38, z: 0 },
  { id: 5, x: 20, z: 0 },
  { id: 6, x: 38, z: 0 },
  { id: 7, x: -34, z: -38 },
  { id: 8, x: 34, z: -38 },
  { id: 9, x: 0, z: -38 },
];

const CITY_BLOCKS = [
  { x: -24, z: -24, w: 22, d: 22, h: 24, style: 'glass', awning: '#22D3EE', sign: '#FF4FA3' },
  { x: 24, z: -24, w: 22, d: 22, h: 30, style: 'neon', awning: '#FF4FA3', sign: '#22D3EE' },
  { x: -24, z: 24, w: 22, d: 22, h: 18, style: 'warm', awning: '#F59E0B', sign: '#FFE66D' },
  { x: 24, z: 24, w: 22, d: 22, h: 22, style: 'glass', awning: '#8B5CF6', sign: '#A3FF5F' },
  { x: -58, z: 0, w: 16, d: 80, h: 28, style: 'neon', awning: '#22D3EE', sign: '#8B5CF6' },
  { x: 58, z: 0, w: 16, d: 80, h: 32, style: 'warm', awning: '#FF4FA3', sign: '#FFE66D' },
];

function StreetLight({ x, z, rotY = 0 }) {
  return (
    <group position={[x, 0, z]} rotation={[0, rotY, 0]}>
      <mesh position={[0, 2.8, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.14, 5.6, 8]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0.6, 5.5, 0]}>
        <boxGeometry args={[1.3, 0.12, 0.18]} />
        <meshStandardMaterial color="#475569" metalness={0.7} />
      </mesh>
      <mesh position={[1.1, 5.38, 0]}>
        <boxGeometry args={[0.35, 0.1, 0.24]} />
        <meshStandardMaterial color="#FEF08A" emissive="#FDE047" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function TrafficSignal({ x, z }) {
  const redRef = useRef();
  const greenRef = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() % 8;
    const isGreen = t < 4.5;
    if (greenRef.current) greenRef.current.emissiveIntensity = isGreen ? 2.2 : 0.15;
    if (redRef.current) redRef.current.emissiveIntensity = !isGreen ? 2.2 : 0.15;
  });

  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 2.6, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.12, 5.2, 8]} />
        <meshStandardMaterial color="#1E293B" metalness={0.7} />
      </mesh>
      <mesh position={[0, 5.2, 0]}>
        <boxGeometry args={[0.45, 1.1, 0.45]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      <mesh position={[0, 5.45, 0.24]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial ref={redRef} color="#EF4444" emissive="#EF4444" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 4.95, 0.24]}>
        <sphereGeometry args={[0.12, 10, 10]} />
        <meshStandardMaterial ref={greenRef} color="#22C55E" emissive="#22C55E" emissiveIntensity={2.0} />
      </mesh>
    </group>
  );
}

function TrafficCar({ zPos, speed, color }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.position.x += speed * Math.min(delta, 0.05);
    if (ref.current.position.x > 50) ref.current.position.x = -50;
    if (ref.current.position.x < -50) ref.current.position.x = 50;
  });

  const dir = speed >= 0 ? 1 : -1;
  return (
    <group ref={ref} position={[-25, 0.05, zPos]} rotation={[0, dir > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}>
      <mesh castShadow position={[0, 0.45, 0]}>
        <boxGeometry args={[1.8, 0.55, 3.9]} />
        <meshStandardMaterial color={color} metalness={0.55} roughness={0.3} />
      </mesh>
      <mesh castShadow position={[0, 0.9, 0.15]}>
        <boxGeometry args={[1.45, 0.42, 1.9]} />
        <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.2} />
      </mesh>
      <mesh position={[-0.6, 0.48, -1.96]}>
        <boxGeometry args={[0.32, 0.14, 0.06]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FEF08A" emissiveIntensity={1.6} />
      </mesh>
      <mesh position={[0.6, 0.48, -1.96]}>
        <boxGeometry args={[0.32, 0.14, 0.06]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FEF08A" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function PedestrianNPC({ startX, zPos, range = 14, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.x = startX + Math.sin(t * 0.7) * range;
    ref.current.position.y = 0.18 + Math.abs(Math.sin(t * 6)) * 0.08;
  });
  return (
    <group ref={ref} position={[startX, 0.18, zPos]}>
      <mesh castShadow position={[0, 0.75, 0]}>
        <capsuleGeometry args={[0.2, 0.6, 6, 10]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh castShadow position={[0, 1.35, 0]}>
        <sphereGeometry args={[0.2, 10, 10]} />
        <meshStandardMaterial color="#FCD5B5" />
      </mesh>
    </group>
  );
}

function SpinningCoin({ x, z }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 2.6;
    ref.current.position.y = 1.15 + Math.sin(t * 3 + x) * 0.18;
  });
  return (
    <group ref={ref} position={[x, 1.15, z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.85, 0.85, 0.2, 22]} />
        <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.65} metalness={0.75} roughness={0.2} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.08, 0.06, 8, 24]} />
        <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

export default function DrivingWorld({ collectedCoins }) {
  const roadTexNS = useMemo(() => {
    const t = createRoadTexture();
    t.repeat.set(1, 9);
    return t;
  }, []);

  const roadTexEW = useMemo(() => {
    const t = createRoadTexture();
    t.repeat.set(1, 9);
    return t;
  }, []);

  const sidewalkTex = useMemo(() => createSidewalkTexture(), []);
  const facades = useMemo(
    () => ({
      glass: createFacadeTexture('glass'),
      warm: createFacadeTexture('warm'),
      neon: createFacadeTexture('neon'),
    }),
    []
  );

  return (
    <group>
      {/* Distant City Horizon Base */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color="#1E293B" roughness={0.95} />
      </mesh>

      {/* Main North-South Avenue */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[14, 120]} />
        <meshStandardMaterial map={roadTexNS} roughness={0.78} />
      </mesh>

      {/* Main East-West Avenue */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.025, 0]} receiveShadow>
        <planeGeometry args={[14, 120]} />
        <meshStandardMaterial map={roadTexEW} roughness={0.78} />
      </mesh>

      {/* North Boulevard */}
      <mesh rotation={[-Math.PI / 2, 0, Math.PI / 2]} position={[0, 0.02, -38]} receiveShadow>
        <planeGeometry args={[12, 110]} />
        <meshStandardMaterial map={roadTexEW} roughness={0.78} />
      </mesh>

      {/* Painted Zebra Crosswalks at Center Intersection */}
      {[-9, 9].map((zOff) =>
        [-4.5, -2.5, -0.5, 1.5, 3.5].map((xStripe) => (
          <mesh key={`${zOff}-${xStripe}`} rotation={[-Math.PI / 2, 0, 0]} position={[xStripe, 0.035, zOff]}>
            <planeGeometry args={[0.9, 2.6]} />
            <meshStandardMaterial color="#F8FAFC" roughness={0.6} />
          </mesh>
        ))
      )}

      {/* Raised Sidewalks & City Blocks */}
      {CITY_BLOCKS.map((b, idx) => (
        <group key={idx} position={[b.x, 0, b.z]}>
          {/* Raised Concrete Sidewalk */}
          <mesh position={[0, 0.08, 0]} receiveShadow>
            <boxGeometry args={[b.w + 4, 0.16, b.d + 4]} />
            <meshStandardMaterial map={sidewalkTex} roughness={0.85} />
          </mesh>

          {/* Multi-Storey Building */}
          <mesh castShadow receiveShadow position={[0, b.h / 2 + 0.16, 0]}>
            <boxGeometry args={[b.w, b.h, b.d]} />
            <meshStandardMaterial map={facades[b.style]} roughness={0.45} metalness={0.25} />
          </mesh>

          {/* Ground-floor Shopfront Awning */}
          <mesh position={[0, 3.6, b.d / 2 + 0.9]} rotation={[0.25, 0, 0]} castShadow>
            <boxGeometry args={[b.w * 0.72, 0.2, 1.8]} />
            <meshStandardMaterial color={b.awning} roughness={0.5} />
          </mesh>

          {/* Neon Rooftop Trim */}
          <mesh position={[0, b.h + 0.4, 0]}>
            <boxGeometry args={[b.w + 0.4, 0.5, b.d + 0.4]} />
            <meshStandardMaterial color={b.sign} emissive={b.sign} emissiveIntensity={0.85} />
          </mesh>
        </group>
      ))}

      {/* Street Lights, Trees & Benches along Avenues */}
      {[
        [-8.5, 24, 0], [8.5, 24, Math.PI],
        [-8.5, 10, 0], [8.5, 10, Math.PI],
        [-8.5, -14, 0], [8.5, -14, Math.PI],
      ].map(([x, z, r], i) => (
        <StreetLight key={i} x={x} z={z} rotY={r} />
      ))}

      <TrafficSignal x={-8.5} z={-8.5} />
      <TrafficSignal x={8.5} z={8.5} />

      {[
        [-9.5, 32], [9.5, 32], [-9.5, -20], [9.5, -20], [-28, 9.5], [28, 9.5],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.16, z]}>
          <mesh position={[0, 1.4, 0]} castShadow>
            <cylinderGeometry args={[0.22, 0.3, 2.8, 8]} />
            <meshStandardMaterial color="#78350F" />
          </mesh>
          <mesh position={[0, 3.4, 0]} castShadow>
            <dodecahedronGeometry args={[1.45]} />
            <meshStandardMaterial color="#22C55E" roughness={0.8} />
          </mesh>
          {/* Park Bench beside tree */}
          <mesh position={[1.4, 0.35, 0]} castShadow>
            <boxGeometry args={[1.3, 0.25, 0.55]} />
            <meshStandardMaterial color="#B45309" />
          </mesh>
        </group>
      ))}

      {/* Distant Skyline Silhouettes */}
      {[
        [-85, -75, 45], [-45, -88, 55], [0, -95, 62], [45, -88, 52], [85, -75, 48],
      ].map(([x, z, h], i) => (
        <mesh key={i} position={[x, h / 2, z]}>
          <boxGeometry args={[22, h, 22]} />
          <meshStandardMaterial color="#1E1B4B" roughness={0.8} />
        </mesh>
      ))}

      {/* 10 Spinning 3D Birthday Coins */}
      {CITY_COINS.map((coin) =>
        collectedCoins.includes(coin.id) ? null : <SpinningCoin key={coin.id} x={coin.x} z={coin.z} />
      )}

      {/* Birthday Party Plaza (Destination) */}
      <group position={[0, 0.05, -50]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[7, 32]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#FF4FA3" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0, 2.8, 0]}>
          <torusGeometry args={[5.2, 0.28, 14, 36]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.1} />
        </mesh>
      </group>

      {/* Moving Traffic & Pedestrians */}
      <TrafficCar zPos={3.2} speed={11} color="#38BDF8" />
      <TrafficCar zPos={-3.2} speed={-13} color="#F59E0B" />
      <PedestrianNPC startX={-20} zPos={9.5} range={8} color="#FF4FA3" />
      <PedestrianNPC startX={20} zPos={-9.5} range={8} color="#22D3EE" />
    </group>
  );
}
