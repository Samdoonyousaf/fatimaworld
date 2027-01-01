import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export function getObbyCourse(difficulty) {
  if (difficulty === 'medium') {
    return {
      platforms: [
        { x: 0, y: 0, z: 0, w: 7, d: 7, color: '#22C55E', island: true },
        { x: 0, y: 0.7, z: -8, w: 4.2, d: 4.2, color: '#22D3EE', moveX: 3.5 },
        { x: 0, y: 1.4, z: -16, w: 4.5, d: 4.5, color: '#67E8F9', slippery: true },
        { x: 0, y: 2.0, z: -24, w: 4.5, d: 4.5, color: '#A3FF5F', bounce: true },
        { x: 0, y: 5.0, z: -33, w: 5.5, d: 5.5, color: '#FF4FA3', checkpoint: 1, island: true },
        { x: 0, y: 5.4, z: -42, w: 3.6, d: 4.2, color: '#FFE66D', disappearing: true, phase: 0 },
        { x: 0, y: 5.8, z: -51, w: 4.0, d: 4.5, color: '#8B5CF6', moveX: -3.5 },
        { x: 0, y: 6.4, z: -61, w: 7, d: 7, color: '#22D3EE', finish: true, island: true },
      ],
      stars: [
        { id: 0, x: 0, y: 2.2, z: -8 },
        { id: 1, x: 0, y: 6.5, z: -33 },
        { id: 2, x: 0, y: 7.3, z: -51 },
      ],
      spinners: [{ x: 0, y: 6.0, z: -33 }],
    };
  }
  if (difficulty === 'hard') {
    return {
      platforms: [
        { x: 0, y: 0, z: 0, w: 6, d: 6, color: '#22C55E', island: true },
        { x: 0, y: 0.9, z: -8, w: 3.4, d: 3.4, color: '#FF4FA3', moveX: 4.2 },
        { x: 0, y: 1.8, z: -16, w: 3.4, d: 3.4, color: '#FFE66D', disappearing: true, phase: 0.5 },
        { x: 0, y: 2.6, z: -24, w: 3.8, d: 3.8, color: '#67E8F9', slippery: true },
        { x: 0, y: 3.4, z: -32, w: 4.6, d: 4.6, color: '#22D3EE', checkpoint: 1, island: true },
        { x: 0, y: 4.0, z: -40, w: 3.6, d: 3.6, color: '#A3FF5F', bounce: true },
        { x: 0, y: 7.2, z: -49, w: 3.4, d: 4.2, color: '#FF4FA3', moveX: -4.0 },
        { x: 0, y: 7.6, z: -58, w: 2.2, d: 5.0, color: '#8B5CF6' }, // Narrow bridge
        { x: 0, y: 8.0, z: -67, w: 6.5, d: 6.5, color: '#FFE66D', finish: true, island: true },
      ],
      stars: [
        { id: 0, x: 0, y: 2.5, z: -8 },
        { id: 1, x: 0, y: 4.8, z: -32 },
        { id: 2, x: 0, y: 8.8, z: -49 },
      ],
      spinners: [
        { x: 0, y: 4.4, z: -32 },
        { x: 0, y: 8.4, z: -49 },
      ],
    };
  }
  // EASY — Birthday Island
  return {
    platforms: [
      { x: 0, y: 0, z: 0, w: 7.5, d: 7.5, color: '#22C55E', island: true },
      { x: 0, y: 0.6, z: -8.5, w: 5.2, d: 5.2, color: '#22D3EE' },
      { x: 0, y: 1.2, z: -17, w: 5.4, d: 5.4, color: '#FF4FA3', checkpoint: 1, island: true },
      { x: 0, y: 1.6, z: -25.5, w: 5.0, d: 5.0, color: '#A3FF5F', bounce: true },
      { x: 0, y: 4.3, z: -35, w: 7.0, d: 7.0, color: '#FFE66D', finish: true, island: true },
    ],
    stars: [
      { id: 0, x: 0, y: 2.0, z: -8.5 },
      { id: 1, x: 0, y: 2.6, z: -17 },
      { id: 2, x: 0, y: 5.7, z: -35 },
    ],
    spinners: [],
  };
}

