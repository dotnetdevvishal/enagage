import { motion } from 'framer-motion';
import { MapPin, Navigation, CalendarHeart, Clock } from 'lucide-react';
import { FrameCorners } from './FloralDecorations.jsx';
import { invitation } from '../config/invitation.js';

const rise = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 1.1, ease: 'easeOut' },
};

export default function VenueSection() {
  const { event, venue } = invitation;
  // Date & time stay hidden until they are filled in the config file.
  const hasWhen = Boolean(event.date || event.time);

  return (
    <section className="section" id="venue">
      <motion.div className="frame" {...rise}>
        <FrameCorners />

        <div className="pin-wrap" aria-hidden="true">
          <span className="pin-ripple" />
          <span className="pin-ripple pin-ripple-2" />
          <MapPin className="pin" size={38} strokeWidth={1.5} />
        </div>

        <h2 className="sec-title gold-text">{event.title}</h2>
        <span className="divider" aria-hidden="true" />

        {hasWhen && (
          <div className="when">
            {event.date && (
              <p>
                <CalendarHeart size={18} strokeWidth={1.6} /> {event.date}
              </p>
            )}
            {event.time && (
              <p>
                <Clock size={18} strokeWidth={1.6} /> {event.time}
              </p>
            )}
          </div>
        )}

        <p className="venue-label">{venue.label}</p>
        <p className="venue-name">{venue.name}</p>
        <p className="venue-address">{venue.address}</p>

        <div className="map-wrap">
          <iframe
            title="Venue location on Google Maps"
            src={venue.mapsEmbedUrl}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a className="btn-gold btn-directions" href={venue.directionsUrl} target="_blank" rel="noopener noreferrer">
          <Navigation size={18} strokeWidth={1.8} />
          GET DIRECTIONS
        </a>
      </motion.div>
    </section>
  );
}
