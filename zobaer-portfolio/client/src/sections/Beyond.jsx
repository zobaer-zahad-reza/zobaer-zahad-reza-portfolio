import { motion } from 'framer-motion';
import { Mask, Reveal, ease } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { ME } from '../data/me';

export default function Beyond() {
  return (
    <section id="beyond" className="pad py-28 md:py-40 relative z-10 bg-bg">
      <Reveal><p className="chapter">BEYOND THE JOBS</p></Reveal>
      <h2 className="mega text-[clamp(2.6rem,8vw,9rem)] mt-4"><Mask>Things I’ve done</Mask><Mask delay={0.1}>along the way.</Mask></h2>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-16">
        {ME.done.map(([i, t, d], k) => (
          <Reveal key={t} delay={(k % 3) * 0.08} className="hv group rounded-[1.8rem] border border-line bg-card p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
            <span className="chip"><Icon n={i} /></span>
            <h3 className="font-display font-bold text-2xl mt-8">{t}</h3>
            <p className="text-mute mt-2 text-lg">{d}</p>
          </Reveal>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-16 mt-32">
        <div>
          <h3 className="font-display font-bold text-4xl md:text-5xl flex items-center gap-4"><Icon n="star" className="beat !w-9 !h-9" />Skills</h3>
          <div className="mt-10 space-y-7">
            {ME.skills.map(([t, v], k) => (
              <Reveal key={t} delay={k * 0.05}>
                <div className="flex justify-between mb-2"><span className="text-lg">{t}</span><span className="text-mute">{v}%</span></div>
                <div className="h-2 rounded-full bg-line overflow-hidden">
                  <motion.div className="h-full rounded-full origin-left" style={{ background: 'linear-gradient(90deg,var(--brand),var(--pop))' }} initial={{ scaleX: 0 }} whileInView={{ scaleX: v / 100 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 0.2, ease }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-display font-bold text-4xl md:text-5xl flex items-center gap-4"><Icon n="cap" className="float !w-9 !h-9" />Education</h3>
          <ol className="mt-10 border-l-2 border-dashed border-line ml-4">
            {ME.edu.map(([r, o, d, t], k) => (
              <Reveal as="li" key={r} delay={k * 0.08} className="relative pl-10 pb-10 last:pb-0">
                <span className="absolute -left-[1.15rem] top-0 w-9 h-9 rounded-full grid place-items-center text-white bg-brand"><Icon n="cap" className="!w-4 !h-4" /></span>
                <p className="text-xs text-mute">{d}</p><h4 className="font-display font-bold text-2xl mt-1">{r}</h4><p className="text-brand font-medium">{o}</p><p className="text-mute mt-1">{t}</p>
              </Reveal>
            ))}
          </ol>
          <div className="flex flex-wrap gap-2 mt-12">{ME.interests.map((t) => <span key={t} className="rounded-full border border-line px-5 py-2 hover:bg-pop hover:text-black transition-colors">{t}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
