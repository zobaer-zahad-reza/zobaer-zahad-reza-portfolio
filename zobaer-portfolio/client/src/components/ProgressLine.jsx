import { motion, useScroll, useSpring } from 'framer-motion';
import { useScrollEl } from '../lib/scroll';

// The glowing vertical line on the left that fills as you scroll.
export default function ProgressLine() {
  const { ref } = useScrollEl();
  const { scrollYProgress } = useScroll({ container: ref });
  const s = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <div aria-hidden="true" className="fixed left-3 md:left-6 top-24 bottom-24 w-[3px] z-30 rounded-full" style={{ background: 'var(--line)' }}>
      <motion.div className="w-full h-full origin-top rounded-full" style={{ scaleY: s, background: 'linear-gradient(var(--pop),var(--o),var(--red))', boxShadow: '0 0 14px 2px rgba(255,105,46,.55)' }} />
    </div>
  );
}
