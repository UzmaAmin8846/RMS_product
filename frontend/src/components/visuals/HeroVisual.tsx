import { motion } from 'framer-motion';

/**
 * Original, themed SVG hero illustration: an AI-monitored intersection
 * with detection boxes. No external/copyrighted assets — pure SVG so it
 * stays crisp at any size and adds negligible payload (good for Lighthouse).
 */
export const HeroVisual = () => (
  <div className="relative mx-auto w-full max-w-xl" aria-hidden="true">
    {/* Glow */}
    <div className="absolute inset-0 -z-10 animate-float rounded-full bg-pink-soft/20 blur-3xl" />

    <svg viewBox="0 0 520 420" className="w-full drop-shadow-2xl" role="img">
      <defs>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#13294a" />
          <stop offset="1" stopColor="#0B1F3A" />
        </linearGradient>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDF2F8" />
          <stop offset="1" stopColor="#F9A8D4" />
        </linearGradient>
      </defs>

      {/* Monitor frame */}
      <rect x="20" y="20" width="480" height="320" rx="18" fill="url(#road)" />
      <rect x="36" y="36" width="448" height="288" rx="10" fill="#081628" />

      {/* Intersection roads */}
      <rect x="36" y="150" width="448" height="60" fill="#11203a" />
      <rect x="220" y="36" width="60" height="288" fill="#11203a" />
      {/* Lane dashes */}
      {[60, 110, 320, 370, 420].map((x) => (
        <rect key={`h${x}`} x={x} y="178" width="26" height="4" rx="2" fill="#F9A8D4" opacity="0.6" />
      ))}
      {[60, 110, 250, 290].map((y) => (
        <rect key={`v${y}`} x="248" y={y} width="4" height="22" rx="2" fill="#F9A8D4" opacity="0.6" />
      ))}

      {/* Vehicles with detection boxes */}
      {[
        { x: 80, y: 160, c: '#F9A8D4' },
        { x: 150, y: 185, c: '#FDF2F8' },
        { x: 360, y: 165, c: '#F472B6' },
        { x: 235, y: 80, c: '#F9A8D4' },
        { x: 235, y: 250, c: '#FDF2F8' },
      ].map((v, i) => (
        <motion.g
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 + i * 0.15 }}
        >
          <rect x={v.x} y={v.y} width="34" height="18" rx="4" fill={v.c} />
          <rect
            x={v.x - 4}
            y={v.y - 4}
            width="42"
            height="26"
            rx="5"
            fill="none"
            stroke="#F9A8D4"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
        </motion.g>
      ))}

      {/* Traffic light */}
      <rect x="430" y="60" width="22" height="54" rx="6" fill="#13294a" stroke="#F9A8D4" strokeWidth="1" />
      <circle cx="441" cy="74" r="5" fill="#F472B6" />
      <circle cx="441" cy="88" r="5" fill="#FDF2F8" opacity="0.4" />
      <circle cx="441" cy="102" r="5" fill="#F9A8D4" opacity="0.4" />

      {/* HUD stat card */}
      <rect x="48" y="48" width="120" height="56" rx="8" fill="#0B1F3A" opacity="0.85" stroke="#F9A8D4" strokeWidth="1" />
      <text x="60" y="70" fill="#F9A8D4" fontSize="11" fontFamily="monospace">Vehicles</text>
      <text x="60" y="92" fill="#FFFFFF" fontSize="20" fontWeight="700" fontFamily="monospace">1,884</text>

      {/* Monitor stand */}
      <rect x="230" y="340" width="60" height="26" fill="#13294a" />
      <rect x="180" y="366" width="160" height="12" rx="6" fill="#0B1F3A" />
    </svg>
  </div>
);
