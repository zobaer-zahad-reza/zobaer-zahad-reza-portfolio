import { Mask, Reveal, StatCard } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { ME } from '../data/me';

const NP = [[80, 100], [220, 60], [360, 150], [500, 90], [150, 260], [320, 300], [470, 250], [250, 430], [430, 420], [560, 360]];
const NL = [[0, 1], [1, 2], [2, 3], [0, 4], [2, 5], [4, 5], [5, 6], [3, 6], [5, 7], [6, 8], [8, 9], [6, 9], [7, 8]];

export default function Deshlink() {
  const d = ME.dl;
  return (
    <>
      <section id="deshlink" className="dl pad pt-36 pb-28 min-h-screen flex flex-col justify-center">
        <svg className="net" viewBox="0 0 600 500" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
          {NL.map(([a, b], i) => <line key={i} x1={NP[a][0]} y1={NP[a][1]} x2={NP[b][0]} y2={NP[b][1]} />)}
          {NP.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 5 : 8} style={{ animationDelay: `-${i * 0.4}s` }} />)}
        </svg>
        {/* No logo yet: add the Deshlink logo to src/assets and show it here */}
        <Reveal><div className="inline-flex items-center gap-3 rounded-2xl px-6 py-5 font-display font-extrabold text-3xl" style={{ background: '#3DDC97', color: '#06201A' }}><Icon n="link" className="beat !w-8 !h-8" />deshlink</div></Reveal>
        <h2 className="mega mt-14 text-[clamp(3rem,9vw,11rem)]"><Mask>Where it all</Mask><Mask delay={0.1}><span style={{ color: '#3DDC97' }}>started.</span></Mask></h2>
        <p className="mt-6 font-mono text-sm" style={{ color: '#9be9c6' }}>{d.role} &nbsp;/&nbsp; {d.period}</p>
        <p className="mt-5 max-w-lg leading-relaxed text-lg text-emerald-50/75">{d.about}</p>
      </section>
      <section className="dl pad pb-36">
        <h2 className="mega text-[clamp(2.4rem,6vw,6.5rem)] max-w-5xl"><Mask>What my first year taught me</Mask></h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {d.stats.map(([i, n, s, l], j) => <StatCard key={l} n={n} suffix={s} label={l} delay={j * 0.07}><Icon n={i} /></StatCard>)}
        </div>
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          {d.learn.map(([i, t, s], j) => (
            <Reveal key={t} delay={(j % 2) * 0.1} className="sc hv p-8 flex gap-6"><span className="chip"><Icon n={i} /></span><div><h3 className="font-display font-bold text-2xl">{t}</h3><p className="mt-2 opacity-65 text-lg">{s}</p></div></Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
