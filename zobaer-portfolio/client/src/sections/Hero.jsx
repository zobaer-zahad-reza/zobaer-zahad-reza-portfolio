import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Mask, Magnetic, Reveal } from '../components/Reveal';
import RobotHand from '../components/RobotHand';
import { Icon } from '../lib/icons';
import { useScrollEl, goTo } from '../lib/scroll';
import { downloadCv, downloadMagazine } from '../lib/pdf';
import { ME } from '../data/me';

function Typer({ words }) {
  const [t, setT] = useState('');
  useEffect(() => {
    let i = 0, c = 0, del = false, id;
    const tick = () => {
      const w = words[i]; c += del ? -1 : 1; setT(w.slice(0, c));
      let d = del ? 35 : 75;
      if (!del && c === w.length) { del = true; d = 1500; } else if (del && !c) { del = false; i = (i + 1) % words.length; d = 300; }
      id = setTimeout(tick, d);
    };
    tick();
    return () => clearTimeout(id);
  }, [words]);
  return <span className="font-medium text-brand">{t}<span style={{ animation: 'cur 1s infinite' }}>|</span></span>;
}

export default function Hero({ ready }) {
  const { ref: sref, el } = useScrollEl();
  const sec = useRef(null), wrap = useRef(null), hand = useRef(null);
  const { scrollYProgress } = useScroll({ target: sec, container: sref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 240]);

  // The big hand turns to point at your cursor.
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) { hand.current?.classList.add('float'); return; }
    let tx = innerWidth * 0.25, ty = innerHeight * 0.3, a = -22, raf;
    const mv = (e) => { tx = e.clientX; ty = e.clientY; };
    const loop = () => {
      const r = wrap.current?.getBoundingClientRect();
      if (r && hand.current) {
        const wx = r.left + r.width * 0.5, wy = r.top + r.height * 0.93;
        let ang = (Math.atan2(tx - wx, -(ty - wy)) * 180) / Math.PI;
        ang = Math.max(-64, Math.min(32, ang));
        a += (ang - a) * 0.07;
        hand.current.style.transform = `rotate(${a}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    addEventListener('mousemove', mv); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', mv); };
  }, []);

  return (
    <section id="top" ref={sec} className="relative min-h-screen pad pt-28 pb-10 flex flex-col justify-between overflow-hidden">
      <div>
        <div className="flex justify-between items-center">
          <p className="text-sm text-mute hidden sm:block">Developer &nbsp;/&nbsp; Visa executive &nbsp;/&nbsp; {ME.loc}</p>
          <p className="chapter ml-auto">I / IV</p>
        </div>
        <h1 className="mega mt-6 text-[clamp(3.2rem,13.2vw,17rem)]">
          <Mask animateNow={ready}>Zobaer</Mask>
          <Mask animateNow={ready} delay={0.12}>Zahad Reza.</Mask>
        </h1>
        <div className="flex justify-end mt-8">
          <Reveal delay={0.4} className="max-w-md text-right">
            <p className="text-xl md:text-2xl text-mute leading-snug">Code is logic. Journeys are people. Together, they are useful.</p>
          </Reveal>
        </div>
      </div>

      <div className="relative z-20 flex flex-wrap items-end justify-between gap-8 mt-16">
        <div>
          <p className="text-lg md:text-xl mb-6">I’m a <Typer words={ME.roles} /></p>
          <div className="flex flex-wrap gap-3">
            <Magnetic><button type="button" onClick={downloadCv} className="btn" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>Download CV <Icon n="download" /></button></Magnetic>
            <Magnetic><button type="button" onClick={downloadMagazine} className="btn" style={{ background: 'var(--pop)', color: '#101418' }}>Get the magazine <Icon n="book" /></button></Magnetic>
          </div>
        </div>
        <button type="button" onClick={() => goTo(el, 'startedge')} className="hidden md:flex items-center gap-3 text-sm text-mute mr-[34vw]">
          Scroll to explore <Icon n="arrow" className="rotate-90 beat" />
        </button>
      </div>

      <motion.div style={{ y }} className="absolute z-10 right-[2vw] md:right-[7vw] -bottom-[7vh] w-[min(58vw,360px)] md:w-[min(31vw,500px)] pointer-events-none">
        <div ref={wrap}>
          <div ref={hand} style={{ transformOrigin: '50% 93%', transform: 'rotate(-22deg)', filter: 'drop-shadow(18px 30px 24px rgba(0,0,0,.25))' }}>
            <RobotHand className="w-full" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
