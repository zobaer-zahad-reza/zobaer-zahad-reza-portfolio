import { useEffect, useRef, useState } from 'react';
import { useScrollEl } from '../lib/scroll';
import Startedge from '../companies/Startedge';
import Safaria from '../companies/Safaria';
import Deshlink from '../companies/Deshlink';

const LIST = [['Startedge', '#FF692E', Startedge], ['Safaria Travels', '#1FA3FF', Safaria], ['Deshlink', '#3DDC97', Deshlink]];
const clamp = (v) => Math.min(1, Math.max(0, v));

// Each company is pinned when you reach its end, and the next one slides up over it from below.
export default function Companies() {
  const { el } = useScrollEl();
  const refs = useRef([]);
  const [cur, setCur] = useState(-1);

  useEffect(() => {
    const cos = refs.current.filter(Boolean), last = cos.length - 1;
    const setTop = () => cos.forEach((c, i) => { if (i < last) c.style.top = Math.min(0, el.clientHeight - c.offsetHeight) + 'px'; });
    const ro = new ResizeObserver(setTop);
    cos.forEach((c) => ro.observe(c));
    setTop();
    const onScroll = () => {
      const vh = el.clientHeight;
      cos.forEach((c, i) => {
        if (i === last) return;
        const p = clamp(1 - cos[i + 1].getBoundingClientRect().top / vh);
        c.style.transform = `scale(${1 - 0.06 * p})`;
        c.querySelector(':scope > .dim').style.opacity = 0.6 * p;
      });
      let k = -1;
      cos.forEach((c, i) => { if (c.getBoundingClientRect().top < vh * 0.5) k = i; });
      setCur(k >= 0 && cos[last].getBoundingClientRect().bottom > vh * 0.5 ? k : -1);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { ro.disconnect(); el.removeEventListener('scroll', onScroll); };
  }, [el]);

  return (
    <>
      <div id="cos" style={{ background: '#000' }}>
        {LIST.map(([name, , C], i) => (
          <div key={name} className="co" ref={(n) => (refs.current[i] = n)}>
            <C />
            <div className="dim" />
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="fixed left-4 md:left-12 bottom-5 z-[60] transition-all duration-500" style={{ opacity: cur >= 0 ? 1 : 0, transform: cur >= 0 ? 'none' : 'translateY(14px)' }}>
        <div className="flex items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-white" style={{ background: 'rgba(11,13,26,.88)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.15)' }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: LIST[Math.max(cur, 0)][1] }} />
          <span>{LIST[Math.max(cur, 0)][0]}</span>
          <span className="flex gap-1.5">{LIST.map((l, i) => <i key={i} className="w-2 h-2 rounded-full" style={{ background: i === cur ? l[1] : 'rgba(255,255,255,.3)' }} />)}</span>
        </div>
      </div>
    </>
  );
}
