import { Reveal } from '../components/Reveal';
import { Icon } from '../lib/icons';
import { goTo, useScrollEl } from '../lib/scroll';

const ROWS = [
  ['01', 'Startedge', 'Code · MERN · Products', 'startedge', '#FF692E'],
  ['02', 'Safaria Travels', 'Visas · Journeys · People', 'safaria', '#1FA3FF'],
  ['03', 'Deshlink', 'Where it all started', 'deshlink', '#1FB57A'],
  ['04', 'Life story', 'Everything in between', 'life', '#2F3BFF'],
];
export default function Chapters() {
  const { el } = useScrollEl();
  return (
    <section className="pad py-28 md:py-40">
      <Reveal><p className="chapter">THE CHAPTERS</p></Reveal>
      <Reveal delay={0.1}><h2 className="font-display font-bold text-4xl md:text-6xl mt-4 max-w-2xl tracking-tight">Pick a chapter, or just keep scrolling.</h2></Reveal>
      <div className="mt-14 border-b border-line">
        {ROWS.map(([n, t, tag, id, c], i) => (
          <Reveal key={id} delay={i * 0.08} y={30}>
            <a href={'#' + id} onClick={(e) => { e.preventDefault(); goTo(el, id); }} className="group relative flex items-center gap-6 md:gap-12 border-t border-line py-8 md:py-12 overflow-hidden">
              <span className="absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-[600ms]" style={{ background: c, transitionTimingFunction: 'var(--e)' }} />
              <span className="relative text-sm text-mute group-hover:text-white transition-colors w-8">{n}</span>
              <span className="relative mega text-[clamp(2.4rem,8vw,9rem)] group-hover:text-white group-hover:translate-x-4 transition-all duration-500">{t}</span>
              <span className="relative hidden md:block ml-auto text-mute group-hover:text-white transition-colors">{tag}</span>
              <span className="relative ml-auto md:ml-0 text-ink group-hover:text-white group-hover:rotate-45 transition-all duration-500"><Icon n="arrow" className="!w-8 !h-8" /></span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
