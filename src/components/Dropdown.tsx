import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';

export type Option = { value: string; label: string; meta?: string; icon?: string };

/** Custom listbox dropdown. Click outside, Esc, arrows, Home/End, Enter/Space, type-to-jump. */
export function Dropdown({ label, options, value, onChange, className = '' }: { label: string; options: Option[]; value: string; onChange: (v: string) => void; className?: string }) {
  const [open, setOpen] = useState(false);
  const [hi, setHi] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = useId();
  const reduce = useReducedMotion();
  const typed = useRef({ text: '', t: 0 });
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    setHi(Math.max(0, options.findIndex((o) => o.value === value)));
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    requestAnimationFrame(() => list.current?.focus());
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, options, value]);

  useEffect(() => {
    list.current?.querySelector(`[data-i="${hi}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [hi]);

  const choose = (i: number) => {
    onChange(options[i].value);
    setOpen(false);
    button.current?.focus();
  };

  const onListKey = (e: React.KeyboardEvent) => {
    const n = options.length;
    if (e.key === 'ArrowDown') setHi((h) => (h + 1) % n);
    else if (e.key === 'ArrowUp') setHi((h) => (h - 1 + n) % n);
    else if (e.key === 'Home') setHi(0);
    else if (e.key === 'End') setHi(n - 1);
    else if (e.key === 'Enter' || e.key === ' ') choose(hi);
    else if (e.key === 'Escape') {
      setOpen(false);
      button.current?.focus();
    } else if (e.key === 'Tab') setOpen(false);
    else if (e.key.length === 1) {
      const now = Date.now();
      typed.current.text = (now - typed.current.t > 600 ? '' : typed.current.text) + e.key.toLowerCase();
      typed.current.t = now;
      const i = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (i >= 0) setHi(i);
      return;
    } else return;
    e.preventDefault();
  };

  const onButtonKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setOpen(true);
    }
  };

  return (
    <div className={`dd ${open ? 'is-open' : ''} ${className}`} ref={root}>
      <span className="sr-only" id={`${id}-label`}>
        {label}
      </span>
      <button ref={button} type="button" className="dd__button" aria-haspopup="listbox" aria-expanded={open} aria-describedby={`${id}-label`} onClick={() => setOpen((o) => !o)} onKeyDown={onButtonKey}>
        <span id={`${id}-value`} className="dd__value">
          {current.label}
        </span>
        {current.meta && (
          <span className="dd__meta" id={`${id}-meta`}>
            {current.meta}
          </span>
        )}
        <svg className="dd__chev" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
          <path d="M2 5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            ref={list}
            className="dd__list"
            role="listbox"
            tabIndex={-1}
            aria-labelledby={`${id}-label`}
            aria-activedescendant={`${id}-opt-${hi}`}
            onKeyDown={onListKey}
            initial={{ opacity: 0, y: reduce ? 0 : -8, scale: reduce ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.98 }}
            transition={{ duration: reduce ? 0 : 0.18, ease: 'easeOut' }}
          >
            {options.map((o, i) => (
              <li key={o.value} id={`${id}-opt-${i}`} data-i={i} role="option" aria-selected={o.value === value} className={`dd__opt ${i === hi ? 'is-hi' : ''}`} onPointerEnter={() => setHi(i)} onClick={() => choose(i)}>
                {o.icon && <img src={o.icon} width={28} height={28} alt="" loading="lazy" />}
                <span>{o.label}</span>
                {o.meta && <span className="dd__meta">{o.meta}</span>}
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
