import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { asset, biz } from '../lib/site';
import { homeSections, isHome, isMenu, useGoRoute, useGoTo } from '../lib/nav';
import { useActiveSection } from '../hooks/useActiveSection';
import { useOpenStatus } from '../hooks/useOpenStatus';

export function Nav() {
  const { pathname } = useLocation();
  const onHome = isHome(pathname);
  const onMenu = isMenu(pathname);
  const goTo = useGoTo();
  const goRoute = useGoRoute();
  const active = useActiveSection(homeSections.map((s) => s.id), onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const status = useOpenStatus();
  const reduce = useReducedMotion();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const base = import.meta.env.BASE_URL;
  const click = (fn: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setOpen(false);
    fn();
  };

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${onHome && !scrolled && !open ? 'nav--light' : ''}`}>
      <div className="nav__inner">
        <a href={base} className="nav__logo" onClick={click(() => goTo('top'))} aria-label="The Daily Press, back to the top">
          <img src={asset('images/brand/logo-badge.webp')} width={44} height={44} alt="" />
          <span className="nav__wordmark">the daily press.</span>
        </a>

        <nav aria-label="Main" className="nav__links">
          <ul>
            {homeSections.map((s) => {
              const isActive = onHome && active === s.id;
              return (
                <li key={s.id}>
                  <a href={`${base}#${s.id}`} onClick={click(() => goTo(s.id))} aria-current={isActive ? 'true' : undefined} className={isActive ? 'is-active' : ''}>
                    {isActive && <m.span layoutId="nav-pill" className="nav__pill" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} />}
                    <span className="nav__label">{s.label}</span>
                  </a>
                </li>
              );
            })}
            <li>
              <a href={`${base}menu/`} onClick={click(() => goRoute('/menu/'))} aria-current={onMenu ? 'page' : undefined} className={onMenu ? 'is-active' : ''}>
                {onMenu && <m.span layoutId="nav-pill" className="nav__pill" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="nav__label">full menu</span>
              </a>
            </li>
          </ul>
        </nav>

        <div className="nav__end">
          <span className={`status-dot ${status.open ? 'is-open' : ''} ${status.label ? '' : 'is-pending'}`} title={status.label} aria-hidden="true" />
          <a className="btn btn--ink nav__cta" href={biz.orderUrl}>
            order ahead
          </a>
          <button className="nav__burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <span className="sr-only">open menu</span>
            <span aria-hidden="true" className="burger-lines" />
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} items={[...homeSections.map((s) => ({ ...s, onSelect: () => goTo(s.id), href: `${base}#${s.id}`, current: onHome && active === s.id })), { id: 'menu', label: 'full menu', onSelect: () => goRoute('/menu/'), href: `${base}menu/`, current: onMenu }]} statusLabel={status.label} />
    </header>
  );
}

type Item = { id: string; label: string; href: string; onSelect: () => void; current: boolean };

function MobileMenu({ open, onClose, items, statusLabel }: { open: boolean; onClose: () => void; items: Item[]; statusLabel: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    document.documentElement.classList.add('scroll-locked');
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button, a')?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('scroll-locked');
      lastFocus.current?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const d = reduce ? 0 : 1;

  return (
    <AnimatePresence>
      {open && (
        <m.div
          id="mobile-menu"
          ref={panel}
          className="mnav"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ clipPath: reduce ? 'circle(150% at 100% 0%)' : 'circle(0% at calc(100% - 40px) 36px)' }}
          animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
          exit={{ clipPath: reduce ? 'circle(150% at 100% 0%)' : 'circle(0% at calc(100% - 40px) 36px)', opacity: reduce ? 0 : 1 }}
          transition={{ duration: 0.55 * d, ease: [0.7, 0, 0.2, 1] }}
        >
          <div className="mnav__top">
            <span className="mnav__kicker">{statusLabel}</span>
            <button className="mnav__close" onClick={onClose}>
              <span className="sr-only">close menu</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <ul className="mnav__list">
            {items.map((it, i) => (
              <m.li key={it.id} initial={{ opacity: 0, y: 24 * d }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (0.12 + i * 0.05) * d, duration: 0.4 * d }}>
                <a
                  href={it.href}
                  aria-current={it.current ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    window.setTimeout(it.onSelect, reduce ? 0 : 120);
                  }}
                >
                  {it.label}
                </a>
              </m.li>
            ))}
          </ul>
          <div className="mnav__foot">
            <a className="btn btn--butter btn--lg" href={biz.orderUrl}>
              order ahead
            </a>
            <a className="mnav__phone" href={`tel:${biz.phoneE164}`}>
              {biz.phone}
            </a>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
