import { motion, useScroll, useTransform } from 'framer-motion';
import { Gamepad2, Shield, Zap } from 'lucide-react';
import { DoomCharacterArt, LatveriaCastleBg } from './DoomArt';
import { soundEngine } from '../utils/sound';

export default function Hero() {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 100]);

  const scrollTo = (id) => {
    soundEngine.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden pt-24 pb-16"
    >
      {/* Latveria Castle Storm Background */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 -z-10">
        <LatveriaCastleBg />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061B13] via-transparent to-[#061B13]/60" />
      </motion.div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        {/* Left: Comic Cover Typography & CTAs */}
        <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="comic-panel mb-4 inline-flex items-center gap-2 bg-[#151A1D] px-4 py-1.5 font-hud text-sm tracking-[0.2em] text-[#48FF91]"
          >
            <Zap className="h-4 w-4 text-[#F6C84A]" />
            <span>A SPECIAL TRANSMISSION FROM LATVERIA</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-comic text-5xl leading-[0.95] text-[#F3F0E8] emerald-glow-text sm:text-7xl md:text-8xl"
          >
            THE DOOMVERSE
            <span className="block text-[#48FF91]">HAS A NEW LEGEND.</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="comic-panel mt-4 -rotate-1 bg-[#F6C84A] px-5 py-2 font-comic text-3xl text-[#080B0A] sm:text-4xl"
          >
            FATIMA TURNS 11!
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="mt-5 max-w-xl text-base font-semibold text-[#E8ECEE] sm:text-lg"
          >
            One birthday. Five worlds. Unlimited adventures.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
          >
            <button
              type="button"
              onClick={() => scrollTo('profile')}
              className="comic-panel btn-3d inline-flex cursor-pointer items-center gap-2 bg-[#48FF91] px-7 py-3.5 font-comic text-xl tracking-wider text-[#080B0A]"
            >
              <Shield className="h-5 w-5" />
              ENTER THE DOOMVERSE
            </button>

            <button
              type="button"
              onClick={() => scrollTo('gaming')}
              className="metallic-panel btn-3d inline-flex cursor-pointer items-center gap-2 rounded-lg px-7 py-3.5 font-hud text-lg tracking-widest text-[#E8ECEE] hover:border-[#48FF91] hover:text-[#48FF91]"
            >
              <Gamepad2 className="h-5 w-5 text-[#48FF91]" />
              EXPLORE THE GAMES
            </button>
          </motion.div>
        </div>

        {/* Right: Doctor Doom-Inspired Focal Character + Comic SFX */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="relative flex flex-col items-center justify-center lg:col-span-5"
        >
          {/* Comic Callout Bubble */}
          <motion.div
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="comic-panel relative mb-2 rotate-2 bg-[#F3F0E8] px-4 py-2 font-comic text-xl text-[#080B0A]"
          >
            DOOM APPROVES! LEVEL 11!
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <DoomCharacterArt className="h-80 w-72 sm:h-96 sm:w-80 drop-shadow-[0_0_32px_rgba(72,255,145,0.4)]" />
          </motion.div>

          {/* Comic SFX Badge */}
          <div className="comic-panel -mt-4 -rotate-3 bg-[#087A43] px-4 py-1 font-comic text-2xl text-[#F6C84A]">
            POW! LEVEL UP!
          </div>
        </motion.div>
      </div>
    </section>
  );
}
