import { useState } from 'react';
import { Mask, Reveal, Magnetic } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { downloadCv, downloadMagazine } from '../lib/pdf';

function useAction(fn) {
  const [busy, setBusy] = useState(false);
  return [busy, async () => { setBusy(true); try { await fn(); } catch (e) { console.error(e); } setBusy(false); }];
}

export default function Downloads() {
  const [b1, cv] = useAction(downloadCv);
  const [b2, mag] = useAction(downloadMagazine);
  return (
    <section id="get" className="pad pb-28 md:pb-40 relative z-10 bg-bg">
      <h2 className="mega text-[clamp(2.6rem,8vw,9rem)]"><Mask>Take my story</Mask><Mask delay={0.1}>with you.</Mask></h2>
      <div className="grid lg:grid-cols-2 gap-6 mt-16">
        <Reveal className="rounded-[2.2rem] border border-line bg-card p-8 md:p-12 min-h-[26rem] flex flex-col justify-between">
          <div><span className="chip"><Icon n="file" /></span><h3 className="font-display font-extrabold text-4xl md:text-5xl mt-8">My CV</h3><p className="text-mute text-lg mt-3 max-w-sm">A clean one‑page résumé with my experience, projects, skills and education.</p></div>
          <div><Magnetic><button type="button" onClick={cv} className="btn" style={{ background: 'var(--brand)', color: '#fff' }}>{b1 ? 'Preparing…' : 'Download CV (PDF)'} <Icon n="download" /></button></Magnetic></div>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2.2rem] p-8 md:p-12 min-h-[26rem] grid sm:grid-cols-[1fr_auto] gap-10 items-center" >
          <div className="sm:col-span-2 -m-8 md:-m-12 p-8 md:p-12 rounded-[2.2rem] grid sm:grid-cols-[1fr_auto] gap-10 items-center min-h-[26rem]" style={{ background: '#0B0D1A', color: '#EEF0F6' }}>
            <div>
              <span className="chip"><Icon n="book" /></span><h3 className="font-display font-extrabold text-4xl md:text-5xl mt-8">The magazine</h3>
              <p className="opacity-70 text-lg mt-3 max-w-xs">My journey as a seven‑page magazine: Startedge, Safaria Travels, Deshlink and my life story.</p>
              <div className="mt-10"><Magnetic><button type="button" onClick={mag} className="btn" style={{ background: 'var(--pop)', color: '#101418' }}>{b2 ? 'Preparing…' : 'Download magazine'} <Icon n="download" /></button></Magnetic></div>
            </div>
            <div className="mag mx-auto"><div className="w-44 h-60 rounded-r-xl rounded-l-sm p-4 flex flex-col justify-between" style={{ background: 'linear-gradient(160deg,#2F3BFF,#10125a)', borderLeft: '6px solid #D4FF3A' }}>
              <span className="text-[10px] tracking-wider text-white/70">THE PERSONAL ISSUE</span>
              <div><p className="font-display font-extrabold text-3xl leading-none text-white">Zobaer<br />Zahad<br />Reza</p><i className="block h-1 w-10 mt-3" style={{ background: '#D4FF3A' }} /></div></div></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