function FluffyCloud({ x, y, z, scale = 1 }) {
  return (
    <group position={[x, y, z]} scale={scale}>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2.2, 12, 12]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.95} />
      </mesh>
      <mesh position={[-1.8, -0.3, 0.3]}>
        <sphereGeometry args={[1.6, 10, 10]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.95} />
      </mesh>
      <mesh position={[1.9, -0.25, -0.2]}>
        <sphereGeometry args={[1.7, 10, 10]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.95} />
      </mesh>
    </group>
  );
}

function FloatingCrystal({ x, y, z, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.8;
    ref.current.position.y = y + Math.sin(clock.getElapsedTime() * 1.6 + x) * 0.6;
  });
  return (
    <mesh ref={ref} position={[x, y, z]}>
      <octahedronGeometry args={[1.3, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.55} roughness={0.2} metalness={0.3} />
    </mesh>
  );
}

function SpinningBeam({ x, y, z, playerPosRef, onHit, isPaused }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current || isPaused) return;
    ref.current.rotation.y += 2.1 * Math.min(delta, 0.05);
    const p = playerPosRef.current;
    if (Math.abs(p.y - y) < 1.1 && Math.hypot(p.x - x, p.z - z) < 2.3) {
      p.x += p.x >= x ? 0.18 : -0.18;
      onHit();
    }
  });

  return (
    <mesh ref={ref} position={[x, y, z]} castShadow>
      <boxGeometry args={[5.0, 0.42, 0.42]} />
      <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.6} />
    </mesh>
  );
}

