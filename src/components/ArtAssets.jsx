import { motion } from 'framer-motion';

export function HeroCityBg() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#090B1A]">
      {/* Sky gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 35%, rgba(139,92,246,0.45), rgba(34,211,238,0.18) 45%, #090B1A 82%)',
        }}
      />
      {/* Neon sun / moon orb */}
      <div className="absolute left-1/2 top-[28%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#FF4FA3]/40 via-[#8B5CF6]/30 to-transparent blur-2xl sm:h-96 sm:w-96" />

      {/* City Skyline SVG */}
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="bldg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#090B1A" />
          </linearGradient>
          <linearGradient id="bldg2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2E1065" />
            <stop offset="100%" stopColor="#090B1A" />
          </linearGradient>
          <linearGradient id="neonRoad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#22D3EE" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FF4FA3" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Distant skyscrapers */}
        <g opacity="0.65">
          <rect x="30" y="210" width="90" height="390" fill="url(#bldg1)" />
          <rect x="140" y="150" width="110" height="450" fill="url(#bldg2)" />
          <rect x="270" y="230" width="85" height="370" fill="url(#bldg1)" />
          <rect x="380" y="120" width="120" height="480" fill="url(#bldg2)" />
          <rect x="520" y="190" width="95" height="410" fill="url(#bldg1)" />
          <rect x="640" y="95" width="140" height="505" fill="url(#bldg2)" />
          <rect x="810" y="170" width="110" height="430" fill="url(#bldg1)" />
          <rect x="945" y="130" width="130" height="470" fill="url(#bldg2)" />
          <rect x="1100" y="200" width="100" height="400" fill="url(#bldg1)" />
          <rect x="1220" y="140" width="120" height="460" fill="url(#bldg2)" />
          <rect x="1355" y="220" width="85" height="380" fill="url(#bldg1)" />
        </g>

        {/* Neon Roof Trim */}
        <rect x="140" y="150" width="110" height="4" fill="#22D3EE" />
        <rect x="380" y="120" width="120" height="4" fill="#FF4FA3" />
        <rect x="640" y="95" width="140" height="5" fill="#8B5CF6" />
        <rect x="945" y="130" width="130" height="4" fill="#22D3EE" />
        <rect x="1220" y="140" width="120" height="4" fill="#FFE66D" />

        {/* Glowing Windows */}
        <g fill="#22D3EE" opacity="0.65">
          <rect x="160" y="180" width="14" height="22" rx="2" />
          <rect x="190" y="180" width="14" height="22" rx="2" />
          <rect x="220" y="180" width="14" height="22" rx="2" />
          <rect x="160" y="225" width="14" height="22" rx="2" />
          <rect x="220" y="225" width="14" height="22" rx="2" />
          <rect x="665" y="130" width="18" height="26" rx="2" />
          <rect x="700" y="130" width="18" height="26" rx="2" />
          <rect x="735" y="130" width="18" height="26" rx="2" />
          <rect x="665" y="175" width="18" height="26" rx="2" />
          <rect x="735" y="175" width="18" height="26" rx="2" />
        </g>
        <g fill="#FF4FA3" opacity="0.65">
          <rect x="405" y="150" width="16" height="22" rx="2" />
          <rect x="435" y="150" width="16" height="22" rx="2" />
          <rect x="465" y="150" width="16" height="22" rx="2" />
          <rect x="970" y="160" width="16" height="24" rx="2" />
          <rect x="1005" y="160" width="16" height="24" rx="2" />
          <rect x="1040" y="160" width="16" height="24" rx="2" />
        </g>

        {/* Neon Boulevard */}
        <rect x="0" y="535" width="1440" height="65" fill="#090B1A" />
        <rect x="0" y="535" width="1440" height="3" fill="url(#neonRoad)" />
      </svg>
    </div>
  );
}

