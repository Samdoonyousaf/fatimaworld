import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Sky, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { useGameStore } from '../../../stores/gameStore';
import { useKeyboardControls } from '../../../hooks/useKeyboardControls';
import { soundEngine } from '../../../utils/sound';
import GameHUD from '../../gaming/GameHUD';
import GameControls from '../../gaming/GameControls';
import PauseMenu from '../../gaming/PauseMenu';
import GameOver from '../../gaming/GameOver';
import Vehicle from './Vehicle';
import DrivingWorld, { CITY_COINS } from './DrivingWorld';

const VEHICLES = [
  { id: 'sports', label: 'Fatima Pink' },
  { id: 'compact', label: 'Doom Emerald' },
  { id: 'offroad', label: 'Latveria Silver' },
];

function CoinBurst({ bursts }) {
  return bursts.map((b) => (
    <group key={b.id} position={[b.x, 1.3, b.z]}>
      <Sparkles count={24} scale={3.2} size={6} speed={2.5} color="#FFE66D" />
    </group>
  ));
}

function DrivingLoop({
  carStateRef,
  cameraMode,
  collectedCoins,
  isPaused,
  isCompleted,
  onCollectCoin,
  onFinish,
}) {
  const { camera } = useThree();
  const smoothLookAt = useRef(new THREE.Vector3(0, 1.2, 36));

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const st = carStateRef.current;

    if (cameraMode === 'chase') {
      const dist = 8.4 + Math.min(3.0, Math.abs(st.speed) * 0.08);
      const desiredPos = new THREE.Vector3(
        st.x + Math.sin(st.yaw) * dist,
        3.5 + Math.min(0.8, Math.abs(st.speed) * 0.02),
        st.z + Math.cos(st.yaw) * dist
      );
      const damp = 1 - Math.exp(-7.5 * dt);
      camera.position.lerp(desiredPos, damp);

      const desiredLook = new THREE.Vector3(
        st.x - Math.sin(st.yaw) * 4.5,
        1.25,
        st.z - Math.cos(st.yaw) * 4.5
      );
      smoothLookAt.current.lerp(desiredLook, 1 - Math.exp(-10 * dt));
      camera.lookAt(smoothLookAt.current);

      const targetFov = 54 + Math.min(12, Math.abs(st.speed) * 0.32);
      if (Math.abs(camera.fov - targetFov) > 0.1) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.1);
        camera.updateProjectionMatrix();
      }
    } else {
      camera.position.set(st.x - Math.sin(st.yaw) * 0.35, 1.45, st.z - Math.cos(st.yaw) * 0.35);
      camera.lookAt(st.x - Math.sin(st.yaw) * 14, 1.2, st.z - Math.cos(st.yaw) * 14);
    }

    if (isPaused || isCompleted) return;

    for (const c of CITY_COINS) {
      if (!collectedCoins.includes(c.id) && Math.hypot(st.x - c.x, st.z - c.z) < 2.8) {
        onCollectCoin(c);
      }
    }

    if (collectedCoins.length >= 10 && Math.hypot(st.x - 0, st.z - -44) < 6.0) {
      onFinish();
    }
  });

  return null;
}

