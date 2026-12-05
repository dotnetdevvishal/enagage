import { memo } from 'react';
import { motion } from 'framer-motion';
import { invitation } from '../config/invitation.js';

/** When each line appears (seconds after the invitation mounts). */
export const T = {
  together: 0.9,
  invite: 2.0,
  groom: 3.3,
  groomParents: 4.9,
  amp: 6.1,
  bride: 6.9,
  brideParents: 8.5,
  dance: 10.0,
};

const SPARKS = [
  [6, 20], [92, 10], [18, 78], [84, 70], [50, 2], [50, 96], [2, 52], [98, 46],
];

function Reveal({ delay, children, className = '', blur = 8, y = 14 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Sparkles({ delay }) {
  return (
    <span className="sparkles" aria-hidden="true">
      {SPARKS.map(([x, y], i) => (
        <i key={i} style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay + 1 + i * 0.37}s` }} />
      ))}
    </span>
  );
}

function Person({ p, delay, parentsDelay }) {
  return (
    <>
      <Reveal delay={delay} blur={12} y={10} className="name-wrap">
        <h2 className="t-name gold-text">{p.name}</h2>
        <Sparkles delay={delay} />
      </Reveal>
      <Reveal delay={parentsDelay} className="t-parents">
        <span className="t-rel">{p.relation}</span>
        <span>
          {p.father} &amp; {p.mother}
        </span>
      </Reveal>
    </>
  );
}

function CoupleNames() {
  const { intro, couple } = invitation;
  return (
    <div className="names">
      <Reveal delay={T.together} className="t-small">
        {intro.together}
      </Reveal>
      <Reveal delay={T.invite} className="t-invite">
        {intro.invite}
      </Reveal>

      <Person p={couple.groom} delay={T.groom} parentsDelay={T.groomParents} />

      <motion.div
        className="t-amp gold-text"
        initial={{ opacity: 0, scale: 0.4, rotate: -14 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.4, delay: T.amp, ease: 'easeOut' }}
      >
        {couple.connector}
      </motion.div>

      <Person p={couple.bride} delay={T.bride} parentsDelay={T.brideParents} />
    </div>
  );
}

export default memo(CoupleNames);