export function Controller3D({ className = 'w-64 h-48' }) {
  return (
    <svg viewBox="0 0 320 220" className={className} fill="none">
      <defs>
        <linearGradient id="ctrlBody" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2B215A" />
          <stop offset="50%" stopColor="#17143A" />
          <stop offset="100%" stopColor="#0E1738" />
        </linearGradient>
        <linearGradient id="ctrlRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="50%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#FF4FA3" />
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="160" cy="198" rx="105" ry="12" fill="#22D3EE" opacity="0.18" />
      {/* Handles & Main Shell */}
      <path
        d="M80 62 C52 62 32 95 26 142 C22 172 45 186 64 176 C80 167 92 142 104 134 L216 134 C228 142 240 167 256 176 C275 186 298 172 294 142 C288 95 268 62 240 62 C214 62 204 72 160 72 C116 72 106 62 80 62 Z"
        fill="url(#ctrlBody)"
        stroke="url(#ctrlRim)"
        strokeWidth="4"
      />
      {/* Top Neon Strip */}
      <rect x="128" y="68" width="64" height="7" rx="3.5" fill="#22D3EE" />
      {/* D-Pad */}
      <rect x="68" y="96" width="38" height="12" rx="4" fill="#8B5CF6" />
      <rect x="81" y="83" width="12" height="38" rx="4" fill="#8B5CF6" />
      {/* Thumbsticks */}
      <circle cx="122" cy="126" r="16" fill="#090B1A" stroke="#22D3EE" strokeWidth="3" />
      <circle cx="122" cy="126" r="9" fill="#22D3EE" opacity="0.4" />
      <circle cx="198" cy="126" r="16" fill="#090B1A" stroke="#FF4FA3" strokeWidth="3" />
      <circle cx="198" cy="126" r="9" fill="#FF4FA3" opacity="0.4" />
      {/* Action Buttons */}
      <circle cx="242" cy="88" r="7" fill="#FFE66D" />
      <circle cx="258" cy="103" r="7" fill="#FF4FA3" />
      <circle cx="242" cy="118" r="7" fill="#22D3EE" />
      <circle cx="226" cy="103" r="7" fill="#A3FF5F" />
      {/* Center Touchpad */}
      <rect x="136" y="88" width="48" height="24" rx="6" fill="#090B1A" stroke="#8B5CF6" strokeWidth="2" />
      <circle cx="160" cy="100" r="4" fill="#22D3EE" />
    </svg>
  );
}

export function CatMascot({ className = 'w-48 h-48' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none">
      {/* Headphones Band */}
      <path d="M46 105 C46 52 174 52 174 105" stroke="#22D3EE" strokeWidth="10" strokeLinecap="round" />
      {/* Ears */}
      <path d="M58 78 L46 34 L90 60 Z" fill="#FF4FA3" stroke="#FFE66D" strokeWidth="3" strokeLinejoin="round" />
      <path d="M162 78 L174 34 L130 60 Z" fill="#FF4FA3" stroke="#FFE66D" strokeWidth="3" strokeLinejoin="round" />
      {/* Head */}
      <ellipse cx="110" cy="112" rx="58" ry="52" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="3" />
      {/* Inner Face */}
      <ellipse cx="110" cy="120" rx="44" ry="38" fill="#A78BFA" opacity="0.4" />
      {/* Eyes */}
      <circle cx="88" cy="108" r="11" fill="#090B1A" />
      <circle cx="132" cy="108" r="11" fill="#090B1A" />
      <circle cx="91" cy="104" r="4" fill="#FFFFFF" />
      <circle cx="135" cy="104" r="4" fill="#FFFFFF" />
      <circle cx="85" cy="112" r="2" fill="#22D3EE" />
      <circle cx="129" cy="112" r="2" fill="#22D3EE" />
      {/* Cheeks */}
      <ellipse cx="72" cy="122" rx="7" ry="4" fill="#FF4FA3" opacity="0.7" />
      <ellipse cx="148" cy="122" rx="7" ry="4" fill="#FF4FA3" opacity="0.7" />
      {/* Nose & Smile */}
      <polygon points="105,118 115,118 110,124" fill="#FFE66D" />
      <path d="M98 128 Q110 138 122 128" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      {/* Headphone Cups */}
      <rect x="34" y="92" width="22" height="40" rx="10" fill="#22D3EE" stroke="#090B1A" strokeWidth="3" />
      <rect x="164" y="92" width="22" height="40" rx="10" fill="#22D3EE" stroke="#090B1A" strokeWidth="3" />
      {/* Body */}
      <path d="M74 160 C74 148 146 148 146 160 L154 196 C154 204 66 204 66 196 Z" fill="#6D28D9" stroke="#22D3EE" strokeWidth="3" />
      <circle cx="110" cy="178" r="10" fill="#FFE66D" />
    </svg>
  );
}

