import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
import { FrameCorners } from './FloralDecorations.jsx';
import { invitation } from '../config/invitation.js';

function ContactCard({ c, delay }) {
  const { countryCode } = invitation.contacts;
  const { couple } = invitation;
  const greeting = `Namaste! I received the engagement invitation of ${couple.groom.short} & ${couple.bride.short}.`;
  const wa = `https://wa.me/${countryCode}${c.phone}?text=${encodeURIComponent(greeting)}`;

  return (
    <motion.div
      className="frame contact-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1, delay, ease: 'easeOut' }}
    >
      <FrameCorners />
      <h3 className="contact-label gold-text">{c.label}</h3>
      <span className="divider" aria-hidden="true" />
      {c.name && <p className="contact-name">{c.name}</p>}
      <a className="contact-phone" href={`tel:+${countryCode}${c.phone}`}>
        <Phone size={18} strokeWidth={1.7} /> {c.phone}
      </a>
      <a className="btn-wa" href={wa} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} strokeWidth={1.8} /> WhatsApp
      </a>
    </motion.div>
  );
}

export default function ContactSection() {
  const { groom, bride } = invitation.contacts;
  return (
    <section className="section" id="contact">
      <h2 className="sec-title gold-text">For Any Query</h2>
      <span className="divider" aria-hidden="true" />
      <div className="contact-grid">
        <ContactCard c={groom} delay={0} />
        <ContactCard c={bride} delay={0.15} />
      </div>
    </section>
  );
}
