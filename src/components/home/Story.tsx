import { useState } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { drinks } from '../../data/drinks';
import { allItems } from '../../data/menu';
import { biz } from '../../lib/site';

/** Dark interlude: giant drink words sliding past, then the cafe's story in one line. */
export function Story() {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const row = (hidden: boolean) => (
    <ul className="st__row" aria-hidden={hidden || undefined}>
      {drinks.map((d, k) => (
        <li key={d.id}>
          <span className={`st__word ${k % 2 ? 'st__word--line' : ''}`} style={{ color: d.id === 'banana-bread-latte' ? '#F6D86B' : d.accent }}>
            {d.word}
          </span>
          <svg className="st__star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 1c.6 6.4 4.6 10.4 11 11-6.4.6-10.4 4.6-11 11-.6-6.4-4.6-10.4-11-11 6.4-.6 10.4-4.6 11-11Z" />
          </svg>
        </li>
      ))}
    </ul>
  );

  const facts = [
    { big: biz.opened, small: 'Opened on Michigan Ave' },
    { big: '15 min', small: 'Most orders, start to finish' },
    { big: String(allItems.length), small: 'Things on the menu' },
  ];

  return (
    <section id="story" className={`st ${paused || reduce ? 'is-paused' : ''}`} aria-labelledby="st-h">
      <div className="st__marquee">
        <div className="st__track">
          {row(false)}
          {row(true)}
        </div>
        {!reduce && (
          <button type="button" className="st__pause" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            <span className="sr-only">{paused ? 'Play the moving words' : 'Pause the moving words'}</span>
            <svg viewBox="0 0 20 20" width="12" height="12" aria-hidden="true">
              {paused ? <path d="M6 4l10 6-10 6z" fill="currentColor" /> : <path d="M6 4h3v12H6zM11 4h3v12h-3z" fill="currentColor" />}
            </svg>
          </button>
        )}
      </div>

      <div className="st__body">
        <h2 id="st-h" className="st__label">
          Our story
        </h2>
        <m.p className="st__quote" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.1, 1] }}>
          A cafe named after the morning paper, on Michigan Ave in West Dearborn. Every drink and every sandwich is made the minute you order it.
        </m.p>
        <dl className="st__facts">
          {facts.map((f) => (
            <div key={f.small}>
              <dt>{f.small}</dt>
              <dd>{f.big}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