export function AlienMascot({ className = 'w-44 h-44' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none">
      {/* Antennae */}
      <path d="M92 58 L78 28" stroke="#A3FF5F" strokeWidth="5" strokeLinecap="round" />
      <circle cx="76" cy="25" r="8" fill="#22D3EE" />
      <path d="M128 58 L142 28" stroke="#A3FF5F" strokeWidth="5" strokeLinecap="round" />
      <circle cx="144" cy="25" r="8" fill="#FF4FA3" />
      {/* Head */}
      <ellipse cx="110" cy="105" rx="54" ry="48" fill="#A855F7" stroke="#A3FF5F" strokeWidth="3" />
      {/* Big Expressive Eyes */}
      <ellipse cx="88" cy="102" rx="13" ry="16" fill="#090B1A" />
      <ellipse cx="132" cy="102" rx="13" ry="16" fill="#090B1A" />
      <circle cx="92" cy="96" r="5" fill="#22D3EE" />
      <circle cx="136" cy="96" r="5" fill="#22D3EE" />
      <circle cx="84" cy="108" r="2.5" fill="#FFFFFF" />
      <circle cx="128" cy="108" r="2.5" fill="#FFFFFF" />
      {/* Smile */}
      <path d="M94 126 Q110 139 126 126" stroke="#FFE66D" strokeWidth="4" strokeLinecap="round" />
      {/* Body */}
      <rect x="78" y="150" width="64" height="48" rx="22" fill="#7E22CE" stroke="#A3FF5F" strokeWidth="3" />
      <polygon points="110,162 118,178 102,178" fill="#FFE66D" />
    </svg>
  );
}

export function RobotMascot({ className = 'w-44 h-44' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none">
      {/* Antenna */}
      <line x1="110" y1="54" x2="110" y2="28" stroke="#22D3EE" strokeWidth="5" strokeLinecap="round" />
      <circle cx="110" cy="24" r="8" fill="#FFE66D" />
      {/* Head */}
      <rect x="54" y="54" width="112" height="82" rx="24" fill="#1E293B" stroke="#22D3EE" strokeWidth="4" />
      {/* Visor */}
      <rect x="68" y="70" width="84" height="46" rx="14" fill="#090B1A" stroke="#8B5CF6" strokeWidth="2" />
      {/* Glowing Eyes */}
      <circle cx="92" cy="93" r="9" fill="#22D3EE" />
      <circle cx="128" cy="93" r="9" fill="#FF4FA3" />
      <path d="M98 108 Q110 116 122 108" stroke="#A3FF5F" strokeWidth="3" strokeLinecap="round" />
      {/* Ear Bolts */}
      <rect x="42" y="84" width="12" height="24" rx="5" fill="#FF4FA3" />
      <rect x="166" y="84" width="12" height="24" rx="5" fill="#FF4FA3" />
      {/* Body */}
      <rect x="68" y="142" width="84" height="54" rx="18" fill="#334155" stroke="#22D3EE" strokeWidth="3" />
      <circle cx="110" cy="168" r="11" fill="#8B5CF6" stroke="#FFE66D" strokeWidth="3" />
    </svg>
  );
}

