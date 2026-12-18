import { useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { lineup } from '../../data/lineup';

/** Giant drink words sliding past, alternating filled and outlined. */
export function WordMarquee() {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const row = (hidden: boolean) => (
    <ul className="wm__row" aria-hidden={hidden || undefined}>
      {lineup.map((d, k) => (
        <li key={d.id}>
          <span className={k % 2 ? 'wm__word wm__word--line' : 'wm__word'} style={{ color: d.accent }}>
            {d.word}
          </span>
          <span className="wm__star" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section className={`wm ${paused || reduce ? 'is-paused' : ''}`} aria-label="On the menu today">
      <div className="wm__track">
        {row(false)}
        {row(true)}
      </div>
      <p className="wm__quote">
        the name is a nod to the morning paper.
        <br />
        everything else is made when you order it.
      </p>
      {!reduce && (
        <button className="wm__pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          <span className="sr-only">{paused ? 'play the moving words' : 'pause the moving words'}</span>
          <span aria-hidden="true">{paused ? '▶' : '❚❚'}</span>
        </button>
      )}
    </section>
  );
}
