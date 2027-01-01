import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { soundEngine } from '../../../utils/sound';

const OBSTACLES = [
  { x: 0, z: -18, hw: 6.8, hd: 4.8 },   // Main Research Facility
  { x: -16, z: -8, hw: 2.3, hd: 2.3 },  // Watch Tower West
  { x: 16, z: -8, hw: 2.3, hd: 2.3 },   // Watch Tower East
  { x: -13, z: -26, hw: 3.3, hd: 2.5 }, // Storage West
  { x: 13, z: -25, hw: 3.3, hd: 2.5 },  // Storage East
];

export default function CommandoPlayer({
  inputRef,
  playerPosRef,
  yawRef,
  isPaused,
  isCompleted,
}) {
  const groupRef = useRef();
  const bodyRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const velocityY = useRef(0);
  const grounded = useRef(true);
  const facing = useRef(Math.PI);

  useFrame(({ clock }, delta) => {
    if (!groupRef.current || isPaused || isCompleted) return;
    const dt = Math.min(delta, 0.05);
    const inp = inputRef.current;

    const speed = inp.sprint ? 11.5 : 7.4;
    let moveX = 0;
    let moveZ = 0;
    if (inp.forward) moveZ -= 1;
    if (inp.backward) moveZ += 1;
    if (inp.left) moveX -= 1;
    if (inp.right) moveX += 1;

    const pos = playerPosRef.current;

    if (moveX !== 0 || moveZ !== 0) {
      const len = Math.hypot(moveX, moveZ);
      moveX /= len;
      moveZ /= len;

      const yaw = yawRef.current;
      const cos = Math.cos(yaw);
      const sin = Math.sin(yaw);
      const worldX = moveX * cos + moveZ * sin;
      const worldZ = -moveX * sin + moveZ * cos;

      const nextX = THREE.MathUtils.clamp(pos.x + worldX * speed * dt, -34, 34);
      const nextZ = THREE.MathUtils.clamp(pos.z + worldZ * speed * dt, -38, 28);

      let blockedX = false;
      let blockedZ = false;
      for (const ob of OBSTACLES) {
        if (Math.abs(nextX - ob.x) < ob.hw + 0.6 && Math.abs(pos.z - ob.z) < ob.hd + 0.6) {
          blockedX = true;
        }
        if (Math.abs(pos.x - ob.x) < ob.hw + 0.6 && Math.abs(nextZ - ob.z) < ob.hd + 0.6) {
          blockedZ = true;
        }
      }
      if (!blockedX) pos.x = nextX;
      if (!blockedZ) pos.z = nextZ;

      const targetYaw = Math.atan2(worldX, worldZ);
      let diff = targetYaw - facing.current;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      facing.current += diff * Math.min(1, dt * 12);

      const t = clock.getElapsedTime() * (inp.sprint ? 14 : 9.5);
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(t) * 0.68;
        rightLegRef.current.rotation.x = -Math.sin(t) * 0.68;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(t) * 0.58;
        rightArmRef.current.rotation.x = Math.sin(t) * 0.58;
      }
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.abs(Math.sin(t)) * 0.06;
      }
    } else {
      const idleT = clock.getElapsedTime() * 2.4;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x *= 0.85;
        rightLegRef.current.rotation.x *= 0.85;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x *= 0.85;
        rightArmRef.current.rotation.x *= 0.85;
      }
      if (bodyRef.current) {
        bodyRef.current.position.y = Math.sin(idleT) * 0.025;
      }
    }

    if (inp.jump && grounded.current) {
      velocityY.current = 8.4;
      grounded.current = false;
      soundEngine.playJump();
    }
    velocityY.current -= 22 * dt;
    pos.y += velocityY.current * dt;
    if (pos.y <= 0) {
      pos.y = 0;
      velocityY.current = 0;
      grounded.current = true;
    }

    groupRef.current.position.set(pos.x, pos.y, pos.z);
    groupRef.current.rotation.y = facing.current;
  });

  return (
    <group ref={groupRef} position={[0, 0, 20]}>
      <group ref={bodyRef}>
        {/* Left Leg & Adventure Boot */}
        <group ref={leftLegRef} position={[-0.17, 0.62, 0]}>
          <mesh castShadow position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.1, 0.34, 6, 10]} />
            <meshStandardMaterial color="#1E293B" roughness={0.65} />
          </mesh>
          <mesh castShadow position={[0, -0.52, 0.05]}>
            <boxGeometry args={[0.22, 0.16, 0.32]} />
            <meshStandardMaterial color="#22D3EE" roughness={0.4} metalness={0.2} />
          </mesh>
        </group>

        {/* Right Leg & Adventure Boot */}
        <group ref={rightLegRef} position={[0.17, 0.62, 0]}>
          <mesh castShadow position={[0, -0.26, 0]}>
            <capsuleGeometry args={[0.1, 0.34, 6, 10]} />
            <meshStandardMaterial color="#1E293B" roughness={0.65} />
          </mesh>
          <mesh castShadow position={[0, -0.52, 0.05]}>
            <boxGeometry args={[0.22, 0.16, 0.32]} />
            <meshStandardMaterial color="#22D3EE" roughness={0.4} metalness={0.2} />
          </mesh>
        </group>

        {/* Adventure Jacket Torso */}
        <mesh castShadow position={[0, 1.06, 0]}>
          <capsuleGeometry args={[0.25, 0.42, 8, 12]} />
          <meshStandardMaterial color="#8B5CF6" roughness={0.45} />
        </mesh>
        {/* Utility Belt */}
        <mesh position={[0, 0.78, 0]}>
          <cylinderGeometry args={[0.27, 0.27, 0.1, 14]} />
          <meshStandardMaterial color="#FFE66D" metalness={0.4} roughness={0.35} />
        </mesh>
        {/* Scarf */}
        <mesh position={[0, 1.38, 0]}>
          <torusGeometry args={[0.19, 0.06, 8, 16]} />
          <meshStandardMaterial color="#FF4FA3" roughness={0.5} />
        </mesh>

        {/* Adventure Backpack + Rolled Mat */}
        <group position={[0, 1.08, -0.28]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 0.48, 0.22]} />
            <meshStandardMaterial color="#FF4FA3" roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.08, 0.08, 0.44, 10]} />
            <meshStandardMaterial color="#22D3EE" roughness={0.5} />
          </mesh>
        </group>

        {/* Articulated Arms */}
        <group ref={leftArmRef} position={[-0.36, 1.24, 0]}>
          <mesh castShadow position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.085, 0.34, 6, 10]} />
            <meshStandardMaterial color="#A78BFA" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <sphereGeometry args={[0.085, 10, 10]} />
            <meshStandardMaterial color="#FCD5B5" />
          </mesh>
        </group>
        <group ref={rightArmRef} position={[0.36, 1.24, 0]}>
          <mesh castShadow position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.085, 0.34, 6, 10]} />
            <meshStandardMaterial color="#A78BFA" roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.44, 0]}>
            <sphereGeometry args={[0.085, 10, 10]} />
            <meshStandardMaterial color="#FCD5B5" />
          </mesh>
        </group>

        {/* Head, Ponytail & Adventure Cap */}
        <group position={[0, 1.65, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#FCD5B5" roughness={0.55} />
          </mesh>
          {/* Eyes */}
          <mesh position={[-0.08, 0.02, 0.22]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color="#090B1A" />
          </mesh>
          <mesh position={[0.08, 0.02, 0.22]}>
            <sphereGeometry args={[0.032, 8, 8]} />
            <meshBasicMaterial color="#090B1A" />
          </mesh>
          {/* Cap & Visor */}
          <mesh castShadow position={[0, 0.1, -0.02]}>
            <sphereGeometry args={[0.26, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#22D3EE" roughness={0.35} />
          </mesh>
          <mesh position={[0, 0.1, 0.22]} rotation={[0.15, 0, 0]}>
            <boxGeometry args={[0.32, 0.05, 0.18]} />
            <meshStandardMaterial color="#0F172A" />
          </mesh>
          {/* Ponytail */}
          <mesh position={[0, -0.04, -0.26]} rotation={[0.5, 0, 0]}>
            <capsuleGeometry args={[0.07, 0.22, 6, 8]} />
            <meshStandardMaterial color="#312E81" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
