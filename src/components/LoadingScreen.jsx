import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Shield, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { DoomCharacterArt } from './DoomArt';
import { soundEngine } from '../utils/sound';

const STATUS_MESSAGES = [
  'Establishing Latveria transmission...',
  'Calibrating emerald energy core...',
  'Arming five 3D gaming worlds...',
  'Level 11 Protocol: READY!',
];

export default function LoadingScreen({ onEnter, isMuted, onToggleMute }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          setReady(true);
          return 100;
        }
        const step = prev < 60 ? 5 : prev < 90 ? 3 : 2;
        return Math.min(100, prev + step);
      });
    }, 45);
    return () => window.clearInterval(interval);
  }, []);

  const messageIndex = Math.min(
    STATUS_MESSAGES.length - 1,
    Math.floor((progress / 100) * STATUS_MESSAGES.length)
  );

  const handleEnter = () => {
    soundEngine.setMuted(isMuted);
    if (!isMuted) {
      soundEngine.playGameStart();
    }
    confetti({
      particleCount: 95,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#087A43', '#48FF91', '#BFC8CC', '#F6C84A', '#E8ECEE'],
    });
    onEnter();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.55 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#061B13] px-4 py-8"
    >
      <div className="comic-halftone absolute inset-0 opacity-50" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(72,255,145,0.18), rgba(6,27,19,0.95) 70%)',
        }}
      />

      {/* Sound Toggle */}
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute sound' : 'Mute sound'}
        className="metallic-panel absolute right-5 top-5 z-20 flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 font-hud text-sm tracking-widest text-[#E8ECEE] transition hover:border-[#48FF91]"
      >
        {isMuted ? <VolumeX className="h-4 w-4 text-[#F6C84A]" /> : <Volume2 className="h-4 w-4 text-[#48FF91]" />}
        <span>{isMuted ? 'AUDIO OFF' : 'AUDIO ON'}</span>
      </button>

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-3"
        >
          <DoomCharacterArt className="h-48 w-44 sm:h-56 sm:w-52 drop-shadow-[0_0_24px_rgba(72,255,145,0.35)]" />
        </motion.div>

        <div className="comic-panel mb-3 inline-flex items-center gap-2 bg-[#087A43] px-4 py-1 font-hud text-sm tracking-widest text-[#F3F0E8]">
          <Shield className="h-4 w-4 text-[#F6C84A]" />
          <span>LATVERIA SECURE TRANSMISSION • 01.01.2027</span>
        </div>

        <h1 className="font-comic text-4xl tracking-wider text-[#F3F0E8] emerald-glow-text sm:text-6xl">
          THE DOOMVERSE
        </h1>
        <p className="mt-1 font-hud text-lg tracking-[0.22em] text-[#48FF91]">
          FATIMA&apos;S 11TH BIRTHDAY EDITION
        </p>

        {/* Personal Dedication from Samdoon */}
        <div className="comic-panel mt-4 max-w-md bg-[#151A1D]/90 px-5 py-3 text-center">
          <p className="font-hud text-sm tracking-[0.18em] text-[#F6C84A]">
            BUILT FOR ONE VERY SPECIAL GAMER.
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#E8ECEE]/90">
            Five worlds. Endless adventures. One tiny champion.
          </p>
          <p className="mt-1 font-comic text-base tracking-wide text-[#48FF91]">
            With love, from Samdoon.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mt-6 w-full max-w-md">
          <div className="mb-2 flex items-center justify-between text-xs font-bold tracking-wider">
            <AnimatePresence mode="wait">
              <motion.span
                key={messageIndex}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="font-hud text-base text-[#F6C84A]"
              >
                {STATUS_MESSAGES[messageIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="font-hud text-base text-[#48FF91]">{progress}%</span>
          </div>

          <div className="comic-panel h-5 w-full overflow-hidden bg-[#151A1D] p-0.5">
            <div
              className="h-full bg-gradient-to-r from-[#087A43] via-[#48FF91] to-[#F6C84A] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-7 min-h-[60px] flex items-center justify-center">
          {ready && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleEnter}
              className="comic-panel btn-3d inline-flex cursor-pointer items-center gap-2 bg-[#48FF91] px-8 py-3.5 font-comic text-2xl tracking-wider text-[#080B0A] shadow-[6px_6px_0px_#080B0A]"
            >
              <Sparkles className="h-5 w-5" />
              ENTER THE DOOMVERSE
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