export default function ObbyWorld({
  course,
  platformRefs,
  platformActiveRef,
  collectedStars,
  playerPosRef,
  isPaused,
  onHit,
}) {
  useFrame(({ clock }) => {
    if (isPaused) return;
    const t = clock.getElapsedTime();
    course.platforms.forEach((p, idx) => {
      const mesh = platformRefs.current[idx];
      if (!mesh) return;
      if (p.moveX) {
        mesh.position.x = p.x + Math.sin(t * 1.45) * p.moveX;
      }
      if (p.disappearing) {
        const cycle = (t + (p.phase || 0)) % 4.5;
        const visible = cycle < 2.8;
        mesh.visible = visible;
        platformActiveRef.current[idx] = visible;
      } else {
        platformActiveRef.current[idx] = true;
      }
    });
  });

  return (
    <group>
      {/* Fantasy Sky Ocean Below */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -10, -35]}>
        <planeGeometry args={[260, 260]} />
        <meshStandardMaterial color="#0284C7" roughness={0.25} />
      </mesh>

      {/* Fluffy 3D Clouds */}
      <FluffyCloud x={-18} y={6} z={-14} scale={1.3} />
      <FluffyCloud x={20} y={9} z={-30} scale={1.5} />
      <FluffyCloud x={-16} y={11} z={-50} scale={1.2} />
      <FluffyCloud x={18} y={4} z={-8} scale={1.0} />

      {/* Rainbow Arch Scenery */}
      <group position={[0, 4, -22]} rotation={[0, 0, 0]}>
        {[
          { r: 16, c: '#FF4FA3' },
          { r: 15.2, c: '#FFE66D' },
          { r: 14.4, c: '#A3FF5F' },
          { r: 13.6, c: '#22D3EE' },
        ].map((arc, i) => (
          <mesh key={i} rotation={[0, 0, 0]}>
            <torusGeometry args={[arc.r, 0.35, 10, 48, Math.PI]} />
            <meshStandardMaterial color={arc.c} emissive={arc.c} emissiveIntensity={0.35} />
          </mesh>
        ))}
      </group>

      {/* Floating Fantasy Crystals */}
      <FloatingCrystal x={-12} y={4} z={-12} color="#FF4FA3" />
      <FloatingCrystal x={12} y={7} z={-28} color="#22D3EE" />
      <FloatingCrystal x={-12} y={9} z={-46} color="#FFE66D" />

      {/* Enormous Emerald & Silver Castle Backdrop */}
      <group position={[0, 4, -84]}>
        <mesh position={[0, 8, 0]} castShadow>
          <boxGeometry args={[20, 16, 12]} />
          <meshStandardMaterial color="#151A1D" metalness={0.4} roughness={0.45} />
        </mesh>
        <mesh position={[0, 19, 0]}>
          <coneGeometry args={[7.5, 10, 8]} />
          <meshStandardMaterial color="#087A43" />
        </mesh>
        <mesh position={[-11, 10, 2]}>
          <cylinderGeometry args={[2.8, 3.2, 20, 10]} />
          <meshStandardMaterial color="#BFC8CC" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[-11, 22, 2]}>
          <coneGeometry args={[3.4, 6, 10]} />
          <meshStandardMaterial color="#087A43" />
        </mesh>
        <mesh position={[11, 10, 2]}>
          <cylinderGeometry args={[2.8, 3.2, 20, 10]} />
          <meshStandardMaterial color="#BFC8CC" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[11, 22, 2]}>
          <coneGeometry args={[3.4, 6, 10]} />
          <meshStandardMaterial color="#087A43" />
        </mesh>
      </group>

      {/* Platforms */}
      {course.platforms.map((p, idx) => (
        <group
          key={idx}
          ref={(el) => { platformRefs.current[idx] = el; }}
          position={[p.x, p.y, p.z]}
        >
          <mesh receiveShadow castShadow position={[0, -0.35, 0]}>
            <boxGeometry args={[p.w, 0.7, p.d]} />
            <meshStandardMaterial
              color={p.color}
              roughness={p.slippery ? 0.08 : 0.5}
              metalness={p.slippery ? 0.45 : 0.1}
            />
          </mesh>

          {/* Underside Earth Cone for Floating Islands */}
          {p.island && (
            <mesh position={[0, -2.2, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[p.w * 0.48, 3.2, 7]} />
              <meshStandardMaterial color="#78350F" roughness={0.9} />
            </mesh>
          )}

          {p.bounce && (
            <mesh position={[0, 0.1, 0]}>
              <cylinderGeometry args={[1.5, 1.5, 0.18, 22]} />
              <meshStandardMaterial color="#FFE66D" emissive="#A3FF5F" emissiveIntensity={0.65} />
            </mesh>
          )}

          {p.checkpoint && (
            <group position={[p.w / 2 - 0.8, 0, 0]}>
              <mesh position={[0, 1.2, 0]}>
                <cylinderGeometry args={[0.08, 0.08, 2.4, 8]} />
                <meshStandardMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[0.45, 2.0, 0]}>
                <boxGeometry args={[0.8, 0.5, 0.08]} />
                <meshStandardMaterial color="#A3FF5F" emissive="#A3FF5F" emissiveIntensity={0.5} />
              </mesh>
            </group>
          )}

          {p.finish && (
            <group position={[0, 2.4, 0]}>
              <mesh>
                <torusGeometry args={[2.2, 0.25, 14, 36]} />
                <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={1.0} />
              </mesh>
              <mesh>
                <circleGeometry args={[1.95, 28]} />
                <meshBasicMaterial color="#8B5CF6" transparent opacity={0.45} side={2} />
              </mesh>
            </group>
          )}
        </group>
      ))}

      {/* Collectible Stars */}
      {course.stars.map((s) =>
        collectedStars.includes(s.id) ? null : (
          <mesh key={s.id} position={[s.x, s.y, s.z]} castShadow>
            <octahedronGeometry args={[0.65, 0]} />
            <meshStandardMaterial color="#FFE66D" emissive="#FFE66D" emissiveIntensity={0.8} />
          </mesh>
        )
      )}

      {/* Spinning Obstacle Bars */}
      {course.spinners.map((sp, i) => (
        <SpinningBeam key={i} {...sp} playerPosRef={playerPosRef} isPaused={isPaused} onHit={onHit} />
      ))}
    </group>
  );
}