export function FantasyCreatureMascot({ className = 'w-44 h-44' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none">
      {/* Little Wings */}
      <path d="M58 118 C24 95 24 140 58 142 Z" fill="#FFE66D" stroke="#FF4FA3" strokeWidth="3" />
      <path d="M162 118 C196 95 196 140 162 142 Z" fill="#FFE66D" stroke="#FF4FA3" strokeWidth="3" />
      {/* Fluffy Body */}
      <circle cx="110" cy="122" r="56" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="3" />
      {/* Crown Star */}
      <polygon points="110,42 116,56 131,56 119,65 123,79 110,70 97,79 101,65 89,56 104,56" fill="#FFE66D" />
      {/* Eyes */}
      <circle cx="90" cy="116" r="10" fill="#090B1A" />
      <circle cx="130" cy="116" r="10" fill="#090B1A" />
      <circle cx="93" cy="112" r="3.5" fill="#FFFFFF" />
      <circle cx="133" cy="112" r="3.5" fill="#FFFFFF" />
      {/* Blush & Smile */}
      <ellipse cx="74" cy="128" rx="7" ry="4" fill="#FF4FA3" opacity="0.7" />
      <ellipse cx="146" cy="128" rx="7" ry="4" fill="#FF4FA3" opacity="0.7" />
      <path d="M98 132 Q110 144 122 132" stroke="#090B1A" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}

export function BirthdayCake3D({ className = 'w-56 h-56' }) {
  const candleXs = [62, 72, 82, 92, 102, 112, 122, 132, 142, 152, 162];
  return (
    <svg viewBox="0 0 224 224" className={className} fill="none">
      {/* Glow */}
      <ellipse cx="112" cy="195" rx="82" ry="14" fill="#FF4FA3" opacity="0.28" />
      {/* Plate */}
      <ellipse cx="112" cy="186" rx="88" ry="14" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2.5" />
      {/* Bottom Tier */}
      <rect x="44" y="132" width="136" height="52" rx="14" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M44 146 Q62 162 80 146 T116 146 T152 146 T180 146 L180 132 L44 132 Z" fill="#FF4FA3" />
      {/* Top Tier */}
      <rect x="62" y="88" width="100" height="46" rx="12" fill="#A855F7" stroke="#FFFFFF" strokeWidth="2.5" />
      <path d="M62 102 Q78 116 94 102 T126 102 T162 102 L162 88 L62 88 Z" fill="#FFE66D" />
      {/* 11 Candles */}
      {candleXs.map((x, idx) => (
        <g key={x}>
          <rect
            x={x - 2.5}
            y="62"
            width="5"
            height="26"
            rx="2"
            fill={idx % 2 === 0 ? '#22D3EE' : '#FF4FA3'}
          />
          <motion.ellipse
            cx={x}
            cy="55"
            rx="3.5"
            ry="6"
            fill="#FFE66D"
            animate={{ scaleY: [1, 1.25, 0.95, 1], opacity: [0.9, 1, 0.85, 0.9] }}
            transition={{ duration: 1.1 + (idx % 3) * 0.25, repeat: Infinity }}
          />
        </g>
      ))}
      {/* Sprinkles */}
      <circle cx="75" cy="164" r="3.5" fill="#FFE66D" />
      <circle cx="104" cy="170" r="3.5" fill="#A3FF5F" />
      <circle cx="136" cy="162" r="3.5" fill="#22D3EE" />
      <circle cx="155" cy="172" r="3.5" fill="#FFE66D" />
    </svg>
  );
}

export function GiftBox3D({ isOpen = false, className = 'w-56 h-56' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none">
      <ellipse cx="110" cy="196" rx="76" ry="12" fill="#8B5CF6" opacity="0.32" />
      {/* Box Base */}
      <rect x="48" y="96" width="124" height="96" rx="14" fill="#8B5CF6" stroke="#FFFFFF" strokeWidth="3" />
      {/* Vertical Ribbon */}
      <rect x="98" y="96" width="24" height="96" fill="#22D3EE" />
      {/* Horizontal Ribbon */}
      <rect x="48" y="136" width="124" height="18" fill="#FF4FA3" />
      {/* Lid Group */}
      <motion.g
        animate={isOpen ? { y: -48, rotate: -14, x: -16 } : { y: 0, rotate: 0, x: 0 }}
        transition={{ type: 'spring', stiffness: 180, damping: 14 }}
        style={{ originX: '48px', originY: '96px' }}
      >
        <rect x="38" y="68" width="144" height="32" rx="10" fill="#FF4FA3" stroke="#FFFFFF" strokeWidth="3" />
        <rect x="98" y="68" width="24" height="32" fill="#FFE66D" />
        {/* Bow */}
        <path d="M110 68 C82 36 58 58 94 68 Z" fill="#FFE66D" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M110 68 C138 36 162 58 126 68 Z" fill="#FFE66D" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="110" cy="66" r="8" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}

export function CityAdventureArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id="citySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B0764" />
          <stop offset="55%" stopColor="#BE185D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill="url(#citySky)" />
      <circle cx="500" cy="110" r="54" fill="#FFE66D" opacity="0.85" />
      {/* Skyline */}
      <rect x="20" y="130" width="70" height="160" fill="#1E1B4B" />
      <rect x="105" y="95" width="85" height="195" fill="#0F172A" />
      <rect x="210" y="140" width="75" height="150" fill="#1E1B4B" />
      <rect x="300" y="80" width="95" height="210" fill="#0F172A" />
      <rect x="415" y="120" width="80" height="170" fill="#1E1B4B" />
      <rect x="515" y="100" width="100" height="190" fill="#0F172A" />
      {/* Road */}
      <rect x="0" y="270" width="640" height="90" fill="#090B1A" />
      <line x1="0" y1="315" x2="640" y2="315" stroke="#FFE66D" strokeWidth="4" strokeDasharray="24 18" />
      {/* Stylized Sports Car */}
      <g transform="translate(180,255)">
        <path d="M20 35 L48 12 L135 12 L175 32 L185 48 L12 48 Z" fill="#22D3EE" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="52" cy="50" r="14" fill="#090B1A" stroke="#FF4FA3" strokeWidth="4" />
        <circle cx="148" cy="50" r="14" fill="#090B1A" stroke="#FF4FA3" strokeWidth="4" />
      </g>
    </svg>
  );
}

export function RacingArenaArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="640" height="360" fill="#090B1A" />
      <path d="M0 180 L640 120 L640 360 L0 360 Z" fill="#1E1B4B" />
      {/* Neon Track Lines */}
      <path d="M0 240 L640 160" stroke="#22D3EE" strokeWidth="6" />
      <path d="M0 320 L640 220" stroke="#FF4FA3" strokeWidth="6" />
      <path d="M0 280 L640 190" stroke="#FFE66D" strokeWidth="4" strokeDasharray="26 20" />
      {/* Drifting Car */}
      <g transform="translate(220,190) rotate(-8)">
        <path d="M10 38 L52 10 L145 10 L190 34 L195 54 L8 54 Z" fill="#FF4FA3" stroke="#FFE66D" strokeWidth="3" />
        <circle cx="52" cy="56" r="15" fill="#090B1A" stroke="#22D3EE" strokeWidth="4" />
        <circle cx="152" cy="56" r="15" fill="#090B1A" stroke="#22D3EE" strokeWidth="4" />
      </g>
      {/* Speedometer Arc */}
      <path d="M510 95 A45 45 0 1 1 590 95" stroke="#22D3EE" strokeWidth="6" fill="none" />
      <line x1="550" y1="95" x2="578" y2="68" stroke="#FFE66D" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function BlockWorldArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="640" height="360" fill="#0EA5E9" />
      <rect width="640" height="360" fill="url(#blockGrad)" opacity="0.25" />
      {/* Pixel Clouds */}
      <rect x="60" y="45" width="90" height="28" fill="#FFFFFF" />
      <rect x="80" y="30" width="50" height="20" fill="#FFFFFF" />
      <rect x="440" y="60" width="110" height="30" fill="#FFFFFF" />
      {/* Floating Voxel Island */}
      <rect x="160" y="190" width="320" height="36" fill="#A3FF5F" stroke="#090B1A" strokeWidth="3" />
      <rect x="180" y="226" width="280" height="54" fill="#92400E" stroke="#090B1A" strokeWidth="3" />
      <rect x="220" y="280" width="200" height="34" fill="#78350F" stroke="#090B1A" strokeWidth="3" />
      {/* Voxel Trees */}
      <rect x="210" y="135" width="22" height="55" fill="#78350F" />
      <rect x="186" y="95" width="70" height="45" fill="#22C55E" stroke="#090B1A" strokeWidth="3" />
      <rect x="405" y="140" width="20" height="50" fill="#78350F" />
      <rect x="382" y="102" width="66" height="42" fill="#FF4FA3" stroke="#090B1A" strokeWidth="3" />
    </svg>
  );
}

