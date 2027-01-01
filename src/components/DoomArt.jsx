import { motion } from 'framer-motion';

export function LatveriaCastleBg() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#061B13]">
      {/* Stormy Emerald Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 52% 28%, rgba(72,255,145,0.28), rgba(8,122,67,0.45) 42%, #061B13 82%)',
        }}
      />
      <div className="comic-halftone absolute inset-0 opacity-60" />

      <svg
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-0 left-0 h-full w-full"
      >
        {/* Distant Mountains */}
        <path
          d="M0 520 L180 350 L360 470 L560 280 L760 460 L960 300 L1180 440 L1440 310 L1440 700 L0 700 Z"
          fill="#0B291C"
        />
        <path
          d="M0 580 L240 420 L460 540 L720 380 L980 510 L1240 390 L1440 500 L1440 700 L0 700 Z"
          fill="#081E15"
        />

        {/* Emerald Lightning Bolts in Storm Sky */}
        <path
          d="M280 40 L250 150 L295 160 L245 290"
          stroke="#48FF91"
          strokeWidth="4"
          fill="none"
          opacity="0.7"
        />
        <path
          d="M1140 50 L1105 165 L1150 175 L1095 310"
          stroke="#48FF91"
          strokeWidth="4"
          fill="none"
          opacity="0.65"
        />

        {/* Massive Gothic-Futuristic Latveria Castle */}
        <g fill="#151A1D" stroke="#080B0A" strokeWidth="4">
          {/* Left Citadel */}
          <rect x="430" y="290" width="95" height="310" />
          <polygon points="430,290 477,185 525,290" fill="#087A43" />
          {/* Right Citadel */}
          <rect x="915" y="290" width="95" height="310" />
          <polygon points="915,290 962,185 1010,290" fill="#087A43" />
          {/* Central Keep */}
          <rect x="525" y="220" width="390" height="380" />
          <polygon points="620,220 720,85 820,220" fill="#087A43" />
          {/* Flanking Spires */}
          <rect x="560" y="150" width="48" height="70" />
          <polygon points="560,150 584,95 608,150" fill="#BFC8CC" />
          <rect x="832" y="150" width="48" height="70" />
          <polygon points="832,150 856,95 880,150" fill="#BFC8CC" />
        </g>

        {/* Glowing Emerald Castle Windows & Energy Core */}
        <g fill="#48FF91">
          <rect x="695" y="275" width="50" height="90" rx="25" />
          <rect x="580" y="310" width="24" height="55" rx="12" />
          <rect x="836" y="310" width="24" height="55" rx="12" />
          <rect x="466" y="340" width="22" height="45" rx="11" />
          <rect x="952" y="340" width="22" height="45" rx="11" />
        </g>

        {/* Metallic Foreground Fortress Wall */}
        <rect x="0" y="590" width="1440" height="110" fill="#080B0A" />
        <rect x="0" y="586" width="1440" height="6" fill="#48FF91" opacity="0.7" />
      </svg>
    </div>
  );
}

