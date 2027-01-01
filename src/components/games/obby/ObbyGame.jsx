import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
import ObbyWorld, { getObbyCourse } from './ObbyWorld';

const DIFFICULTIES = [
  { id: 'easy', label: 'EASY: Birthday Island' },
  { id: 'medium', label: 'MEDIUM: Rainbow Run' },
  { id: 'hard', label: 'HARD: Sky Challenge' },
];

function ObbyPlayerAndLoop({
  course,
  platformRefs,
  platformActiveRef,
  inputRef,
  playerPosRef,
  checkpointRef,
  collectedStars,
  isPaused,
  isCompleted,
  onCollectStar,
  onCheckpoint,
  onFinish,
}) {
  const playerMeshRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const velY = useRef(0);
  const velX = useRef(0);
  const velZ = useRef(0);
  const jumpsLeft = useRef(2);
  const prevJumpPressed = useRef(false);
  const facing = useRef(Math.PI);
  const { camera } = useThree();

  useFrame(({ clock }, delta) => {
    if (!playerMeshRef.current) return;
    const p = playerPosRef.current;

    camera.position.lerp(new THREE.Vector3(p.x, p.y + 5.2, p.z + 9.5), 0.14);
    camera.lookAt(p.x, p.y + 1.0, p.z - 2);

    if (isPaused || isCompleted) return;
    const dt = Math.min(delta, 0.05);
    const inp = inputRef.current;

    const speed = inp.sprint ? 10.2 : 7.6;
    let mx = 0;
    let mz = 0;
    if (inp.forward) mz -= 1;
    if (inp.backward) mz += 1;
    if (inp.left) mx -= 1;
    if (inp.right) mx += 1;

    if (mx !== 0 || mz !== 0) {
      const len = Math.hypot(mx, mz);
      mx /= len;
      mz /= len;
      velX.current = THREE.MathUtils.lerp(velX.current, mx * speed, 0.25);
      velZ.current = THREE.MathUtils.lerp(velZ.current, mz * speed, 0.25);
      facing.current = Math.atan2(mx, mz);

      const t = clock.getElapsedTime() * 11;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x = Math.sin(t) * 0.65;
        rightLegRef.current.rotation.x = -Math.sin(t) * 0.65;
      }
      if (leftArmRef.current && rightArmRef.current) {
        leftArmRef.current.rotation.x = -Math.sin(t) * 0.55;
        rightArmRef.current.rotation.x = Math.sin(t) * 0.55;
      }
    } else {
      velX.current *= 0.85;
      velZ.current *= 0.85;
      if (leftLegRef.current && rightLegRef.current) {
        leftLegRef.current.rotation.x *= 0.8;
        rightLegRef.current.rotation.x *= 0.8;
      }
    }

    p.x += velX.current * dt;
    p.z += velZ.current * dt;

    if (inp.jump && !prevJumpPressed.current && jumpsLeft.current > 0) {
      velY.current = 9.4;
      jumpsLeft.current -= 1;
      soundEngine.playJump();
    }
    prevJumpPressed.current = inp.jump;

    velY.current -= 24 * dt;
    p.y += velY.current * dt;

    let landed = false;
    course.platforms.forEach((plat, idx) => {
      if (platformActiveRef.current[idx] === false) return;
      const platGroup = platformRefs.current[idx];
      const px = platGroup ? platGroup.position.x : plat.x;
      const py = plat.y;
      const pz = plat.z;

      if (
        Math.abs(p.x - px) <= plat.w / 2 + 0.35 &&
        Math.abs(p.z - pz) <= plat.d / 2 + 0.35 &&
        p.y <= py + 0.18 &&
        p.y >= py - 1.1 &&
        velY.current <= 0
      ) {
        p.y = py;
        velY.current = plat.bounce ? 14.8 : 0;
        if (plat.bounce) {
          soundEngine.playJump();
          jumpsLeft.current = 1;
        } else {
          jumpsLeft.current = 2;
        }
        landed = true;

        if (plat.checkpoint) {
          checkpointRef.current = { x: px, y: py + 0.5, z: pz };
          onCheckpoint();
        }
        if (plat.finish) {
          onFinish();
        }
      }
    });

    if (!landed && p.y < -8) {
      const cp = checkpointRef.current;
      p.set(cp.x, cp.y, cp.z);
      velY.current = 0;
      velX.current = 0;
      velZ.current = 0;
      soundEngine.playWarning();
    }

    for (const st of course.stars) {
      if (!collectedStars.includes(st.id) && Math.hypot(p.x - st.x, p.z - st.z) < 1.9) {
        onCollectStar(st.id);
      }
    }

    playerMeshRef.current.position.copy(p);
    playerMeshRef.current.rotation.y = facing.current;
  });

  return (
    <group ref={playerMeshRef} position={[0, 0, 0]}>
      {/* Legs */}
      <mesh ref={leftLegRef} castShadow position={[-0.14, 0.35, 0]}>
        <capsuleGeometry args={[0.09, 0.32, 6, 8]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
      <mesh ref={rightLegRef} castShadow position={[0.14, 0.35, 0]}>
        <capsuleGeometry args={[0.09, 0.32, 6, 8]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
      {/* Hoodie Torso */}
      <mesh castShadow position={[0, 0.85, 0]}>
        <capsuleGeometry args={[0.24, 0.4, 8, 12]} />
        <meshStandardMaterial color="#FF4FA3" roughness={0.4} />
      </mesh>
      {/* Arms */}
      <mesh ref={leftArmRef} castShadow position={[-0.34, 0.92, 0]}>
        <capsuleGeometry args={[0.08, 0.3, 6, 8]} />
        <meshStandardMaterial color="#22D3EE" />
      </mesh>
      <mesh ref={rightArmRef} castShadow position={[0.34, 0.92, 0]}>
        <capsuleGeometry args={[0.08, 0.3, 6, 8]} />
        <meshStandardMaterial color="#22D3EE" />
      </mesh>
      {/* Head & Cap */}
      <mesh castShadow position={[0, 1.42, 0]}>
        <sphereGeometry args={[0.24, 14, 14]} />
        <meshStandardMaterial color="#FCD5B5" />
      </mesh>
      <mesh castShadow position={[0, 1.52, 0]}>
        <sphereGeometry args={[0.25, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#FFE66D" />
      </mesh>
    </group>
  );
}

export default function ObbyGame({ onExit }) {
  const { isPaused, setPaused, settings, obbyDifficulty, setObbyDifficulty, completeGame } = useGameStore();
  const inputRef = useKeyboardControls();
  const course = useMemo(() => getObbyCourse(obbyDifficulty), [obbyDifficulty]);
  const platformRefs = useRef([]);
  const platformActiveRef = useRef({});
  const playerPosRef = useRef(new THREE.Vector3(0, 0.2, 0));
  const checkpointRef = useRef({ x: 0, y: 0.5, z: 0 });

  const [collectedStars, setCollectedStars] = useState([]);
  const [elapsed, setElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (isPaused || completed) return undefined;
    const t = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(t);
  }, [isPaused, completed]);

  const handleRestart = useCallback(() => {
    playerPosRef.current.set(0, 0.2, 0);
    checkpointRef.current = { x: 0, y: 0.5, z: 0 };
    setCollectedStars([]);
    setElapsed(0);
    setCompleted(false);
    setPaused(false);
  }, [setPaused]);

  const handleFinish = useCallback(() => {
    if (completed) return;
    setCompleted(true);
    soundEngine.playMissionComplete();
    const score = Math.max(200, 500 + collectedStars.length * 100 - elapsed * 3);
    completeGame('obby', score, 500);
    confetti({ particleCount: 110, spread: 80, origin: { y: 0.6 } });
  }, [completed, collectedStars.length, elapsed, completeGame]);

  return (
    <div className="relative h-full w-full">
      <GameHUD
        title="FATIMA OBBY WORLD"
        objectiveText="Reach the Sky Finish Portal! (Watch out for disappearing yellow platforms!)"
        timer={`${elapsed}s`}
        rightBadge={`STARS: ${collectedStars.length}/3`}
        onRestart={handleRestart}
        onExit={onExit}
        extraControlsHint="WASD/Arrows: Move • Space (x2): Double Jump • Bounce on green pads!"
      />

      <div className="fixed left-3 top-24 z-20 flex flex-wrap gap-1.5 sm:left-4">
        {DIFFICULTIES.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setObbyDifficulty(d.id);
              handleRestart();
            }}
            className={`cursor-pointer rounded-xl border px-3 py-1.5 font-orbitron text-[10px] font-bold backdrop-blur-md transition ${
              obbyDifficulty === d.id
                ? 'border-[#A3FF5F] bg-[#A3FF5F]/25 text-[#A3FF5F]'
                : 'border-white/15 bg-[#090B1A]/75 text-white/75 hover:text-white'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <Canvas
        shadows={settings.graphics !== 'low'}
        dpr={settings.graphics === 'high' ? [1, 2] : [1, 1.3]}
        camera={{ position: [0, 5, 10], fov: 55 }}
      >
        <Sky sunPosition={[20, 40, 20]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[15, 30, 15]} intensity={1.35} castShadow={settings.graphics !== 'low'} />

        <ObbyWorld
          course={course}
          platformRefs={platformRefs}
          platformActiveRef={platformActiveRef}
          collectedStars={collectedStars}
          playerPosRef={playerPosRef}
          isPaused={isPaused}
          onHit={() => soundEngine.playWarning()}
        />

        <ObbyPlayerAndLoop
          course={course}
          platformRefs={platformRefs}
          platformActiveRef={platformActiveRef}
          inputRef={inputRef}
          playerPosRef={playerPosRef}
          checkpointRef={checkpointRef}
          collectedStars={collectedStars}
          isPaused={isPaused}
          isCompleted={completed}
          onCollectStar={(id) => {
            setCollectedStars((prev) => {
              if (prev.includes(id)) return prev;
              soundEngine.playStarCollect();
              return [...prev, id];
            });
          }}
          onCheckpoint={() => soundEngine.playCheckpoint()}
          onFinish={handleFinish}
        />
      </Canvas>

      <GameControls mode="third-person" inputRef={inputRef} />

      {isPaused && !completed && (
        <PauseMenu onResume={() => setPaused(false)} onRestart={handleRestart} onExit={onExit} />
      )}

      {completed && (
        <GameOver
          title="SKY PORTAL REACHED!"
          subtitle="OBBY CHAMPION!"
          xpReward={500}
          badgeName="SKY JUMPER"
          score={Math.max(200, 500 + collectedStars.length * 100 - elapsed * 3)}
          onRestart={handleRestart}
          onExit={onExit}
        />
      )}
    </div>
  );
}
