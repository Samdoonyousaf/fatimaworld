import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Star, Zap } from 'lucide-react';
import { DoomCakeArt, DoomCharacterArt } from './DoomArt';
import { soundEngine } from '../utils/sound';

export default function MysteryGift() {
  const [revealed, setRevealed] = useState(false);
  const [flash, setFlash] = useState(false);

  const handleReveal = () => {
    soundEngine.playGiftReveal();
    setFlash(true);
    setRevealed(true);
    confetti({
      particleCount: 140,
      spread: 95,
      origin: { y: 0.6 },
      colors: ['#087A43', '#48FF91', '#F6C84A', '#BFC8CC', '#F3F0E8'],
    });
    window.setTimeout(() => setFlash(false), 550);
  };

  return (
    <section
      id="surprise"
      className="relative overflow-hidden bg-gradient-to-b from-[#061B13] via-[#0B291C] to-[#061B13] py-24 px-4 sm:px-6 lg:py-32"
    >
      <div className="comic-halftone absolute inset-0 opacity-45" />

      {/* Green Energy Flash Overlay */}
      <AnimatePresence>
        {flash && (
          <motion.div
            initial={{ opacity: 0.85 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="pointer-events-none fixed inset-0 z-50 bg-[#48FF91]"
          />
        )}
      </AnimatePresence>

      {/* Floating Stars */}
      <Star className="pointer-events-none absolute left-[10%] top-[20%] h-7 w-7 text-[#F6C84A] opacity-75 animate-pulse" />
      <Star className="pointer-events-none absolute right-[12%] top-[24%] h-7 w-7 text-[#48FF91] opacity-75 animate-pulse" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Opening Dark Comic Panel */}
        <div className="comic-panel-emerald mx-auto bg-[#080B0A] p-6 sm:p-10">
          <span className="inline-flex items-center gap-2 border border-[#48FF91]/50 bg-[#087A43]/30 px-4 py-1 font-hud text-sm tracking-[0.22em] text-[#48FF91]">
            <Zap className="h-4 w-4 text-[#F6C84A]" />
            THE FINAL COMIC REVEAL
          </span>

          <h2 className="mt-4 font-comic text-3xl tracking-wider text-[#F3F0E8] emerald-glow-text sm:text-5xl">
            AN IMPORTANT MESSAGE FROM LATVERIA...
          </h2>

          {!revealed ? (
            <div className="mt-8">
              <p className="mb-6 text-sm text-[#BFC8CC] sm:text-base">
                Doctor Doom has encoded a Level 11 birthday transmission for Fatima. Click below to unlock the comic panels!
              </p>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleReveal}
                className="comic-panel btn-3d inline-flex cursor-pointer items-center gap-2 bg-[#48FF91] px-8 py-4 font-comic text-2xl tracking-wider text-[#080B0A]"
              >
                <Sparkles className="h-5 w-5" />
                OPEN LATVERIA TRANSMISSION
              </motion.button>
            </div>
          ) : (
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mt-8 space-y-6"
              >
                {/* Comic Panel 1: Doom + Speech Bubble */}
                <div className="grid grid-cols-1 items-center gap-6 rounded-xl border-2 border-[#BFC8CC]/40 bg-[#151A1D] p-5 md:grid-cols-12">
                  <div className="flex justify-center md:col-span-5">
                    <DoomCharacterArt className="h-56 w-52" />
                  </div>
                  <div className="text-left md:col-span-7">
                    <div className="comic-panel relative bg-[#F3F0E8] p-4 font-comic text-2xl text-[#080B0A] sm:text-3xl">
                      &ldquo;EVEN DOOM MUST ACKNOWLEDGE A LEGENDARY DAY...&rdquo;
                    </div>
                    <div className="mt-4 inline-block -rotate-2 bg-[#F6C84A] px-4 py-1 font-comic text-xl text-[#080B0A] comic-panel">
                      HAPPY 11TH BIRTHDAY, FATIMA!
                    </div>
                  </div>
                </div>

                {/* Comic Panel 2: Birthday Cake + Message */}
                <div className="grid grid-cols-1 items-center gap-6 rounded-xl border-2 border-[#48FF91]/50 bg-[#061B13] p-6 md:grid-cols-12">
                  <div className="flex justify-center md:col-span-4">
                    <motion.div
                      animate={{ y: [-5, 5, -5] }}
                      transition={{ duration: 3.5, repeat: Infinity }}
                    >
                      <DoomCakeArt className="h-44 w-44" />
                    </motion.div>
                  </div>
                  <div className="text-left md:col-span-8">
                    <p className="text-base leading-relaxed text-[#F3F0E8] sm:text-lg">
                      &ldquo;Surprise, Fatima! You are officially 11! May your days be filled with laughter, amazing
                      adventures, new games, happy memories and dreams that come true. Keep smiling, keep exploring, and
                      keep being wonderfully YOU. Happy Birthday!&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={handleReveal}
                      className="comic-panel btn-3d mt-5 inline-flex cursor-pointer items-center gap-2 bg-[#F6C84A] px-5 py-2.5 font-comic text-lg text-[#080B0A]"
                    >
                      <Sparkles className="h-4 w-4" />
                      LAUNCH CONFETTI AGAIN!
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>
    </section>
  );
}
