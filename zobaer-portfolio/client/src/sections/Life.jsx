import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Mask, Reveal } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { useScrollEl } from '../lib/scroll';
import { ME } from '../data/me';

function Item({ it, i }) {
  const [when, icon, title, text, c] = it;
  const left = i % 2 === 0;
  return (
    <li className="relative grid md:grid-cols-2 pb-16 md:pb-24">
      <motion.span
        className="absolute left-6 md:left-1/2 -ml-6 top-0 w-12 h-12 rounded-full grid place-items-center border-2 z-10"
        style={{ borderColor: c }}
        initial={{ scale: 0.6, background: 'var(--card)', color: 'var(--mute)' }}
        whileInView={{ scale: 1, background: c, color: '#fff' }}
        viewport={{ once: true, margin: '0px 0px -40% 0px' }}
        transition={{ type: 'spring', stiffness: 240, damping: 14 }}
      >
        <Icon n={icon} />
      </motion.span>
      <motion.div
        className={'pl-20 ' + (left ? 'md:col-start-1 md:pl-0 md:pr-20 md:text-right' : 'md:col-start-2 md:pl-20')}
        initial={{ opacity: 0, x: left ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -25% 0px' }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="inline-block rounded-full px-3 py-1 text-xs font-medium text-white" style={{ background: c }}>{when}</span>
        <h3 className="font-display font-bold text-3xl md:text-5xl mt-4 tracking-tight">{title}</h3>
        <p className="text-mute text-lg mt-3 leading-relaxed">{text}</p>
      </motion.div>
    </li>
  );
}

export default function Life() {
  const ref = useRef(null);
  const { ref: sref } = useScrollEl();
  const { scrollYProgress } = useScroll({ target: ref, container: sref, offset: ['start 0.65', 'end 0.65'] });
  return (
    <section id="life" className="pad pt-36 pb-12 bg-bg relative z-10">
      <p className="chapter text-right">IV / IV</p>
      <h2 className="mega text-[clamp(3rem,12vw,14rem)] mt-4"><Mask>My life</Mask><Mask delay={0.1}><span className="text-brand">so far.</span></Mask></h2>
      <Reveal delay={0.2}><p className="text-mute text-xl max-w-md mt-8">From the first day of school to today. Scroll slowly and watch the line fill.</p></Reveal>
      <ol ref={ref} className="relative mt-28">
        <div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[3px] -ml-[1.5px] rounded bg-line" />
        <motion.div className="absolute top-0 bottom-0 left-6 md:left-1/2 w-[3px] -ml-[1.5px] rounded origin-top" style={{ scaleY: scrollYProgress, background: 'linear-gradient(var(--o),var(--b),#3DDC97)', boxShadow: '0 0 12px rgba(255,105,46,.5)' }} />
        {ME.life.map((it, i) => <Item key={it[2]} it={it} i={i} />)}
      </ol>
    </section>
  );
}
