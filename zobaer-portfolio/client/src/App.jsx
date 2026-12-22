import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ScrollCtx, goTo } from './lib/scroll';
import Preloader from './components/Preloader';
import HandCursor from './components/HandCursor';
import Header from './components/Header';
import ProgressLine from './components/ProgressLine';
import Menu from './components/Menu';
import MenuButton from './components/MenuButton';
import Hero from './sections/Hero';
import Manifesto from './sections/Manifesto';
import Marquee from './sections/Marquee';
import Chapters from './sections/Chapters';
import Companies from './sections/Companies';
import Life from './sections/Life';
import Beyond from './sections/Beyond';
import Downloads from './sections/Downloads';
import Contact from './sections/Contact';

const readTheme = () => {
  try { return localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'); } catch { return 'light'; }
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(readTheme);
  const [vw, setVw] = useState(window.innerWidth);
  const [el, setEl] = useState(null);
  const ref = useRef(null);
  const setRef = useCallback((n) => { ref.current = n; setEl(n); }, []);

  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('theme', theme); } catch { /* ignore */ } }, [theme]);
  useEffect(() => { const f = () => setVw(window.innerWidth); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f); }, []);
  useEffect(() => { const k = (e) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);

  // Menu geometry: the page shrinks to the left and the menu appears in the space it leaves.
  const mw = vw < 768 ? vw * 0.82 : Math.min(540, vw * 0.34);
  const scale = vw < 768 ? 0.88 : 0.9;
  const x = vw - mw - scale * vw;
  const pick = (id) => { setOpen(false); setTimeout(() => goTo(ref.current, id), 700); };

  return (
    <MotionConfig reducedMotion="user">
      <ScrollCtx.Provider value={{ ref, el }}>
        <Menu open={open} width={mw} onPick={pick} theme={theme} toggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} />
        <motion.div
          ref={setRef}
          id="page"
          className="fixed inset-0 z-20 overflow-x-hidden"
          style={{ background: 'var(--bg)', transformOrigin: '0% 50%', overflowY: open ? 'hidden' : 'auto', scrollBehavior: 'smooth', cursor: open ? 'pointer' : undefined, boxShadow: open ? '0 40px 120px rgba(0,0,0,.45)' : 'none' }}
          animate={open ? { x, scale, borderRadius: 32 } : { x: 0, scale: 1, borderRadius: 0 }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          onClick={() => open && setOpen(false)}
        >
          {el && (
            <div style={{ pointerEvents: open ? 'none' : 'auto' }}>
              <Header />
              <ProgressLine />
              <Hero ready={ready} />
              <Manifesto />
              <Marquee />
              <Chapters />
              <Companies />
              <Life />
              <Beyond />
              <Downloads />
              <Contact />
            </div>
          )}
        </motion.div>
        <MenuButton open={open} onClick={() => setOpen((o) => !o)} />
        {el && <HandCursor />}
        <AnimatePresence>{!ready && <Preloader onDone={() => setReady(true)} />}</AnimatePresence>
      </ScrollCtx.Provider>
    </MotionConfig>
  );
}
