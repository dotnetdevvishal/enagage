import { memo, useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Satin champagne-gold bow + wax seal.
 *
 * Every part (loops, tails, seal) is its own layer sharing one coordinate box,
 * so they all pivot around the knot and can move independently:
 *   tight  → resting bow
 *   loose  → loops relax, tails drift apart, seal starts to glow
 *   gone   → ribbon slips away (after the seal has dissolved)
 */

// scalloped edge for the wax seal
function scallop(cx, cy, R, n, amp, steps = 180) {
  let d = '';
  for (let i = 0; i <= steps; i += 1) {
    const a = (i / steps) * Math.PI * 2;
    const r = R + amp * Math.cos(n * a);
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${d}Z`;
}

const VARIANTS = {
  tailL: {
    tight: { rotate: 0, x: 0, y: 0, opacity: 1 },
    loose: { rotate: -11, x: -18, y: 8, opacity: 1 },
    gone: { rotate: -18, x: -34, y: 70, opacity: 0 },
  },
  tailR: {
    tight: { rotate: 0, x: 0, y: 0, opacity: 1 },
    loose: { rotate: 11, x: 18, y: 8, opacity: 1 },
    gone: { rotate: 18, x: 34, y: 70, opacity: 0 },
  },
  loopL: {
    tight: { rotate: 0, scale: 1, x: 0, y: 0, opacity: 1 },
    loose: { rotate: -9, scale: 0.84, x: -10, y: 7, opacity: 1 },
    gone: { rotate: -16, scale: 0.7, x: -22, y: 40, opacity: 0 },
  },
  loopR: {
    tight: { rotate: 0, scale: 1, x: 0, y: 0, opacity: 1 },
    loose: { rotate: 9, scale: 0.84, x: 10, y: 7, opacity: 1 },
    gone: { rotate: 16, scale: 0.7, x: 22, y: 40, opacity: 0 },
  },
  seal: {
    tight: { scale: 1, opacity: 1, filter: 'blur(0px)' },
    loose: { scale: 1.05, opacity: 1, filter: 'blur(0px)' },
    dissolve: { scale: 1.4, opacity: 0, filter: 'blur(7px)' },
  },
};

function RibbonAnimation({ loosened, dissolved, gone, speed = 1, onOpen, disabled }) {
  const sealPath = useMemo(() => scallop(150, 118, 31, 12, 2.6), []);
  const motes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + (i % 2) * 0.18;
        const dist = 60 + ((i * 37) % 70);
        return { x: Math.cos(a) * dist, y: Math.sin(a) * dist - 14, s: 3 + (i % 4), d: 1.1 + (i % 5) * 0.16 };
      }),
    []
  );

  const state = gone ? 'gone' : loosened ? 'loose' : 'tight';
  const sealState = dissolved ? 'dissolve' : loosened ? 'loose' : 'tight';
  const move = { duration: (gone ? 1 : 1.4) * speed, ease: [0.4, 0, 0.2, 1] };

  return (
    <button
      type="button"
      className="ribbon"
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      disabled={disabled}
      aria-label="Tap the ribbon to open your invitation"
    >
      {/* soft light behind the bow */}
      <span className={`ribbon-glow ${disabled ? 'is-off' : ''}`} />

      {/* tails */}
      <motion.div className="rb-layer" variants={VARIANTS.tailL} animate={state} initial={false} transition={move}>
        <div className="rb-sway rb-sway-a">
          <svg viewBox="0 0 300 280" aria-hidden="true">
            <defs>
              <linearGradient id="rbTail" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fbf1da" />
                <stop offset=".55" stopColor="#e4cc9a" />
                <stop offset="1" stopColor="#c8a96b" />
              </linearGradient>
              <linearGradient id="rbLoop" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#fdf4e0" />
                <stop offset=".5" stopColor="#ead3a1" />
                <stop offset="1" stopColor="#c9aa6c" />
              </linearGradient>
              <radialGradient id="rbSeal" cx="38%" cy="32%" r="80%">
                <stop offset="0" stopColor="#fbeeba" />
                <stop offset=".55" stopColor="#d9b565" />
                <stop offset="1" stopColor="#a8822f" />
              </radialGradient>
            </defs>
            <path d="M138 120 L168 128 L122 268 L98 250 L72 262 Z" fill="url(#rbTail)" />
            <path d="M150 124 L118 250" stroke="#b89862" strokeWidth="1" opacity=".5" fill="none" />
            <path d="M142 122 L96 252" stroke="#fff" strokeWidth="1.2" opacity=".5" fill="none" />
          </svg>
        </div>
      </motion.div>
      <motion.div className="rb-layer" variants={VARIANTS.tailR} animate={state} initial={false} transition={move}>
        <div className="rb-sway rb-sway-b">
          <svg viewBox="0 0 300 280" aria-hidden="true">
            <path d="M162 120 L132 128 L178 268 L202 250 L228 262 Z" fill="url(#rbTail)" />
            <path d="M150 124 L182 250" stroke="#b89862" strokeWidth="1" opacity=".5" fill="none" />
            <path d="M158 122 L204 252" stroke="#fff" strokeWidth="1.2" opacity=".5" fill="none" />
          </svg>
        </div>
      </motion.div>

      {/* loops */}
      <motion.div className="rb-layer" variants={VARIANTS.loopL} animate={state} initial={false} transition={move}>
        <div className="rb-sway rb-sway-b">
          <svg viewBox="0 0 300 280" aria-hidden="true">
            <path
              d="M144 112 C120 66 70 40 38 62 C14 80 22 122 66 134 C100 143 130 130 144 124 Z"
              fill="url(#rbLoop)"
            />
            <path d="M142 116 C118 84 78 66 50 80" stroke="#b89862" strokeWidth="1.2" fill="none" opacity=".55" />
            <path d="M140 122 C110 126 80 124 54 112" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".55" />
          </svg>
        </div>
      </motion.div>
      <motion.div className="rb-layer" variants={VARIANTS.loopR} animate={state} initial={false} transition={move}>
        <div className="rb-sway rb-sway-a">
          <svg viewBox="0 0 300 280" aria-hidden="true">
            <path
              d="M156 112 C180 66 230 40 262 62 C286 80 278 122 234 134 C200 143 170 130 156 124 Z"
              fill="url(#rbLoop)"
            />
            <path d="M158 116 C182 84 222 66 250 80" stroke="#b89862" strokeWidth="1.2" fill="none" opacity=".55" />
            <path d="M160 122 C190 126 220 124 246 112" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".55" />
          </svg>
        </div>
      </motion.div>

      {/* wax seal */}
      <motion.div
        className="rb-layer"
        variants={VARIANTS.seal}
        animate={sealState}
        initial={false}
        transition={{ duration: (dissolved ? 0.9 : 1.1) * speed, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 300 280" aria-hidden="true" className={!loosened ? 'seal-idle' : ''}>
          <path d={sealPath} fill="url(#rbSeal)" stroke="#9c7a2e" strokeWidth=".8" />
          <circle cx="150" cy="118" r="24.5" fill="none" stroke="#fbeeba" strokeWidth="1.1" opacity=".8" />
          <circle cx="150" cy="118" r="21" fill="none" stroke="#a8822f" strokeWidth=".8" strokeDasharray="1 3.2" strokeLinecap="round" />
          {/* two interlocked rings */}
          <circle cx="143.6" cy="119" r="8.6" fill="none" stroke="#8c6a22" strokeWidth="3.2" opacity=".5" />
          <circle cx="156.4" cy="119" r="8.6" fill="none" stroke="#8c6a22" strokeWidth="3.2" opacity=".5" />
          <circle cx="143" cy="118" r="8.6" fill="none" stroke="#fdf0c4" strokeWidth="2.6" />
          <circle cx="157" cy="118" r="8.6" fill="none" stroke="#fdf0c4" strokeWidth="2.6" />
          <path d="M126 104 C134 96 144 93 154 93" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".45" fill="none" />
        </svg>
      </motion.div>

      {/* glow + golden dust when the seal dissolves */}
      {dissolved && (
        <>
          <motion.span
            className="seal-flare"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.95, 0], scale: [0.5, 1.7, 2.4] }}
            transition={{ duration: 1.5 * speed, ease: 'easeOut' }}
          />
          {motes.map((m, i) => (
            <motion.span
              key={i}
              className="seal-mote"
              style={{ width: m.s, height: m.s }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: m.x, y: m.y, opacity: 0, scale: 0.2 }}
              transition={{ duration: m.d * speed, ease: 'easeOut' }}
            />
          ))}
        </>
      )}
    </button>
  );
}

export default memo(RibbonAnimation);
