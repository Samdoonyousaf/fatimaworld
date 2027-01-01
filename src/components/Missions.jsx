import { motion } from 'framer-motion';
import { CheckCircle2, Play, Shield, Sparkles, Target, Trophy } from 'lucide-react';
import { useGameStore } from '../stores/gameStore';
import { soundEngine } from '../utils/sound';

const MISSION_LIST = [
  {
    id: 'commando',
    title: 'THE CASTLE EXPLORER',
    subtitle: 'OPERATION LATVERIA',
    objective: 'Explore the island, collect 3 energy stars, rescue your companion & extract by helicopter.',
    difficulty: 'MEDIUM',
    rewardXp: 1000,
    badge: 'COMMANDO HERO',
  },
  {
    id: 'driving',
    title: 'THE SPEED LEGEND',
    subtitle: 'DOOM CITY RUN',
    objective: 'Complete the city driving challenge by collecting all 10 birthday coins & reaching the plaza.',
    difficulty: 'EASY',
    rewardXp: 600,
    badge: 'CITY DRIVER',
  },
  {
    id: 'obby',
    title: 'SKY WARRIOR',
    subtitle: 'THE CASTLE ESCAPE',
    objective: 'Conquer the floating obstacle course and reach the Sky Finish Portal.',
    difficulty: 'MEDIUM / HARD',
    rewardXp: 500,
    badge: 'SKY JUMPER',
  },
  {
    id: 'racing',
    title: 'GRAND PRIX CHAMPION',
    subtitle: 'DOOM GRAND PRIX',
    objective: 'Win the 3-lap kart race in 1st place against AI rivals.',
    difficulty: 'MEDIUM',
    rewardXp: 750,
    badge: 'KART CHAMPION',
  },
  {
    id: 'builder',
    title: 'MASTER ARCHITECT',
    subtitle: 'BUILD LATVERIA',
    objective: 'Place 15 or more voxel blocks to build your own Latveria castle.',
    difficulty: 'CREATIVE',
    rewardXp: 500,
    badge: 'MASTER BUILDER',
  },
];

export default function Missions() {
  const { xp, completedGames, highScores, unlockedAchievements, launchGame } = useGameStore();
  const completedCount = Object.values(completedGames).filter(Boolean).length;
  const pct = Math.round((completedCount / MISSION_LIST.length) * 100);

  return (
    <section id="missions" className="relative bg-[#080B0A] py-20 px-4 sm:px-6 lg:py-28">
      <div className="comic-halftone absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-12 text-center"
        >
          <span className="comic-panel inline-flex items-center gap-2 bg-[#087A43] px-4 py-1 font-hud text-sm tracking-[0.2em] text-[#F3F0E8]">
            <Target className="h-4 w-4 text-[#F6C84A]" />
            DOOM&apos;S CHALLENGES
          </span>
          <h2 className="mt-3 font-comic text-4xl tracking-wide text-[#F3F0E8] emerald-glow-text sm:text-6xl">
            ACTIVE MISSIONS
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#BFC8CC] sm:text-base">
            Every mission connects directly to a playable 3D world. Complete challenges to earn XP and Doomverse achievements!
          </p>

          {/* Overall Progress */}
          <div className="metallic-panel mx-auto mt-6 max-w-xl rounded-xl p-4">
            <div className="mb-2 flex items-center justify-between font-hud text-sm">
              <span className="text-[#48FF91]">
                MISSION PROGRESS: {completedCount} / {MISSION_LIST.length}
              </span>
              <span className="text-[#F6C84A]">TOTAL XP: {xp}</span>
            </div>
            <div className="h-3.5 w-full overflow-hidden border-2 border-[#080B0A] bg-[#061B13]">
              <div
                className="h-full bg-gradient-to-r from-[#087A43] via-[#48FF91] to-[#F6C84A] transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {MISSION_LIST.map((m, idx) => {
            const done = completedGames[m.id];
            const best = highScores[m.id] || 0;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: idx * 0.06 }}
                className="metallic-panel comic-panel flex flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-hud text-xs tracking-widest text-[#48FF91]">
                      {m.subtitle} • {m.difficulty}
                    </span>
                    {done ? (
                      <span className="comic-panel inline-flex items-center gap-1 bg-[#48FF91] px-2.5 py-0.5 font-hud text-xs text-[#080B0A]">
                        <CheckCircle2 className="h-3 w-3" />
                        DONE
                      </span>
                    ) : (
                      <span className="border border-[#BFC8CC]/40 bg-[#061B13] px-2.5 py-0.5 font-hud text-xs text-[#BFC8CC]">
                        ACTIVE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-comic text-2xl text-[#F3F0E8]">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8ECEE]/85">{m.objective}</p>
                </div>

                <div className="mt-5 border-t border-[#BFC8CC]/20 pt-4">
                  <div className="mb-3 flex items-center justify-between font-hud text-sm">
                    <span className="flex items-center gap-1 text-[#F6C84A]">
                      <Trophy className="h-4 w-4" />
                      +{m.rewardXp} XP • {m.badge}
                    </span>
                    <span className="text-[#BFC8CC]">BEST: {best}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playGameStart();
                      launchGame(m.id);
                    }}
                    className="comic-panel btn-3d flex w-full cursor-pointer items-center justify-center gap-2 bg-[#087A43] px-4 py-2.5 font-comic text-lg tracking-wider text-[#F3F0E8] hover:bg-[#48FF91] hover:text-[#080B0A]"
                  >
                    <Play className="h-4 w-4 fill-current" />
                    {done ? 'REPLAY MISSION' : 'ACCEPT MISSION'}
                  </button>
                </div>
              </motion.div>
            );
          })}

          {/* Ultimate Meta Challenge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.3 }}
            className="comic-panel flex flex-col justify-between rounded-xl bg-gradient-to-br from-[#087A43] to-[#061B13] p-6"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-hud text-xs tracking-widest text-[#F6C84A]">
                <Shield className="h-4 w-4" />
                SUPREME LATVERIA HONOUR
              </span>
              <h3 className="mt-3 font-comic text-2xl text-[#F3F0E8]">
                THE ULTIMATE BIRTHDAY LEGEND
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E8ECEE]/90">
                Complete all five Doomverse missions to unlock Fatima&apos;s ultimate Level 11 title!
              </p>
            </div>

            <div className="mt-5 border-t border-white/15 pt-4">
              <div className="comic-panel bg-[#080B0A] px-4 py-3 text-center font-hud text-sm tracking-widest text-[#F6C84A]">
                {unlockedAchievements.includes('THE ULTIMATE BIRTHDAY LEGEND')
                  ? '👑 LEGEND STATUS UNLOCKED!'
                  : `${completedCount} / 5 MISSIONS COMPLETED`}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
