import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const HIDING_SPOTS = [
  { x: -7, z: 6 },
  { x: 8, z: -2 },
  { x: -9, z: -16 },
  { x: 9, z: -20 },
];

const STARS_DATA = [
  { id: 0, pos: [-14, 1.3, 2] },
  { id: 1, pos: [14, 1.3, -12] },
  { id: 2, pos: [0, 1.3, -26] },
];

const GUARD_PATHS = [
  { id: 0, points: [[-8, 4], [8, 4], [8, -4], [-8, -4]] },
  { id: 1, points: [[-10, -12], [10, -12]] },
  { id: 2, points: [[11, -18], [11, -30], [-11, -30], [-11, -18]] },
];

function JungleTree({ x, z, scale = 1 }) {
  return (
    <group position={[x, 0, z]} scale={scale}>
      <mesh castShadow position={[0, 1.8, 0]}>
        <cylinderGeometry args={[0.28, 0.45, 3.6, 8]} />
        <meshStandardMaterial color="#78350F" roughness={0.9} />
      </mesh>
      <mesh castShadow position={[0, 3.7, 0]}>
        <dodecahedronGeometry args={[1.65]} />
        <meshStandardMaterial color="#15803D" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[0.6, 4.4, 0.3]}>
        <dodecahedronGeometry args={[1.15]} />
        <meshStandardMaterial color="#22C55E" roughness={0.85} />
      </mesh>
      <mesh castShadow position={[-0.6, 4.2, -0.3]}>
        <dodecahedronGeometry args={[1.1]} />
        <meshStandardMaterial color="#16A34A" roughness={0.85} />
      </mesh>
    </group>
  );
}

