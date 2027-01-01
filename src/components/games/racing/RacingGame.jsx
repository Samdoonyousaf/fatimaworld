import { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { useGameStore } from '../../../stores/gameStore';
import { useKeyboardControls } from '../../../hooks/useKeyboardControls';
import { soundEngine } from '../../../utils/sound';
import GameHUD from '../../gaming/GameHUD';
import GameControls from '../../gaming/GameControls';
import PauseMenu from '../../gaming/PauseMenu';
import GameOver from '../../gaming/GameOver';
import RacingTrack, { getTrackPoint, RACE_COINS } from './RacingTrack';

const KART_SPECS = {
  purple: { body: '#8B5CF6', trim: '#FFE66D', helmet: '#22D3EE', label: 'Violet Comet', maxSpeed: 30, turn: 2.35 },
  cyan: { body: '#22D3EE', trim: '#FFFFFF', helmet: '#FF4FA3', label: 'Cyan Bolt', maxSpeed: 32, turn: 2.15 },
  pink: { body: '#FF4FA3', trim: '#FFE66D', helmet: '#FFE66D', label: 'Pink Star', maxSpeed: 29, turn: 2.65 },
};

function DetailedKart({ kartRef, body, trim, helmet, wheelRefs }) {
  return (
    <group ref={kartRef}>
      {/* Nose Cone */}
      <mesh castShadow position={[0, 0.34, -0.9]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[0.95, 0.28, 1.0]} />
        <meshStandardMaterial color={body} metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Main Chassis & Sidepods */}
      <mesh castShadow position={[0, 0.36, 0.1]}>
        <boxGeometry args={[1.55, 0.36, 1.8]} />
        <meshStandardMaterial color={body} metalness={0.6} roughness={0.25} />
      </mesh>
      {/* Rear Spoiler Wing */}
      <mesh castShadow position={[0, 0.85, 1.05]}>
        <boxGeometry args={[1.5, 0.08, 0.35]} />
        <meshStandardMaterial color={trim} metalness={0.5} />
      </mesh>
      {/* Driver Torso & Helmet */}
      <mesh castShadow position={[0, 0.68, 0.1]}>
        <capsuleGeometry args={[0.22, 0.25, 6, 10]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
      <mesh castShadow position={[0, 1.06, 0.1]}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshStandardMaterial color={helmet} metalness={0.4} roughness={0.2} />
      </mesh>
      {/* Steering Wheel */}
      <mesh position={[0, 0.72, -0.25]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[0.14, 0.03, 6, 12]} />
        <meshStandardMaterial color="#090B1A" />
      </mesh>
      {/* 4 Wheels with Rims */}
      {[
        [-0.86, 0.28, -0.78],
        [0.86, 0.28, -0.78],
        [-0.88, 0.3, 0.78],
        [0.88, 0.3, 0.78],
      ].map(([wx, wy, wz], i) => (
        <group
          key={i}
          ref={wheelRefs ? (el) => { wheelRefs.current[i] = el; } : undefined}
          position={[wx, wy, wz]}
        >
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.3, 0.3, 0.26, 14]} />
            <meshStandardMaterial color="#111827" roughness={0.85} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.18, 0.18, 0.28, 12]} />
            <meshStandardMaterial color={trim} metalness={0.8} roughness={0.2} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function RacingLoop({
  inputRef,
  playerRef,
  ai1Ref,
  ai2Ref,
  selectedKart,
  collectedCoins,
  isPaused,
  finished,
  onHudUpdate,
  onCollectCoin,
  onRaceFinish,
}) {
  const { camera } = useThree();
  const wheelRefs = useRef([]);
  const wheelSpin = useRef(0);
  const pState = useRef({ x: 34, z: 2, yaw: 0, speed: 0, lap: 1, lastQuadrant: 0 });
  const ai1 = useRef({ angle: 0.05, lap: 1, speed: 0.54 });
  const ai2 = useRef({ angle: 0.02, lap: 1, speed: 0.49 });

  const kSpec = KART_SPECS[selectedKart] || KART_SPECS.purple;

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const ps = pState.current;

    if (!isPaused && !finished) {
      const inp = inputRef.current;
      const maxSpeed = inp.brake ? kSpec.maxSpeed + 4 : kSpec.maxSpeed;
      if (inp.forward) ps.speed += 24 * dt;
      else if (inp.backward) ps.speed -= 20 * dt;
      else ps.speed *= Math.pow(0.35, dt);

      ps.speed = THREE.MathUtils.clamp(ps.speed, -10, maxSpeed);

      const turnRate = inp.brake ? kSpec.turn + 0.85 : kSpec.turn;
      const steerFactor = Math.min(1, Math.abs(ps.speed) / 4);
      const dir = ps.speed >= 0 ? 1 : -1;
      if (inp.left) ps.yaw += turnRate * steerFactor * dir * dt;
      if (inp.right) ps.yaw -= turnRate * steerFactor * dir * dt;

      ps.x += -Math.sin(ps.yaw) * ps.speed * dt;
      ps.z += -Math.cos(ps.yaw) * ps.speed * dt;

      const norm = Math.hypot(ps.x / 34, ps.z / 22);
      if (norm > 1.21) {
        ps.x *= 1.21 / norm;
        ps.z *= 1.21 / norm;
        ps.speed *= 0.85;
      } else if (norm < 0.79) {
        ps.x *= 0.79 / norm;
        ps.z *= 0.79 / norm;
        ps.speed *= 0.85;
      }

      wheelSpin.current -= ps.speed * dt * 2.8;
      wheelRefs.current.forEach((w) => {
        if (w) w.rotation.x = wheelSpin.current;
      });

      for (const c of RACE_COINS) {
        if (!collectedCoins.includes(c.id) && Math.hypot(ps.x - c.x, ps.z - c.z) < 2.6) {
          onCollectCoin(c.id);
        }
      }

      let ang = Math.atan2(-ps.z, ps.x);
      if (ang < 0) ang += Math.PI * 2;
      const quad = Math.floor((ang / (Math.PI * 2)) * 4);
      if (ps.lastQuadrant === 3 && quad === 0) {
        if (ps.lap >= 3) {
          onRaceFinish(computePlace(ps.lap, ang, ai1.current, ai2.current));
        } else {
          ps.lap += 1;
          soundEngine.playCheckpoint();
        }
      }
      ps.lastQuadrant = quad;

      [ai1.current, ai2.current].forEach((ai, idx) => {
        ai.angle += ai.speed * dt;
        if (ai.angle >= Math.PI * 2) {
          ai.angle -= Math.PI * 2;
          ai.lap += 1;
        }
        const pt = getTrackPoint(-ai.angle, idx === 0 ? -2.2 : 2.2);
        const nextPt = getTrackPoint(-(ai.angle + 0.05), idx === 0 ? -2.2 : 2.2);
        const ref = idx === 0 ? ai1Ref.current : ai2Ref.current;
        if (ref) {
          ref.position.set(pt.x, 0, pt.z);
          ref.rotation.y = Math.atan2(pt.x - nextPt.x, pt.z - nextPt.z);
        }
      });

      const place = computePlace(ps.lap, ang, ai1.current, ai2.current);
      onHudUpdate(ps.lap, place, Math.round(Math.abs(ps.speed) * 3.8));
    }

    if (playerRef.current) {
      playerRef.current.position.set(ps.x, 0, ps.z);
      playerRef.current.rotation.y = ps.yaw;
    }

    const camTarget = new THREE.Vector3(
      ps.x + Math.sin(ps.yaw) * 8.5,
      4.1,
      ps.z + Math.cos(ps.yaw) * 8.5
    );
    camera.position.lerp(camTarget, 1 - Math.exp(-8 * dt));
    camera.lookAt(ps.x, 0.9, ps.z);
  });

  return (
    <>
      <DetailedKart
        kartRef={playerRef}
        body={kSpec.body}
        trim={kSpec.trim}
        helmet={kSpec.helmet}
        wheelRefs={wheelRefs}
      />
      <DetailedKart kartRef={ai1Ref} body="#F97316" trim="#FFFFFF" helmet="#FFE66D" />
      <DetailedKart kartRef={ai2Ref} body="#A3FF5F" trim="#090B1A" helmet="#FF4FA3" />
    </>
  );
}

