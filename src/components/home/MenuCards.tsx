import { useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { cardCut, drinks, PICK_EVENT, type Category } from '../../data/drinks';
import { allItems } from '../../data/menu';
import { asset, money } from '../../lib/site';
import { scrollToSection } from '../../lib/scroll';
import { useGoRoute } from '../../lib/nav';
import { useNear } from '../../hooks/useNear';

const filters: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'lattes', label: 'Lattes' },
  { id: 'matcha', label: 'Matcha' },
  { id: 'refreshers', label: 'Refreshers' },
];

export function MenuCards() {
  const [f, setF] = useState<'all' | Category>('all');
  const reduce = useReducedMotion();
  const goRoute = useGoRoute();
  const shown = drinks.filter((d) => f === 'all' || d.category === f);
  const base = import.meta.env.BASE_URL;

  return (
    <section id="drinks" className="mc" aria-labelledby="mc-h">
      <div className="mc__head">
        <h2 id="mc-h" className="mc__title">
          The menu
        </h2>
        <div className="mc__tools">
          <div className="mc__filters" role="group" aria-label="Filter drinks">
            {filters.map((x) => (
              <button key={x.id} type="button" className={`pill ${f === x.id ? 'is-on' : ''}`} aria-pressed={f === x.id} onClick={() => setF(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <a
            className="mc__all"
            href={`${base}menu/`}
            onClick={(e) => {
              e.preventDefault();
              goRoute('/menu/');
            }}
          >
            Full menu, {allItems.length} items
            <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true">
              <path d="M4 10h11m-4.5-5L15 10l-4.5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <m.ul className="mc__grid" layout={!reduce}>
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((d) => (
            <m.li
              key={d.id}
              layout={!reduce}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              transition={{ duration: reduce ? 0 : 0.45, ease: [0.2, 0.7, 0.1, 1] }}
            >
              <button
                type="button"
                className="card"
                style={{ ['--bg' as string]: d.bg, ['--glow' as string]: d.glow, ['--word' as string]: d.wordColor, ['--fg' as string]: d.fg, ['--accent' as string]: d.accent }}
                onClick={() => {
                  window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: d.id }));
                  scrollToSection('top');
                }}
              >
                <span className="card__word" aria-hidden="true">
                  {d.word}
                </span>
                <CardCup id={d.id} />
                <span className="card__info">
                  <span className="card__eyebrow">{d.eyebrow}</span>
                  <span className="card__name">{d.item.name}</span>
                </span>
                <span className="card__price">{money(d.item.price)}</span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </m.ul>
    </section>
  );
}

function CardCup({ id }: { id: string }) {
  const [ref, near] = useNear<HTMLImageElement>('500px');
  return <img ref={ref} className="card__cup" src={near ? asset(cardCut(id)) : undefined} width={720} height={900} alt="" decoding="async" />;
}
