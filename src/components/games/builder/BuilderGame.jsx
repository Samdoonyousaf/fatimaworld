import { useCallback, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import confetti from 'canvas-confetti';
import { FolderOpen, RotateCcw, RotateCw, Save, Trash2 } from 'lucide-react';
import { useGameStore } from '../../../stores/gameStore';
import { useKeyboardControls } from '../../../hooks/useKeyboardControls';
import { soundEngine } from '../../../utils/sound';
import GameHUD from '../../gaming/GameHUD';
import PauseMenu from '../../gaming/PauseMenu';

const BLOCK_TYPES = [
  { id: 'grass', label: 'Grass', color: '#4ADE80' },
  { id: 'stone', label: 'Stone', color: '#64748B' },
  { id: 'wood', label: 'Wood', color: '#92400E' },
  { id: 'brick', label: 'Brick', color: '#DC2626' },
  { id: 'glass', label: 'Glass', color: '#67E8F9', transparent: true },
  { id: 'sand', label: 'Sand', color: '#FDE68A' },
  { id: 'pink', label: 'Pink', color: '#FF4FA3' },
  { id: 'purple', label: 'Purple', color: '#8B5CF6' },
  { id: 'gold', label: 'Gold', color: '#FFE66D' },
];

const INITIAL_BLOCKS = [
  { key: '0,0,0', x: 0, y: 0, z: 0, color: '#8B5CF6', transparent: false },
  { key: '1,0,0', x: 1, y: 0, z: 0, color: '#8B5CF6', transparent: false },
  { key: '2,0,0', x: 2, y: 0, z: 0, color: '#8B5CF6', transparent: false },
  { key: '0,0,2', x: 0, y: 0, z: 2, color: '#FF4FA3', transparent: false },
  { key: '2,0,2', x: 2, y: 0, z: 2, color: '#FF4FA3', transparent: false },
];

function VoxelAnimal({ startX, startZ, color }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.position.x = startX + Math.sin(t * 0.7) * 2.5;
    ref.current.position.y = Math.abs(Math.sin(t * 3)) * 0.15;
  });
  return (
    <group ref={ref} position={[startX, 0, startZ]}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[0.8, 0.6, 1.1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.55, 0.55]} castShadow>
        <boxGeometry args={[0.45, 0.45, 0.45]} />
        <meshStandardMaterial color="#1E293B" />
      </mesh>
    </group>
  );
}

function CameraPanLoop({ controlsRef, inputRef, isPaused }) {
  useFrame((_, delta) => {
    if (isPaused || !controlsRef.current) return;
    const dt = Math.min(delta, 0.05) * 10;
    const inp = inputRef.current;
    const ctrl = controlsRef.current;
    if (inp.forward) ctrl.target.z -= dt;
    if (inp.backward) ctrl.target.z += dt;
    if (inp.left) ctrl.target.x -= dt;
    if (inp.right) ctrl.target.x += dt;
    ctrl.update();
  });
  return null;
}

