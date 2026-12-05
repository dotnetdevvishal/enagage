import { memo, useMemo } from 'react';
import { mulberry32 } from '../utils/vine.js';
import { useIsMobile } from '../hooks/useIsMobile.js';

/**
 * Floating white petals and golden sparkles.
 * Pure CSS animation (transform + opacity only) – no JavaScript per frame –
 * and fewer particles on phones.
 */
function FloatingParticles({ count = 18, kind = 'mixed', seed = 7, fixed = false }) {
  const mobile = useIsMobile();
  const n = Math.round(count * (mobile ? 0.6 : 1));

  const items = useMemo(() => {
    const rnd = mulberry32(seed);
    return Array.from({ length: n }, (_, i) => {
      const petal = kind === 'petals' ? true : kind === 'gold' ? false : i % 3 === 0;
      return {
        petal,
        left: rnd() * 100,
        size: petal ? 11 + rnd() * 9 : 3 + rnd() * 4,
        dur: petal ? 11 + rnd() * 8 : 7 + rnd() * 7,
        delay: -rnd() * 16,
        dx: (rnd() - 0.5) * 140,
        rot: (rnd() > 0.5 ? 1 : -1) * (180 + rnd() * 360),
        tint: rnd() > 0.6 ? 'blush' : 'white',
      };
    });
  }, [n, kind, seed]);

  return (
    <div className={`particles ${fixed ? 'particles--fixed' : ''}`} aria-hidden="true">
      {items.map((p, i) =>
        p.petal ? (
          <span
            key={i}
            className="pt pt-petal"
            style={{
              '--l': `${p.left}%`,
              '--s': `${p.size}px`,
              '--d': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--dx': `${p.dx}px`,
              '--rot': `${p.rot}deg`,
            }}
          >
            <svg viewBox="0 0 20 24" width="100%" height="100%" className="pt-flutter">
              <path
                d="M10 0 C17 5 19 15 10 24 C1 15 3 5 10 0Z"
                fill={p.tint === 'blush' ? '#f6e6dc' : '#fffdf7'}
                stroke="#eadcc0"
                strokeWidth=".8"
              />
            </svg>
          </span>
        ) : (
          <span
            key={i}
            className="pt pt-gold"
            style={{
              '--l': `${p.left}%`,
              '--s': `${p.size}px`,
              '--d': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--dx': `${p.dx * 0.4}px`,
            }}
          />
        )
      )}
    </div>
  );
}

export default memo(FloatingParticles);
