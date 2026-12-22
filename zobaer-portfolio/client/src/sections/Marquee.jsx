import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { useScrollEl } from '../lib/scroll';

const W = ['MERN STACK', 'VISA DESK', 'STARTEDGE', 'SAFARIA', 'DESHLINK', 'DHAKA'];
export default function Marquee() {
  const { ref } = useScrollEl();
  const { scrollY } = useScroll({ container: ref });
  const v = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skew = useTransform(v, [-3000, 3000], [-9, 9]);
  const items = [...W, ...W];
  return (
    <section aria-hidden="true" className="py-14 overflow-hidden border-y border-line">
      <motion.div style={{ skewX: skew }}>
        <div className="flex w-max" style={{ animation: 'mq 36s linear infinite' }}>
          {items.map((w, i) => (
            <span key={i} className={'mega text-[clamp(3.5rem,10vw,10rem)] whitespace-nowrap px-6 ' + (i % 2 ? 'outline' : '')}>
              {w}<span className="text-red px-8" style={{ WebkitTextStroke: 0 }}>✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