export function DoomCharacterArt({ className = 'w-72 h-80' }) {
  return (
    <svg viewBox="0 0 320 360" className={className} fill="none">
      {/* Emerald Energy Aura Behind */}
      <circle cx="160" cy="175" r="125" fill="#48FF91" opacity="0.14" />
      <circle cx="160" cy="175" r="92" fill="#087A43" opacity="0.24" />

      {/* Flowing Emerald Cloak */}
      <path
        d="M80 120 C52 170 40 270 32 340 L288 340 C280 270 268 170 240 120 Z"
        fill="#087A43"
        stroke="#080B0A"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Cloak Shadow Folds */}
      <path d="M90 155 L70 335" stroke="#061B13" strokeWidth="4" />
      <path d="M230 155 L250 335" stroke="#061B13" strokeWidth="4" />

      {/* Silver Armour Torso */}
      <path
        d="M105 145 L215 145 L202 275 L118 275 Z"
        fill="#BFC8CC"
        stroke="#080B0A"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Armour Chest Plate Details */}
      <path d="M115 185 L205 185" stroke="#151A1D" strokeWidth="4" />
      <path d="M160 145 L160 260" stroke="#151A1D" strokeWidth="4" />

      {/* Gold Cloak Clasps */}
      <circle cx="115" cy="155" r="13" fill="#F6C84A" stroke="#080B0A" strokeWidth="4" />
      <circle cx="205" cy="155" r="13" fill="#F6C84A" stroke="#080B0A" strokeWidth="4" />

      {/* Green Tunic Skirt & Belt */}
      <rect x="115" y="255" width="90" height="22" rx="4" fill="#151A1D" stroke="#080B0A" strokeWidth="4" />
      <rect x="148" y="252" width="24" height="28" rx="4" fill="#F6C84A" stroke="#080B0A" strokeWidth="3" />
      <path d="M118 277 L202 277 L212 340 L108 340 Z" fill="#087A43" stroke="#080B0A" strokeWidth="5" />

      {/* Deep Green Hood */}
      <path
        d="M105 128 C98 62 125 28 160 28 C195 28 222 62 215 128 C198 144 122 144 105 128 Z"
        fill="#087A43"
        stroke="#080B0A"
        strokeWidth="5"
      />
      {/* Hood Inner Shadow */}
      <ellipse cx="160" cy="95" rx="44" ry="48" fill="#061B13" stroke="#080B0A" strokeWidth="3" />

      {/* Metallic Silver Mask */}
      <path
        d="M128 70 C128 52 192 52 192 70 L188 122 C188 134 132 134 132 122 Z"
        fill="#E8ECEE"
        stroke="#080B0A"
        strokeWidth="4.5"
      />
      {/* Mask Brow & Rivets */}
      <path d="M132 82 L156 90 L164 90 L188 82" stroke="#151A1D" strokeWidth="4" fill="none" />
      <rect x="140" y="114" width="40" height="10" rx="3" fill="#151A1D" />
      <line x1="148" y1="114" x2="148" y2="124" stroke="#BFC8CC" strokeWidth="2.5" />
      <line x1="160" y1="114" x2="160" y2="124" stroke="#BFC8CC" strokeWidth="2.5" />
      <line x1="172" y1="114" x2="172" y2="124" stroke="#BFC8CC" strokeWidth="2.5" />

      {/* Glowing Emerald Eyes */}
      <polygon points="137,88 153,93 139,96" fill="#48FF91" />
      <polygon points="183,88 167,93 181,96" fill="#48FF91" />

      {/* Raised Silver Gauntlet with Emerald Energy */}
      <path
        d="M215 160 L262 140 L278 175 L235 198 Z"
        fill="#BFC8CC"
        stroke="#080B0A"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      <motion.circle
        cx="275"
        cy="132"
        r="24"
        fill="#48FF91"
        opacity="0.75"
        animate={{ scale: [0.9, 1.2, 0.9], opacity: [0.55, 0.95, 0.55] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
      <circle cx="275" cy="132" r="12" fill="#F3F0E8" />
    </svg>
  );
}

export function DoomCakeArt({ className = 'w-52 h-52' }) {
  const candleXs = [62, 72, 82, 92, 102, 112, 122, 132, 142, 152, 162];
  return (
    <svg viewBox="0 0 224 224" className={className} fill="none">
      {/* Silver Platter */}
      <ellipse cx="112" cy="186" rx="88" ry="14" fill="#BFC8CC" stroke="#080B0A" strokeWidth="4" />
      {/* Bottom Emerald Tier */}
      <rect x="44" y="132" width="136" height="52" rx="10" fill="#087A43" stroke="#080B0A" strokeWidth="4" />
      <path d="M44 146 Q62 162 80 146 T116 146 T152 146 T180 146 L180 132 L44 132 Z" fill="#BFC8CC" stroke="#080B0A" strokeWidth="3" />
      {/* Top Tier */}
      <rect x="62" y="88" width="100" height="46" rx="8" fill="#151A1D" stroke="#080B0A" strokeWidth="4" />
      <path d="M62 102 Q78 116 94 102 T126 102 T162 102 L162 88 L62 88 Z" fill="#F6C84A" stroke="#080B0A" strokeWidth="3" />
      {/* 11 Emerald & Gold Candles */}
      {candleXs.map((x, idx) => (
        <g key={x}>
          <rect
            x={x - 2.5}
            y="62"
            width="5"
            height="26"
            rx="1.5"
            fill={idx % 2 === 0 ? '#48FF91' : '#F6C84A'}
            stroke="#080B0A"
            strokeWidth="1.5"
          />
          <motion.ellipse
            cx={x}
            cy="55"
            rx="3.5"
            ry="6"
            fill="#F6C84A"
            animate={{ scaleY: [1, 1.25, 0.95, 1] }}
            transition={{ duration: 1 + (idx % 3) * 0.25, repeat: Infinity }}
          />
        </g>
      ))}
    </svg>
  );
}
