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
  const [overHero, setOverHero] = useState(onHome);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const status = useOpenStatus();
  const reduce = useReducedMotion();

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 8);
      const hero = document.getElementById('top');
      setOverHero(!!hero && onHome && hero.getBoundingClientRect().bottom > (window.innerWidth < 760 ? 64 : 76) + 8);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, [onHome, pathname]);

  useEffect(() => setOpen(false), [pathname]);

  const base = import.meta.env.BASE_URL;
  const click = (fn: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    setOpen(false);
    fn();
  };
  const links = [
    ...homeSections.map((s) => ({ key: s.id, label: s.label, href: `${base}#${s.id}`, current: onHome && active === s.id, go: () => goTo(s.id) })),
    { key: 'menu', label: 'Full menu', href: `${base}menu/`, current: onMenu, go: () => goRoute('/menu/') },
  ];
  const mode = overHero ? 'nav--hero' : 'nav--solid';

  return (
    <header className={`nav ${mode} ${scrolled && overHero ? 'nav--lifted' : ''}`}>
      <div className="nav__inner">
        <a href={base} className="nav__logo" onClick={click(() => goTo('top'))} aria-label="The Daily Press, back to the top">
          <img src={asset('images/brand/logo-badge-144.webp')} width={36} height={36} alt="" />
          <span>The Daily Press</span>
        </a>

        <nav aria-label="Main" className="nav__links">
          <ul>
            {links.map((l) => (
              <li key={l.key}>
                <a href={l.href} onClick={click(l.go)} aria-current={l.current ? (l.key === 'menu' ? 'page' : 'true') : undefined}>
                  {l.label}
                  {l.current && <m.span layoutId="nav-underline" className="nav__underline" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }} />}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__end">
          <a className="nav__order" href={biz.orderUrl}>
            Order ahead
          </a>
          <button className="nav__burger" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <span className="sr-only">Open menu</span>
            <span aria-hidden="true" className="nav__burger-lines" />
          </button>
        </div>
      </div>

      <MobileMenu open={open} onClose={() => setOpen(false)} links={links} statusLabel={status.label} />
    </header>
  );
}

type Link = { key: string; label: string; href: string; current: boolean; go: () => void };

function MobileMenu({ open, onClose, links, statusLabel }: { open: boolean; onClose: () => void; links: Link[]; statusLabel: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const last = document.activeElement as HTMLElement | null;
    document.documentElement.classList.add('scroll-locked');
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button, a')?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
      if (e.key === 'Tab' && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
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

  const k = reduce ? 0 : 1;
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 * k }}
        >
          <div className="mnav__top">
            <span className="mnav__status">{statusLabel}</span>
            <button className="mnav__close" onClick={onClose}>
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <ul className="mnav__list">
            {links.map((l, i) => (
              <m.li key={l.key} initial={{ opacity: 0, y: 28 * k }} animate={{ opacity: 1, y: 0 }} transition={{ delay: (0.06 + i * 0.05) * k, duration: 0.45 * k, ease: [0.2, 0.7, 0.1, 1] }}>
                <a
                  href={l.href}
                  aria-current={l.current ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onClose();
                    window.setTimeout(l.go, reduce ? 0 : 140);
                  }}
                >
                  {l.label}
                </a>
              </m.li>
            ))}
          </ul>
          <div className="mnav__foot">
            <a className="btn btn--accent" href={biz.orderUrl}>
              Order ahead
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
