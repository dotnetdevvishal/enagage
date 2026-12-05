import { useState } from 'react';
import { motion } from 'framer-motion';
import { Share2, RotateCcw, MessageCircle } from 'lucide-react';
import FloatingParticles from './FloatingParticles.jsx';
import { invitation } from '../config/invitation.js';
import { shareInvitation, whatsappShareLink, getShareUrl } from '../utils/share.js';

function Rings() {
  return (
    <svg className="rings" viewBox="0 0 120 80" aria-hidden="true">
      <defs>
        <linearGradient id="gRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a1" />
          <stop offset=".5" stopColor="#c9a24d" />
          <stop offset="1" stopColor="#9c7326" />
        </linearGradient>
      </defs>
      <g className="ring ring-a">
        <circle cx="46" cy="50" r="22" fill="none" stroke="url(#gRing)" strokeWidth="5" />
      </g>
      <g className="ring ring-b">
        <circle cx="74" cy="50" r="22" fill="none" stroke="url(#gRing)" strokeWidth="5" />
      </g>
      <path className="ring-gem" d="M60 4 L68 14 L60 26 L52 14 Z" fill="#fff8e0" stroke="#c9a24d" strokeWidth="2" />
      <path className="ring-gem-shine" d="M60 4 L64 14 L60 26" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".8" />
    </svg>
  );
}

function Heart() {
  return (
    <svg className="heart" viewBox="0 0 64 58" aria-hidden="true">
      <defs>
        <linearGradient id="gHeart" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e3a1" />
          <stop offset=".55" stopColor="#d3ac4f" />
          <stop offset="1" stopColor="#a8822f" />
        </linearGradient>
      </defs>
      <path
        d="M32 54 C8 36 2 22 8 12 C14 3 27 5 32 16 C37 5 50 3 56 12 C62 22 56 36 32 54Z"
        fill="url(#gHeart)"
        stroke="#9c7326"
        strokeWidth="1"
      />
      <path d="M14 14 C18 9 25 9 28 14" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export default function FinalBlessings({ onReplay }) {
  const [note, setNote] = useState('');
  const { couple, closing } = invitation;

  const flash = (msg) => {
    setNote(msg);
    setTimeout(() => setNote(''), 2600);
  };

  const share = async () => {
    const res = await shareInvitation();
    if (res === 'copied') flash('Invitation link copied!');
    else if (res === 'failed') flash('Please copy the link from your address bar.');
  };

  return (
    <section className="section final" id="blessings">
      <FloatingParticles count={10} kind="petals" seed={33} />
      <motion.div
        className="final-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <Rings />
        <h2 className="blessing gold-text">{closing.blessing}</h2>
        <Heart />
        <p className="final-names">
          {couple.groom.short} <span>&amp;</span> {couple.bride.short}
        </p>
        <span className="divider" aria-hidden="true" />
        <p className="thanks gold-text">{closing.thanks}</p>
        <p className="thanks-line">{closing.thanksLine}</p>

        <div className="actions">
          <button type="button" className="btn-gold" onClick={share}>
            <Share2 size={17} strokeWidth={1.8} /> Share Invitation
          </button>
          <a className="btn-ghost" href={whatsappShareLink(getShareUrl())} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={17} strokeWidth={1.8} /> Share on WhatsApp
          </a>
          <button type="button" className="btn-ghost" onClick={onReplay}>
            <RotateCcw size={17} strokeWidth={1.8} /> Replay Invitation
          </button>
        </div>
        <p className={`toast ${note ? 'is-on' : ''}`} role="status" aria-live="polite">
          {note}
        </p>
      </motion.div>
    </section>
  );
}
