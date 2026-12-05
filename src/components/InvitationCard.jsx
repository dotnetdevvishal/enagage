import { motion, useScroll, useTransform } from 'framer-motion';
import ArchFlorals from './FloralDecorations.jsx';
import FloatingParticles from './FloatingParticles.jsx';

/**
 * The royal arch: ivory marble, golden arch lines, two pillars, and
 * hanging florals that drift slightly as you scroll (parallax).
 */
export default function InvitationCard({ children }) {
  const { scrollY } = useScroll();
  const floralY = useTransform(scrollY, [0, 700], [0, -46]);
  const archY = useTransform(scrollY, [0, 700], [0, 18]);

  return (
    <section className="hero marble">
      <div className="hero-glow" aria-hidden="true" />
      <motion.div className="arch-wrap" style={{ y: archY }} aria-hidden="true">
        <div className="arch" />
        <div className="pillar pillar-l" />
        <div className="pillar pillar-r" />
      </motion.div>

      <motion.div className="parallax" style={{ y: floralY }} aria-hidden="true">
        <ArchFlorals />
      </motion.div>

      <FloatingParticles count={16} kind="mixed" seed={5} />

      <div className="hero-inner">{children}</div>
    </section>
  );
}
