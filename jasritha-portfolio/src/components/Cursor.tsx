import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * A custom cursor for mouse users (hidden on touch screens and with "reduce motion"):
 *  - a small dot that tracks the pointer exactly,
 *  - a ring that trails it, grows over links and buttons,
 *  - a filled bubble with a word ("Open", "Spin"…) over anything marked `data-cursor-label`,
 *  - a soft spotlight that follows more slowly,
 *  - a little burst of sparks when you click.
 */
type Kind = 'idle' | 'link' | 'label';
type Burst = { id: number; x: number; y: number };

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [kind, setKind] = useState<Kind>('idle');
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const rx = useSpring(x, { stiffness: 320, damping: 28, mass: 0.5 });
  const ry = useSpring(y, { stiffness: 320, damping: 28, mass: 0.5 });
  const gx = useSpring(x, { stiffness: 70, damping: 20 });
  const gy = useSpring(y, { stiffness: 70, damping: 20 });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setEnabled(fine.matches && !calm.matches);
    apply();
    fine.addEventListener('change', apply);
    calm.addEventListener('change', apply);
    return () => {
      fine.removeEventListener('change', apply);
      calm.removeEventListener('change', apply);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as Element | null;
      const tagged = t?.closest?.('[data-cursor]');
      if (tagged) {
        const text = tagged.getAttribute('data-cursor-label') ?? '';
        setLabel(text);
        setKind(text ? 'label' : 'link');
      } else if (t?.closest?.('a, button, [role="tab"], [role="button"], summary')) {
        setLabel('');
        setKind('link');
      } else {
        setLabel('');
        setKind('idle');
      }
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setDown(true);
      const id = nextId.current++;
      setBursts((b) => [...b, { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => setBursts((b) => b.filter((s) => s.id !== id)), 800);
    };
    const onUp = () => setDown(false);
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = kind === 'label' ? 92 : kind === 'link' ? 58 : 34;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]" style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s' }}>
      {/* spotlight */}
      <motion.div
        className="absolute top-0 left-0 h-[420px] w-[420px] rounded-full"
        style={{ x: gx, y: gy, marginLeft: -210, marginTop: -210, background: 'radial-gradient(circle, var(--glow), transparent 65%)' }}
      />
      {/* trailing ring / label bubble */}
      <motion.div className="absolute top-0 left-0" style={{ x: rx, y: ry }}>
        <motion.div
          className={`-translate-x-1/2 -translate-y-1/2 grid place-items-center rounded-full border font-mono text-[11px] tracking-[0.18em] uppercase ${
            kind === 'label' ? 'border-fg bg-fg text-bg' : 'border-fg/60 text-fg'
          }`}
          animate={{ width: size, height: size, scale: down ? 0.82 : 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        >
          <AnimatePresence>
            {kind === 'label' && (
              <motion.span key={label} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
      {/* exact dot */}
      <motion.div className="absolute top-0 left-0" style={{ x, y }}>
        <div className={`-translate-x-1/2 -translate-y-1/2 rounded-full bg-fg transition-opacity duration-200 ${kind === 'label' ? 'opacity-0' : 'opacity-100'} h-1.5 w-1.5`} />
      </motion.div>
      {/* click sparks */}
      {bursts.map((b) => (
        <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
          {Array.from({ length: 10 }, (_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                className="absolute h-1.5 w-1.5 rounded-full bg-fg"
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{ x: Math.cos(a) * 46, y: Math.sin(a) * 46, opacity: 0, scale: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
