import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import RibbonAnimation from './RibbonAnimation.jsx';
import FloatingParticles from './FloatingParticles.jsx';
import { EnvelopeSideFlorals, FlapFlorals } from './FloralDecorations.jsx';
import { invitation } from '../config/invitation.js';

/**
 * The opening sequence – one continuous piece of choreography:
 *
 *  idle      ribbon waits, soft particles drift
 *  loosen    bow relaxes, ribbon ends drift apart          (0.0 s)
 *  dissolve  wax seal glows and turns to golden dust       (1.5 s)
 *  flap      ribbon slips away, flap swings open in 3D     (2.3 s)
 *  card      invitation card slides out through the flap   (3.7 s)
 *  zoom      card zooms toward the viewer, envelope fades  (5.3 s)
 *  done      envelope unmounts, invitation is already live (6.6 s)
 */
const ORDER = ['idle', 'loosen', 'dissolve', 'flap', 'card', 'zoom', 'done'];
const TIMES = { dissolve: 1500, flap: 2300, card: 3700, zoom: 5300, done: 6600 };

const HOLE = 'polygon(0% 0%, 100% 0%, 50% 55%, 50% 55%, 0% 0%)';
const FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%)';

export default function EnvelopeOpening({ onOpenStart, onZoomStart, onDone }) {
  const [phase, setPhase] = useState('idle');
  const started = useRef(false);
  const timers = useRef([]);
  const reduce = useReducedMotion();
  const f = reduce ? 0.4 : 1; // shorter choreography for reduced-motion visitors

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const reached = (p) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  const open = () => {
    if (started.current) return;
    started.current = true;
    if (onOpenStart) onOpenStart();
    setPhase('loosen');
    const at = (ms, fn) => timers.current.push(setTimeout(fn, ms * f));
    at(TIMES.dissolve, () => setPhase('dissolve'));
    at(TIMES.flap, () => setPhase('flap'));
    at(TIMES.card, () => setPhase('card'));
    at(TIMES.zoom, () => {
      setPhase('zoom');
      if (onZoomStart) onZoomStart();
    });
    at(TIMES.done, () => {
      setPhase('done');
      if (onDone) onDone();
    });
  };

  const idle = phase === 'idle';
  const flapOpen = reached('flap');
  const cardState = reached('zoom') ? 'zoom' : reached('card') ? 'show' : 'closed';

  const { groom, bride } = invitation.couple;

  return (
    <motion.div
      className="envelope"
      onClick={open}
      animate={{ opacity: reached('zoom') ? 0 : 1 }}
      transition={{ duration: 1.2 * f, ease: 'easeInOut', delay: reached('zoom') ? 0.25 * f : 0 }}
    >
      <div className="env-stage">
        {/* 1 – inside of the envelope */}
        <div className="env-back marble" />

        {/* 2 – the invitation card, revealed through the V-shaped opening */}
        <motion.div
          className="env-card-layer"
          initial={false}
          animate={cardState}
          variants={{
            closed: { clipPath: HOLE, zIndex: 1 },
            show: { clipPath: FULL, zIndex: 5, transition: { duration: 1.5 * f, ease: [0.65, 0.05, 0.25, 1] } },
            zoom: { clipPath: FULL, zIndex: 5, transition: { duration: 0 } },
          }}
        >
          <motion.div
            className="env-card"
            variants={{
              closed: { y: '12%', scale: 0.88 },
              show: { y: '0%', scale: 1, transition: { duration: 1.6 * f, ease: 'easeOut' } },
              zoom: { y: '0%', scale: 1.42, transition: { duration: 1.5 * f, ease: [0.4, 0, 0.2, 1] } },
            }}
          >
            <div className="card-face marble">
              <svg className="card-border" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <rect x="3" y="2.4" width="94" height="95.2" fill="none" stroke="#c9a24d" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
                <rect x="5.6" y="4.4" width="88.8" height="91.2" fill="none" stroke="#e0c47c" strokeWidth=".7" vectorEffect="non-scaling-stroke" />
              </svg>
              <p className="card-eyebrow">Engagement</p>
              <p className="card-names">
                <span>{groom.short.charAt(0)}</span>
                <i>&amp;</i>
                <span>{bride.short.charAt(0)}</span>
              </p>
              <svg className="card-rings" viewBox="0 0 64 40" aria-hidden="true">
                <circle cx="24" cy="24" r="13" fill="none" stroke="#c9a24d" strokeWidth="3" />
                <circle cx="40" cy="24" r="13" fill="none" stroke="#e3c776" strokeWidth="3" />
                <path d="M32 3l4 5-4 5-4-5z" fill="#c9a24d" />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* 3 – front of the envelope (everything except the flap triangle) */}
        <div className="env-pocket marble">
          <svg className="env-seam" width="100%" height="100%" aria-hidden="true">
            <line x1="0%" y1="0%" x2="50%" y2="55%" stroke="#d6bb7e" strokeWidth="1.4" />
            <line x1="100%" y1="0%" x2="50%" y2="55%" stroke="#d6bb7e" strokeWidth="1.4" />
            <line x1="0%" y1="0%" x2="50%" y2="55%" stroke="#c9a24d" strokeWidth="3" strokeDasharray="0.1 8" strokeLinecap="round" />
            <line x1="100%" y1="0%" x2="50%" y2="55%" stroke="#c9a24d" strokeWidth="3" strokeDasharray="0.1 8" strokeLinecap="round" />
          </svg>
          <EnvelopeSideFlorals />
        </div>

        {/* 5 – the flap: swings open in 3D */}
        <motion.div
          className="env-flap"
          initial={false}
          animate={{ rotateX: flapOpen ? 180 : 0 }}
          transition={{ duration: 1.6 * f, ease: [0.45, 0.05, 0.25, 1] }}
        >
          <div className="flap-face marble">
            <motion.div
              className="flap-shade"
              initial={false}
              animate={{ opacity: flapOpen ? 0.55 : 0 }}
              transition={{ duration: 1.2 * f }}
            />
          </div>
          <svg className="flap-lines" width="100%" height="100%" aria-hidden="true">
            <line x1="0%" y1="0%" x2="50%" y2="100%" stroke="#d6bb7e" strokeWidth="1.4" />
            <line x1="100%" y1="0%" x2="50%" y2="100%" stroke="#d6bb7e" strokeWidth="1.4" />
            <line x1="4%" y1="0%" x2="50%" y2="93%" stroke="#e3c776" strokeWidth=".8" />
            <line x1="96%" y1="0%" x2="50%" y2="93%" stroke="#e3c776" strokeWidth=".8" />
            <line x1="0%" y1="0%" x2="50%" y2="100%" stroke="#c9a24d" strokeWidth="3" strokeDasharray="0.1 8" strokeLinecap="round" />
            <line x1="100%" y1="0%" x2="50%" y2="100%" stroke="#c9a24d" strokeWidth="3" strokeDasharray="0.1 8" strokeLinecap="round" />
          </svg>
          <FlapFlorals />
          <svg className="flap-fleur" viewBox="0 0 40 60" aria-hidden="true">
            <path
              d="M20 2 C14 12 14 20 20 28 C26 20 26 12 20 2Z M20 26 C10 22 4 26 6 34 C8 40 16 40 20 34 C24 40 32 40 34 34 C36 26 30 22 20 26Z M20 36 L20 58 M13 46 L27 46"
              fill="none"
              stroke="#c9a24d"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* 4 – ribbon, bow and wax seal sit on top of the flap tip */}
        <RibbonAnimation
          loosened={reached('loosen')}
          dissolved={reached('dissolve')}
          gone={reached('flap')}
          speed={f}
          onOpen={open}
          disabled={!idle}
        />

        <FloatingParticles count={20} kind="gold" seed={3} />

        {/* messages */}
        <motion.div
          className="env-title"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: idle ? 1 : 0, y: idle ? 0 : -12 }}
          transition={{ duration: idle ? 1.6 : 0.7, delay: idle ? 0.4 : 0 }}
        >
          <p>You&rsquo;re Cordially Invited</p>
        </motion.div>
        <motion.div
          className="env-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: idle ? 1 : 0 }}
          transition={{ duration: idle ? 1.4 : 0.5, delay: idle ? 1.2 : 0 }}
        >
          <span className="hint-pulse" />
          <p>Tap to Open Your Invitation</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
