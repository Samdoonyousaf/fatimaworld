import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Play, RotateCcw, Star, Timer, Trophy } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const GAME_DURATION = 20;

function createStar(id) {
  return {
    id,
    x: 10 + Math.random() * 80,
    y: 14 + Math.random() * 72,
    bonus: Math.random() > 0.78,
  };
}

export default function BirthdayGame() {
  const [status, setStatus] = useState('idle'); // idle | playing | finished
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [stars, setStars] = useState([]);
  const nextId = useRef(1);

  useEffect(() => {
    if (status !== 'playing') return undefined;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setStatus('finished');
          confetti({
            particleCount: 70,
            spread: 65,
            origin: { y: 0.7 },
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const spawner = window.setInterval(() => {
      setStars((prev) => {
        const trimmed = prev.length >= 6 ? prev.slice(1) : prev;
        const id = nextId.current;
        nextId.current += 1;
        return [...trimmed, createStar(id)];
      });
    }, 650);

    return () => {
      window.clearInterval(timer);
      window.clearInterval(spawner);
    };
  }, [status]);

  const startGame = () => {
    soundEngine.playGameStart();
    setScore(0);
    setTimeLeft(GAME_DURATION);
    nextId.current = 4;
    setStars([createStar(1), createStar(2), createStar(3)]);
    setStatus('playing');
  };

  const collectStar = (star) => {
    soundEngine.playStarCollect();
    setScore((prev) => prev + (star.bonus ? 2 : 1));
    setStars((prev) => {
      const remaining = prev.filter((s) => s.id !== star.id);
      const id = nextId.current;
      nextId.current += 1;
      return [...remaining, createStar(id)];
    });
  };

  const getResultMessage = () => {
    if (score >= 25) return 'COSMIC GRANDMASTER! Your reflexes are unstoppable!';
    if (score >= 15) return 'STAR CATCHER PRO! Level 11 energy is off the charts!';
    if (score >= 8) return 'AWESOME PLAYER! Those birthday stars stood no chance!';
    return 'CAKE BREAK MODE! You were probably busy eating birthday cake!';
  };

  return (
    <section id="minigame" className="relative bg-[#090B1A] py-20 px-4 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10 text-center"
        >
          <span className="inline-block rounded-full border border-[#A3FF5F]/50 bg-[#A3FF5F]/15 px-4 py-1 font-orbitron text-xs font-bold tracking-[0.2em] text-[#A3FF5F]">
            INTERACTIVE MINI-GAME
          </span>
          <h2 className="mt-3 font-orbitron text-3xl font-black tracking-wide text-white neon-text-cyan sm:text-5xl">
            BIRTHDAY CHALLENGE
          </h2>
          <p className="mt-2 font-orbitron text-sm font-bold tracking-wider text-[#FFE66D]">
            COLLECT THE BIRTHDAY STARS!
          </p>
        </motion.div>

        {/* HUD */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#8B5CF6]/40 bg-[#121633] px-5 py-3.5">
          <div className="flex items-center gap-2 font-orbitron text-sm font-black text-[#FFE66D]">
            <Trophy className="h-5 w-5" />
            <span>SCORE: {score}</span>
          </div>
          <div className="flex items-center gap-2 font-orbitron text-sm font-black text-[#22D3EE]">
            <Timer className="h-5 w-5" />
            <span>TIME: {timeLeft}s</span>
          </div>
        </div>

        {/* Game Arena */}
        <div className="relative h-80 w-full overflow-hidden rounded-3xl border-2 border-[#22D3EE]/50 bg-gradient-to-br from-[#17123B] via-[#0D1433] to-[#230E3A] shadow-[0_0_40px_rgba(34,211,238,0.18)] sm:h-96">
          {/* Grid Accent */}
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />

          {status === 'idle' && (
            <div className="relative z-10 flex h-full flex-col items-center justify-center p-6 text-center">
              <Star className="mb-3 h-14 w-14 text-[#FFE66D] fill-[#FFE66D]" />
              <p className="mb-6 max-w-md text-sm font-medium text-white/85 sm:text-base">
                Tap or click as many floating birthday stars as you can in 20 seconds! Pink stars give +2 bonus points!
              </p>
              <button
                type="button"
                onClick={startGame}
                className="btn-3d inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#A3FF5F] bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] px-7 py-3.5 font-orbitron text-sm font-black tracking-widest text-white shadow-[0_0_24px_rgba(34,211,238,0.5)]"
              >
                <Play className="h-4 w-4 fill-current" />
                [ START GAME ]
              </button>
            </div>
          )}

          {status === 'playing' && (
            <AnimatePresence>
              {stars.map((star) => (
                <motion.button
                  key={star.id}
                  type="button"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={() => collectStar(star)}
                  aria-label="Collect birthday star"
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 touch-manipulation"
                >
                  <Star
                    className={`h-10 w-10 sm:h-12 sm:w-12 ${
                      star.bonus
                        ? 'fill-[#FF4FA3] text-[#FFE66D] drop-shadow-[0_0_16px_rgba(255,79,163,0.9)]'
                        : 'fill-[#FFE66D] text-white drop-shadow-[0_0_14px_rgba(255,230,109,0.9)]'
                    }`}
                  />
                </motion.button>
              ))}
            </AnimatePresence>
          )}

          {status === 'finished' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative z-10 flex h-full flex-col items-center justify-center bg-[#090B1A]/75 p-6 text-center backdrop-blur-sm"
            >
              <p className="font-orbitron text-xs font-bold tracking-[0.2em] text-[#22D3EE]">
                TIME&apos;S UP!
              </p>
              <h3 className="mt-2 font-orbitron text-4xl font-black text-[#FFE66D]">
                FINAL SCORE: {score}
              </h3>
              <p className="mt-3 max-w-md font-fredoka text-lg text-white/95">
                {getResultMessage()}
              </p>
              <button
                type="button"
                onClick={startGame}
                className="btn-3d mt-6 inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 border-[#22D3EE] bg-gradient-to-r from-[#FF4FA3] to-[#8B5CF6] px-6 py-3 font-orbitron text-xs font-black tracking-widest text-white"
              >
                <RotateCcw className="h-4 w-4" />
                PLAY AGAIN
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
