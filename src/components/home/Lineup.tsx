import { m } from 'framer-motion';
import { cutout, lineup, PICK_EVENT } from '../../data/lineup';
import { asset, money } from '../../lib/site';
import { scrollToSection } from '../../lib/scroll';

/** Color cards, one per drink, with the giant word inside. Picking one sends it to the hero. */
export function Lineup() {
  return (
    <section id="lineup" className="lu" aria-labelledby="lu-h">
      <header className="lu__head">
        <h2 id="lu-h" className="lu__title">
          the lineup.
        </h2>
        <p className="section-head__lede">six of the drinks people come back for. tap one to see it up top.</p>
      </header>
      <ul className="lu__grid">
        {lineup.map((d, k) => (
          <m.li key={d.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 0.7, delay: (k % 3) * 0.08, ease: [0.2, 0.7, 0.1, 1] }}>
            <button
              className="lu__card"
              style={{ ['--bg' as string]: d.bg, ['--accent' as string]: d.accent }}
              onClick={() => {
                window.dispatchEvent(new CustomEvent(PICK_EVENT, { detail: d.id }));
                scrollToSection('top');
              }}
            >
              <span className="lu__word" aria-hidden="true">
                {d.word}
              </span>
              <img src={asset(cutout(d.id))} width={432} height={640} alt="" loading="lazy" className="lu__cup" />
              <span className="lu__meta">
                <span className="lu__eyebrow">{d.eyebrow}</span>
                <span className="lu__name">{d.item.name}</span>
              </span>
              <span className="lu__price">{money(d.item.price)}</span>
            </button>
          </m.li>
        ))}
      </ul>
    </section>
  );
}
