import { m } from 'framer-motion';
import { findItem } from '../../data/menu';
import { money } from '../../lib/site';
import { MenuPhoto } from '../Img';

const features = ['the-headliner', 'the-caprese-chronicle', 'the-daily-catch', 'the-italian-edition'];
const more = ['cornacado', 'the-daily-levant', 'spicy-avo', 'classic-avo', 'build-your-own-egg-sandwich', 'brioche-french-toast-sticks'];

const rise = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8% 0px' },
} as const;

export function Kitchen() {
  return (
    <section id="kitchen" className="kt" aria-labelledby="kt-h">
      <div className="sec-head">
        <h2 id="kt-h" className="sec-title">
          From the kitchen
        </h2>
        <p className="sec-lede">The sandwiches are named like headlines, because the cafe is named after the morning paper. All of it is made to order.</p>
      </div>

      <ul className="kt__grid">
        {features.map((id, k) => {
          const it = findItem(id);
          return (
            <m.li key={id} className="food" {...rise} transition={{ duration: 0.7, delay: k * 0.06, ease: [0.2, 0.7, 0.1, 1] }}>
              <div className="food__img">
                <MenuPhoto defer image={it.image!} alt={it.name} sizes="(max-width: 640px) 90vw, (max-width: 1100px) 45vw, 24vw" />
              </div>
              <div className="food__body">
                <h3 className="food__name">{it.name}</h3>
                <p className="food__desc">{it.desc}</p>
                <p className="food__price">{money(it.price)}</p>
              </div>
            </m.li>
          );
        })}
      </ul>

      <div className="kt__more">
        <p className="kt__more-label">Also on the board</p>
        <ul className="kt__list">
          {more.map((id) => {
            const it = findItem(id);
            return (
              <li key={id}>
                <span className="kt__list-name">{it.name}</span>
                <span className="kt__list-desc">{it.desc}</span>
                <span className="kt__list-price">{money(it.price)}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
