import { useEffect, useRef } from 'react';
import RobotHand, { TIP } from './RobotHand';

// The robotic hand that follows your cursor and "reads along". The fingertip sits exactly on the pointer.
// While the big hero hand is on screen it turns into a simple dot + ring so the two don't compete.
export default function HandCursor() {
  const hand = useRef(null), dot = useRef(null), ring = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    document.documentElement.classList.add('has-hand');
    let x = -200, y = -200, tx = x, ty = y, rot = -26, hov = false, hero = true, seen = false, raf;
    const mv = (e) => {
      tx = e.clientX; ty = e.clientY;
      hov = !!e.target.closest?.('a,button,[data-hover]');
      if (!seen) { seen = true; x = tx; y = ty; }
    };
    const hide = () => { seen = false; x = y = -200; };
    const top = document.getElementById('top');
    const io = top ? new IntersectionObserver(([e]) => { hero = e.intersectionRatio > 0.5; }, { threshold: [0, 0.5, 1] }) : null;
    io?.observe(top);
    const loop = () => {
      const nx = x + (tx - x) * 0.2, ny = y + (ty - y) * 0.2;
      const vx = nx - x; x = nx; y = ny;
      const tilt = Math.max(-16, Math.min(16, vx * 1.4));
      rot += (-26 + tilt - rot) * 0.14;
      if (hand.current) {
        hand.current.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rot}deg) scale(${hov ? 0.8 : 1})`;
        hand.current.style.opacity = hero ? 0 : 1;
      }
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${hov ? 0.5 : 1})`;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${x}px,${y}px,0) scale(${hov ? 1.7 : 1})`;
        ring.current.style.opacity = hero && seen ? 1 : 0;
      }
      if (dot.current) dot.current.style.opacity = seen ? 1 : 0;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('mousemove', mv);
    document.addEventListener('mouseleave', hide);
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener('mousemove', mv); document.removeEventListener('mouseleave', hide); io?.disconnect(); document.documentElement.classList.remove('has-hand'); };
  }, []);
  const W = 84, k = W / TIP.w;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120]">
      <div ref={ring} className="absolute left-0 top-0 w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-ink transition-opacity duration-300" style={{ opacity: 0 }} />
      <div ref={dot} className="absolute left-0 top-0 w-1.5 h-1.5 -ml-[3px] -mt-[3px] rounded-full bg-red transition-opacity duration-300" style={{ opacity: 0 }} />
      <div ref={hand} className="absolute left-0 top-0 transition-opacity duration-300" style={{ width: W, height: TIP.h * k, marginLeft: -TIP.x * k, marginTop: -TIP.y * k, transformOrigin: `${TIP.x * k}px ${TIP.y * k}px`, opacity: 0, filter: 'drop-shadow(8px 14px 10px rgba(0,0,0,.28))' }}>
        <RobotHand className="w-full h-full" />
      </div>
    </div>
  );
}
