import { memo, useMemo } from 'react';
import { buildVine } from '../utils/vine.js';

/**
 * Floral decorations.
 *
 * Every flower is an absolutely-positioned <svg><use/></svg> placed in percent
 * coordinates inside a "layer", and sized relative to the page width (--w).
 * That is why the garlands look the same on a 360px phone and on a desktop.
 */

const SYMBOL = {
  blossom: 'fl-blossom',
  dahlia: 'fl-dahlia',
  rose: 'fl-rose',
  bud: 'fl-bud',
  leaf: 'fl-leaf',
};

function Spot({ it, i }) {
  const leaf = it.kind === 'leaf';
  const size = `calc(var(--w) * ${(it.s / 100).toFixed(4)})`;
  const style = leaf
    ? {
        left: `${it.x.toFixed(2)}%`,
        top: `${it.y.toFixed(2)}%`,
        width: size,
        height: `calc(var(--w) * ${(it.s / 175).toFixed(4)})`,
        transform: `translate(0,-50%) rotate(${it.r.toFixed(1)}deg)`,
        transformOrigin: '0 50%',
      }
    : {
        left: `${it.x.toFixed(2)}%`,
        top: `${it.y.toFixed(2)}%`,
        width: size,
        height: size,
        transform: `translate(-50%,-50%) rotate(${it.r.toFixed(1)}deg)`,
      };
  return (
    <span className={`spot spot-${it.kind}`} style={style}>
      <svg
        className={leaf ? 'leaf-in' : 'bloom'}
        width="100%"
        height="100%"
        style={{ animationDelay: `${((i % 14) * 0.11).toFixed(2)}s` }}
      >
        <use href={`#${SYMBOL[it.kind]}`} width="100%" height="100%" />
      </svg>
    </span>
  );
}

