import { useEffect } from 'react';
import InvitationCard from './InvitationCard.jsx';
import CoupleNames, { T } from './CoupleNames.jsx';
import CoupleDance from './CoupleDance.jsx';
import VenueSection from './VenueSection.jsx';
import ContactSection from './ContactSection.jsx';
import FinalBlessings from './FinalBlessings.jsx';
import FloatingParticles from './FloatingParticles.jsx';

/**
 * The main invitation. Mounted while the envelope card is still zooming
 * forward, so the two scenes overlap instead of cutting.
 * Fireworks are timed to the name reveal (see T in CoupleNames).
 */
export default function Invitation({ fireworks, onReplay }) {
  useEffect(() => {
    const fw = () => fireworks.current;
    const ids = [
      setTimeout(() => fw() && fw().launch(0.5, 0.3, 50), (T.groom + 0.2) * 1000),
      setTimeout(() => fw() && fw().launch(0.5, 0.3, 50), (T.bride + 0.2) * 1000),
      setTimeout(() => fw() && fw().finale(), (T.dance + 0.3) * 1000),
    ];
    return () => ids.forEach(clearTimeout);
  }, [fireworks]);

  return (
    <main className="invitation">
      <InvitationCard>
        <CoupleNames />
        <CoupleDance delay={T.dance} />
      </InvitationCard>
      <div className="column marble">
        <VenueSection />
        <ContactSection />
        <FinalBlessings onReplay={onReplay} />
      </div>
      <FloatingParticles count={10} kind="petals" seed={9} fixed />
    </main>
  );
}
