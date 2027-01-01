import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const VEHICLE_SPECS = {
  sports: { color: '#FF4FA3', accent: '#22D3EE', maxSpeed: 36, accel: 26, turn: 2.35 },
  compact: { color: '#8B5CF6', accent: '#FFE66D', maxSpeed: 28, accel: 22, turn: 2.85 },
  offroad: { color: '#22C55E', accent: '#FFE66D', maxSpeed: 30, accel: 22, turn: 2.15 },
};

// Solid building collision AABBs matching DrivingWorld city blocks
const BUILDING_BOXES = [
  { x: -24, z: -24, hw: 11, hd: 11 },
  { x: 24, z: -24, hw: 11, hd: 11 },
  { x: -24, z: 24, hw: 11, hd: 11 },
  { x: 24, z: 24, hw: 11, hd: 11 },
  { x: -58, z: 0, hw: 8, hd: 40 },
  { x: 58, z: 0, hw: 8, hd: 40 },
  { x: 0, z: -64, hw: 44, hd: 7 },
];

function DetailedWheel({ wheelRef, steerRef, position, radius = 0.38, width = 0.28 }) {
  return (
    <group ref={steerRef} position={position}>
      <group ref={wheelRef}>
        {/* Tire */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[radius, radius, width, 20]} />
          <meshStandardMaterial color="#111827" roughness={0.85} metalness={0.1} />
        </mesh>
        {/* Metallic Rim */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.64, radius * 0.64, width + 0.02, 16]} />
          <meshStandardMaterial color="#E2E8F0" metalness={0.85} roughness={0.2} />
        </mesh>
        {/* Rim Spokes */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[width + 0.04, radius * 1.1, 0.06]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <boxGeometry args={[width + 0.04, 0.06, radius * 1.1]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.25} />
        </mesh>
        {/* Center Cap */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[radius * 0.2, radius * 0.2, width + 0.05, 12]} />
          <meshStandardMaterial color="#FF4FA3" metalness={0.7} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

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
  const flSteer = useRef();
  const frSteer = useRef();
  const wheels = [useRef(), useRef(), useRef(), useRef()];
  const brakeLightMatRef = useRef();
  const wheelSpin = useRef(0);
  const steerVisual = useRef(0);
  const prevSpeed = useRef(0);

  const spec = VEHICLE_SPECS[vehicleType] || VEHICLE_SPECS.sports;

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

    // Steering
    const steerInput = (inp.left ? 1 : 0) - (inp.right ? 1 : 0);
    steerVisual.current = THREE.MathUtils.lerp(steerVisual.current, steerInput * 0.42, 0.18);

    const steerFactor = Math.min(1, Math.abs(st.speed) / 3.5);
    const dir = st.speed >= 0 ? 1 : -1;
    const driftBonus = inp.brake && Math.abs(st.speed) > 6 ? 1.35 : 1.0;
    st.yaw += steerInput * spec.turn * steerFactor * dir * driftBonus * dt;

    const vx = -Math.sin(st.yaw) * st.speed;
    const vz = -Math.cos(st.yaw) * st.speed;

    let nx = THREE.MathUtils.clamp(st.x + vx * dt, -52, 52);
    let nz = THREE.MathUtils.clamp(st.z + vz * dt, -54, 52);

    for (const b of BUILDING_BOXES) {
      if (Math.abs(nx - b.x) < b.hw + 1.5 && Math.abs(nz - b.z) < b.hd + 1.5) {
        st.speed *= -0.35;
        nx = st.x;
        nz = st.z;
        break;
      }
    }

    st.x = nx;
    st.z = nz;

    rootRef.current.position.set(st.x, 0.02, st.z);
    rootRef.current.rotation.y = st.yaw;

    // Wheel spin & front wheel steering
    wheelSpin.current -= st.speed * dt * 2.6;
    wheels.forEach((w) => {
      if (w.current) w.current.rotation.x = wheelSpin.current;
    });
    if (flSteer.current) flSteer.current.rotation.y = steerVisual.current;
    if (frSteer.current) frSteer.current.rotation.y = steerVisual.current;

    // Suspension pitch & body roll
    const accelDelta = (st.speed - prevSpeed.current) / Math.max(dt, 0.01);
    prevSpeed.current = st.speed;
    if (bodyTiltRef.current) {
      const targetPitch = THREE.MathUtils.clamp(-accelDelta * 0.0025, -0.06, 0.06);
      const targetRoll = THREE.MathUtils.clamp(-steerInput * (st.speed / spec.maxSpeed) * 0.08, -0.08, 0.08);
      bodyTiltRef.current.rotation.x = THREE.MathUtils.lerp(bodyTiltRef.current.rotation.x, targetPitch, 0.15);
      bodyTiltRef.current.rotation.z = THREE.MathUtils.lerp(bodyTiltRef.current.rotation.z, targetRoll, 0.15);
    }

    // Dynamic brake light glow
    if (brakeLightMatRef.current) {
      brakeLightMatRef.current.emissiveIntensity = isBraking ? 2.6 : 0.7;
    }

    onSpeedChange(Math.round(Math.abs(st.speed) * 3.6));
  });

  const isOffroad = vehicleType === 'offroad';
  const isCompact = vehicleType === 'compact';
  const bodyLen = isCompact ? 3.5 : 4.35;
  const wheelY = isOffroad ? 0.44 : 0.38;
  const wheelZ = isCompact ? 1.15 : 1.38;
  const wheelX = isOffroad ? 1.04 : 0.96;

  return (
    <group ref={rootRef} position={[0, 0.02, 42]}>
      {/* Suspended Car Body */}
      <group ref={bodyTiltRef} position={[0, isOffroad ? 0.18 : 0, 0]}>
        {/* Lower Chassis Skirt */}
        <mesh castShadow receiveShadow position={[0, 0.42, 0]}>
          <boxGeometry args={[1.96, 0.36, bodyLen]} />
          <meshStandardMaterial color={spec.color} metalness={0.72} roughness={0.22} />
        </mesh>

        {/* Sculpted Sloped Hood */}
        <mesh castShadow position={[0, 0.62, -bodyLen * 0.25]} rotation={[0.12, 0, 0]}>
          <boxGeometry args={[1.82, 0.22, bodyLen * 0.44]} />
          <meshStandardMaterial color={spec.color} metalness={0.75} roughness={0.2} />
        </mesh>

        {/* Front Splitter & Dark Grille */}
        <mesh position={[0, 0.24, -bodyLen / 2 - 0.04]}>
          <boxGeometry args={[1.98, 0.09, 0.22]} />
          <meshStandardMaterial color="#0F172A" metalness={0.5} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.4, -bodyLen / 2 - 0.01]}>
          <boxGeometry args={[1.3, 0.18, 0.05]} />
          <meshStandardMaterial color="#090B1A" roughness={0.6} />
        </mesh>

        {/* Rear Diffuser & Twin Exhausts */}
        <mesh position={[0, 0.26, bodyLen / 2 + 0.02]}>
          <boxGeometry args={[1.88, 0.14, 0.12]} />
          <meshStandardMaterial color="#0F172A" roughness={0.5} />
        </mesh>
        <mesh position={[-0.5, 0.24, bodyLen / 2 + 0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.16, 10]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[0.5, 0.24, bodyLen / 2 + 0.08]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.16, 10]} />
          <meshStandardMaterial color="#CBD5E1" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Cabin Roof */}
        <mesh castShadow position={[0, isCompact ? 1.02 : 0.96, 0.2]}>
          <boxGeometry args={[1.54, isCompact ? 0.56 : 0.46, isCompact ? 1.9 : 1.75]} />
          <meshStandardMaterial color={spec.color} metalness={0.7} roughness={0.22} />
        </mesh>

        {/* Tinted Front Windshield */}
        <mesh position={[0, 0.88, -0.68]} rotation={[-0.58, 0, 0]}>
          <boxGeometry args={[1.46, 0.58, 0.08]} />
          <meshPhysicalMaterial color="#0F172A" metalness={0.3} roughness={0.08} clearcoat={1} />
        </mesh>

        {/* Tinted Rear Window */}
        <mesh position={[0, 0.88, 1.06]} rotation={[0.55, 0, 0]}>
          <boxGeometry args={[1.44, 0.54, 0.08]} />
          <meshPhysicalMaterial color="#0F172A" metalness={0.3} roughness={0.08} clearcoat={1} />
        </mesh>

        {/* Side Windows */}
        <mesh position={[0.78, 0.95, 0.2]}>
          <boxGeometry args={[0.04, 0.34, 1.5]} />
          <meshPhysicalMaterial color="#0F172A" metalness={0.4} roughness={0.1} />
        </mesh>
        <mesh position={[-0.78, 0.95, 0.2]}>
          <boxGeometry args={[0.04, 0.34, 1.5]} />
          <meshPhysicalMaterial color="#0F172A" metalness={0.4} roughness={0.1} />
        </mesh>

        {/* Side Mirrors */}
        <mesh position={[-1.06, 0.78, -0.45]}>
          <boxGeometry args={[0.2, 0.12, 0.14]} />
          <meshStandardMaterial color={spec.color} metalness={0.7} roughness={0.2} />
        </mesh>
        <mesh position={[1.06, 0.78, -0.45]}>
          <boxGeometry args={[0.2, 0.12, 0.14]} />
          <meshStandardMaterial color={spec.color} metalness={0.7} roughness={0.2} />
        </mesh>

        {/* Sports Rear Spoiler Wing (or Offroad Roof Light Bar) */}
        {!isCompact && !isOffroad && (
          <group position={[0, 0.88, bodyLen / 2 - 0.18]}>
            <mesh position={[-0.6, -0.14, 0]}>
              <boxGeometry args={[0.08, 0.26, 0.16]} />
              <meshStandardMaterial color="#0F172A" />
            </mesh>
            <mesh position={[0.6, -0.14, 0]}>
              <boxGeometry args={[0.08, 0.26, 0.16]} />
              <meshStandardMaterial color="#0F172A" />
            </mesh>
            <mesh castShadow>
              <boxGeometry args={[1.82, 0.08, 0.32]} />
              <meshStandardMaterial color={spec.accent} metalness={0.6} roughness={0.2} />
            </mesh>
          </group>
        )}
        {isOffroad && (
          <mesh position={[0, 1.28, -0.25]}>
            <boxGeometry args={[1.3, 0.12, 0.18]} />
            <meshStandardMaterial color="#FFE66D" emissive="#FFE66D" emissiveIntensity={1.2} />
          </mesh>
        )}

        {/* LED Headlights */}
        <mesh position={[-0.66, 0.48, -bodyLen / 2 - 0.01]}>
          <boxGeometry args={[0.38, 0.14, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#E0F2FE" emissiveIntensity={2.2} />
        </mesh>
        <mesh position={[0.66, 0.48, -bodyLen / 2 - 0.01]}>
          <boxGeometry args={[0.38, 0.14, 0.06]} />
          <meshStandardMaterial color="#FFFFFF" emissive="#E0F2FE" emissiveIntensity={2.2} />
        </mesh>
        {/* Headlight Road Glow */}
        <pointLight position={[0, 0.6, -bodyLen / 2 - 1.2]} color="#FEF08A" intensity={2.5} distance={14} />

        {/* Dynamic Taillights / Brake Lights */}
        <mesh position={[-0.65, 0.5, bodyLen / 2 + 0.01]}>
          <boxGeometry args={[0.42, 0.14, 0.06]} />
          <meshStandardMaterial ref={brakeLightMatRef} color="#EF4444" emissive="#EF4444" emissiveIntensity={0.7} />
        </mesh>
        <mesh position={[0.65, 0.5, bodyLen / 2 + 0.01]}>
          <boxGeometry args={[0.42, 0.14, 0.06]} />
          <meshStandardMaterial color="#EF4444" emissive="#EF4444" emissiveIntensity={0.7} />
        </mesh>
      </group>

      {/* 4 Detailed Rotating & Steering Wheels */}
      <DetailedWheel wheelRef={wheels[0]} steerRef={flSteer} position={[-wheelX, wheelY, -wheelZ]} radius={wheelY} />
      <DetailedWheel wheelRef={wheels[1]} steerRef={frSteer} position={[wheelX, wheelY, -wheelZ]} radius={wheelY} />
      <DetailedWheel wheelRef={wheels[2]} position={[-wheelX, wheelY, wheelZ]} radius={wheelY} />
      <DetailedWheel wheelRef={wheels[3]} position={[wheelX, wheelY, wheelZ]} radius={wheelY} />
    </group>
  );
}