export const VineLayer = memo(function VineLayer({ vines, aspect = 1, className = '', style }) {
  const built = useMemo(
    () => vines.map((v, i) => buildVine({ ...v, aspect, seed: v.seed ?? i + 1 })),
    [vines, aspect]
  );
  return (
    <div className={`vine-layer ${className}`} style={style} aria-hidden="true">
      <svg className="vine-stems" viewBox="0 0 100 100" preserveAspectRatio="none">
        {built.map((b, i) => (
          <path key={i} d={b.stem} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {built.map((b, i) =>
        b.items.map((it, j) => <Spot key={`${i}-${j}`} it={it} i={j} />)
      )}
    </div>
  );
});

/* ───────────────────────── Envelope ───────────────────────── */

// Left edge of the envelope (the right edge is the same layer, mirrored).
const ENV_SIDE = [
  {
    p: [[4, 20], [20, 33], [-4, 49], [9, 67]],
    leaves: 13,
    buds: 7,
    flowers: [
      { t: 0.14, kind: 'dahlia', s: 15, dx: 2 },
      { t: 0.46, kind: 'blossom', s: 11, dx: 1 },
      { t: 0.8, kind: 'blossom', s: 10 },
    ],
  },
  {
    p: [[7, 66], [18, 77], [2, 89], [13, 101]],
    leaves: 12,
    buds: 6,
    flowers: [
      { t: 0.18, kind: 'dahlia', s: 17 },
      { t: 0.52, kind: 'blossom', s: 12, dx: 2 },
      { t: 0.95, kind: 'dahlia', s: 21, dx: 3, dy: -2 },
    ],
    seed: 5,
  },
  {
    p: [[2, 74], [12, 80], [8, 92], [24, 96]],
    leaves: 6,
    buds: 4,
    flowers: [{ t: 0.55, kind: 'blossom', s: 9 }, { t: 1, kind: 'blossom', s: 11 }],
    seed: 9,
  },
];

// Along the slanted edge of the flap (left; right is mirrored).
const FLAP_EDGE = [
  {
    p: [[3, 3], [20, 10], [29, 58], [47, 90]],
    leaves: 15,
    buds: 9,
    flowers: [
      { t: 0.06, kind: 'dahlia', s: 15 },
      { t: 0.3, kind: 'blossom', s: 11 },
      { t: 0.54, kind: 'blossom', s: 10 },
      { t: 0.78, kind: 'blossom', s: 9 },
      { t: 0.97, kind: 'blossom', s: 8 },
    ],
    seed: 3,
  },
];

export const EnvelopeSideFlorals = memo(function EnvelopeSideFlorals() {
  return (
    <>
      <VineLayer vines={ENV_SIDE} aspect={2} />
      <VineLayer vines={ENV_SIDE} aspect={2} className="mirror" />
    </>
  );
});

export const FlapFlorals = memo(function FlapFlorals() {
  return (
    <>
      <VineLayer vines={FLAP_EDGE} aspect={1.2} />
      <VineLayer vines={FLAP_EDGE} aspect={1.2} className="mirror" />
    </>
  );
});

/* ───────────────────────── Royal arch ───────────────────────── */

// Big cluster hanging from the top-left of the arch.
const ARCH_TL = [
  {
    p: [[2, 0], [10, 18], [4, 40], [16, 64]],
    leaves: 12,
    buds: 8,
    flowers: [
      { t: 0.04, kind: 'dahlia', s: 22 },
      { t: 0.3, kind: 'rose', s: 15, dx: 4 },
      { t: 0.55, kind: 'blossom', s: 11 },
      { t: 0.85, kind: 'blossom', s: 9 },
    ],
    seed: 11,
  },
  {
    p: [[0, 8], [22, 14], [40, 8], [64, 24]],
    leaves: 12,
    buds: 8,
    flowers: [
      { t: 0.1, kind: 'rose', s: 18 },
      { t: 0.32, kind: 'dahlia', s: 15 },
      { t: 0.56, kind: 'blossom', s: 11 },
      { t: 0.8, kind: 'rose', s: 11 },
      { t: 1, kind: 'blossom', s: 9 },
    ],
    seed: 12,
  },
  {
    p: [[30, 8], [36, 30], [26, 52], [36, 82]],
    leaves: 10,
    buds: 10,
    flowers: [
      { t: 0.35, kind: 'blossom', s: 9 },
      { t: 0.7, kind: 'blossom', s: 8 },
      { t: 1, kind: 'bud', s: 4 },
    ],
    seed: 13,
  },
];

// Smaller cluster on the top-right.
const ARCH_TR = [
  {
    p: [[2, 0], [14, 14], [4, 34], [16, 54]],
    leaves: 9,
    buds: 6,
    flowers: [
      { t: 0.06, kind: 'dahlia', s: 15 },
      { t: 0.4, kind: 'blossom', s: 10 },
      { t: 0.8, kind: 'blossom', s: 8 },
    ],
    seed: 21,
  },
  {
    p: [[0, 6], [26, 10], [44, 6], [70, 22]],
    leaves: 8,
    buds: 5,
    flowers: [
      { t: 0.18, kind: 'rose', s: 12 },
      { t: 0.5, kind: 'blossom', s: 9 },
    ],
    seed: 22,
  },
];

// Lush roses at the bottom right.
const ARCH_BR = [
  {
    p: [[100, 100], [82, 92], [86, 66], [58, 56]],
    leaves: 12,
    buds: 8,
    flowers: [
      { t: 0.08, kind: 'rose', s: 19 },
      { t: 0.32, kind: 'dahlia', s: 21 },
      { t: 0.58, kind: 'rose', s: 15 },
      { t: 0.84, kind: 'blossom', s: 10 },
    ],
    seed: 31,
  },
  {
    p: [[100, 74], [92, 58], [102, 40], [90, 20]],
    leaves: 10,
    buds: 7,
    flowers: [
      { t: 0.15, kind: 'dahlia', s: 16 },
      { t: 0.5, kind: 'rose', s: 12 },
      { t: 0.88, kind: 'blossom', s: 9 },
    ],
    seed: 32,
  },
];

// A small posy low on the left.
const ARCH_BL = [
  {
    p: [[0, 100], [18, 90], [12, 70], [40, 58]],
    leaves: 8,
    buds: 5,
    flowers: [
      { t: 0.1, kind: 'dahlia', s: 15 },
      { t: 0.5, kind: 'blossom', s: 10 },
      { t: 0.9, kind: 'blossom', s: 8 },
    ],
    seed: 41,
  },
];

export const ArchFlorals = memo(function ArchFlorals({ className = '' }) {
  return (
    <div className={`arch-florals ${className}`} aria-hidden="true">
      <div className="af af-tl">
        <VineLayer vines={ARCH_TL} aspect={1.53} className="sway" />
      </div>
      <div className="af af-tr">
        <VineLayer vines={ARCH_TR} aspect={1.1} className="mirror sway sway-b" />
      </div>
      <div className="af af-br">
        <VineLayer vines={ARCH_BR} aspect={1.2} className="sway sway-c" />
      </div>
      <div className="af af-bl">
        <VineLayer vines={ARCH_BL} aspect={1.1} className="sway sway-b" />
      </div>
    </div>
  );
});

/* ───────────────────────── Small corner sprigs ───────────────────────── */

const CORNER = [
  {
    p: [[2, 4], [28, 8], [40, 30], [58, 40]],
    leaves: 8,
    buds: 4,
    flowers: [
      { t: 0.05, kind: 'dahlia', s: 15 },
      { t: 0.45, kind: 'blossom', s: 9 },
      { t: 0.85, kind: 'blossom', s: 7 },
    ],
    seed: 51,
  },
];

/** Four little floral corners for framed cards (venue, contacts). */
export const FrameCorners = memo(function FrameCorners() {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <div key={c} className={`frame-corner fc-${c}`} aria-hidden="true">
          <VineLayer vines={CORNER} aspect={1} />
        </div>
      ))}
    </>
  );
});

export default ArchFlorals;
