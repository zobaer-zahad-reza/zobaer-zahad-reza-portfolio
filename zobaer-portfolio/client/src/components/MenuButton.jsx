import { motion } from 'framer-motion';

// Fixed top-right. mix-blend-difference keeps it readable on light and dark sections.
export default function MenuButton({ open, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="fixed z-[130] right-5 md:right-8 flex items-center gap-3 rounded-full pl-5 pr-4 h-12 text-sm font-medium" style={{ top: 'calc(1rem + env(safe-area-inset-top,0px))', background: '#fff', color: '#000', mixBlendMode: 'difference' }}>
      <span className="relative w-14 h-5 overflow-hidden">
        <motion.span className="absolute inset-0 flex items-center" animate={{ y: open ? '-110%' : 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>Menu</motion.span>
        <motion.span className="absolute inset-0 flex items-center" initial={false} animate={{ y: open ? 0 : '110%' }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>Close</motion.span>
      </span>
      <span className="relative w-6 h-4">
        <motion.i className="absolute left-0 w-6 h-[2px] bg-black rounded" animate={{ top: open ? 7 : 2, rotate: open ? 45 : 0 }} transition={{ duration: 0.45 }} />
        <motion.i className="absolute left-0 w-6 h-[2px] bg-black rounded" animate={{ top: open ? 7 : 12, rotate: open ? -45 : 0 }} transition={{ duration: 0.45 }} />
      </span>
    </button>
  );
}