export function ArcadeArenaArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="640" height="360" fill="#090B1A" />
      {/* Arcade Cabinets */}
      {[70, 240, 410].map((x, idx) => (
        <g key={x} transform={`translate(${x}, 75)`}>
          <rect width="145" height="230" rx="12" fill="#1E1B4B" stroke={idx === 1 ? '#22D3EE' : '#FF4FA3'} strokeWidth="4" />
          <rect x="18" y="24" width="109" height="78" rx="8" fill="#090B1A" stroke="#FFE66D" strokeWidth="3" />
          <circle cx="52" cy="62" r="14" fill="#A3FF5F" />
          <rect x="82" y="50" width="24" height="24" fill="#FF4FA3" />
          <rect x="18" y="118" width="109" height="18" rx="4" fill="#8B5CF6" />
          <circle cx="44" cy="127" r="6" fill="#FFE66D" />
          <circle cx="96" cy="127" r="5" fill="#22D3EE" />
          <circle cx="110" cy="127" r="5" fill="#FF4FA3" />
        </g>
      ))}
    </svg>
  );
}

export function CartoonMultiverseArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id="multiSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="50%" stopColor="#4C1D95" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="1200" height="500" fill="url(#multiSky)" />
      {/* Rainbow Bridge */}
      <path d="M180 420 Q600 120 1020 420" stroke="#FF4FA3" strokeWidth="22" fill="none" opacity="0.55" />
      <path d="M180 436 Q600 136 1020 436" stroke="#FFE66D" strokeWidth="18" fill="none" opacity="0.55" />
      <path d="M180 450 Q600 150 1020 450" stroke="#22D3EE" strokeWidth="18" fill="none" opacity="0.55" />
      {/* Floating Islands */}
      <ellipse cx="230" cy="340" rx="140" ry="38" fill="#A3FF5F" />
      <path d="M110 350 L230 440 L350 350 Z" fill="#8B5CF6" />
      <ellipse cx="970" cy="330" rx="145" ry="40" fill="#22D3EE" />
      <path d="M845 340 L970 435 L1095 340 Z" fill="#FF4FA3" />
      {/* Magical Portal */}
      <ellipse cx="600" cy="240" rx="70" ry="95" fill="#090B1A" stroke="#22D3EE" strokeWidth="8" />
      <ellipse cx="600" cy="240" rx="48" ry="68" fill="#8B5CF6" opacity="0.65" />
    </svg>
  );
}