function computePlace(pLap, pAng, ai1, ai2) {
  const pProg = pLap * 10 + pAng;
  const a1Prog = ai1.lap * 10 + ai1.angle;
  const a2Prog = ai2.lap * 10 + ai2.angle;
  let rank = 1;
  if (a1Prog > pProg) rank += 1;
  if (a2Prog > pProg) rank += 1;
  return rank;
}

export default function RacingGame({ onExit }) {
  const { isPaused, setPaused, settings, selectedKart, setSelectedKart, completeGame } = useGameStore();
  const inputRef = useKeyboardControls();
  const playerRef = useRef();
  const ai1Ref = useRef();
  const ai2Ref = useRef();

  const [lap, setLap] = useState(1);
  const [place, setPlace] = useState(1);
  const [speedKmh, setSpeedKmh] = useState(0);
  const [collectedCoins, setCollectedCoins] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const [finalPlace, setFinalPlace] = useState(1);
  const [raceKey, setRaceKey] = useState(0);

  useEffect(() => {
    if (isPaused || finished) return undefined;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [isPaused, finished]);

  const handleRestart = useCallback(() => {
    setLap(1);
    setPlace(1);
    setCollectedCoins([]);
    setElapsed(0);
    setFinished(false);
    setPaused(false);
    setRaceKey((k) => k + 1);
  }, [setPaused]);

  const handleCollectCoin = useCallback((id) => {
    setCollectedCoins((prev) => {
      if (prev.includes(id)) return prev;
      soundEngine.playStarCollect();
      return [...prev, id];
    });
  }, []);

  const handleFinish = useCallback(
    (rank) => {
      if (finished) return;
      setFinished(true);
      setFinalPlace(rank);
      soundEngine.playMissionComplete();
      const base = rank === 1 ? 800 : rank === 2 ? 550 : 350;
      const score = base + collectedCoins.length * 50;
      completeGame('racing', score, rank === 1 ? 750 : 400);
      confetti({ particleCount: 120, spread: 85, origin: { y: 0.6 } });
    },
    [finished, collectedCoins.length, completeGame]
  );

  const placeLabel = place === 1 ? '1ST' : place === 2 ? '2ND' : '3RD';

  return (
    <div className="relative h-full w-full">
      <GameHUD
        title="FATIMA KART RACING"
        objectiveText={`Lap ${lap}/3 • Position: ${placeLabel}/3 • Coins: ${collectedCoins.length}/4`}
        timer={`${elapsed}s`}
        rightBadge={`${speedKmh} KM/H`}
        onRestart={handleRestart}
        onExit={onExit}
        extraControlsHint="WASD/Arrows: Drive • Space: Drift Boost • Complete 3 Laps!"
      />

      <div className="fixed left-3 top-24 z-20 flex flex-wrap gap-1.5 sm:left-4">
        {Object.entries(KART_SPECS).map(([id, k]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedKart(id);
            }}
            className={`cursor-pointer rounded-xl border px-3 py-1.5 font-orbitron text-[10px] font-bold backdrop-blur-md transition ${
              selectedKart === id
                ? 'border-[#FFE66D] bg-[#FFE66D]/25 text-[#FFE66D]'
                : 'border-white/15 bg-[#090B1A]/75 text-white/75 hover:text-white'
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>

      <Canvas
        key={raceKey}
        shadows={settings.graphics !== 'low'}
        dpr={settings.graphics === 'high' ? [1, 2] : [1, 1.3]}
        camera={{ position: [34, 6, 12], fov: 58 }}
      >
        <Sky sunPosition={[30, 35, 10]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[20, 35, 20]} intensity={1.4} castShadow={settings.graphics !== 'low'} />

        <RacingTrack collectedCoins={collectedCoins} />
        <RacingLoop
          inputRef={inputRef}
          playerRef={playerRef}
          ai1Ref={ai1Ref}
          ai2Ref={ai2Ref}
          selectedKart={selectedKart}
          collectedCoins={collectedCoins}
          isPaused={isPaused}
          finished={finished}
          onHudUpdate={(l, p, s) => {
            setLap(l);
            setPlace(p);
            setSpeedKmh(s);
          }}
          onCollectCoin={handleCollectCoin}
          onRaceFinish={handleFinish}
        />
      </Canvas>

      <GameControls mode="driving" inputRef={inputRef} />

      {isPaused && !finished && (
        <PauseMenu onResume={() => setPaused(false)} onRestart={handleRestart} onExit={onExit} />
      )}

      {finished && (
        <GameOver
          title={finalPlace === 1 ? '1ST PLACE CHAMPION!' : `FINISHED ${finalPlace === 2 ? '2ND' : '3RD'}!`}
          subtitle={finalPlace === 1 ? 'KART RACING LEGEND!' : 'GREAT RACE! TRY FOR 1ST!'}
          xpReward={finalPlace === 1 ? 750 : 400}
          badgeName={finalPlace === 1 ? 'KART CHAMPION' : undefined}
          score={(finalPlace === 1 ? 800 : finalPlace === 2 ? 550 : 350) + collectedCoins.length * 50}
          onRestart={handleRestart}
          onExit={onExit}
        />
      )}
    </div>
  );
}
