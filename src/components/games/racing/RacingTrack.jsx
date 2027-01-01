export function getTrackPoint(angle, offset = 0) {
  const rx = 34 + offset;
  const rz = 22 + offset;
  return {
    x: Math.cos(angle) * rx,
    z: Math.sin(angle) * rz,
  };
}

export const RACE_COINS = [
  { id: 0, x: 0, z: -22 },
  { id: 1, x: -34, z: 0 },
  { id: 2, x: 0, z: 22 },
  { id: 3, x: 24, z: -15 },
];

export default function RacingTrack({ collectedCoins = [] }) {
  const markers = Array.from({ length: 32 }, (_, i) => (i / 32) * Math.PI * 2);

  return (
    <group>
      {/* Stadium Grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[180, 180]} />
        <meshStandardMaterial color="#15803D" roughness={0.9} />
      </mesh>

      {/* Curb Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} scale={[1.54, 1, 1]} receiveShadow>
        <ringGeometry args={[16.5, 27.5, 64]} />
        <meshStandardMaterial color="#F8FAFC" roughness={0.8} />
      </mesh>

      {/* Asphalt Track Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} scale={[1.54, 1, 1]} receiveShadow>
        <ringGeometry args={[17.4, 26.6, 64]} />
        <meshStandardMaterial color="#1F2937" roughness={0.72} />
      </mesh>

      {/* Center Dashed Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]} scale={[1.54, 1, 1]}>
        <ringGeometry args={[21.85, 22.15, 64]} />
        <meshStandardMaterial color="#FACC15" />
      </mesh>

      {/* Outer & Inner Curbs / Barriers */}
      {markers.map((ang, i) => {
        const outP = getTrackPoint(ang, 7.2);
        const inP = getTrackPoint(ang, -7.2);
        return (
          <group key={i}>
            <mesh position={[outP.x, 0.55, outP.z]} castShadow>
              <boxGeometry args={[2.2, 1.1, 2.2]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#FF4FA3' : '#FFFFFF'} />
            </mesh>
            <mesh position={[inP.x, 0.55, inP.z]} castShadow>
              <boxGeometry args={[1.8, 1.1, 1.8]} />
              <meshStandardMaterial color={i % 2 === 0 ? '#22D3EE' : '#8B5CF6'} />
            </mesh>
          </group>
        );
      })}

      {/* Start / Finish Gantry at angle 0 (x = 34, z = 0) */}
      <group position={[34, 0, 0]}>
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[12, 2.6]} />
          <meshStandardMaterial color="#FFE66D" />
        </mesh>
        <mesh position={[-6.4, 3.2, 0]} castShadow>
          <boxGeometry args={[0.9, 6.4, 0.9]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
        <mesh position={[6.4, 3.2, 0]} castShadow>
          <boxGeometry args={[0.9, 6.4, 0.9]} />
          <meshStandardMaterial color="#8B5CF6" />
        </mesh>
        <mesh position={[0, 6.2, 0]} castShadow>
          <boxGeometry args={[13.6, 1.3, 0.9]} />
          <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.45} />
        </mesh>
      </group>

      {/* Neon Tunnel on West Straight (x = -34, z = 0) */}
      <group position={[-34, 0, 0]}>
        {[-4, 0, 4].map((tz) => (
          <mesh key={tz} position={[0, 0.2, tz]}>
            <torusGeometry args={[6.8, 0.45, 10, 28, Math.PI]} />
            <meshStandardMaterial color="#22D3EE" emissive="#22D3EE" emissiveIntensity={0.55} />
          </mesh>
        ))}
      </group>

      {/* Grandstands with Spectators */}
      {[-38, 38].map((gz, gi) => (
        <group key={gi} position={[0, 0, gz]}>
          <mesh position={[0, 2.8, 0]} castShadow>
            <boxGeometry args={[30, 5.6, 7.5]} />
            <meshStandardMaterial color="#1E1B4B" />
          </mesh>
          <mesh position={[0, 5.8, 0]}>
            <boxGeometry args={[31, 0.5, 8]} />
            <meshStandardMaterial color="#FF4FA3" emissive="#FF4FA3" emissiveIntensity={0.35} />
          </mesh>
        </group>
      ))}

      {/* Birthday Billboards */}
      {[
        [0, 31], [0, -31],
      ].map(([bx, bz], i) => (
        <group key={i} position={[bx, 3.2, bz]}>
          <mesh castShadow>
            <boxGeometry args={[10, 3.5, 0.5]} />
            <meshStandardMaterial color="#8B5CF6" emissive="#22D3EE" emissiveIntensity={0.25} />
          </mesh>
        </group>
      ))}

      {/* Trees */}
      {[
        [-50, -30], [50, -30], [-50, 30], [50, 30], [0, 0], [-14, 0], [14, 0],
      ].map(([x, z], idx) => (
        <group key={idx} position={[x, 0, z]}>
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.35, 0.45, 3, 8]} />
            <meshStandardMaterial color="#78350F" />
          </mesh>
          <mesh position={[0, 3.8, 0]} castShadow>
            <coneGeometry args={[1.9, 3.5, 8]} />
            <meshStandardMaterial color="#22C55E" />
          </mesh>
        </group>
      ))}

      {/* Optional Collectible Race Coins */}
      {RACE_COINS.map((c) =>
        collectedCoins.includes(c.id) ? null : (
          <mesh key={c.id} position={[c.x, 1.0, c.z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.8, 0.8, 0.2, 18]} />
            <meshStandardMaterial color="#FACC15" emissive="#F59E0B" emissiveIntensity={0.7} metalness={0.7} />
          </mesh>
        )
      )}
    </group>
  );
}
