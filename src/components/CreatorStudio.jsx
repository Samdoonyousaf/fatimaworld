import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bell, Camera, Play, Radio, ThumbsUp, Users, Video } from 'lucide-react';
import studioImg from '../assets/images/creator-studio.jpg';
import racingThumb from '../assets/images/racing-arena.jpg';
import arcadeThumb from '../assets/images/arcade-arena.jpg';
import cityThumb from '../assets/images/city-adventure.jpg';
import { soundEngine } from '../utils/sound';

const VIDEOS = [
  {
    id: 1,
    title: 'MY GAMING DAY 🎮',
    duration: '11:11',
    views: '11K views (demo)',
    thumb: arcadeThumb,
    accent: 'border-[#22D3EE]/50',
  },
  {
    id: 2,
    title: 'A DAY IN MY LIFE 📸',
    duration: '08:24',
    views: '9.9K views (demo)',
    thumb: cityThumb,
    accent: 'border-[#FF4FA3]/50',
  },
  {
    id: 3,
    title: 'BIRTHDAY SPECIAL 🎂',
    duration: '15:01',
    views: '111K views (demo)',
    thumb: racingThumb,
    accent: 'border-[#FFE66D]/50',
  },
];

export default function CreatorStudio() {
  const [subs, setSubs] = useState(11);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = () => {
    soundEngine.playStarCollect();
    if (!subscribed) {
      setSubscribed(true);
      setSubs((prev) => prev + 1);
    } else {
      setSubs((prev) => prev + 1);
    }
  };

  return (
    <section id="creator" className="relative overflow-hidden bg-[#090B1A] py-20 px-4 sm:px-6 lg:py-28">
      {/* Pink / Purple / Cyan Studio Glow */}
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#FF4FA3]/20 blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-[#22D3EE]/20 blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-12 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF4FA3]/50 bg-[#FF4FA3]/15 px-4 py-1 font-orbitron text-xs font-bold tracking-[0.2em] text-[#FF4FA3]">
            <Radio className="h-3.5 w-3.5 animate-pulse" />
            ON AIR • CREATOR STUDIO
          </span>
          <h2 className="mt-3 font-orbitron text-3xl font-black tracking-wide text-white neon-text-pink sm:text-5xl">
            FUTURE SUPERSTAR — FATIMA&apos;S CREATOR STUDIO
          </h2>
        </motion.div>

        {/* Studio Showcase + Fictional Channel Card */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Studio Scene */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl border border-[#22D3EE]/40 bg-[#0F132C] lg:col-span-7"
          >
            <img
              src={studioImg}
              alt="Modern YouTube-inspired creator studio with RGB lighting, camera, mic, and ring light"
              className="h-full min-h-[280px] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090B1A]/90 via-transparent to-[#090B1A]/40" />

            {/* Red REC Indicator */}
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-red-500/60 bg-black/70 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2.5 w-2.5 animate-ping rounded-full bg-red-500" />
              <span className="font-orbitron text-xs font-black tracking-widest text-red-400">REC 00:11:27</span>
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-xl bg-black/65 px-3.5 py-2 text-xs font-semibold text-white/90 backdrop-blur-md">
                <Camera className="h-4 w-4 text-[#22D3EE]" />
                <span>4K Creator Rig • Ring Light • RGB Mode</span>
              </div>
            </div>
          </motion.div>

          {/* Fictional Creator Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between rounded-3xl border border-[#FF4FA3]/40 bg-gradient-to-br from-[#191236] to-[#0D1633] p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#FF4FA3]/20 px-3 py-1 font-orbitron text-[11px] font-bold tracking-wider text-[#FF4FA3]">
                  FICTIONAL STUDIO PROFILE
                </span>
                <Video className="h-5 w-5 text-[#22D3EE]" />
              </div>

              <h3 className="mt-5 font-orbitron text-2xl font-black text-white sm:text-3xl">
                FATIMA VLOGS
              </h3>
              <p className="mt-1 font-orbitron text-xs font-bold tracking-widest text-[#FFE66D]">
                CREATOR STATUS: FUTURE SUPERSTAR
              </p>
              <p className="mt-3 text-sm font-semibold text-[#22D3EE]">
                CONTENT: GAMING • VLOGS • FUN
              </p>

              {/* Playful Subscriber Counter */}
              <div className="mt-6 rounded-2xl border border-white/15 bg-[#090B1A]/75 p-4">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs font-bold tracking-wider text-white/70">
                    <Users className="h-4 w-4 text-[#FF4FA3]" />
                    SUBSCRIBERS
                  </span>
                  <span className="text-[11px] text-white/50">Birthday Joke Counter</span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <motion.span
                    key={subs}
                    initial={{ scale: 1.25, color: '#FFE66D' }}
                    animate={{ scale: 1, color: '#FFFFFF' }}
                    className="font-orbitron text-4xl font-black"
                  >
                    {subs}
                  </motion.span>
                  <span className="text-xs font-medium text-[#A3FF5F]">
                    (1 for every awesome year!)
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubscribe}
              className="btn-3d mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#FF4FA3] to-[#8B5CF6] px-6 py-3.5 font-orbitron text-xs font-black tracking-widest text-white shadow-[0_0_24px_rgba(255,79,163,0.45)]"
            >
              <Bell className="h-4 w-4" />
              {subscribed ? 'SUBSCRIBED! (+1 BIRTHDAY FAN)' : 'SUBSCRIBE TO FATIMA VLOGS'}
            </button>
          </motion.div>
        </div>

        {/* Three Video Thumbnail Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {VIDEOS.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`group overflow-hidden rounded-2xl border ${vid.accent} bg-[#111530] shadow-lg`}
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={vid.thumb}
                  alt={vid.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FF4FA3] text-white shadow-lg">
                    <Play className="h-5 w-5 fill-current" />
                  </div>
                </div>
                <span className="absolute bottom-2 right-2 rounded-md bg-black/80 px-2 py-0.5 font-orbitron text-[11px] font-bold text-white">
                  {vid.duration}
                </span>
              </div>
              <div className="p-4">
                <h4 className="font-orbitron text-sm font-black tracking-wide text-white">{vid.title}</h4>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
                  <ThumbsUp className="h-3.5 w-3.5 text-[#22D3EE]" />
                  {vid.views}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
