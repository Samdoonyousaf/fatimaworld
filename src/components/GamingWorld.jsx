import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Box, Car, Coins, Compass, Gauge, Sparkles } from 'lucide-react';
import cityImg from '../assets/images/city-adventure.jpg';
import racingImg from '../assets/images/racing-arena.jpg';
import blockImg from '../assets/images/block-world.jpg';
import arcadeImg from '../assets/images/arcade-arena.jpg';
import { soundEngine } from '../utils/sound';

export default function GamingWorld() {
  const [cityActive, setCityActive] = useState(false);
  const [turboBoost, setTurboBoost] = useState(false);
  const [blocksBroken, setBlocksBroken] = useState(0);
  const [coinsInserted, setCoinsInserted] = useState(0);

  const handleCityClick = () => {
    soundEngine.playClick();
    setCityActive(true);
    window.setTimeout(() => setCityActive(false), 2600);
  };

  const handleRaceClick = () => {
    soundEngine.playGameStart();
    setTurboBoost(true);
    window.setTimeout(() => setTurboBoost(false), 1800);
  };

  const handleBlockClick = () => {
    soundEngine.playStarCollect();
    setBlocksBroken((prev) => prev + 1);
  };

  const handleArcadeClick = () => {
    soundEngine.playStarCollect();
    setCoinsInserted((prev) => prev + 1);
  };

  return (
    <section id="gaming" className="relative bg-[#090B1A] py-20 px-4 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 text-center"
        >
          <span className="inline-block rounded-full border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-4 py-1 font-orbitron text-xs font-bold tracking-[0.2em] text-[#FFE66D]">
            OPEN-WORLD GAMING ZONE
          </span>
          <h2 className="mt-3 font-orbitron text-3xl font-black tracking-wide text-white neon-text-cyan sm:text-5xl">
            WELCOME TO THE GAMING ZONE
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/75 sm:text-base">
            Four legendary worlds unlocked for Level 11. Tap each world&apos;s action button to trigger its special power!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* WORLD A — CITY ADVENTURE */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#FF4FA3]/50 bg-[#180E2E] shadow-[0_0_35px_rgba(255,79,163,0.2)]"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={cityImg}
                alt="Stylized open-world neon city adventure"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#180E2E] via-[#180E2E]/30 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FF4FA3] px-3 py-1 font-orbitron text-[11px] font-black tracking-wider text-white shadow-lg">
                <Compass className="h-3.5 w-3.5" />
                WORLD A • CITY ADVENTURE
              </span>
            </div>

            <div className="relative p-6 sm:p-8">
              <h3 className="font-orbitron text-2xl font-black text-white">CITY ADVENTURE</h3>
              <p className="mt-2 text-base font-medium text-[#FFE66D]">
                &ldquo;Ready for another legendary adventure?&rdquo;
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleCityClick}
                  className="btn-3d cursor-pointer rounded-xl border border-[#FFE66D]/60 bg-gradient-to-r from-[#FF4FA3] to-[#8B5CF6] px-6 py-3 font-orbitron text-xs font-black tracking-widest text-white shadow-[0_0_20px_rgba(255,79,163,0.5)]"
                >
                  [ START ADVENTURE ]
                </button>
                <AnimatePresence>
                  {cityActive && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-full border border-[#FFE66D]/50 bg-[#FFE66D]/15 px-3 py-1 text-xs font-bold text-[#FFE66D]"
                    >
                      Mission Active: Birthday Cruiser Unlocked!
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.article>

          {/* WORLD B — RACING ARENA */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#22D3EE]/50 bg-[#0B1733] shadow-[0_0_35px_rgba(34,211,238,0.2)]"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <motion.img
                src={racingImg}
                alt="Arcade neon racing track with drifting sports car"
                animate={turboBoost ? { scale: [1, 1.09, 1], x: [0, -10, 8, 0] } : {}}
                transition={{ duration: 0.5 }}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1733] via-[#0B1733]/30 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#22D3EE] px-3 py-1 font-orbitron text-[11px] font-black tracking-wider text-[#090B1A] shadow-lg">
                <Car className="h-3.5 w-3.5" />
                WORLD B • RACING ARENA
              </span>
              <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full border border-[#22D3EE]/50 bg-[#090B1A]/75 px-3 py-1 font-orbitron text-xs font-bold text-[#22D3EE]">
                <Gauge className="h-3.5 w-3.5" />
                {turboBoost ? '320 KM/H!!' : '240 KM/H'}
              </div>
            </div>

            <div className="relative p-6 sm:p-8">
              <h3 className="font-orbitron text-2xl font-black text-white">RACING ARENA</h3>
              <p className="mt-2 text-base font-medium text-[#22D3EE]">
                &ldquo;Born to race. Too fast to catch.&rdquo;
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleRaceClick}
                  className="btn-3d cursor-pointer rounded-xl border border-[#22D3EE] bg-gradient-to-r from-[#22D3EE] to-[#3B82F6] px-6 py-3 font-orbitron text-xs font-black tracking-widest text-[#090B1A] shadow-[0_0_20px_rgba(34,211,238,0.5)]"
                >
                  {turboBoost ? 'TURBO BOOSTING! ⚡' : '[ ACTIVATE TURBO ]'}
                </motion.button>
              </div>
            </div>
          </motion.article>

          {/* WORLD C — BLOCK WORLD */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#A3FF5F]/50 bg-[#0D211B] shadow-[0_0_35px_rgba(163,255,95,0.18)]"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={blockImg}
                alt="Whimsical 3D voxel block world with floating islands"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D211B] via-[#0D211B]/25 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#A3FF5F] px-3 py-1 font-orbitron text-[11px] font-black tracking-wider text-[#090B1A] shadow-lg">
                <Box className="h-3.5 w-3.5" />
                WORLD C • BLOCK WORLD
              </span>

              {/* Floating Interactive Block */}
              <motion.button
                type="button"
                onClick={handleBlockClick}
                whileHover={{ scale: 1.15, rotate: 6 }}
                whileTap={{ scale: 0.85, rotate: -12 }}
                aria-label="Break floating voxel block"
                className="absolute bottom-4 right-4 flex h-14 w-14 cursor-pointer items-center justify-center rounded-xl border-2 border-white bg-gradient-to-br from-[#A3FF5F] to-[#22C55E] text-[#090B1A] shadow-[0_0_20px_rgba(163,255,95,0.7)]"
              >
                <Box className="h-7 w-7" />
              </motion.button>
            </div>

            <div className="relative p-6 sm:p-8">
              <h3 className="font-orbitron text-2xl font-black text-white">BLOCK WORLD</h3>
              <p className="mt-2 text-base font-medium text-[#A3FF5F]">
                &ldquo;Build your own world. Break your own records.&rdquo;
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleBlockClick}
                  className="btn-3d cursor-pointer rounded-xl border border-[#A3FF5F] bg-[#A3FF5F] px-6 py-3 font-orbitron text-xs font-black tracking-widest text-[#090B1A] shadow-[0_0_20px_rgba(163,255,95,0.45)]"
                >
                  [ MINE BIRTHDAY BLOCK ]
                </button>
                <span className="rounded-full border border-[#A3FF5F]/40 bg-[#A3FF5F]/10 px-3.5 py-1.5 font-orbitron text-xs font-bold text-[#A3FF5F]">
                  BLOCKS MINED: {blocksBroken}
                </span>
              </div>
            </div>
          </motion.article>

          {/* WORLD D — ARCADE ARENA */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="group relative overflow-hidden rounded-3xl border-2 border-[#FFE66D]/50 bg-[#1F1235] shadow-[0_0_35px_rgba(255,230,109,0.18)]"
          >
            <div className="relative aspect-video w-full overflow-hidden">
              <img
                src={arcadeImg}
                alt="Retro-modern neon arcade room with glowing cabinets"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1F1235] via-[#1F1235]/30 to-transparent" />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#FFE66D] px-3 py-1 font-orbitron text-[11px] font-black tracking-wider text-[#090B1A] shadow-lg">
                <Sparkles className="h-3.5 w-3.5" />
                WORLD D • ARCADE ARENA
              </span>
            </div>

            <div className="relative p-6 sm:p-8">
              <h3 className="font-orbitron text-2xl font-black text-white">ARCADE ARENA</h3>
              <p className="mt-2 text-base font-medium text-[#FFE66D]">
                &ldquo;Insert birthday coins. Continue being awesome.&rdquo;
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={handleArcadeClick}
                  className="btn-3d inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#FFE66D] bg-gradient-to-r from-[#FFE66D] to-[#FF4FA3] px-6 py-3 font-orbitron text-xs font-black tracking-widest text-[#090B1A] shadow-[0_0_20px_rgba(255,230,109,0.45)]"
                >
                  <Coins className="h-4 w-4" />
                  [ INSERT COIN ]
                </motion.button>
                <span className="rounded-full border border-[#FFE66D]/40 bg-[#FFE66D]/10 px-3.5 py-1.5 font-orbitron text-xs font-bold text-[#FFE66D]">
                  CREDITS: {coinsInserted + 11}
                </span>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
