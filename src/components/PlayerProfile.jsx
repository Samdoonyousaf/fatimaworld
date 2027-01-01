import { motion } from 'framer-motion';
import { Award, Cake, Crown, Flame, Gamepad2, Shield, Sparkles, Zap } from 'lucide-react';
import { DoomCharacterArt } from './DoomArt';

const STATS = [
  { label: 'Gaming Energy', value: '99%', pct: 99, color: 'from-[#087A43] to-[#48FF91]', icon: Gamepad2 },
  { label: 'Doomverse Power', value: '100%', pct: 100, color: 'from-[#BFC8CC] to-[#48FF91]', icon: Shield },
  { label: 'Fun Level', value: 'MAX', pct: 100, color: 'from-[#087A43] to-[#F6C84A]', icon: Flame },
  { label: 'Cake Detection', value: '100%', pct: 100, color: 'from-[#F6C84A] to-[#48FF91]', icon: Cake },
  { label: 'Boredom Tolerance', value: '0%', pct: 4, color: 'from-[#475569] to-[#64748B]', icon: Zap },
];

const MINI_BADGES = [
  { title: 'LEGENDARY', icon: Crown, color: 'text-[#080B0A] bg-[#F6C84A]' },
  { title: 'LVL 11 HERO', icon: Award, color: 'text-[#080B0A] bg-[#48FF91]' },
  { title: 'LATVERIA ALLY', icon: Sparkles, color: 'text-[#F3F0E8] bg-[#087A43]' },
];

export default function PlayerProfile() {
  return (
    <section id="profile" className="relative overflow-hidden bg-[#061B13] py-20 px-4 sm:px-6 lg:py-24">
      <div className="comic-halftone absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          className="mb-10 text-center"
        >
          <span className="comic-panel inline-block bg-[#151A1D] px-4 py-1 font-hud text-sm tracking-[0.2em] text-[#48FF91]">
            LATVERIA HERO DOSSIER
          </span>
          <h2 className="mt-3 font-comic text-4xl tracking-wide text-[#F3F0E8] emerald-glow-text sm:text-6xl">
            PLAYER PROFILE: FATIMA
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="metallic-panel comic-panel-emerald rounded-2xl p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Avatar & Identity */}
            <div className="flex flex-col items-center text-center lg:col-span-5">
              <div className="relative mb-5">
                <div className="comic-panel relative flex h-44 w-44 items-center justify-center overflow-hidden rounded-full bg-[#061B13] sm:h-48 sm:w-48">
                  <DoomCharacterArt className="h-44 w-44" />
                </div>
                <span className="comic-panel absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#F6C84A] px-4 py-0.5 font-comic text-lg text-[#080B0A]">
                  LEVEL 11
                </span>
              </div>

              <h3 className="mt-2 font-comic text-4xl tracking-wider text-[#F3F0E8]">FATIMA</h3>
              <p className="font-hud text-sm tracking-[0.22em] text-[#48FF91]">
                STATUS: SUPREME BIRTHDAY HERO
              </p>

              <div className="mt-4 grid w-full grid-cols-2 gap-2.5 text-left text-xs">
                <div className="comic-panel bg-[#061B13] p-3">
                  <span className="block font-hud text-[11px] tracking-wider text-[#BFC8CC]">BIRTHDAY</span>
                  <span className="font-hud text-lg text-[#48FF91]">01 JANUARY</span>
                </div>
                <div className="comic-panel bg-[#061B13] p-3">
                  <span className="block font-hud text-[11px] tracking-wider text-[#BFC8CC]">RANK</span>
                  <span className="font-hud text-lg text-[#F6C84A]">LEVEL 11</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {MINI_BADGES.map((b) => {
                  const Icon = b.icon;
                  return (
                    <span
                      key={b.title}
                      className={`comic-panel inline-flex items-center gap-1.5 px-3 py-1 font-hud text-xs tracking-wider ${b.color}`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {b.title}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* XP & Stats */}
            <div className="lg:col-span-7">
              <div className="comic-panel mb-6 bg-[#061B13] p-4">
                <div className="mb-2 flex items-center justify-between font-hud text-sm">
                  <span className="text-[#48FF91]">DOOMVERSE POWER METER</span>
                  <span className="text-[#F6C84A]">11,000 / 11,000 XP • MAXED!</span>
                </div>
                <div className="h-4 w-full overflow-hidden border-2 border-[#080B0A] bg-[#151A1D]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1 }}
                    className="h-full bg-gradient-to-r from-[#087A43] via-[#48FF91] to-[#F6C84A]"
                  />
                </div>
              </div>

              <h4 className="mb-4 font-hud text-lg tracking-widest text-[#E8ECEE]">
                HERO ATTRIBUTES
              </h4>
              <div className="space-y-4">
                {STATS.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label}>
                      <div className="mb-1 flex items-center justify-between text-sm font-bold">
                        <span className="flex items-center gap-2 text-[#F3F0E8]">
                          <Icon className="h-4 w-4 text-[#48FF91]" />
                          {stat.label}
                        </span>
                        <span className="font-hud text-base text-[#F6C84A]">{stat.value}</span>
                      </div>
                      <div className="h-3 w-full overflow-hidden border-2 border-[#080B0A] bg-[#061B13]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${stat.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.85, delay: idx * 0.07 }}
                          className={`h-full bg-gradient-to-r ${stat.color}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
