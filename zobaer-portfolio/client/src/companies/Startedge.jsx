import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Mask, Reveal, StatCard } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { LOGO } from '../assets/logos';
import { ME } from '../data/me';

const CODE = `const dev = {\n  name: '${ME.name}',\n  company: 'Startedge',\n  stack: ['MongoDB', 'Express', 'React', 'Node'],\n};\n\nasync function ship(feature) {\n  await test(feature);\n  return deploy(feature);\n}\n\nship('something great');`;
const hl = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\b(const|async|function|await|return)\b/g, '<span class=k>$1</span>').replace(/'[^']*'/g, (m) => `<span class=s>${m}</span>`);

function CodeWindow() {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.4 });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let i = 0, id;
    const f = () => { i++; setN(i); if (i < CODE.length) id = setTimeout(f, 26); };
    f();
    return () => clearTimeout(id);
  }, [seen]);
  return (
    <div ref={ref} className="win">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10"><i className="w-3 h-3 rounded-full bg-red-400" /><i className="w-3 h-3 rounded-full bg-yellow-400" /><i className="w-3 h-3 rounded-full bg-green-400" /><span className="ml-3 text-xs text-white/40 font-mono">startedge/zobaer.js</span></div>
      <pre dangerouslySetInnerHTML={{ __html: hl(CODE.slice(0, n)) + '<span style="animation:cur 1s infinite">▍</span>' }} />
    </div>
  );
}

export default function Startedge() {
  const d = ME.se, k = d.tools.length;
  return (
    <>
      <section id="startedge" className="se pad pt-36 pb-28 min-h-screen grid lg:grid-cols-2 gap-14 items-center">
        <span className="gl left-[6%] top-24">&lt;/&gt;</span><span className="gl right-[8%] top-44" style={{ animationDelay: '-2s' }}>{'{ }'}</span><span className="gl left-[46%] bottom-12" style={{ animationDelay: '-4s' }}>=&gt;</span>
        <div>
          <Reveal className="inline-block"><div className="rounded-2xl p-5" style={{ background: 'var(--o)' }}><img src={LOGO.sta} alt="Startedge logo" className="h-12 w-auto" /></div></Reveal>
          <h2 className="mega mt-14 text-[clamp(3rem,9vw,11rem)]"><Mask>Where I write</Mask><Mask delay={0.1}><span style={{ color: 'var(--o)' }}>code.</span></Mask></h2>
          <p className="mt-6 font-mono text-sm text-white/60">{d.role} &nbsp;/&nbsp; {d.period}</p>
          <p className="mt-5 text-white/70 max-w-lg leading-relaxed text-lg">{d.about}</p>
        </div>
        <Reveal><CodeWindow /></Reveal>
      </section>

      <section className="se pad pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="orb">
          <div className="core"><Icon n="terminal" className="!w-8 !h-8" /></div>
          <div className="rot"><div className="ring" />
            {d.tools.map(([i, t], j) => (
              <div key={t} className="it" style={{ '--a': `${(360 / k) * j}deg` }}><div className="cc" title={t}><Icon n={i} /></div></div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mega text-[clamp(2.4rem,6vw,6.5rem)]"><Mask>What I do there</Mask></h2>
          <ul className="mt-10 space-y-5">
            {d.pts.map(([i, t], j) => (
              <Reveal as="li" key={t} delay={j * 0.08} className="hv flex gap-5 items-start"><span className="chip" style={{ background: 'var(--o)', color: '#fff' }}><Icon n={i} /></span><span className="text-white/75 pt-2.5 text-lg">{t}</span></Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="se pad pb-36">
        <h2 className="mega text-[clamp(2.4rem,6vw,6.5rem)]"><Mask>Things I’ve shipped</Mask></h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {d.stats.map(([i, n, s, l], j) => <StatCard key={l} n={n} suffix={s} label={l} delay={j * 0.07}><Icon n={i} /></StatCard>)}
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">
          {d.pj.map(([t, desc, s], j) => (
            <Reveal key={t} delay={(j % 3) * 0.08} className="sc p-8 group">
              <div className="flex justify-between items-start"><span className="font-display font-extrabold text-6xl" style={{ color: 'var(--o)' }}>{t.split(' ').map((w) => w[0]).join('')}</span><Icon n="arrow" className="opacity-40 group-hover:opacity-100 group-hover:rotate-45 transition-all duration-500" /></div>
              <h3 className="font-display font-bold text-2xl mt-8">{t}</h3>
              <p className="text-white/60 mt-2">{desc}</p>
              <p className="font-mono text-xs mt-5" style={{ color: 'var(--o)' }}>{s}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