export function CreatorStudioArt({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" className={className}>
      <rect width="640" height="360" fill="#090B1A" />
      {/* RGB Wall Glow */}
      <circle cx="160" cy="110" r="120" fill="#FF4FA3" opacity="0.25" />
      <circle cx="480" cy="120" r="120" fill="#22D3EE" opacity="0.25" />
      {/* Desk */}
      <rect x="60" y="250" width="520" height="24" rx="8" fill="#1E293B" stroke="#8B5CF6" strokeWidth="3" />
      {/* Gaming Monitor */}
      <rect x="210" y="110" width="220" height="125" rx="12" fill="#0F172A" stroke="#22D3EE" strokeWidth="4" />
      <rect x="305" y="235" width="30" height="18" fill="#334155" />
      <polygon points="300,152 344,172 300,192" fill="#FF4FA3" />
      {/* Ring Light */}
      <circle cx="135" cy="145" r="36" fill="none" stroke="#FFFFFF" strokeWidth="8" />
      <line x1="135" y1="181" x2="135" y2="250" stroke="#94A3B8" strokeWidth="5" />
      {/* Mic */}
      <rect x="485" y="170" width="22" height="38" rx="11" fill="#FFE66D" />
      <line x1="496" y1="208" x2="496" y2="250" stroke="#94A3B8" strokeWidth="5" />
    </svg>
  );
}

export function GalleryArt({ variant }) {
  switch (variant) {
    case 1:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2E1065] via-[#8B5CF6]/40 to-[#FF4FA3]/40 p-4">
          <BirthdayCake3D className="h-44 w-44" />
        </div>
      );
    case 2:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#090B1A] via-[#22D3EE]/25 to-[#8B5CF6]/40 p-4">
          <Controller3D className="h-44 w-56" />
        </div>
      );
    case 3:
      return <CreatorStudioArt className="h-full w-full" />;
    case 4:
      return <RacingArenaArt className="h-full w-full" />;
    case 5:
      return <CartoonMultiverseArt className="h-full w-full" />;
    case 6:
    default:
      return (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#3B0764] via-[#FF4FA3]/30 to-[#FFE66D]/25 p-4">
          <GiftBox3D className="h-44 w-44" />
        </div>
      );
  }
}
