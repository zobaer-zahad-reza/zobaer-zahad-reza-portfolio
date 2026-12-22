import { useEffect, useState } from 'react';
import { Mask, Reveal } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { ME } from '../data/me';

function Clock() {
  const [t, setT] = useState('');
  useEffect(() => {
    const f = () => { try { setT(new Intl.DateTimeFormat('en-GB', { timeZone: ME.tz, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())); } catch { /* ignore */ } };
    f(); const id = setInterval(f, 10000); return () => clearInterval(id);
  }, []);
  return <span className="tabular-nums">{t}</span>;
}

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 pad pt-28 md:pt-40 pb-10" style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
      <p className="text-xs tracking-[.3em] opacity-50">LET’S TALK</p>
      <h2 className="mega text-[clamp(3.4rem,15vw,19rem)] mt-6"><Mask>Say hello.</Mask></h2>
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {[['mail', ME.email, 'mailto:' + ME.email], ['phone', ME.phone, 'tel:' + ME.phone.replace(/[^+\d]/g, '')]].map(([i, t, h], k) => (
          <Reveal key={i} delay={k * 0.1}><a href={h} className="group flex items-center gap-4 text-xl md:text-2xl break-all"><span className="chip group-hover:rotate-12 transition-transform"><Icon n={i} /></span><span className="underline underline-offset-8 decoration-1">{t}</span></a></Reveal>
        ))}
        <Reveal delay={0.2}><p className="flex items-center gap-4 text-xl md:text-2xl"><span className="chip"><Icon n="pin" /></span>{ME.loc} · <Clock /></p></Reveal>
      </div>
      <div className="flex flex-wrap gap-3 mt-16">
        {ME.soc.map(([i, u, l]) => (
          <a key={i} href={u} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-full border px-6 py-3.5 hover:bg-[var(--pop)] hover:text-black hover:border-transparent transition-colors" style={{ borderColor: 'rgba(128,128,128,.5)' }}><Icon n={i} />{l}</a>
        ))}
      </div>
      <p className="mega outline mt-28 text-[clamp(2.2rem,8vw,11rem)] select-none" style={{ WebkitTextStroke: '1.5px var(--bg)', opacity: 0.35 }}>Zobaer Zahad Reza</p>
      <div className="flex flex-wrap justify-between gap-3 mt-10 text-sm opacity-60"><span>© {new Date().getFullYear()} Zobaer Zahad Reza</span><span>Designed and coded by hand in Dhaka.</span></div>
    </section>
  );
}