export default function DrivingGame({ onExit }) {
  const { isPaused, setPaused, settings, selectedVehicle, setSelectedVehicle, completeGame } = useGameStore();
  const inputRef = useKeyboardControls();
  const carStateRef = useRef({ x: 0, z: 36, yaw: 0, speed: 0 });

  const [collectedCoins, setCollectedCoins] = useState([]);
  const [bursts, setBursts] = useState([]);
  const [speedKmh, setSpeedKmh] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [cameraMode, setCameraMode] = useState('chase');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (isPaused || completed) return undefined;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [isPaused, completed]);

  const resetVehicle = useCallback(() => {
    carStateRef.current = { x: 0, z: 36, yaw: 0, speed: 0 };
    soundEngine.playClick();
  }, []);

  const handleRestart = useCallback(() => {
    carStateRef.current = { x: 0, z: 36, yaw: 0, speed: 0 };
    setCollectedCoins([]);
    setBursts([]);
    setCompleted(false);
    setPaused(false);
  }, [setPaused]);

  const handleCollectCoin = useCallback((coin) => {
    setCollectedCoins((prev) => {
      if (prev.includes(coin.id)) return prev;
      soundEngine.playStarCollect();
      const burstId = `${coin.id}-${Date.now()}`;
      setBursts((b) => [...b, { id: burstId, x: coin.x, z: coin.z }]);
      window.setTimeout(() => {
        setBursts((b) => b.filter((item) => item.id !== burstId));
      }, 900);
      return [...prev, coin.id];
    });
  }, []);

  const handleFinish = useCallback(() => {
    if (completed) return;
    setCompleted(true);
    soundEngine.playMissionComplete();
    completeGame('driving', 600, 600);
    confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } });
  }, [completed, completeGame]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'KeyR') resetVehicle();
      if (e.code === 'KeyC') setCameraMode((m) => (m === 'chase' ? 'hood' : 'chase'));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [resetVehicle]);

  return (
    <div className="relative h-full w-full">
      <GameHUD
        title="FATIMA CITY DRIVER"
        objectiveText={
          collectedCoins.length < 10
            ? `Collect 10 Birthday Coins (${collectedCoins.length}/10)`
            : 'Drive into the Glowing Party Plaza (North)!'
        }
        score={collectedCoins.length * 60}
        timer={`${elapsed}s`}
        rightBadge={`${speedKmh} KM/H`}
        onRestart={handleRestart}
        onExit={onExit}
        extraControlsHint="WASD/Arrows: Drive • Space: Handbrake/Drift • C: Camera • R: Reset Vehicle"
      />

      {/* Vehicle Selector Bar */}
      <div className="fixed left-3 top-24 z-20 flex flex-wrap gap-1.5 sm:left-4">
        {VEHICLES.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedVehicle(v.id);
            }}
            className={`cursor-pointer rounded-xl border px-3 py-1.5 font-orbitron text-[10px] font-bold backdrop-blur-md transition ${
              selectedVehicle === v.id
                ? 'border-[#22D3EE] bg-[#22D3EE]/25 text-[#22D3EE]'
                : 'border-white/15 bg-[#090B1A]/75 text-white/75 hover:text-white'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <Canvas
        shadows={settings.graphics !== 'low'}
        dpr={settings.graphics === 'high' ? [1, 2] : [1, 1.4]}
        camera={{ position: [0, 4, 50], fov: 54 }}
      >
        <color attach="background" args={['#261C47']} />
        <fog attach="fog" args={['#261C47', 48, 150]} />
        <Sky sunPosition={[60, 8, -80]} turbidity={6} rayleigh={2.5} mieCoefficient={0.01} />
        <hemisphereLight args={['#FDE68A', '#1E1B4B', 0.85]} />
        <directionalLight
          position={[45, 35, -35]}
          intensity={1.8}
          color="#FFC88A"
          castShadow={settings.graphics !== 'low'}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-60}
          shadow-camera-right={60}
          shadow-camera-top={60}
          shadow-camera-bottom={-60}
        />

        <Suspense fallback={null}>
          <Environment resolution={64}>
            <Lightformer form="rect" intensity={2} color="#FDE68A" scale={[10, 4, 1]} position={[0, 8, -10]} />
            <Lightformer form="rect" intensity={1.5} color="#48FF91" scale={[8, 3, 1]} position={[-10, 4, 5]} rotation={[0, Math.PI / 2, 0]} />
            <Lightformer form="rect" intensity={1.5} color="#38BDF8" scale={[8, 3, 1]} position={[10, 4, 5]} rotation={[0, -Math.PI / 2, 0]} />
          </Environment>
          <DrivingWorld collectedCoins={collectedCoins} />
          <CoinBurst bursts={bursts} />
          <Vehicle
            vehicleType={selectedVehicle}
            inputRef={inputRef}
            carStateRef={carStateRef}
            isPaused={isPaused}
            isCompleted={completed}
            onSpeedChange={setSpeedKmh}
          />
        </Suspense>
        <DrivingLoop
          carStateRef={carStateRef}
          cameraMode={cameraMode}
          collectedCoins={collectedCoins}
          isPaused={isPaused}
          isCompleted={completed}
          onCollectCoin={handleCollectCoin}
          onFinish={handleFinish}
        />
      </Canvas>

      <GameControls
        mode="driving"
        inputRef={inputRef}
        onCameraToggle={() => setCameraMode((m) => (m === 'chase' ? 'hood' : 'chase'))}
        onReset={resetVehicle}
      />

      {isPaused && !completed && (
        <PauseMenu onResume={() => setPaused(false)} onRestart={handleRestart} onExit={onExit} />
      )}

      {completed && (
        <GameOver
          title="PARTY PLAZA REACHED!"
          subtitle="CITY DRIVER CHAMPION"
          xpReward={600}
          badgeName="CITY DRIVER"
          score={600}
          onRestart={handleRestart}
          onExit={onExit}
        />
      )}
    </div>
  );
}
