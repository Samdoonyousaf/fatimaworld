import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Star } from 'lucide-react';
import multiverseBg from '../assets/images/cartoon-multiverse.jpg';
import catImg from '../assets/images/cat-mascot.jpg';
import alienImg from '../assets/images/alien-mascot.jpg';
import robotImg from '../assets/images/robot-mascot.jpg';
import { FantasyCreatureMascot, Controller3D } from './ArtAssets';
import { soundEngine } from '../utils/sound';

const CHARACTERS = [
  {
    id: 'cat',
    name: 'Pixel Cat',
    quote: "It's YOUR day!",
    reaction: 'Purr-fect Level 11!',
    type: 'img',
    src: catImg,
    border: 'border-[#FF4FA3]',
    badge: 'bg-[#FF4FA3] text-white',
  },
  {
    id: 'alien',
    name: 'Zuzu Alien',
    quote: 'Birthday vibes detected!',
    reaction: '100% Cosmic Fun!',
    type: 'img',
    src: alienImg,
    border: 'border-[#A3FF5F]',
    badge: 'bg-[#A3FF5F] text-[#090B1A]',
  },
  {
    id: 'robot',
    name: 'Beep-Boop Bot',
    quote: 'Fun level exceeding limits!',
    reaction: 'Cake Radar: ACTIVE!',
    type: 'img',
    src: robotImg,
    border: 'border-[#22D3EE]',
    badge: 'bg-[#22D3EE] text-[#090B1A]',
  },
  {
    id: 'creature',
    name: 'Star Puff',
    quote: "Let's celebrate!",
    reaction: 'Rainbow Boost Ready!',
    type: 'svg',
    component: FantasyCreatureMascot,
    border: 'border-[#FFE66D]',
    badge: 'bg-[#FFE66D] text-[#090B1A]',
  },
  {
    id: 'companion',
    name: 'Turbo Pad',
    quote: 'Player 1 is unstoppable!',
    reaction: 'High Score Unlocked!',
    type: 'svg',
    component: Controller3D,
    border: 'border-[#8B5CF6]',
    badge: 'bg-[#8B5CF6] text-white',
  },
];

export default function CartoonUniverse() {
  const [clickedId, setClickedId] = useState(null);

  const handleReact = (id) => {
    soundEngine.playClick();
    setClickedId(id);
    window.setTimeout(() => setClickedId(null), 1600);
  };

  return (
    <section id="cartoons" className="relative overflow-hidden py-24 px-4 sm:px-6 lg:py-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <img
          src={multiverseBg}
          alt="Magical cartoon fantasy landscape with floating islands and rainbow bridges"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090B1A] via-[#1E1045]/75 to-[#090B1A]" />
      </div>

      {/* Cartoon Stickers */}
      <div className="pointer-events-none absolute left-6 top-16 hidden rotate-[-12deg] rounded-2xl border-2 border-white bg-[#FF4FA3] px-3 py-1 font-fredoka text-sm font-bold text-white shadow-lg sm:block">
        WOW! ✨
      </div>
      <div className="pointer-events-none absolute right-8 top-20 hidden rotate-[10deg] rounded-2xl border-2 border-white bg-[#FFE66D] px-3 py-1 font-fredoka text-sm font-bold text-[#090B1A] shadow-lg sm:block">
        LEVEL 11! 🎉
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFE66D]/60 bg-[#FFE66D]/15 px-4 py-1 font-fredoka text-sm font-bold tracking-wide text-[#FFE66D]">
            <Sparkles className="h-4 w-4" />
            MULTIVERSE CREW
          </span>
          <h2 className="mt-3 font-fredoka text-4xl font-bold tracking-wide text-white drop-shadow-[0_4px_18px_rgba(255,79,163,0.6)] sm:text-6xl">
            FATIMA&apos;S CARTOON UNIVERSE
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-fredoka text-base text-white/90 sm:text-lg">
            Tap or hover over Fatima&apos;s multiverse buddies to see their birthday reactions!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CHARACTERS.map((char, idx) => {
            const isReacting = clickedId === char.id;
            const SvgComp = char.component;
            return (
              <motion.button
                key={char.id}
                type="button"
                onClick={() => handleReact(char.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className={`group relative flex cursor-pointer flex-col items-center rounded-3xl border-2 ${char.border} bg-[#090B1A]/75 p-5 text-center backdrop-blur-md transition shadow-[0_12px_30px_rgba(0,0,0,0.4)]`}
              >
                {/* Speech Bubble */}
                <div className="relative mb-4 w-full rounded-2xl border border-white/20 bg-white px-3 py-2 font-fredoka text-sm font-bold text-[#090B1A] shadow-md">
                  {isReacting ? char.reaction : char.quote}
                  <div className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 bg-white" />
                </div>

                {/* Character */}
                <motion.div
                  animate={{ y: [0, -7, 0] }}
                  transition={{ duration: 3.2 + idx * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                  className="my-2 flex h-36 w-36 items-center justify-center"
                >
                  {char.type === 'img' ? (
                    <img
                      src={char.src}
                      alt={char.name}
                      className="h-full w-full rounded-2xl object-contain mix-blend-lighten"
                    />
                  ) : (
                    <SvgComp className="h-32 w-32" />
                  )}
                </motion.div>

                <span className={`mt-3 inline-flex items-center gap-1 rounded-full px-3.5 py-1 font-fredoka text-xs font-bold ${char.badge}`}>
                  <Star className="h-3 w-3 fill-current" />
                  {char.name}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
