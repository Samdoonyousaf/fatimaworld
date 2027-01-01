import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { RotateCcw, Shield } from 'lucide-react';
import { DoomCakeArt } from './DoomArt';
import { soundEngine } from '../utils/sound';

export default function FinalCelebration({ onReplay }) {
  const handleReplay = () => {
    soundEngine.playGameStart();
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ['#087A43', '#48FF91', '#F6C84A', '#BFC8CC'],
    });
    onReplay();
  };

  return (
    <footer className="relative flex min-h-[85vh] flex-col items-center justify-between overflow-hidden bg-[#080B0A] px-4 pt-20 pb-10 text-center sm:px-6">
      <div className="comic-halftone absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-1 flex-col items-center justify-center">
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-6"
        >
          <DoomCakeArt className="h-48 w-48 drop-shadow-[0_0_24px_rgba(72,255,145,0.35)]" />
        </motion.div>

        <div className="comic-panel mb-3 inline-flex items-center gap-2 bg-[#087A43] px-4 py-1 font-hud text-sm tracking-widest text-[#F6C84A]">
          <Shield className="h-4 w-4" />
          LATVERIA FINALE
        </div>

        <h2 className="font-comic text-4xl tracking-wide text-[#F3F0E8] emerald-glow-text sm:text-6xl">
          HAPPY 11TH BIRTHDAY, FATIMA!
        </h2>
        <p className="mt-3 font-hud text-xl tracking-[0.18em] text-[#48FF91] sm:text-2xl">
          THE DOOMVERSE AWAITS YOUR NEXT ADVENTURE.
        </p>

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleReplay}
          className="comic-panel btn-3d mt-8 inline-flex cursor-pointer items-center gap-2.5 bg-[#48FF91] px-8 py-4 font-comic text-2xl tracking-wider text-[#080B0A]"
        >
          <RotateCcw className="h-5 w-5" />
          REPLAY THE DOOMVERSE
        </motion.button>
      </div>

      <div className="relative z-10 mt-14 border-t border-[#BFC8CC]/20 pt-6 text-center">
        <p className="font-hud text-sm tracking-[0.24em] text-[#E8ECEE]">
          MADE WITH LOVE FOR FATIMA • DOOMVERSE EDITION
        </p>
        <p className="mt-1 font-hud text-sm tracking-[0.28em] text-[#48FF91]">
          01.01.2027
        </p>
      </div>
    </footer>
  );
}
