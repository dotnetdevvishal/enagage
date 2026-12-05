import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/**
 * Champagne-gold fireworks on a single <canvas>.
 *
 * Imperative API (via ref):
 *   burst(x, y, count)   explode at x,y (fractions 0–1 of the screen)
 *   launch(x, y, count)  rocket rises from the bottom, then bursts
 *   finale()             a graceful volley of six rockets
 *
 * The animation loop only runs while there are particles on screen, uses a
 * capped device-pixel-ratio and fewer sparks on phones, so it stays smooth.
 */
const GOLDS = ['#d9a92f', '#e6bd55', '#c8941f', '#f0cf6a', '#b98724', '#e9c46a'];
const SPARK = ['#fff7de', '#ffffff'];

const Fireworks = forwardRef(function Fireworks(_props, ref) {
  const canvasRef = useRef(null);
  const s = useRef({
    parts: [],
    rockets: [],
    raf: 0,
    w: 0,
    h: 0,
    dpr: 1,
    timers: [],
    flash: 0,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const st = s.current;

    const resize = () => {
      st.dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      st.w = window.innerWidth;
      st.h = window.innerHeight;
      canvas.width = Math.floor(st.w * st.dpr);
      canvas.height = Math.floor(st.h * st.dpr);
      canvas.style.width = `${st.w}px`;
      canvas.style.height = `${st.h}px`;
      ctx.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const explode = (x, y, count) => {
      const small = st.w < 600;
      const n = Math.round(count * (small ? 0.65 : 1));
      const power = Math.min(st.w, st.h) / 140;
      for (let i = 0; i < n; i += 1) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.2;
        const sp = (0.55 + Math.random() * 0.75) * power;
        const glitter = Math.random() < 0.25;
        st.parts.push({
          x,
          y,
          px: x,
          py: y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          life: 0,
          max: 62 + Math.random() * 38,
          size: glitter ? 1.3 : 1.7 + Math.random() * 0.9,
          color: glitter
            ? SPARK[Math.floor(Math.random() * SPARK.length)]
            : GOLDS[Math.floor(Math.random() * GOLDS.length)],
          glitter,
        });
      }
      st.flash = 0.18;
      if (st.parts.length > 520) st.parts.splice(0, st.parts.length - 520);
    };

    const frame = () => {
      const { parts, rockets } = st;
      ctx.clearRect(0, 0, st.w, st.h);

      if (st.flash > 0.005) {
        ctx.fillStyle = `rgba(255,244,210,${st.flash})`;
        ctx.fillRect(0, 0, st.w, st.h);
        st.flash *= 0.86;
      }

      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.py = r.y;
        r.y -= r.vy;
        r.vy *= 0.985;
        ctx.strokeStyle = 'rgba(214,170,60,.85)';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(r.x, r.py + 10);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.y <= r.ty || r.vy < 1.1) {
          explode(r.x, r.y, r.count);
          rockets.splice(i, 1);
        }
      }

      for (let i = parts.length - 1; i >= 0; i -= 1) {
        const p = parts[i];
        p.px = p.x;
        p.py = p.y;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.035;
        p.x += p.vx;
        p.y += p.vy;
        p.life += 1;
        const t = p.life / p.max;
        if (t >= 1) {
          parts.splice(i, 1);
          continue;
        }
        const twinkle = p.glitter ? 0.55 + Math.random() * 0.45 : 1;
        const alpha = Math.max(0, 1 - t * t) * twinkle;
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (p.glitter) {
          ctx.fillStyle = '#d9a92f';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.9, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (parts.length || rockets.length || st.flash > 0.005) {
        st.raf = requestAnimationFrame(frame);
      } else {
        st.raf = 0;
        ctx.clearRect(0, 0, st.w, st.h);
      }
    };

    st.kick = () => {
      if (!st.raf) st.raf = requestAnimationFrame(frame);
    };
    st.explode = explode;

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(st.raf);
      st.raf = 0;
      st.timers.forEach(clearTimeout);
      st.timers = [];
      st.parts = [];
      st.rockets = [];
    };
  }, []);

  useImperativeHandle(
    ref,
    () => {
      const st = s.current;
      const api = {
        burst(x = 0.5, y = 0.35, count = 46) {
          if (!st.explode) return;
          st.explode(x * st.w, y * st.h, count);
          st.kick();
        },
        launch(x = 0.5, y = 0.3, count = 54) {
          if (!st.kick) return;
          st.rockets.push({
            x: x * st.w,
            y: st.h,
            py: st.h,
            ty: y * st.h,
            vy: st.h / 46,
            count,
          });
          st.kick();
        },
        finale() {
          const seq = [
            [0.5, 0.26, 70],
            [0.22, 0.34, 54],
            [0.78, 0.3, 54],
            [0.36, 0.18, 52],
            [0.66, 0.2, 52],
            [0.5, 0.38, 78],
          ];
          seq.forEach(([x, y, c], i) => {
            st.timers.push(setTimeout(() => api.launch(x, y, c), i * 520));
          });
        },
      };
      return api;
    },
    []
  );

  return <canvas ref={canvasRef} className="fireworks-canvas" aria-hidden="true" />;
});

export default Fireworks;
