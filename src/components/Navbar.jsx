import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Gift, Home, Menu, Shield, Target, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME', icon: Home },
  { id: 'gaming', label: 'PLAY ZONE', icon: Gamepad2 },
  { id: 'missions', label: 'MISSIONS', icon: Target },
  { id: 'surprise', label: 'SURPRISE', icon: Gift },
];

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    soundEngine.playClick();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed left-0 right-0 top-3 z-40 px-3 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="metallic-panel mx-auto flex max-w-5xl items-center justify-between rounded-xl px-4 py-2.5"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2.5 font-comic text-xl tracking-wider text-[#F3F0E8] sm:text-2xl"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[#080B0A] bg-[#087A43] shadow-[0_0_12px_rgba(72,255,145,0.5)]">
            <Shield className="h-4 w-4 text-[#48FF91]" />
          </span>
          <span>
            FATIMA <span className="text-[#48FF91]">DOOMVERSE</span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`relative flex items-center gap-1.5 rounded-lg px-4 py-1.5 font-hud text-base uppercase tracking-widest transition ${
                    isActive
                      ? 'text-[#080B0A]'
                      : 'text-[#BFC8CC] hover:bg-white/5 hover:text-[#E8ECEE]'
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? 'text-[#080B0A]' : 'text-[#48FF91]'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-lg border-2 border-[#080B0A] bg-[#48FF91] shadow-[0_0_14px_rgba(72,255,145,0.5)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setMenuOpen((prev) => !prev);
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[#BFC8CC]/40 bg-[#061B13] text-[#48FF91] transition hover:border-[#48FF91] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="metallic-panel mx-auto mt-2 max-w-5xl rounded-xl p-3 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-center gap-2 rounded-lg border-2 px-3 py-2.5 font-hud text-base uppercase tracking-widest transition ${
                        isActive
                          ? 'border-[#080B0A] bg-[#48FF91] text-[#080B0A]'
                          : 'border-[#BFC8CC]/25 bg-[#061B13] text-[#E8ECEE]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
