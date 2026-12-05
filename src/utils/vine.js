// Small deterministic helpers used to lay out floral vines.
// Everything is computed from a seed, so layouts never change between renders.

export function mulberry32(seed) {
  let a = seed | 0;
  return function () {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function cubic(p, t) {
  const [p0, p1, p2, p3] = p;
  const u = 1 - t;
  const x =
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y =
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx =
    3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy =
    3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x, y, dx, dy };
}

/**
 * Build a vine in a 0–100 x 0–100 coordinate space (percent of its layer).
 *  p        four cubic-bezier control points [[x,y] x4]
 *  flowers  [{ t, kind, s, dx, dy, r }]  t = position along the stem (0–1),
 *           s = size as % of the page width
 *  aspect   layer height / layer width, so leaf angles look right on screen
 */
export function buildVine({
  p,
  flowers = [],
  leaves = 10,
  leafSize = 4.4,
  buds = 0,
  aspect = 1,
  seed = 1,
}) {
  const rnd = mulberry32(seed * 977);
  const items = [];
  const stem = `M${p[0][0]} ${p[0][1]} C${p[1][0]} ${p[1][1]} ${p[2][0]} ${p[2][1]} ${p[3][0]} ${p[3][1]}`;

  for (let i = 0; i < leaves; i += 1) {
    const t = (i + 0.6) / (leaves + 0.2);
    const c = cubic(p, t);
    const ang = (Math.atan2(c.dy * aspect, c.dx) * 180) / Math.PI;
    const side = i % 2 === 0 ? 1 : -1;
    items.push({
      kind: 'leaf',
      x: c.x,
      y: c.y,
      s: leafSize * (0.8 + rnd() * 0.5),
      r: ang + side * (38 + rnd() * 28),
    });
  }

  for (let i = 0; i < buds; i += 1) {
    const c = cubic(p, rnd());
    items.push({
      kind: 'bud',
      x: c.x + (rnd() - 0.5) * 4,
      y: c.y + (rnd() - 0.5) * 3,
      s: 1.8 + rnd() * 1.6,
      r: rnd() * 360,
    });
  }

  flowers.forEach((f) => {
    const c = cubic(p, f.t);
    items.push({
      kind: f.kind || 'blossom',
      x: c.x + (f.dx || 0),
      y: c.y + (f.dy || 0),
      s: f.s,
      r: f.r !== undefined ? f.r : rnd() * 360,
    });
  });

  return { stem, items };
}
