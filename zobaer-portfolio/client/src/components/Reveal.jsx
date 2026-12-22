import { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useScrollEl } from '../lib/scroll';

export const ease = [0.16, 1, 0.3, 1];
const vp = { once: true, margin: '0px 0px -10% 0px' };

export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={vp} transition={{ duration: 1, delay, ease }}>
      {children}
    </M>
  );
}

// A line of big text that slides up from behind a mask.
export function Mask({ children, delay = 0, className = '', animateNow }) {
  const props = animateNow === undefined ? { whileInView: { y: 0 }, viewport: vp } : { animate: { y: animateNow ? 0 : '115%' } };
  return (
    <span className={'block overflow-hidden ' + className} style={{ paddingBottom: '.08em', marginBottom: '-.08em' }}>
      <motion.span className="block" initial={{ y: '115%' }} {...props} transition={{ duration: 1.15, delay, ease }}>
        {children}
      </motion.span>
    </span>
  );
}

// Text whose words light up one by one while you scroll (a reading guide). Use *word* for accent colour.
export function Words({ text, className = '' }) {
  const ref = useRef(null);
  const { ref: sref } = useScrollEl();
  const { scrollYProgress } = useScroll({ target: ref, container: sref, offset: ['start 0.88', 'end 0.5'] });
  const ws = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {ws.map((w, i) => (
        <Word key={i} p={scrollYProgress} a={i / ws.length} b={(i + 1) / ws.length} accent={w.startsWith('*')}>
          {w.replace(/\*/g, '')}
        </Word>
      ))}
    </p>
  );
}
function Word({ p, a, b, accent, children }) {
  const o = useTransform(p, [a, b], [0.15, 1]);
  return (
    <motion.span style={{ opacity: o, color: accent ? 'var(--brand)' : undefined }} className="inline-block mr-[.26em]">
      {children}
    </motion.span>
  );
}

export function Counter({ to, suffix = '' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const c = animate(0, to, { duration: 1.9, ease: 'easeOut', onUpdate: (x) => setN(Math.round(x)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

export function StatCard({ icon, n, suffix, label, children, className = '', delay = 0 }) {
  return (
    <Reveal delay={delay} className={'sc p-6 md:p-8 ' + className}>
      <span className="chip">{children}</span>
      <p className="font-display font-extrabold text-5xl md:text-6xl mt-6"><Counter to={n} suffix={suffix} /></p>
      <p className="mt-1 opacity-60">{label}</p>
    </Reveal>
  );
}

export function Magnetic({ children, s = 0.3, className = '' }) {
  const r = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 });
  return (
    <motion.div
      ref={r}
      className={'inline-block ' + className}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => { const b = r.current.getBoundingClientRect(); x.set((e.clientX - b.left - b.width / 2) * s); y.set((e.clientY - b.top - b.height / 2) * s); }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.div>
  );
}
