import { motion } from 'framer-motion';
import { Icon } from '../lib/icons';
import { ME } from '../data/me';

export const MENU_LINKS = [
  ['top', 'Home'], ['startedge', 'Startedge'], ['safaria', 'Safaria Travels'], ['deshlink', 'Deshlink'], ['life', 'Life story'], ['get', 'Downloads'], ['contact', 'Contact'],
];

// The panel that is revealed behind the page when the page slides left.
export default function Menu({ open, width, onPick, theme, toggleTheme }) {
  return (
    <aside aria-hidden={!open} className="fixed top-0 bottom-0 right-0 z-10 overflow-y-auto" style={{ width, background: 'var(--ink)', color: 'var(--bg)', visibility: open ? 'visible' : 'hidden', transitionDelay: open ? '0s' : '1s', transitionProperty: 'visibility' }}>
      <div className="min-h-full flex flex-col justify-between p-8 md:p-12 pt-28">
        <nav>
          <p className="text-xs tracking-[.3em] opacity-50 mb-6">INDEX</p>
          <ul>
            {MENU_LINKS.map(([id, label], i) => (
              <li key={id} className="overflow-hidden border-b" style={{ borderColor: 'rgba(128,128,128,.25)' }}>
                <motion.button
                  type="button" tabIndex={open ? 0 : -1} onClick={() => onPick(id)}
                  className="group w-full flex items-baseline gap-4 py-3 text-left"
                  initial={false} animate={{ y: open ? 0 : 80, opacity: open ? 1 : 0 }}
                  transition={{ duration: 0.8, delay: open ? 0.35 + i * 0.06 : 0, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-xs opacity-50 tabular-nums w-6">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display font-extrabold uppercase tracking-tight text-[clamp(1.9rem,4.4vw,3.4rem)] leading-none transition-all duration-500 group-hover:translate-x-3 group-hover:text-[#FF692E]">{label}</span>
                </motion.button>
              </li>
            ))}
          </ul>
        </nav>
        <motion.div className="mt-10" initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : 20 }} transition={{ duration: 0.8, delay: open ? 0.85 : 0 }}>
          <a href={'mailto:' + ME.email} className="text-lg underline underline-offset-4 break-all">{ME.email}</a>
          <div className="flex items-center gap-3 mt-6">
            {ME.soc.map(([i, u, l]) => (
              <a key={i} href={u} target="_blank" rel="noopener noreferrer" aria-label={l} tabIndex={open ? 0 : -1} className="w-11 h-11 rounded-full border grid place-items-center hover:bg-[var(--pop)] hover:text-black transition-colors" style={{ borderColor: 'rgba(128,128,128,.4)' }}>
                <Icon n={i} />
              </a>
            ))}
            <button type="button" onClick={toggleTheme} tabIndex={open ? 0 : -1} className="ml-auto flex items-center gap-2 rounded-full border px-4 h-11 text-sm" style={{ borderColor: 'rgba(128,128,128,.4)' }}>
              <Icon n={theme === 'dark' ? 'sun' : 'moon'} /> {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </motion.div>
      </div>
    </aside>
  );
}
