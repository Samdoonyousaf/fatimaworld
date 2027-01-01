import { motion } from 'framer-motion';
import { Cake, Camera, Gamepad2, Heart, Star, Trophy } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    id: 'level-11',
    emoji: '🏆',
    title: 'LEVEL 11',
    desc: 'Reached a brand-new level.',
    extra: 'Unlocked on 01 January 2027 • +1000 XP',
    icon: Trophy,
    gradient: 'from-[#8B5CF6]/30 via-[#1E1B4B] to-[#22D3EE]/25',
    border: 'border-[#FFE66D]/60 hover:border-[#FFE66D]',
    glow: 'hover:shadow-[0_0_30px_rgba(255,230,109,0.35)]',
    iconColor: 'text-[#FFE66D]',
  },
  {
    id: 'gamer-legend',
    emoji: '🎮',
    title: 'GAMER LEGEND',
    desc: 'Gaming energy never runs out.',
    extra: 'High Score Streak: Infinite • Pro Mode',
    icon: Gamepad2,
    gradient: 'from-[#22D3EE]/30 via-[#0F172A] to-[#8B5CF6]/30',
    border: 'border-[#22D3EE]/60 hover:border-[#22D3EE]',
    glow: 'hover:shadow-[0_0_30px_rgba(34,211,238,0.35)]',
    iconColor: 'text-[#22D3EE]',
  },
  {
    id: 'future-vlogger',
    emoji: '📸',
    title: 'FUTURE VLOGGER',
    desc: 'Camera-ready personality.',
    extra: 'Creator Studio Badge • 4K Vibes',
    icon: Camera,
    gradient: 'from-[#FF4FA3]/30 via-[#2E1065] to-[#8B5CF6]/30',
    border: 'border-[#FF4FA3]/60 hover:border-[#FF4FA3]',
    glow: 'hover:shadow-[0_0_30px_rgba(255,79,163,0.35)]',
    iconColor: 'text-[#FF4FA3]',
  },
  {
    id: 'main-character',
    emoji: '🌟',
    title: 'MAIN CHARACTER',
    desc: 'Always the star of the story.',
    extra: 'Main Character Energy: 100%',
    icon: Star,
    gradient: 'from-[#FFE66D]/25 via-[#1E1B4B] to-[#FF4FA3]/25',
    border: 'border-[#FFE66D]/55 hover:border-[#FFE66D]',
    glow: 'hover:shadow-[0_0_30px_rgba(255,230,109,0.3)]',
    iconColor: 'text-[#FFE66D]',
  },
  {
    id: 'cake-master',
    emoji: '🎂',
    title: 'CAKE MASTER',
    desc: 'Birthday cake enthusiast.',
    extra: 'Cake Detection Radar: 100% Accuracy',
    icon: Cake,
    gradient: 'from-[#A3FF5F]/25 via-[#0F172A] to-[#22D3EE]/25',
    border: 'border-[#A3FF5F]/55 hover:border-[#A3FF5F]',
    glow: 'hover:shadow-[0_0_30px_rgba(163,255,95,0.3)]',
    iconColor: 'text-[#A3FF5F]',
  },
  {
    id: 'joy-generator',
    emoji: '💜',
    title: 'JOY GENERATOR',
    desc: 'Makes every day brighter.',
    extra: 'Legendary Kindness & Laughter Buff',
    icon: Heart,
    gradient: 'from-[#8B5CF6]/35 via-[#1E1B4B] to-[#FF4FA3]/30',
    border: 'border-[#8B5CF6]/65 hover:border-[#8B5CF6]',
    glow: 'hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]',
    iconColor: 'text-[#FF4FA3]',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="relative bg-[#090B1A] py-20 px-4 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#FFE66D]/50 bg-[#FFE66D]/10 px-4 py-1 font-orbitron text-xs font-bold tracking-[0.2em] text-[#FFE66D]">
            TROPHY COLLECTION
          </span>
          <h2 className="mt-3 font-orbitron text-3xl font-black tracking-wide text-white neon-text-purple sm:text-5xl">
            ACHIEVEMENTS UNLOCKED
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.07 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className={`group relative overflow-hidden rounded-3xl border-2 bg-gradient-to-br p-6 transition duration-300 ${item.gradient} ${item.border} ${item.glow}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#090B1A]/75 shadow-inner">
                    <Icon className={`h-7 w-7 ${item.iconColor}`} />
                  </div>
                  <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-orbitron text-[10px] font-bold tracking-widest text-[#A3FF5F]">
                    UNLOCKED
                  </span>
                </div>

                <h3 className="mt-5 font-orbitron text-xl font-black tracking-wide text-white">
                  {item.emoji} {item.title}
                </h3>
                <p className="mt-2 text-sm font-medium text-white/85">{item.desc}</p>

                <div className="mt-4 overflow-hidden transition-all duration-300 sm:max-h-0 sm:opacity-0 sm:group-hover:max-h-12 sm:group-hover:opacity-100">
                  <p className="rounded-xl border border-white/10 bg-black/35 px-3 py-1.5 text-xs font-semibold text-[#22D3EE]">
                    {item.extra}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
