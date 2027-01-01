import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, Sparkles as DreiSparkles } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Play, Trophy, CheckCircle2, Shield, Car, Mountain, Flag, Blocks } from 'lucide-react';
import { useGameStore } from '../../stores/gameStore';
import { soundEngine } from '../../utils/sound';

const GAMES = [
  {
    id: 'commando',
    issue: 'ISSUE #01',
    title: 'FATIMA COMMANDO',
    subtitle: 'OPERATION LATVERIA',
    genre: '3D Tactical Stealth',
    difficulty: 'MEDIUM',
    desc: 'Infiltrate the jungle fortress, dodge patrol cones, collect 3 energy stars, rescue your ally & extract by helicopter!',
    icon: Shield,
    accent: '#48FF91',
    bgClass: 'from-[#087A43]/35 to-[#151A1D]',
  },
  {
    id: 'driving',
    issue: 'ISSUE #02',
    title: 'FATIMA CITY DRIVER',
    subtitle: 'DOOM CITY RUN',
    genre: '3D Open-World Driving',
    difficulty: 'EASY',
    desc: 'Drive a sculpted sports car through an emerald-lit metropolis, weave past traffic, and collect 10 birthday coins!',
    icon: Car,
    accent: '#BFC8CC',
    bgClass: 'from-[#1E293B]/60 to-[#151A1D]',
  },
  {
    id: 'obby',
    issue: 'ISSUE #03',
    title: 'FATIMA OBBY WORLD',
    subtitle: 'THE CASTLE ESCAPE',
    genre: '3D Sky Platformer',
    difficulty: 'EASY / MED / HARD',
    desc: 'Leap across floating castle platforms, icy bridges, disappearing tiles & bounce pads to reach the sky portal!',
    icon: Mountain,
    accent: '#48FF91',
    bgClass: 'from-[#064E3B]/50 to-[#151A1D]',
  },
  {
    id: 'racing',
    issue: 'ISSUE #04',
    title: 'FATIMA KART RACING',
    subtitle: 'DOOM GRAND PRIX',
    genre: '3D Arcade Kart Racer',
    difficulty: 'MEDIUM',
    desc: 'Master drift boosts around the futuristic circuit, race AI rivals across 3 laps, and claim 1st place!',
    icon: Flag,
    accent: '#F6C84A',
    bgClass: 'from-[#1F2937]/70 to-[#151A1D]',
  },
  {
    id: 'builder',
    issue: 'ISSUE #05',
    title: 'FATIMA BLOCK BUILDER',
    subtitle: 'BUILD LATVERIA',
    genre: '3D Voxel Sandbox',
    difficulty: 'CREATIVE',
    desc: 'Construct your own Latveria fortress in a rich voxel world with 9 block types, undo/redo, and local save!',
    icon: Blocks,
    accent: '#48FF91',
    bgClass: 'from-[#087A43]/30 to-[#151A1D]',
  },
];

function Portal3DPreview({ type }) {
  return (
    <Canvas camera={{ position: [0, 0.8, 3.2], fov: 45 }} dpr={[1, 1.5]}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[3, 4, 3]} intensity={1.5} />
      <pointLight position={[-2, 1, 2]} color="#48FF91" intensity={2} />
      <Float speed={2.3} rotationIntensity={0.5} floatIntensity={0.5}>
        {type === 'commando' && (
          <group>
            <mesh position={[0, -0.5, 0]}>
              <cylinderGeometry args={[1.35, 1.5, 0.35, 18]} />
              <meshStandardMaterial color="#087A43" />
            </mesh>
            <mesh position={[-0.7, -0.1, -0.4]}>
              <coneGeometry args={[0.35, 0.7, 7]} />
              <meshStandardMaterial color="#48FF91" />
            </mesh>
            <mesh position={[0.3, -0.05, 0.2]}>
              <capsuleGeometry args={[0.25, 0.5, 6, 10]} />
              <meshStandardMaterial color="#BFC8CC" metalness={0.6} />
            </mesh>
            <mesh position={[0.3, 0.32, 0.2]}>
              <boxGeometry args={[1.4, 0.05, 0.14]} />
              <meshStandardMaterial color="#F6C84A" />
            </mesh>
          </group>
        )}
        {type === 'driving' && (
          <group rotation={[0.1, -0.55, 0]}>
            <mesh position={[0, -0.05, 0]}>
              <boxGeometry args={[1.6, 0.32, 0.85]} />
              <meshStandardMaterial color="#BFC8CC" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[-0.08, 0.22, 0]}>
              <boxGeometry args={[0.85, 0.28, 0.72]} />
              <meshStandardMaterial color="#087A43" metalness={0.5} roughness={0.2} />
            </mesh>
            <mesh position={[0.68, 0.22, 0]}>
              <boxGeometry args={[0.18, 0.06, 0.82]} />
              <meshStandardMaterial color="#48FF91" />
            </mesh>
          </group>
        )}
        {type === 'obby' && (
          <group>
            <mesh position={[-0.6, -0.25, 0]}>
              <boxGeometry args={[0.75, 0.26, 0.75]} />
              <meshStandardMaterial color="#087A43" />
            </mesh>
            <mesh position={[0.5, 0.2, 0]}>
              <boxGeometry args={[0.75, 0.26, 0.75]} />
              <meshStandardMaterial color="#BFC8CC" />
            </mesh>
            <mesh position={[0.5, 0.7, 0]}>
              <torusGeometry args={[0.38, 0.06, 10, 24]} />
              <meshStandardMaterial color="#48FF91" emissive="#48FF91" emissiveIntensity={0.6} />
            </mesh>
          </group>
        )}
        {type === 'racing' && (
          <group rotation={[0.25, 0.5, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.9, 0.22, 10, 32]} />
              <meshStandardMaterial color="#151A1D" />
            </mesh>
            <mesh position={[0, 0.15, 0.75]}>
              <boxGeometry args={[0.75, 0.24, 0.45]} />
              <meshStandardMaterial color="#48FF91" metalness={0.5} />
            </mesh>
          </group>
        )}
        {type === 'builder' && (
          <group rotation={[0.3, 0.6, 0]}>
            <mesh position={[-0.35, -0.25, 0]}>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial color="#087A43" />
            </mesh>
            <mesh position={[0.3, -0.25, 0]}>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial color="#BFC8CC" />
            </mesh>
            <mesh position={[0, 0.32, 0]}>
              <boxGeometry args={[0.55, 0.55, 0.55]} />
              <meshStandardMaterial color="#F6C84A" />
            </mesh>
          </group>
        )}
      </Float>
      <DreiSparkles count={20} scale={3} size={2} color="#48FF91" />
    </Canvas>
  );
}

