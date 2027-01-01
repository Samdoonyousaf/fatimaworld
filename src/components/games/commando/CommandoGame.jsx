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
import CommandoPlayer from './CommandoPlayer';
import CommandoWorld from './CommandoWorld';

const HIDING_SPOTS = [
  { x: -7, z: 6 },
  { x: 8, z: -2 },
  { x: -9, z: -16 },
  { x: 9, z: -20 },
];

const STARS_POS = [
  { id: 0, x: -14, z: 2 },
  { id: 1, x: 14, z: -12 },
  { id: 2, x: 0, z: -26 },
];

function CommandoSceneLoop({
  inputRef,
  playerPosRef,
  yawRef,
  pitchRef,
  collectedStars,
  companionRescued,
  isPaused,
  isCompleted,
  onCollectStar,
  onRescueCompanion,
  onExtract,
  onHiddenChange,
  heliPropRef,
}) {
  const { camera } = useThree();

  useFrame(() => {
    if (heliPropRef.current) {
      heliPropRef.current.rotation.y += 0.25;
    }

    // Smooth third-person follow camera
    const p = playerPosRef.current;
    const dist = 7.5;
    const camX = p.x + Math.sin(yawRef.current) * Math.cos(pitchRef.current) * dist;
    const camY = Math.max(1.5, p.y + 2.6 + Math.sin(pitchRef.current) * dist);
    const camZ = p.z + Math.cos(yawRef.current) * Math.cos(pitchRef.current) * dist;
    camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.14);
    camera.lookAt(p.x, p.y + 1.4, p.z);

    if (isPaused || isCompleted) return;

    // Check hiding spot
    const hidden = HIDING_SPOTS.some((s) => Math.hypot(p.x - s.x, p.z - s.z) < 2.2);
    onHiddenChange(hidden);

    // Check star collection
    for (const st of STARS_POS) {
      if (!collectedStars.includes(st.id) && Math.hypot(p.x - st.x, p.z - st.z) < 2.0) {
        onCollectStar(st.id);
      }
    }

    // Check companion rescue
    if (!companionRescued && Math.hypot(p.x - 0, p.z - -32) < 3.0) {
      onRescueCompanion();
    }

    // Check helicopter extraction
    if (
      collectedStars.length === 3 &&
      companionRescued &&
      Math.hypot(p.x - 22, p.z - -30) < 4.5
    ) {
      onExtract();
    }
  });

  return null;
}

