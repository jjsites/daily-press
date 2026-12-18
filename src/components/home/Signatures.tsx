import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { findItem } from '../../data/menu';
import { asset, money } from '../../lib/site';
import { MenuPhoto } from '../Img';

const picks = ['the-daily-press-latte', 'salted-date-latte', 'banana-bread-latte', 'tiramisu-latte', 'ube-latte', 'cookie-butter-latte'];
const tints = ['#FCE79A', '#F3D9B8', '#F7E3A6', '#EAD7C3', '#E2D3F0', '#F2D2A4'];

/** Pinned photo on the left swaps as each signature scrolls past on the right. */
export function Signatures() {
  const items = picks.map(findItem);
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const it = items[active];

  return (
    <section id="signatures" className="sig" aria-labelledby="sig-h">
      <header className="section-head">
        <p className="kicker">section a · signature lattes · $7.75 each</p>
        <h2 id="sig-h" className="display">
          today's headlines.
        </h2>
        <p className="section-head__lede">
          eleven house lattes, a lot of them built on syrups we make in-house. hot or iced, made when you order.
        </p>
      </header>

      <div className="sig__layout">
        <div className="sig__pin" aria-hidden="true">
          <m.div className="sig__disc" animate={{ backgroundColor: tints[active] }} transition={{ duration: reduce ? 0 : 0.6 }}>
          <AnimatePresence mode="popLayout" initial={false}>
            <m.img
              key={it.id}
              className="sig__photo"
              src={asset(it.image!)}
              width={828}
              height={620}
              alt=""
              loading="lazy"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 60, rotate: -6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -60, rotate: 6 }}
              transition={{ duration: reduce ? 0.15 : 0.6, ease: [0.2, 0.7, 0.1, 1] }}
            />
          </AnimatePresence>
          </m.div>
          <div className="sig__counter">
            <span>no. {String(active + 1).padStart(2, '0')}</span>
            <span className="sig__bar">
              <m.span animate={{ scaleX: (active + 1) / items.length }} transition={{ duration: reduce ? 0 : 0.5 }} />
            </span>
            <span>{String(items.length).padStart(2, '0')}</span>
          </div>
        </div>

        <ol className="sig__list">
          {items.map((item, n) => (
            <li key={item.id} ref={(el) => { refs.current[n] = el; }} data-i={n} className={`sig__item ${n === active ? 'is-active' : ''}`}>
              <MenuPhoto image={item.image!} alt={item.name} sizes="90vw" className="sig__inline-photo" />
              <span className="sig__num">no. {String(n + 1).padStart(2, '0')}</span>
              <h3 className="sig__name">{item.name}</h3>
              <p className="sig__desc">{item.desc}</p>
              <p className="sig__price">{money(item.price)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
