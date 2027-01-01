import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

const TILE_SIZE = 12;

export const CITY_COINS = [
  { id: 0, x: 0, z: 24 },
  { id: 1, x: 0, z: 0 },
  { id: 2, x: 0, z: -24 },
  { id: 3, x: -24, z: 0 },
  { id: 4, x: -24, z: 24 },
  { id: 5, x: 24, z: 0 },
  { id: 6, x: 24, z: 24 },
  { id: 7, x: -24, z: -24 },
  { id: 8, x: 24, z: -24 },
  { id: 9, x: 0, z: -36 },
];

// 9x9 Grid of Kenney City Builder GLB tiles (coordinates -4..4 * 12 = -48..48)
// Roads along x=0, x=-24, x=24 and z=0, z=-24, z=24
const CITY_TILES = [];
for (let gx = -4; gx <= 4; gx += 1) {
  for (let gz = -4; gz <= 4; gz += 1) {
    const isRoadX = gx === 0 || gx === -2 || gx === 2;
    const isRoadZ = gz === 0 || gz === -2 || gz === 2;
    let model = 'building-small-a.glb';
    let rotY = 0;

    if (isRoadX && isRoadZ) {
      model = 'road-intersection.glb';
    } else if (isRoadX) {
      model = gz % 2 === 0 ? 'road-straight-lightposts.glb' : 'road-straight.glb';
      rotY = 0;
    } else if (isRoadZ) {
      model = gx % 2 === 0 ? 'road-straight-lightposts.glb' : 'road-straight.glb';
      rotY = Math.PI / 2;
    } else if (gx === 0 || (Math.abs(gx) === 3 && Math.abs(gz) === 3)) {
      model = 'pavement-fountain.glb';
    } else if ((gx + gz) % 3 === 0) {
      model = 'grass-trees-tall.glb';
    } else {
      const variants = [
        'building-small-a.glb',
        'building-small-b.glb',
        'building-small-c.glb',
        'building-small-d.glb',
        'building-garage.glb',
      ];
      model = variants[Math.abs(gx * 7 + gz * 13) % variants.length];
      rotY = ((Math.abs(gx + gz) % 4) * Math.PI) / 2;
    }

    CITY_TILES.push({
      key: `${gx},${gz}`,
      x: gx * TILE_SIZE,
      z: gz * TILE_SIZE,
      model,
      rotY,
    });
  }
}

function CityTile({ x, z, model, rotY }) {
  const { scene } = useGLTF(`/models/city/${model}`);
  const cloned = useMemo(() => {
    const c = scene.clone(true);
    c.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return c;
  }, [scene]);

  return (
    <primitive
      object={cloned}
      position={[x, 0, z]}
      rotation={[0, rotY, 0]}
      scale={TILE_SIZE}
    />
  );
}

function SpinningCoin({ x, z }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 2.8;
    ref.current.position.y = 1.2 + Math.sin(t * 3 + x) * 0.18;
  });
  return (
    <group ref={ref} position={[x, 1.2, z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.85, 0.85, 0.2, 22]} />
        <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.65} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh>
        <torusGeometry args={[1.08, 0.06, 8, 24]} />
        <meshStandardMaterial color="#48FF91" emissive="#48FF91" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

export default function DrivingWorld({ collectedCoins }) {
  return (
    <group>
      {/* Ground Skirt */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color="#1E293B" roughness={0.95} />
      </mesh>

      {/* Kenney GLB City Grid */}
      {CITY_TILES.map((t) => (
        <CityTile key={t.key} x={t.x} z={t.z} model={t.model} rotY={t.rotY} />
      ))}

      {/* 10 Spinning 3D Birthday Coins */}
      {CITY_COINS.map((coin) =>
        collectedCoins.includes(coin.id) ? null : <SpinningCoin key={coin.id} x={coin.x} z={coin.z} />
      )}

      {/* Birthday Party Plaza (Destination at North End x=0, z=-44) */}
      <group position={[0, 0.08, -44]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[5.5, 32]} />
          <meshStandardMaterial color="#087A43" emissive="#48FF91" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[0, 2.8, 0]}>
          <torusGeometry args={[4.6, 0.25, 14, 36]} />
          <meshStandardMaterial color="#F6C84A" emissive="#F6C84A" emissiveIntensity={0.9} />
        </mesh>
      </group>
    </group>
  );
}
