import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const PAINT_SPECS = {
  sports: { color: '#FF4FA3', label: 'Fatima Pink', maxSpeed: 36, accel: 26, turn: 2.35 },
  compact: { color: '#087A43', label: 'Doom Emerald', maxSpeed: 34, accel: 25, turn: 2.5 },
  offroad: { color: '#BFC8CC', label: 'Latveria Silver', maxSpeed: 35, accel: 25, turn: 2.4 },
};

// Building block collision boxes aligned with the 12-unit Kenney City Grid
const BUILDING_BOXES = [
  { x: -12, z: -12, hw: 5.4, hd: 5.4 },
  { x: 12, z: -12, hw: 5.4, hd: 5.4 },
  { x: -12, z: 12, hw: 5.4, hd: 5.4 },
  { x: 12, z: 12, hw: 5.4, hd: 5.4 },
  { x: -36, z: -12, hw: 5.4, hd: 5.4 },
  { x: 36, z: -12, hw: 5.4, hd: 5.4 },
  { x: -36, z: 12, hw: 5.4, hd: 5.4 },
  { x: 36, z: 12, hw: 5.4, hd: 5.4 },
  { x: -12, z: -36, hw: 5.4, hd: 5.4 },
  { x: 12, z: -36, hw: 5.4, hd: 5.4 },
  { x: -12, z: 36, hw: 5.4, hd: 5.4 },
  { x: 12, z: 36, hw: 5.4, hd: 5.4 },
];

export default function Vehicle({
  vehicleType = 'sports',
  inputRef,
  carStateRef,
  isPaused,
  isCompleted,
  onSpeedChange,
}) {
  const rootRef = useRef();
  const bodyTiltRef = useRef();
  const wheelSpin = useRef(0);
  const prevSpeed = useRef(0);
  const spec = PAINT_SPECS[vehicleType] || PAINT_SPECS.sports;

  const { scene } = useGLTF('/models/ferrari.glb');

  const { clonedScene, wheels, bodyMat, brakeMat } = useMemo(() => {
    const clone = scene.clone(true);
    const foundWheels = [];
    let foundBodyMat = null;
    let foundBrakeMat = null;

    clone.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (obj.material) {
          obj.material = obj.material.clone();
          const mName = (obj.material.name || '').toLowerCase();
          const oName = (obj.name || '').toLowerCase();
          if (mName.includes('body') || oName === 'body') {
            foundBodyMat = obj.material;
          }
          if (mName.includes('lights_red') || oName.includes('lights_red')) {
            foundBrakeMat = obj.material;
          }
        }
      }
      if (obj.name && obj.name.toLowerCase().startsWith('wheel_')) {
        foundWheels.push(obj);
      }
    });

    return {
      clonedScene: clone,
      wheels: foundWheels,
      bodyMat: foundBodyMat,
      brakeMat: foundBrakeMat,
    };
  }, [scene]);

  useEffect(() => {
    if (bodyMat) {
      bodyMat.color.set(spec.color);
      bodyMat.metalness = 0.72;
      bodyMat.roughness = 0.22;
      bodyMat.needsUpdate = true;
    }
  }, [bodyMat, spec.color]);

  useFrame((_, delta) => {
    if (!rootRef.current || isPaused || isCompleted) return;
    const dt = Math.min(delta, 0.05);
    const inp = inputRef.current;
    const st = carStateRef.current;

    const isBraking = inp.brake || (inp.backward && st.speed > 0.5);

    if (inp.forward) {
      st.speed += spec.accel * dt;
    } else if (inp.backward) {
      st.speed -= spec.accel * 1.15 * dt;
    } else {
      st.speed *= Math.pow(0.32, dt);
    }

    if (inp.brake) {
      st.speed *= Math.pow(0.08, dt);
    }

    st.speed = THREE.MathUtils.clamp(st.speed, -13, spec.maxSpeed);

    const steerInput = (inp.left ? 1 : 0) - (inp.right ? 1 : 0);
    const steerFactor = Math.min(1, Math.abs(st.speed) / 3.5);
    const dir = st.speed >= 0 ? 1 : -1;
    const driftBonus = inp.brake && Math.abs(st.speed) > 6 ? 1.35 : 1.0;
    st.yaw += steerInput * spec.turn * steerFactor * dir * driftBonus * dt;

    const vx = -Math.sin(st.yaw) * st.speed;
    const vz = -Math.cos(st.yaw) * st.speed;

    let nx = THREE.MathUtils.clamp(st.x + vx * dt, -46, 46);
    let nz = THREE.MathUtils.clamp(st.z + vz * dt, -46, 46);

    for (const b of BUILDING_BOXES) {
      if (Math.abs(nx - b.x) < b.hw + 1.3 && Math.abs(nz - b.z) < b.hd + 1.3) {
        st.speed *= -0.35;
        nx = st.x;
        nz = st.z;
        break;
      }
    }

    st.x = nx;
    st.z = nz;

    rootRef.current.position.set(st.x, 0.05, st.z);
    rootRef.current.rotation.y = st.yaw;

    // Rotate all 4 GLB wheels
    wheelSpin.current -= st.speed * dt * 2.6;
    wheels.forEach((w) => {
      w.rotation.x = wheelSpin.current;
    });

    // Suspension pitch & roll
    const accelDelta = (st.speed - prevSpeed.current) / Math.max(dt, 0.01);
    prevSpeed.current = st.speed;
    if (bodyTiltRef.current) {
      const targetPitch = THREE.MathUtils.clamp(-accelDelta * 0.0022, -0.05, 0.05);
      const targetRoll = THREE.MathUtils.clamp(-steerInput * (st.speed / spec.maxSpeed) * 0.07, -0.07, 0.07);
      bodyTiltRef.current.rotation.x = THREE.MathUtils.lerp(bodyTiltRef.current.rotation.x, targetPitch, 0.15);
      bodyTiltRef.current.rotation.z = THREE.MathUtils.lerp(bodyTiltRef.current.rotation.z, targetRoll, 0.15);
    }

    if (brakeMat) {
      brakeMat.emissive = new THREE.Color('#EF4444');
      brakeMat.emissiveIntensity = isBraking ? 2.5 : 0.6;
    }

    onSpeedChange(Math.round(Math.abs(st.speed) * 3.6));
  });

  return (
    <group ref={rootRef} position={[0, 0.05, 36]}>
      <group ref={bodyTiltRef}>
        <primitive object={clonedScene} scale={1.15} />
        <pointLight position={[0, 0.7, -2.8]} color="#FEF08A" intensity={2.2} distance={14} />
      </group>
    </group>
  );
}

useGLTF.preload('/models/ferrari.glb');
