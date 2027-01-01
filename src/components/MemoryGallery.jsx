import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import gallery4Img from '../assets/images/gallery-4.jpg';
import { GalleryArt } from './ArtAssets';

const GALLERY_ITEMS = [
  {
    id: 1,
    label: 'Birthday Memories',
    sticker: '🎂 PARTY',
    rotate: '-rotate-2',
    tapeColor: 'bg-[#FF4FA3]/70',
    type: 'art',
    variant: 1,
  },
  {
    id: 2,
    label: 'Gaming Moments',
    sticker: '🎮 GG!',
    rotate: 'rotate-2',
    tapeColor: 'bg-[#22D3EE]/70',
    type: 'art',
    variant: 2,
  },
  {
    id: 3,
    label: 'Creator Life',
    sticker: '📸 VLOG',
    rotate: '-rotate-1',
    tapeColor: 'bg-[#FFE66D]/80',
    type: 'art',
    variant: 3,
  },
  {
    id: 4,
    label: 'Adventure Time',
    sticker: '🏎️ ZOOM',
    rotate: 'rotate-2',
    tapeColor: 'bg-[#A3FF5F]/75',
    type: 'img',
    src: gallery4Img,
  },
  {
    id: 5,
    label: 'Fantasy World',
    sticker: '🌈 MAGIC',
    rotate: '-rotate-2',
    tapeColor: 'bg-[#8B5CF6]/75',
    type: 'art',
    variant: 5,
  },
  {
    id: 6,
    label: 'Special Surprises',
    sticker: '🎁 GIFT',
    rotate: 'rotate-1',
    tapeColor: 'bg-[#FF4FA3]/75',
    type: 'art',
    variant: 6,
  },
];

export default function MemoryGallery() {
  return (
    <section id="memories" className="relative overflow-hidden bg-gradient-to-b from-[#090B1A] via-[#12102E] to-[#090B1A] py-20 px-4 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-14 text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-4 py-1 font-fredoka text-sm font-bold text-[#22D3EE]">
            <Sparkles className="h-4 w-4" />
            ILLUSTRATED SCRAPBOOK
          </span>
          <h2 className="mt-3 font-orbitron text-3xl font-black tracking-wide text-white neon-text-cyan sm:text-5xl">
            THE MEMORY VAULT
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/75 sm:text-base">
            Six themed illustration snapshots celebrating everything Fatima loves!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: idx * 0.07 }}
              whileHover={{ scale: 1.04, rotate: 0, y: -6 }}
              className={`relative rounded-2xl bg-white p-3.5 pb-6 shadow-[0_18px_40px_rgba(0,0,0,0.5)] transition ${item.rotate}`}
            >
              {/* Scrapbook Tape */}
              <div
                className={`absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm ${item.tapeColor} backdrop-blur-sm`}
              />

              {/* Sticker */}
              <span className="absolute -right-2 -top-2 z-10 rotate-6 rounded-xl border-2 border-[#090B1A] bg-[#FFE66D] px-2.5 py-1 font-fredoka text-xs font-bold text-[#090B1A] shadow-md">
                {item.sticker}
              </span>

              {/* Illustration */}
              <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#090B1A]">
                {item.type === 'img' ? (
                  <img
                    src={item.src}
                    alt={item.label}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <GalleryArt variant={item.variant} />
                )}
              </div>

              {/* Polaroid Caption */}
              <p className="mt-4 text-center font-fredoka text-xl font-bold text-[#090B1A]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