export default function CommandoGame({ onExit }) {
  const { isPaused, setPaused, settings, completeGame } = useGameStore();
  const inputRef = useKeyboardControls();
  const playerPosRef = useRef(new THREE.Vector3(0, 0, 20));
  const yawRef = useRef(0);
  const pitchRef = useRef(0.28);
  const zoomRef = useRef(7.5);
  const heliPropRef = useRef();

  const [collectedStars, setCollectedStars] = useState([]);
  const [companionRescued, setCompanionRescued] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [alertFlash, setAlertFlash] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [gameKey, setGameKey] = useState(0);
  const lastDetectTime = useRef(0);

  const handleRestart = useCallback(() => {
    playerPosRef.current.set(0, 0, 20);
    yawRef.current = 0;
    setCollectedStars([]);
    setCompanionRescued(false);
    setIsHidden(false);
    setAlertFlash(false);
    setCompleted(false);
    setPaused(false);
    setGameKey((k) => k + 1);
  }, [setPaused]);

  const handleCollectStar = useCallback((id) => {
    setCollectedStars((prev) => {
      if (prev.includes(id)) return prev;
      soundEngine.playStarCollect();
      return [...prev, id];
    });
  }, []);

  const handleRescueCompanion = useCallback(() => {
    setCompanionRescued((prev) => {
      if (!prev) soundEngine.playCheckpoint();
      return true;
    });
  }, []);

  const handleDetect = useCallback(() => {
    const now = performance.now();
    if (now - lastDetectTime.current < 1500) return;
    lastDetectTime.current = now;
    soundEngine.playWarning();
    setAlertFlash(true);
    // Push player back to safe start checkpoint
    playerPosRef.current.set(0, 0, 20);
    window.setTimeout(() => setAlertFlash(false), 1400);
  }, []);

  const handleExtract = useCallback(() => {
    if (completed) return;
    setCompleted(true);
    soundEngine.playMissionComplete();
    completeGame('commando', 1000, 1000);
    confetti({ particleCount: 120, spread: 85, origin: { y: 0.6 } });
  }, [completed, completeGame]);

  // Mouse drag camera rotation
  useEffect(() => {
    let dragging = false;
    const onDown = () => { dragging = true; };
    const onUp = () => { dragging = false; };
    const onMove = (e) => {
      if (!dragging) return;
      yawRef.current -= e.movementX * 0.005 * settings.sensitivity;
      pitchRef.current = THREE.MathUtils.clamp(
        pitchRef.current + e.movementY * 0.004 * settings.sensitivity,
        0.05,
        0.95
      );
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointermove', onMove);
    };
  }, [settings.sensitivity]);

  const objectiveText =
    collectedStars.length < 3
      ? `Collect 3 Birthday Stars (${collectedStars.length}/3)`
      : !companionRescued
      ? 'Rescue the Companion at North Lab (0, -32)'
      : 'Reach the Helicopter Extraction Pad (East)!';

  return (
    <div className="relative h-full w-full">
      <GameHUD
        title="MISSION: OPERATION BIRTHDAY"
        objectiveText={objectiveText}
        rightBadge={`STARS: ${collectedStars.length}/3 ${isHidden ? '• HIDDEN' : ''}`}
        onRestart={handleRestart}
        onExit={onExit}
        extraControlsHint="WASD: Move • Shift: Sprint • Space: Jump • Drag Mouse: Rotate Camera • Hide in green bushes!"
      />

      {alertFlash && (
        <div className="pointer-events-none fixed inset-x-0 top-24 z-30 flex justify-center">
          <div className="rounded-xl border-2 border-red-500 bg-red-600/80 px-5 py-2 font-orbitron text-xs font-black tracking-widest text-white shadow-lg">
            SPOTTED BY PATROL! RETURNING TO CHECKPOINT
          </div>
        </div>
      )}

      <Canvas
        key={gameKey}
        shadows={settings.graphics !== 'low'}
        dpr={settings.graphics === 'high' ? [1, 2] : [1, 1.3]}
        camera={{ position: [0, 4, 28], fov: 55 }}
      >
        <Sky sunPosition={[40, 25, -40]} />
        <fog attach="fog" args={['#0c192c', 35, 110]} />
        <ambientLight intensity={0.55} />
        <directionalLight
          position={[25, 35, 20]}
          intensity={1.5}
          castShadow={settings.graphics !== 'low'}
          shadow-mapSize={[1024, 1024]}
        />

        <CommandoWorld
          playerPosRef={playerPosRef}
          collectedStars={collectedStars}
          companionRescued={companionRescued}
          isHidden={isHidden}
          isPaused={isPaused}
          isCompleted={completed}
          onDetect={handleDetect}
          heliPropRef={heliPropRef}
        />

        <CommandoPlayer
          inputRef={inputRef}
          playerPosRef={playerPosRef}
          yawRef={yawRef}
          isPaused={isPaused}
          isCompleted={completed}
        />

        <CommandoSceneLoop
          inputRef={inputRef}
          playerPosRef={playerPosRef}
          yawRef={yawRef}
          pitchRef={pitchRef}
          collectedStars={collectedStars}
          companionRescued={companionRescued}
          isPaused={isPaused}
          isCompleted={completed}
          onCollectStar={handleCollectStar}
          onRescueCompanion={handleRescueCompanion}
          onExtract={handleExtract}
          onHiddenChange={setIsHidden}
          heliPropRef={heliPropRef}
        />
      </Canvas>

      <GameControls mode="third-person" inputRef={inputRef} />

      {isPaused && !completed && (
        <PauseMenu
          onResume={() => setPaused(false)}
          onRestart={handleRestart}
          onExit={onExit}
        />
      )}

      {completed && (
        <GameOver
          title="MISSION COMPLETED!"
          subtitle="LEGENDARY PLAYER!"
          xpReward={1000}
          badgeName="BIRTHDAY HERO BADGE"
          score={1000}
          onRestart={handleRestart}
          onExit={onExit}
        />
      )}
    </div>
  );
}
