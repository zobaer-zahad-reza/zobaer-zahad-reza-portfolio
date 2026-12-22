import { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const c = animate(0, 100, { duration: 1.9, ease: [0.65, 0, 0.35, 1], onUpdate: (v) => setN(Math.round(v)), onComplete: () => setTimeout(onDone, 250) });
    return () => c.stop();
  }, [onDone]);
  return (
    <motion.div className="fixed inset-0 z-[200] flex flex-col justify-between p-6 md:p-12" style={{ background: '#101418', color: '#F3EEE6' }} exit={{ y: '-100%' }} transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}>
      <p className="text-xs tracking-[.35em] opacity-70">ZOBAER ZAHAD REZA</p>
      <div>
        <p className="font-display font-extrabold leading-none text-[clamp(6rem,24vw,20rem)] tabular-nums">{String(n).padStart(3, '0')}</p>
        <div className="h-px w-full mt-6" style={{ background: 'rgba(255,255,255,.2)' }}><motion.div className="h-px origin-left" style={{ background: '#D4FF3A', scaleX: n / 100 }} /></div>
        <p className="mt-4 text-sm opacity-60">Loading the story…</p>
      </div>
    </motion.div>
  );
}
