import { goTo, useScrollEl } from '../lib/scroll';

export default function Header() {
  const { el } = useScrollEl();
  return (
    <header className="fixed top-0 left-0 right-0 z-40 pad py-5 flex items-center justify-between text-white mix-blend-difference pointer-events-none" style={{ paddingTop: 'calc(1.25rem + env(safe-area-inset-top,0px))' }}>
      <a href="#top" onClick={(e) => { e.preventDefault(); goTo(el, 'top'); }} className="pointer-events-auto text-[13px] font-semibold tracking-[.38em]" aria-label="Back to top">
        Z O B <span className="text-[#ff4d4d]">A</span> E R
      </a>
      <a href="#contact" onClick={(e) => { e.preventDefault(); goTo(el, 'contact'); }} className="pointer-events-auto hidden sm:inline-flex mr-[7.2rem] rounded-full border border-white/60 px-5 py-2.5 text-sm">
        Say hello
      </a>
    </header>
  );
}
