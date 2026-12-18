import { m } from 'framer-motion';
import { findItem } from '../../data/menu';
import { money } from '../../lib/site';
import { MenuPhoto } from '../Img';

const lead = 'the-headliner';
const stories = ['the-caprese-chronicle', 'the-daily-catch', 'the-italian-edition', 'the-daily-levant'];
const briefs = ['cornacado', 'spicy-avo', 'build-your-own-egg-sandwich', 'brioche-french-toast-sticks'];

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 0.7, ease: [0.2, 0.7, 0.1, 1] } } as const;

export function Kitchen() {
  const l = findItem(lead);
  return (
    <section id="kitchen" className="kitchen" aria-labelledby="kitchen-h">
      <header className="kitchen__mast">
        <p className="kitchen__rule">
          <span>section b</span>
          <span>the kitchen</span>
          <span>$8.00 to $12.00</span>
        </p>
        <h2 id="kitchen-h" className="kitchen__title">
          all the food that's fit to press.
        </h2>
      </header>

      <div className="kitchen__grid">
        <m.article className="story story--lead" {...rise}>
          <MenuPhoto image={l.image!} alt={`${l.name}: buffalo chicken sandwich with pepper jack and greens`} sizes="(max-width: 900px) 92vw, 55vw" className="story__img" />
          <p className="story__kicker">lead story</p>
          <h3 className="story__name">{l.name}</h3>
          <p className="story__desc">{l.desc}</p>
          <p className="story__price">{money(l.price)}</p>
        </m.article>

        <div className="kitchen__col">
          {stories.map((id, n) => {
            const s = findItem(id);
            return (
              <m.article key={id} className="story" {...rise} transition={{ ...rise.transition, delay: n * 0.06 }}>
                <MenuPhoto image={s.image!} alt={s.name} sizes="(max-width: 900px) 40vw, 18vw" className="story__img" />
                <div>
                  <h3 className="story__name">{s.name}</h3>
                  <p className="story__desc">{s.desc}</p>
                  <p className="story__price">{money(s.price)}</p>
                </div>
              </m.article>
            );
          })}
        </div>
      </div>

      <div className="briefs">
        <p className="briefs__label">in brief</p>
        <ul>
          {briefs.map((id) => {
            const b = findItem(id);
            return (
              <li key={id}>
                <MenuPhoto image={b.image!} alt={b.name} sizes="(max-width: 700px) 44vw, 22vw" className="briefs__img" />
                <span className="briefs__name">{b.name}</span>
                <span className="briefs__price">{money(b.price)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
