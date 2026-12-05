import { memo } from 'react';
import { motion } from 'framer-motion';
import FloatingParticles from './FloatingParticles.jsx';

/**
 * Original SVG illustration of the couple. Nothing here is a static picture:
 *  – the bride's lehenga swells and narrows as she turns under his raised hand,
 *  – her dupatta and veil flutter,
 *  – the groom's sherwani sways with the dance,
 *  – petals float around them.
 */
function CoupleDance({ delay = 0 }) {
  return (
    <motion.div
      className="dance"
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.8, delay, ease: 'easeOut' }}
    >
      <FloatingParticles count={9} kind="petals" seed={21} />
      <svg viewBox="0 0 260 330" role="img" aria-label="Animated illustration of the couple dancing" className="dance-svg">
        <defs>
          <linearGradient id="dSkirt" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3e8d0" />
            <stop offset="1" stopColor="#d4bd8f" />
          </linearGradient>
          <linearGradient id="dSher" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#e8dbbf" />
            <stop offset=".5" stopColor="#f6ecd6" />
            <stop offset="1" stopColor="#e4d5b4" />
          </linearGradient>
        </defs>

        <ellipse cx="128" cy="318" rx="110" ry="9" fill="#bfa36a" opacity=".22" />

        {/* ─────────── bride ─────────── */}
        <g className="bride">
          {/* dupatta / veil flowing behind */}
          <g className="dupatta">
            <path
              d="M72 56 Q98 58 100 92 Q98 150 124 220 Q120 260 150 300 Q84 280 66 200 Q44 130 56 80 Z"
              fill="#fffaf0"
              fillOpacity=".78"
              stroke="#e3d2ac"
              strokeWidth="1"
            />
            <path d="M60 90 Q54 150 78 230 M80 62 Q96 140 118 232" fill="none" stroke="#d9bf7c" strokeWidth=".8" opacity=".7" />
          </g>

          {/* lehenga skirt */}
          <g className="skirt">
            <path d="M52 168 Q22 248 2 314 Q78 338 154 314 Q134 248 104 168 Z" fill="url(#dSkirt)" stroke="#cdb280" strokeWidth="1" />
            <path d="M6 302 Q78 326 150 302" fill="none" stroke="#c9a24d" strokeWidth="2.4" />
            <path d="M12 288 Q78 310 144 288" fill="none" stroke="#e3c776" strokeWidth="1" strokeDasharray="2 4" />
            <path d="M78 172 L78 322 M64 172 Q44 250 34 316 M92 172 Q112 250 122 316" fill="none" stroke="#c9a24d" strokeWidth=".9" opacity=".55" />
          </g>

          {/* bodice */}
          <path d="M58 100 Q78 93 98 100 L104 172 L52 172 Z" fill="#f4e9d0" stroke="#d9c595" strokeWidth="1" />
          <path d="M60 102 Q78 118 96 102" fill="none" stroke="#c9a24d" strokeWidth="1.6" />
          <path d="M52 166 L104 166" stroke="#c9a24d" strokeWidth="2" />

          {/* arms */}
          <path d="M60 108 Q40 140 52 170" fill="none" stroke="#f4e9d0" strokeWidth="11" strokeLinecap="round" />
          <circle cx="52" cy="172" r="5.2" fill="#e3b894" />
          <path d="M95 106 Q112 82 100 56" fill="none" stroke="#f4e9d0" strokeWidth="11" strokeLinecap="round" />
          <path d="M104 78 L96 84" stroke="#c9a24d" strokeWidth="2.4" strokeLinecap="round" />

          {/* head */}
          <rect x="73" y="88" width="10" height="14" rx="4" fill="#e3b894" />
          <circle cx="78" cy="76" r="13" fill="#e3b894" />
          <path d="M64 76 Q64 56 78 56 Q92 56 92 76 Q86 64 78 64 Q70 64 64 76Z" fill="#2a1f18" />
          <circle cx="78" cy="53" r="6" fill="#2a1f18" />
          <path d="M70 64 Q78 60 86 64" fill="none" stroke="#c9a24d" strokeWidth="1.6" />
          <circle cx="78" cy="65" r="1.6" fill="#c9a24d" />
        </g>

        {/* ─────────── groom ─────────── */}
        <g className="groom">
          {/* trousers */}
          <path d="M148 196 L194 196 L192 302 L174 302 L171 232 L168 302 L150 302 Z" fill="#ebdfc5" stroke="#d6c59c" strokeWidth="1" />
          <ellipse cx="159" cy="305" rx="11" ry="4.4" fill="#7b5f33" />
          <ellipse cx="183" cy="305" rx="11" ry="4.4" fill="#7b5f33" />

          {/* sherwani */}
          <path d="M136 94 Q170 84 204 94 L212 208 Q170 218 128 208 Z" fill="url(#dSher)" stroke="#d6c59c" strokeWidth="1" />
          <path d="M170 92 L170 214" stroke="#c9a24d" strokeWidth="1.6" />
          {[108, 126, 144, 162, 180, 198].map((y) => (
            <circle key={y} cx="170" cy={y} r="2.3" fill="#c9a24d" />
          ))}
          <path d="M130 204 Q170 214 210 204" fill="none" stroke="#c9a24d" strokeWidth="2.2" />
          <path d="M148 96 Q170 108 192 96" fill="none" stroke="#c9a24d" strokeWidth="1.6" />

          {/* hanging arm */}
          <path d="M204 102 Q216 150 208 192" fill="none" stroke="#efe3cb" strokeWidth="14" strokeLinecap="round" />
          <circle cx="208" cy="198" r="5.6" fill="#dcae88" />

          {/* raised arm to hold her hand */}
          <path d="M142 102 Q116 96 100 58" fill="none" stroke="#efe3cb" strokeWidth="15" strokeLinecap="round" />
          <path d="M110 78 L102 86" stroke="#c9a24d" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="99" cy="52" r="6.4" fill="#dcae88" />

          {/* head */}
          <rect x="163" y="82" width="14" height="14" rx="5" fill="#dcae88" />
          <ellipse cx="170" cy="65" rx="13.5" ry="15.5" fill="#dcae88" />
          <path d="M155 60 Q156 40 172 40 Q188 41 185 60 Q178 49 170 49 Q161 49 155 60Z" fill="#2a1f18" />
          <path d="M157 66 Q158 85 170 85 Q182 85 183 66 Q178 76 170 76 Q162 76 157 66Z" fill="#2a1f18" />
        </g>
      </svg>
    </motion.div>
  );
}

export default memo(CoupleDance);