export default function GameHub() {
  const { xp, highScores, completedGames, unlockedAchievements, launchGame } = useGameStore();
  const completedCount = Object.values(completedGames).filter(Boolean).length;

  const handleLaunch = (id) => {
    soundEngine.playGameStart();
    launchGame(id);
  };

  return (
    <section id="gaming" className="relative overflow-hidden bg-[#061B13] py-20 px-4 sm:px-6 lg:py-28">
      <div className="comic-halftone absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Platform Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center"
        >
          <div className="comic-panel inline-flex items-center gap-2 bg-[#151A1D] px-4 py-1.5 font-hud text-sm tracking-[0.2em] text-[#48FF91]">
            <Shield className="h-4 w-4 text-[#F6C84A]" />
            THE DOOM ARCADE • 5 PLAYABLE 3D WORLDS
          </div>

          <h2 className="mt-4 font-comic text-4xl tracking-wide text-[#F3F0E8] emerald-glow-text sm:text-6xl">
            PLAY ZONE — COMIC ISSUES
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm font-medium text-[#E8ECEE]/85 sm:text-base">
            Select any comic issue below to launch its full 3D game. Complete missions to earn XP and unlock Doomverse badges!
          </p>

          {/* Global XP & Progress Bar */}
          <div className="metallic-panel mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-4 rounded-xl px-5 py-3.5">
            <div className="flex items-center gap-2 font-hud text-base text-[#F6C84A]">
              <Trophy className="h-4 w-4" />
              <span>TOTAL XP: {xp}</span>
            </div>
            <span className="text-[#BFC8CC]/30">|</span>
            <div className="font-hud text-base text-[#48FF91]">
              WORLDS CLEARED: {completedCount} / 5
            </div>
            <span className="text-[#BFC8CC]/30">|</span>
            <div className="font-hud text-base text-[#E8ECEE]">
              BADGES: {unlockedAchievements.length}
            </div>
          </div>
        </motion.div>

        {/* 5 Comic Cover Game Portals */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game, idx) => {
            const Icon = game.icon;
            const isDone = completedGames[game.id];
            const best = highScores[game.id] || 0;
            return (
              <motion.article
                key={game.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06 }}
                className={`comic-panel-emerald flex flex-col justify-between bg-gradient-to-br p-5 transition hover:-translate-y-1 ${game.bgClass}`}
              >
                <div>
                  {/* Comic Issue Header Strip */}
                  <div className="mb-3 flex items-center justify-between border-b-2 border-[#080B0A] pb-2">
                    <span className="bg-[#F6C84A] px-2.5 py-0.5 font-comic text-sm text-[#080B0A]">
                      {game.issue}
                    </span>
                    <span className="font-hud text-xs tracking-widest text-[#BFC8CC]">
                      {game.genre}
                    </span>
                  </div>

                  {/* Live 3D Portal Preview */}
                  <div className="comic-panel relative h-44 w-full overflow-hidden bg-[#061B13]">
                    <Suspense fallback={<div className="h-full w-full bg-[#061B13]" />}>
                      <Portal3DPreview type={game.id} />
                    </Suspense>

                    <span className="comic-panel absolute left-2.5 top-2.5 inline-flex items-center gap-1 bg-[#151A1D] px-2.5 py-0.5 font-hud text-xs text-[#E8ECEE]">
                      <Icon className="h-3.5 w-3.5 text-[#48FF91]" />
                      {game.difficulty}
                    </span>

                    {isDone && (
                      <span className="comic-panel absolute right-2.5 top-2.5 inline-flex items-center gap-1 bg-[#48FF91] px-2.5 py-0.5 font-hud text-xs font-bold text-[#080B0A]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        CLEARED
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-comic text-2xl tracking-wide text-[#F3F0E8]">{game.title}</h3>
                  <p className="font-hud text-sm tracking-widest text-[#48FF91]">{game.subtitle}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEE]/85">{game.desc}</p>
                </div>

                <div className="mt-5 border-t-2 border-[#080B0A] pt-4">
                  <div className="mb-3 flex items-center justify-between font-hud text-sm">
                    <span className="text-[#BFC8CC]">BEST SCORE</span>
                    <span className="text-[#F6C84A]">{best}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleLaunch(game.id)}
                    className="comic-panel btn-3d flex w-full cursor-pointer items-center justify-center gap-2 bg-[#48FF91] px-5 py-3 font-comic text-xl tracking-wider text-[#080B0A]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    PLAY 3D GAME
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
