/**
 * Shared SVG symbols for every flower and leaf on the site.
 * Rendered once (zero size, still in the DOM so gradients resolve) and
 * re-used through <use href="#…">, which keeps the page light.
 */
const range = (n) => Array.from({ length: n }, (_, i) => i);

export default function FloralDefs() {
  return (
    <svg
      width="0"
      height="0"
      style={{ position: 'absolute', pointerEvents: 'none' }}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="gPetal" cx="50%" cy="72%" r="85%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".65" stopColor="#fcf8ee" />
          <stop offset="1" stopColor="#eee1c6" />
        </radialGradient>
        <radialGradient id="gCenter" cx="40%" cy="35%" r="75%">
          <stop offset="0" stopColor="#f7e7ae" />
          <stop offset="1" stopColor="#c9a24d" />
        </radialGradient>
        <radialGradient id="gRose" cx="45%" cy="40%" r="75%">
          <stop offset="0" stopColor="#f8ecd9" />
          <stop offset=".7" stopColor="#e6cfae" />
          <stop offset="1" stopColor="#cfb08a" />
        </radialGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4cdae" />
          <stop offset="1" stopColor="#8b9b79" />
        </linearGradient>

        {/* five-petal white blossom with gold centre */}
        <symbol id="fl-blossom" viewBox="-20 -20 40 40">
          {range(5).map((i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-9"
              rx="6.6"
              ry="10.6"
              fill="url(#gPetal)"
              stroke="#e3d4b4"
              strokeWidth=".5"
              transform={`rotate(${i * 72})`}
            />
          ))}
          <circle r="3.8" fill="url(#gCenter)" />
          {range(7).map((i) => (
            <circle
              key={i}
              cx={Math.cos((i / 7) * Math.PI * 2) * 5.4}
              cy={Math.sin((i / 7) * Math.PI * 2) * 5.4}
              r=".75"
              fill="#c9a24d"
            />
          ))}
        </symbol>

        {/* layered white dahlia */}
        <symbol id="fl-dahlia" viewBox="-30 -30 60 60">
          {range(14).map((i) => (
            <ellipse
              key={`o${i}`}
              cx="0"
              cy="-19"
              rx="5.6"
              ry="11"
              fill="url(#gPetal)"
              stroke="#e0d1b0"
              strokeWidth=".45"
              transform={`rotate(${(i * 360) / 14})`}
            />
          ))}
          {range(12).map((i) => (
            <ellipse
              key={`m${i}`}
              cx="0"
              cy="-12"
              rx="4.6"
              ry="8.6"
              fill="#fdf9ef"
              stroke="#e6d8ba"
              strokeWidth=".4"
              transform={`rotate(${(i * 360) / 12 + 15})`}
            />
          ))}
          {range(8).map((i) => (
            <ellipse
              key={`i${i}`}
              cx="0"
              cy="-6"
              rx="3.4"
              ry="6"
              fill="#f7eedb"
              stroke="#e0d0ae"
              strokeWidth=".35"
              transform={`rotate(${(i * 360) / 8})`}
            />
          ))}
          <circle r="3.4" fill="url(#gCenter)" />
        </symbol>

        {/* champagne rose */}
        <symbol id="fl-rose" viewBox="-30 -30 60 60">
          <circle r="27" fill="url(#gRose)" stroke="#cdb08a" strokeWidth=".8" />
          <path
            d="M-20 -4 C-18 -22 14 -26 22 -8 C28 8 10 24 -6 22 C-20 20 -24 6 -14 -2 C-6 -8 6 -8 8 0 C9 6 2 10 -2 6"
            fill="none"
            stroke="#c2a07a"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M-10 -16 C0 -22 14 -16 16 -4 M-18 6 C-14 16 0 22 10 16 M4 -10 C10 -8 12 -2 8 2"
            fill="none"
            stroke="#d4b896"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="0" cy="1" r="5.5" fill="#ecd9bc" opacity=".8" />
          <ellipse cx="-9" cy="-12" rx="9" ry="4.5" fill="#fff" opacity=".35" transform="rotate(-35 -9 -12)" />
        </symbol>

        {/* tiny bud cluster */}
        <symbol id="fl-bud" viewBox="-10 -10 20 20">
          <circle cx="-3" cy="2.5" r="4.6" fill="#fbf6ea" stroke="#e3d4b4" strokeWidth=".45" />
          <circle cx="3.6" cy="-1" r="4.1" fill="#fffaf0" stroke="#e3d4b4" strokeWidth=".45" />
          <circle cx=".4" cy="-5" r="3.3" fill="#f3e6c8" stroke="#dfcfa9" strokeWidth=".4" />
          <circle cx="3.6" cy="-1" r="1" fill="#c9a24d" />
        </symbol>

        {/* leaf – base sits on the left edge, tip points right */}
        <symbol id="fl-leaf" viewBox="0 -8 28 16" preserveAspectRatio="none">
          <path d="M0 0 C6 -8 20 -8 28 0 C20 8 6 8 0 0Z" fill="url(#gLeaf)" />
          <path d="M1 0 L25 0" stroke="#7f8f6c" strokeWidth=".6" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}