export default function BuilderGame({ onExit }) {
  const { isPaused, setPaused, settings, savedBlocks, setSavedBlocks, completeGame } = useGameStore();
  const inputRef = useKeyboardControls();
  const controlsRef = useRef();

  const [blocks, setBlocks] = useState(() => savedBlocks || INITIAL_BLOCKS);
  const [undoStack, setUndoStack] = useState([]);
  const [redoStack, setRedoStack] = useState([]);
  const [selectedType, setSelectedType] = useState(BLOCK_TYPES[0]);
  const [removeMode, setRemoveMode] = useState(false);
  const [challengeDone, setChallengeDone] = useState(false);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 1800);
  };

  const commitBlocks = useCallback((nextBlocks) => {
    setBlocks((prev) => {
      setUndoStack((u) => [...u.slice(-24), prev]);
      setRedoStack([]);
      return nextBlocks;
    });
  }, []);

  const placeOrRemoveBlock = useCallback(
    (x, y, z, isExisting, existingKey) => {
      if (isPaused) return;
      if (removeMode && isExisting) {
        soundEngine.playClick();
        commitBlocks(blocks.filter((b) => b.key !== existingKey));
        return;
      }
      if (!removeMode) {
        const key = `${x},${y},${z}`;
        if (blocks.some((b) => b.key === key)) return;
        soundEngine.playStarCollect();
        const next = [
          ...blocks,
          { key, x, y, z, color: selectedType.color, transparent: Boolean(selectedType.transparent) },
        ];
        commitBlocks(next);
        if (next.length >= 15 && !challengeDone) {
          setChallengeDone(true);
          soundEngine.playMissionComplete();
          completeGame('builder', next.length * 40, 500);
          confetti({ particleCount: 90, spread: 75, origin: { y: 0.6 } });
        }
      }
    },
    [isPaused, removeMode, blocks, selectedType, challengeDone, completeGame, commitBlocks]
  );

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    soundEngine.playClick();
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((u) => u.slice(0, -1));
    setRedoStack((r) => [...r, blocks]);
    setBlocks(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    soundEngine.playClick();
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, blocks]);
    setBlocks(next);
  };

  const handleSave = () => {
    soundEngine.playCheckpoint();
    setSavedBlocks(blocks);
    showToast('BUILD SAVED!');
  };

  const handleLoad = () => {
    if (!savedBlocks) {
      showToast('NO SAVED BUILD');
      return;
    }
    soundEngine.playCheckpoint();
    commitBlocks(savedBlocks);
    showToast('BUILD LOADED!');
  };

  const handleClear = () => {
    soundEngine.playClick();
    commitBlocks([]);
    setChallengeDone(false);
    setPaused(false);
  };

  return (
    <div className="relative h-full w-full">
      <GameHUD
        title="FATIMA BLOCK BUILDER"
        objectiveText={`Birthday House Challenge: Place 15+ Blocks (${blocks.length}/15)`}
        score={blocks.length * 40}
        rightBadge={removeMode ? 'MODE: REMOVE' : `BLOCK: ${selectedType.label.toUpperCase()}`}
        onRestart={handleClear}
        onExit={onExit}
        extraControlsHint="Click ground/block to Place • WASD: Pan Camera • Drag: Rotate • Scroll: Zoom"
      />

      {/* Inventory & Tools Toolbar */}
      <div className="fixed bottom-3 left-1/2 z-30 flex max-w-[96vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-[#8B5CF6]/50 bg-[#090B1A]/90 px-3 py-2 backdrop-blur-md">
        {BLOCK_TYPES.map((bt) => (
          <button
            key={bt.id}
            type="button"
            onClick={() => {
              soundEngine.playClick();
              setSelectedType(bt);
              setRemoveMode(false);
            }}
            className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition ${
              !removeMode && selectedType.id === bt.id
                ? 'border-white bg-white/15 text-white scale-105'
                : 'border-white/15 text-white/75 hover:text-white'
            }`}
          >
            <span className="h-3.5 w-3.5 rounded-sm border border-white/30" style={{ backgroundColor: bt.color }} />
            <span className="hidden md:inline">{bt.label}</span>
          </button>
        ))}

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setRemoveMode((r) => !r);
          }}
          className={`flex cursor-pointer items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold transition ${
            removeMode
              ? 'border-[#FF4FA3] bg-[#FF4FA3]/25 text-[#FF4FA3]'
              : 'border-white/15 text-white/80 hover:border-[#FF4FA3]'
          }`}
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span>ERASE</span>
        </button>

        <button
          type="button"
          onClick={handleUndo}
          aria-label="Undo"
          className="flex cursor-pointer items-center rounded-xl border border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white/80 hover:border-[#22D3EE]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={handleRedo}
          aria-label="Redo"
          className="flex cursor-pointer items-center rounded-xl border border-white/15 px-2.5 py-1.5 text-[11px] font-bold text-white/80 hover:border-[#22D3EE]"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleSave}
          className="flex cursor-pointer items-center gap-1 rounded-xl border border-[#A3FF5F]/60 bg-[#A3FF5F]/20 px-2.5 py-1.5 text-[11px] font-bold text-[#A3FF5F]"
        >
          <Save className="h-3.5 w-3.5" />
          <span>SAVE</span>
        </button>
        <button
          type="button"
          onClick={handleLoad}
          className="flex cursor-pointer items-center gap-1 rounded-xl border border-[#22D3EE]/60 bg-[#22D3EE]/20 px-2.5 py-1.5 text-[11px] font-bold text-[#22D3EE]"
        >
          <FolderOpen className="h-3.5 w-3.5" />
          <span>LOAD</span>
        </button>
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 top-24 z-30 flex justify-center">
          <div className="rounded-xl border border-[#A3FF5F] bg-[#090B1A]/85 px-4 py-1.5 font-orbitron text-xs font-bold text-[#A3FF5F]">
            {toast}
          </div>
        </div>
      )}

      <Canvas
        shadows={settings.graphics !== 'low'}
        dpr={settings.graphics === 'high' ? [1, 2] : [1, 1.3]}
        camera={{ position: [10, 10, 14], fov: 50 }}
      >
        <Sky sunPosition={[25, 35, 25]} />
        <ambientLight intensity={0.72} />
        <directionalLight position={[15, 28, 15]} intensity={1.3} castShadow={settings.graphics !== 'low'} />

        {/* Grass Ground */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.5, 0]}
          receiveShadow
          onClick={(e) => {
            e.stopPropagation();
            if (removeMode) return;
            const x = Math.round(e.point.x);
            const z = Math.round(e.point.z);
            placeOrRemoveBlock(x, 0, z, false, null);
          }}
        >
          <planeGeometry args={[52, 52]} />
          <meshStandardMaterial color="#4ADE80" roughness={0.9} />
        </mesh>

        {/* Construction Pad Outline */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1, -0.49, 1]}>
          <planeGeometry args={[9, 9]} />
          <meshStandardMaterial color="#A3E635" roughness={0.9} />
        </mesh>

        {/* Sand Beach & Water Pond */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-10, -0.48, -8]}>
          <planeGeometry args={[12, 10]} />
          <meshStandardMaterial color="#FDE68A" />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-10, -0.46, -8]}>
          <planeGeometry args={[9, 7]} />
          <meshStandardMaterial color="#0EA5E9" roughness={0.18} />
        </mesh>

        {/* Stone Hill */}
        <group position={[12, 0, -10]}>
          <mesh position={[0, 0.5, 0]} castShadow><boxGeometry args={[5, 2, 5]} /><meshStandardMaterial color="#64748B" /></mesh>
          <mesh position={[0, 2, 0]} castShadow><boxGeometry args={[3, 1, 3]} /><meshStandardMaterial color="#4ADE80" /></mesh>
        </group>

        {/* Voxel Trees & Flowers */}
        {[
          [-7, 7], [9, -6], [-11, 10], [10, 9],
        ].map(([tx, tz], idx) => (
          <group key={idx} position={[tx, 0, tz]}>
            <mesh position={[0, 0.5, 0]} castShadow>
              <boxGeometry args={[1, 2, 1]} />
              <meshStandardMaterial color="#78350F" />
            </mesh>
            <mesh position={[0, 2, 0]} castShadow>
              <boxGeometry args={[2.4, 2, 2.4]} />
              <meshStandardMaterial color="#16A34A" />
            </mesh>
          </group>
        ))}

        {/* Cute Voxel Animals */}
        <VoxelAnimal startX={-4} startZ={-6} color="#FFFFFF" />
        <VoxelAnimal startX={7} startZ={6} color="#FFE66D" />

        {/* Placed Voxel Blocks */}
        {blocks.map((b) => (
          <mesh
            key={b.key}
            position={[b.x, b.y, b.z]}
            castShadow
            receiveShadow
            onClick={(e) => {
              e.stopPropagation();
              if (removeMode) {
                placeOrRemoveBlock(b.x, b.y, b.z, true, b.key);
              } else if (e.face) {
                const n = e.face.normal;
                placeOrRemoveBlock(
                  b.x + Math.round(n.x),
                  Math.max(0, b.y + Math.round(n.y)),
                  b.z + Math.round(n.z),
                  false,
                  null
                );
              }
            }}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color={b.color}
              roughness={b.transparent ? 0.1 : 0.5}
              transparent={Boolean(b.transparent)}
              opacity={b.transparent ? 0.65 : 1}
            />
          </mesh>
        ))}

        <OrbitControls ref={controlsRef} makeDefault maxPolarAngle={Math.PI / 2 - 0.08} minDistance={5} maxDistance={32} />
        <CameraPanLoop controlsRef={controlsRef} inputRef={inputRef} isPaused={isPaused} />
      </Canvas>

      {isPaused && (
        <PauseMenu onResume={() => setPaused(false)} onRestart={handleClear} onExit={onExit} />
      )}

      {challengeDone && !isPaused && (
        <div className="pointer-events-none fixed inset-x-0 top-24 z-20 flex justify-center">
          <div className="rounded-2xl border-2 border-[#FFE66D] bg-[#090B1A]/85 px-5 py-2 font-orbitron text-xs font-black text-[#FFE66D] shadow-lg backdrop-blur-md">
            🏆 BIRTHDAY HOUSE CHALLENGE COMPLETE! +500 XP • MASTER BUILDER UNLOCKED!
          </div>
        </div>
      )}
    </div>
  );
}