function GuardNPC({ path, playerPosRef, isPaused, isCompleted, onDetect, isHidden }) {
  const guardRef = useRef();
  const wpIdx = useRef(0);
  const stateRef = useRef('patrol'); // patrol | pause | investigate | search
  const timer = useRef(0);
  const curPos = useRef(new THREE.Vector3(path[0][0], 0, path[0][1]));

  useFrame((_, delta) => {
    if (!guardRef.current || isPaused || isCompleted) return;
    const dt = Math.min(delta, 0.05);

    if (stateRef.current === 'pause' || stateRef.current === 'search') {
      timer.current -= dt;
      guardRef.current.rotation.y += dt * 1.4;
      if (timer.current <= 0) {
        stateRef.current = 'patrol';
        wpIdx.current = (wpIdx.current + 1) % path.length;
      }
    } else {
      const target = path[wpIdx.current];
      const dx = target[0] - curPos.current.x;
      const dz = target[1] - curPos.current.z;
      const dist = Math.hypot(dx, dz);

      if (dist < 0.35) {
        stateRef.current = 'search';
        timer.current = 1.1;
      } else {
        const speed = stateRef.current === 'investigate' ? 5.0 : 3.6;
        curPos.current.x += (dx / dist) * speed * dt;
        curPos.current.z += (dz / dist) * speed * dt;
        guardRef.current.rotation.y = Math.atan2(dx, dz);
      }
    }

    guardRef.current.position.copy(curPos.current);

    if (!isHidden) {
      const px = playerPosRef.current.x - curPos.current.x;
      const pz = playerPosRef.current.z - curPos.current.z;
      const pDist = Math.hypot(px, pz);
      if (pDist < 7.8) {
        const forwardX = Math.sin(guardRef.current.rotation.y);
        const forwardZ = Math.cos(guardRef.current.rotation.y);
        const dot = (px / (pDist || 1)) * forwardX + (pz / (pDist || 1)) * forwardZ;
        if (dot > 0.65) {
          onDetect();
        }
      }
    }
  });

  return (
    <group ref={guardRef} position={[path[0][0], 0, path[0][1]]}>
      <mesh castShadow position={[0, 0.9, 0]}>
        <capsuleGeometry args={[0.32, 0.8, 6, 10]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
      </mesh>
      <mesh castShadow position={[0, 1.7, 0]}>
        <sphereGeometry args={[0.26, 12, 12]} />
        <meshStandardMaterial color="#0F172A" />
      </mesh>
      {/* Visor */}
      <mesh position={[0, 1.72, 0.22]}>
        <boxGeometry args={[0.34, 0.12, 0.12]} />
        <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={1.4} />
      </mesh>
      {/* Detection Cone */}
      <mesh position={[0, 0.25, 4]} rotation={[-Math.PI / 2, 0, 0]}>
        <coneGeometry args={[2.9, 7.5, 18, 1, true]} />
        <meshBasicMaterial color="#FF4FA3" transparent opacity={0.22} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function CommandoWorld({
  playerPosRef,
  collectedStars,
  companionRescued,
  isHidden,
  isPaused,
  isCompleted,
  onDetect,
  heliPropRef,
}) {
  // Undulating mountain rim geometry
  const hillGeo = useMemo(() => {
    const g = new THREE.PlaneGeometry(140, 140, 28, 28);
    g.rotateX(-Math.PI / 2);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.hypot(x, z);
      if (dist > 44) {
        const h = (Math.sin(x * 0.12) * Math.cos(z * 0.12) + 1.2) * ((dist - 44) * 0.35);
        pos.setY(i, h);
      } else {
        pos.setY(i, -0.05);
      }
    }
    g.computeVertexNormals();
    return g;
  }, []);

  return (
    <group>
      {/* Sparkling Ocean Water */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.65, 0]} receiveShadow>
        <planeGeometry args={[280, 280]} />
        <meshStandardMaterial color="#0284C7" roughness={0.18} metalness={0.5} />
      </mesh>

      {/* Island Terrain + Surrounding Hills */}
      <mesh geometry={hillGeo} position={[0, 0, -5]} receiveShadow>
        <meshStandardMaterial color="#1E4631" roughness={0.9} />
      </mesh>

      {/* Sandy Shoreline */}
      <mesh position={[0, -0.35, -5]} receiveShadow>
        <boxGeometry args={[86, 0.35, 86]} />
        <meshStandardMaterial color="#EAB308" roughness={0.85} />
      </mesh>

      {/* River Channel + Wooden Bridge */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 12]} receiveShadow>
        <planeGeometry args={[76, 4.5]} />
        <meshStandardMaterial color="#0EA5E9" roughness={0.15} metalness={0.4} />
      </mesh>
      <group position={[0, 0.16, 12]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[6.8, 0.25, 5.4]} />
          <meshStandardMaterial color="#92400E" roughness={0.85} />
        </mesh>
        <mesh position={[-3.2, 0.55, 0]}>
          <boxGeometry args={[0.2, 0.9, 5.4]} />
          <meshStandardMaterial color="#78350F" />
        </mesh>
        <mesh position={[3.2, 0.55, 0]}>
          <boxGeometry args={[0.2, 0.9, 5.4]} />
          <meshStandardMaterial color="#78350F" />
        </mesh>
      </group>

      {/* Central Pathway */}
      <mesh position={[0, 0.03, -4]} receiveShadow>
        <boxGeometry args={[6.2, 0.06, 54]} />
        <meshStandardMaterial color="#334155" roughness={0.85} />
      </mesh>

      {/* Security Gate Arch at Entrance */}
      <group position={[0, 0, 7]}>
        <mesh position={[-3.5, 2.5, 0]} castShadow>
          <boxGeometry args={[0.6, 5, 0.6]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[3.5, 2.5, 0]} castShadow>
          <boxGeometry args={[0.6, 5, 0.6]} />
          <meshStandardMaterial color="#475569" />
        </mesh>
        <mesh position={[0, 4.9, 0]} castShadow>
          <boxGeometry args={[7.8, 0.8, 0.8]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.4} />
        </mesh>
      </group>

      {/* Main Research Facility */}
      <group position={[0, 0, -18]}>
        <mesh castShadow receiveShadow position={[0, 3.2, 0]}>
          <boxGeometry args={[13.2, 6.4, 9.2]} />
          <meshStandardMaterial color="#1E293B" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, 6.6, 0]} castShadow>
          <boxGeometry args={[13.8, 0.5, 9.8]} />
          <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.4} />
        </mesh>
        {/* Glowing Windows */}
        {[-4, 0, 4].map((wx) => (
          <mesh key={wx} position={[wx, 3.6, 4.65]}>
            <boxGeometry args={[2.2, 1.5, 0.1]} />
            <meshStandardMaterial color="#38BDF8" emissive="#38BDF8" emissiveIntensity={0.8} />
          </mesh>
        ))}
      </group>

      {/* Watch Towers */}
      {[-16, 16].map((x) => (
        <group key={x} position={[x, 0, -8]}>
          <mesh castShadow position={[0, 4, 0]}>
            <boxGeometry args={[3.8, 8, 3.8]} />
            <meshStandardMaterial color="#475569" roughness={0.6} />
          </mesh>
          <mesh position={[0, 8.3, 0]}>
            <boxGeometry args={[4.6, 0.7, 4.6]} />
            <meshStandardMaterial color="#8B5CF6" />
          </mesh>
        </group>
      ))}

      {/* Storage Buildings & Props */}
      {[
        [-13, -26],
        [13, -25],
      ].map(([x, z], i) => (
        <mesh key={i} castShadow receiveShadow position={[x, 2, z]}>
          <boxGeometry args={[6.2, 4, 4.6]} />
          <meshStandardMaterial color="#312E81" roughness={0.55} />
        </mesh>
      ))}

      {/* Tropical Jungle Trees */}
      {[
        [-24, 18, 1.1], [-29, 6, 1.2], [-27, -14, 1.0], [-25, -28, 1.2],
        [24, 18, 1.1], [29, 4, 1.25], [27, -16, 1.0], [25, -28, 1.15],
        [-16, 20, 0.95], [16, 20, 1.0], [-20, -2, 1.1], [20, -2, 1.1],
      ].map(([x, z, s], i) => (
        <JungleTree key={i} x={x} z={z} scale={s} />
      ))}

      {/* Rocks */}
      {[
        [-18, 16], [19, 15], [-21, -22], [22, -18],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.6, z]} castShadow>
          <dodecahedronGeometry args={[1.1]} />
          <meshStandardMaterial color="#64748B" roughness={0.9} />
        </mesh>
      ))}

      {/* Hiding Bushes */}
      {HIDING_SPOTS.map((spot, idx) => (
        <group key={idx} position={[spot.x, 0.85, spot.z]}>
          <mesh castShadow>
            <dodecahedronGeometry args={[1.4]} />
            <meshStandardMaterial color="#22C55E" emissive="#16A34A" emissiveIntensity={0.25} roughness={0.85} />
          </mesh>
        </group>
      ))}

      {/* 3 Collectible Birthday Stars */}
      {STARS_DATA.map((star) =>
        collectedStars.includes(star.id) ? null : (
          <mesh key={star.id} position={star.pos} castShadow>
            <octahedronGeometry args={[0.8, 0]} />
            <meshStandardMaterial color="#FFE66D" emissive="#FFE66D" emissiveIntensity={0.85} metalness={0.4} />
          </mesh>
        )
      )}

      {/* Companion Rescue Location */}
      <group position={[0, 0, -32]}>
        <mesh position={[0, 1.2, 0]}>
          <cylinderGeometry args={[1.3, 1.3, 2.4, 18]} />
          <meshStandardMaterial
            color={companionRescued ? '#A3FF5F' : '#FF4FA3'}
            transparent
            opacity={0.38}
          />
        </mesh>
        {!companionRescued && (
          <group position={[0, 0.9, 0]}>
            <mesh>
              <sphereGeometry args={[0.5, 14, 14]} />
              <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.45} />
            </mesh>
            <mesh position={[0, 0.6, 0]}>
              <sphereGeometry args={[0.25, 12, 12]} />
              <meshStandardMaterial color="#FFE66D" />
            </mesh>
          </group>
        )}
      </group>

      {/* Helicopter Extraction Helipad */}
      <group position={[22, 0.06, -30]}>
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[4.8, 28]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <ringGeometry args={[3.7, 4.3, 28]} />
          <meshBasicMaterial color="#A3FF5F" />
        </mesh>
        {/* Detailed 3D Helicopter */}
        <group position={[0, 1.4, 0]}>
          <mesh castShadow>
            <capsuleGeometry args={[0.95, 2.4, 8, 14]} />
            <meshStandardMaterial color="#8B5CF6" metalness={0.55} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.25, 1.4]}>
            <sphereGeometry args={[0.85, 14, 14]} />
            <meshPhysicalMaterial color="#22D3EE" metalness={0.4} roughness={0.1} clearcoat={1} />
          </mesh>
          {/* Tail Boom */}
          <mesh position={[0, 0.2, -2.4]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.18, 0.28, 2.6, 10]} />
            <meshStandardMaterial color="#8B5CF6" />
          </mesh>
          {/* Skids */}
          <mesh position={[-0.95, -0.95, 0]}>
            <boxGeometry args={[0.12, 0.12, 3.2]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
          </mesh>
          <mesh position={[0.95, -0.95, 0]}>
            <boxGeometry args={[0.12, 0.12, 3.2]} />
            <meshStandardMaterial color="#CBD5E1" metalness={0.8} />
          </mesh>
          {/* Spinning Rotor */}
          <mesh ref={heliPropRef} position={[0, 1.15, 0]}>
            <boxGeometry args={[7.2, 0.08, 0.32]} />
            <meshStandardMaterial color="#FFE66D" />
          </mesh>
        </group>
      </group>

      {/* Patrol Guards */}
      {GUARD_PATHS.map((g) => (
        <GuardNPC
          key={g.id}
          path={g.points}
          playerPosRef={playerPosRef}
          isPaused={isPaused}
          isCompleted={isCompleted}
          onDetect={onDetect}
          isHidden={isHidden}
        />
      ))}
    </group>
  );
}
