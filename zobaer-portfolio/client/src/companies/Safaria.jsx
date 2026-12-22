import { motion } from 'framer-motion';
import { Mask, Reveal, StatCard, ease } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { LOGO } from '../assets/logos';
import { ME } from '../data/me';

const Cloud = ({ top, w, dur, delay = 0 }) => (
  <div className="cl" style={{ top, width: w, animationDuration: dur, animationDelay: delay }}>
    <svg viewBox="0 0 64 32"><path d="M10 28a8 8 0 0 1 1-16 12 12 0 0 1 23-3 10 10 0 0 1 20 5 7 7 0 0 1-2 14z" fill="#fff" /></svg>
  </div>
);

export default function Safaria() {
  const d = ME.sf;
  return (
    <>
      <section id="safaria" className="sf pad pt-36 pb-28 min-h-screen flex flex-col justify-center">
        <Cloud top="10%" w="240px" dur="60s" /><Cloud top="58%" w="160px" dur="44s" delay="-20s" /><Cloud top="32%" w="300px" dur="85s" delay="-45s" />
        <div className="pl" style={{ top: '16%' }}><Icon n="plane" /></div>
        <Reveal><div className="inline-block rounded-2xl bg-white p-5 shadow-xl"><img src={LOGO.saf} alt="Safaria Travels logo" className="h-16 w-auto" /></div></Reveal>
        <h2 className="mega mt-14 text-[clamp(3rem,9vw,11rem)]"><Mask>Where I help</Mask><Mask delay={0.1}>people <span style={{ color: '#1FA3FF' }}>travel.</span></Mask></h2>
        <p className="mt-6 font-medium text-[#0B3D91]">{d.role} · {d.period}</p>
        <p className="mt-5 max-w-lg leading-relaxed text-lg text-[#2a4a7c]">{d.about}</p>
      </section>

      <section className="sf pad pb-32">
        <h2 className="mega text-[clamp(2.4rem,6vw,6.5rem)] max-w-5xl"><Mask>From first call to approved visa</Mask></h2>
        <div className="relative mt-20">
          <div className="hidden md:block absolute left-[5%] right-[5%] top-[2.1rem] border-t-2 border-dashed" style={{ borderColor: '#7db8f0' }}>
            <motion.i className="absolute left-0 -top-[2px] h-[2px]" style={{ background: '#0B3D91' }} initial={{ width: 0 }} whileInView={{ width: '100%' }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 3.2, delay: 0.3, ease }} />
            <motion.b className="absolute -top-[14px]" initial={{ left: 0 }} whileInView={{ left: 'calc(100% - 1.6rem)' }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 3.2, delay: 0.3, ease }}>
              <Icon n="plane" style={{ transform: 'rotate(45deg)', fill: '#0B3D91', color: '#0B3D91' }} />
            </motion.b>
          </div>
          <div className="grid md:grid-cols-5 gap-10 relative">
            {d.steps.map(([i, t, s], k) => (
              <div key={t} className="text-center md:text-left">
                <motion.div className="w-[4.4rem] h-[4.4rem] rounded-full grid place-items-center bg-white border-2 border-dashed mx-auto md:mx-0" style={{ borderColor: '#1FA3FF', color: '#0B3D91' }} initial={{ scale: 0, rotate: -40 }} whileInView={{ scale: 1, rotate: -6 }} viewport={{ once: true, amount: 0.8 }} transition={{ type: 'spring', stiffness: 190, damping: 11, delay: 0.5 + k * 0.6 }}>
                  <Icon n={i} className="!w-7 !h-7" />
                </motion.div>
                <Reveal delay={0.3 + k * 0.3}><h3 className="font-display font-bold text-xl mt-6">{t}</h3><p className="mt-2 text-[#2a4a7c]">{s}</p></Reveal>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="dk pad pt-28 pb-36">
        <div className="flex items-center gap-5"><Icon n="globe" className="spin !w-10 !h-10 text-[#7dc4ff]" /><h2 className="mega text-[clamp(2.4rem,6vw,6.5rem)]"><Mask>Where travellers go</Mask></h2></div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {d.stats.map(([i, n, s, l], j) => <StatCard key={l} n={n} suffix={s} label={l} delay={j * 0.07} className="!rounded-3xl bg-white/10 border border-white/15"><Icon n={i} /></StatCard>)}
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 mt-12">
          {d.dest.map(([c, a], j) => (
            <Reveal key={c} delay={(j % 4) * 0.06} y={30}>
              <div className="tk">
                <div className="flex-1 p-6 pr-10">
                  <span className="st">VISA SUPPORT</span>
                  <p className="text-xs opacity-60 font-medium">BOARDING PASS</p>
                  <div className="flex items-center gap-3 mt-3 font-display font-extrabold text-4xl">DAC<Icon n="plane" className="fly !w-7 !h-7 text-[#1FA3FF]" style={{ animation: 'fl 3s ease-in-out infinite' }} />{a}</div>
                  <p className="mt-2 font-medium">{c}</p>
                </div>
                <div className="w-24 border-l-2 border-dashed border-[#0A2A5E]/30 grid place-items-center p-3">
                  <div className="grid grid-cols-4 gap-0.5">{Array.from({ length: 16 }, (_, k) => <i key={k} className={'w-2 h-2 ' + ((k * 7 + c.length) % 3 ? 'bg-[#0A2A5E]' : 'bg-transparent')} />)}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
