import { useEffect, useMemo, useRef, useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { menu, allItems, type MenuItem } from '../data/menu';
import { biz, money } from '../lib/site';
import { MenuPhoto } from '../components/Img';
import { Dropdown } from '../components/Dropdown';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToSection } from '../lib/scroll';

const sectionId = (id: string) => `m-${id}`;

export default function MenuPage() {
  const ids = useMemo(() => menu.map((c) => sectionId(c.id)), []);
  const active = useActiveSection(ids);
  const current = active === 'top' ? ids[0] : active;
  const chips = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [query, setQuery] = useState('');

  // Keep the active chip in view inside the chip rail.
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
  const options = menu.map((c) => ({ value: sectionId(c.id), label: c.name, meta: String(c.items.length) }));
  const base = import.meta.env.BASE_URL;

  return (
    <div className="mp">
      <header className="mp__hero">
        <p className="eyebrow">{allItems.length} items, made to order</p>
        <h1 className="mp__title">The menu</h1>
        <div className="mp__intro">
          <p>Coffee, signature lattes, samidori matcha, refreshers, sandwiches and a full dessert case. Most orders are ready in about 15 minutes.</p>
          <a className="btn btn--dark" href={biz.orderUrl}>
            Order ahead
          </a>
        </div>
      </header>

      <div className="mp__bar">
        <div className="mp__bar-inner">
          <Dropdown className="mp__dd" label="Jump to a menu section" options={options} value={current} onChange={(v) => scrollToSection(v)} />
          <div className="mp__chips" ref={chips}>
            {menu.map((c) => {
              const id = sectionId(c.id);
              const on = current === id;
              return (
                <a
                  key={c.id}
                  data-id={id}
                  href={`${base}menu/#${id}`}
                  className={`pill ${on ? 'is-on' : ''}`}
                  aria-current={on ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(id);
                  }}
                >
                  {on && <m.span layoutId="chip-bg" className="pill__bg" transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 36 }} />}
                  <span className="pill__label">{c.name}</span>
                </a>
              );
            })}
          </div>
          <label className="mp__search">
            <span className="sr-only">Search the menu</span>
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      {filtered.length === 0 && <p className="mp__empty">Nothing matches "{query}". Try latte, matcha or cake.</p>}

      {filtered.map((c, ci) => {
        const withPhotos = c.items.filter((i) => i.image);
        const rest = c.items.filter((i) => !i.image);
        return (
          <section key={c.id} id={sectionId(c.id)} className="mp__sec" aria-labelledby={`${sectionId(c.id)}-h`}>
            <header className="mp__sec-head">
              <h2 id={`${sectionId(c.id)}-h`}>{c.name}</h2>
              <span>{c.items.length} items</span>
            </header>
            {withPhotos.length > 0 && (
              <ul className="mp__grid">
                {withPhotos.map((i, n) => (
                  <Card key={i.id} item={i} priority={!q && ci === 0 && n < 2} />
                ))}
              </ul>
            )}
            {rest.length > 0 && (
              <ul className="mp__list">
                {rest.map((i) => (
                  <li key={i.id}>
                    <div>
                      <span className="mp__list-name">{i.name}</span>
                      {i.desc && <span className="mp__list-desc">{i.desc}</span>}
                    </div>
                    <span className="mp__list-price">{money(i.price)}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}

      <aside className="mp__cta">
        <h2>Hungry yet?</h2>
        <p>Order ahead for pickup at the counter, or call {biz.phone}.</p>
        <a className="btn btn--accent" href={biz.orderUrl}>
          Start an order
        </a>
      </aside>
    </div>
  );
}

function Card({ item, priority }: { item: MenuItem; priority?: boolean }) {
  return (
    <li className={`mi ${item.soldOut ? 'is-out' : ''}`}>
      <div className="mi__img">
        <MenuPhoto priority={priority} image={item.image!} alt={item.name} sizes="(max-width: 640px) 92vw, (max-width: 1100px) 45vw, 30vw" />
        {(item.cold || item.soldOut) && (
          <div className="mi__tags">
            {item.cold && <span className="tag">Iced</span>}
            {item.soldOut && <span className="tag tag--dark">Sold out for now</span>}
          </div>
        )}
      </div>
      <div className="mi__body">
        <h3>{item.name}</h3>
        <span className="mi__price">{money(item.price)}</span>
        {item.desc && <p>{item.desc}</p>}
      </div>
    </li>
  );
}
