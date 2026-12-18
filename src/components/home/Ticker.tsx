import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { findItem } from '../../data/menu';
import { money } from '../../lib/site';

const ids = ['espresso', 'cortado', 'spanish-latte', 'salted-date-latte', 'ube-matcha', 'cold-brew', 'the-headliner', 'mango-dragonfruit', 'banana-bread-latte', 'the-caprese-chronicle', 'strawberry-matcha', 'pistachio-cheesecake'];
const moves = ['▲', '▲', '▲', '●', '▲', '▼', '▲', '●', '▲', '▲', '▲', '●'];

/** Stock-ticker style price strip. Pausable, and static when reduced motion is on. */
export function Ticker() {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const items = ids.map(findItem);
  const row = (hidden: boolean) => (
    <ul className="ticker__row" aria-hidden={hidden || undefined}>
      {items.map((it, n) => (
        <li key={it.id}>
          <span className="ticker__name">{it.name}</span>
          <span className="ticker__price">{money(it.price)}</span>
          <span className="ticker__move" aria-hidden="true">
            {moves[n]}
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={`ticker ${paused || reduce ? 'is-paused' : ''}`} aria-label="Today's prices">
      <div className="ticker__track">
        {row(false)}
        {row(true)}
      </div>
      {!reduce && (
        <button className="ticker__pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          <span className="sr-only">{paused ? 'play the price ticker' : 'pause the price ticker'}</span>
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        </button>
      )}
    </section>
  );
}
