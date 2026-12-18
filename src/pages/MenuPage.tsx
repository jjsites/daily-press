import { useEffect, useMemo, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { menu, type MenuItem } from '../data/menu';
import { asset, biz, money } from '../lib/site';
import { MenuPhoto } from '../components/Img';
import { Dropdown } from '../components/Dropdown';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../lib/scroll';

const total = menu.reduce((n, c) => n + c.items.length, 0);
const sectionId = (id: string) => `m-${id}`;

export default function MenuPage() {
  const ids = useMemo(() => menu.map((c) => sectionId(c.id)), []);
  const active = useActiveSection(ids);
  const current = active === 'top' ? ids[0] : active;
  const chips = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [query, setQuery] = useState('');

  // Keep the active chip in view inside the horizontal chip rail.
  useEffect(() => {
    const el = chips.current?.querySelector<HTMLElement>(`[data-id="${current}"]`);
    const rail = chips.current;
    if (el && rail) rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
  }, [current, reduce]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () => menu.map((c) => ({ ...c, items: q ? c.items.filter((i) => `${i.name} ${i.desc ?? ''}`.toLowerCase().includes(q)) : c.items })).filter((c) => c.items.length),
    [q],
  );

  const options = menu.map((c) => ({ value: sectionId(c.id), label: c.name.toLowerCase(), meta: String(c.items.length), icon: asset(c.sticker) }));
  const base = import.meta.env.BASE_URL;

  return (
    <div className="menu-page">
      <header className="menu-hero">
        <p className="kicker">the full menu · {total} items</p>
        <h1 className="display display--xl">the menu.</h1>
        <p className="section-head__lede">everything is made when you order it. most orders are ready in about 15 minutes.</p>
        <a className="btn btn--ink btn--lg" href={biz.orderUrl}>
          order ahead <span aria-hidden="true" className="btn__arrow">→</span>
        </a>
      </header>

      <div className="menu-bar">
        <div className="menu-bar__inner">
          <Dropdown className="menu-bar__dd" label="Jump to a menu section" options={options} value={current} onChange={(v) => scrollToSection(v)} />
          <div className="menu-bar__chips" ref={chips}>
            {menu.map((c) => {
              const id = sectionId(c.id);
              return (
                <a
                  key={c.id}
                  data-id={id}
                  href={`${base}menu/#${id}`}
                  className={`chip ${current === id ? 'is-active' : ''}`}
                  aria-current={current === id ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                >
                  {current === id && <m.span layoutId="chip-pill" className="chip__pill" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="chip__label">{c.name.toLowerCase()}</span>
                </a>
              );
            })}
          </div>
          <label className="menu-search">
            <span className="sr-only">search the menu</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input type="search" placeholder="search the menu" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      {filtered.length === 0 && <p className="menu-empty">nothing on the menu matches "{query}". try "latte", "matcha" or "cake".</p>}

      {filtered.map((c) => {
        const withPhotos = c.items.filter((i) => i.image);
        const rest = c.items.filter((i) => !i.image);
        return (
          <section key={c.id} id={sectionId(c.id)} className="menu-sec" aria-labelledby={`${sectionId(c.id)}-h`}>
            <header className="menu-sec__head">
              <img src={asset(c.sticker)} width={64} height={64} alt="" loading="lazy" className="menu-sec__sticker" />
              <h2 id={`${sectionId(c.id)}-h`}>{c.name.toLowerCase()}</h2>
              <span className="menu-sec__count">{c.items.length} items</span>
            </header>
            {withPhotos.length > 0 && (
              <ul className="menu-grid">
                {withPhotos.map((i, n) => (
                  <Card key={i.id} item={i} priority={!q && c.id === menu[0].id && n < 2} />
                ))}
              </ul>
            )}
            {rest.length > 0 && (
              <ul className="menu-list">
                {rest.map((i) => (
                  <li key={i.id}>
                    <div>
                      <span className="menu-list__name">{i.name}</span>
                      {i.desc && <span className="menu-list__desc">{i.desc}</span>}
                    </div>
                    <span className="dots" aria-hidden="true" />
                    <span className="menu-list__price">{money(i.price)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <aside className="menu-cta">
        <h2 className="display display--md">hungry yet?</h2>
        <p>order ahead for pickup at the counter, or call {biz.phone}.</p>
        <a className="btn btn--butter btn--lg" href={biz.orderUrl}>
          start your order <span aria-hidden="true" className="btn__arrow">→</span>
        </a>
      </aside>
    </div>
  );
}

function Card({ item, priority }: { item: MenuItem; priority?: boolean }) {
  return (
    <li className={`card ${item.soldOut ? 'is-out' : ''}`}>
      <div className="card__img">
        <MenuPhoto priority={priority} image={item.image!} alt={item.name} sizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 30vw" />
        <div className="card__tags">
          {item.cold && <span className="tag tag--ice">iced</span>}
          {item.soldOut && <span className="tag tag--out">sold out for now</span>}
        </div>
      </div>
      <div className="card__body">
        <h3>{item.name}</h3>
        <span className="card__price">{money(item.price)}</span>
        {item.desc && <p>{item.desc}</p>}
      </div>
    </li>
  );
}
