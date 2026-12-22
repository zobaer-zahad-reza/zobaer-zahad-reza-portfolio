import { createContext, useContext, useEffect } from 'react';

// The whole site lives inside one scroll container (so the page can "push" aside when the menu opens).
export const ScrollCtx = createContext({ ref: { current: null }, el: null });
export const useScrollEl = () => useContext(ScrollCtx);

export function useOnScroll(cb, deps = []) {
  const { el } = useScrollEl();
  useEffect(() => {
    if (!el) return;
    const f = () => cb(el);
    el.addEventListener('scroll', f, { passive: true });
    f();
    return () => el.removeEventListener('scroll', f);
    // eslint-disable-next-line
  }, [el, ...deps]);
}

export function goTo(el, id) {
  const t = document.getElementById(id);
  if (t && el) el.scrollTo({ top: t.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop, behavior: 'smooth' });
}
