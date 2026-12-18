import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';

/** Bottom sheet dialog: focus trap, Esc or backdrop to close, scroll lock. */
export function Sheet({ open, onClose, label, children, style }: { open: boolean; onClose: () => void; label: string; children: ReactNode; style?: CSSProperties }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('scroll-locked');
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button, a')?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('scroll-locked');
      last?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="sheet" style={style}>
          <m.div className="sheet__backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.25 }} />
          <m.div
            ref={panel}
            className="sheet__panel"
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ y: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: reduce ? 0 : '100%', opacity: reduce ? 0 : 1 }}
            transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 34 }}
          >
            <div className="sheet__grab" aria-hidden="true" />
            <button type="button" className="sheet__close" onClick={onClose} aria-label="Close">
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {children}
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
