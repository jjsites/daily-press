import { m, useReducedMotion } from 'framer-motion';
import { menu } from '../../data/menu';
import { asset, biz, money } from '../../lib/site';
import { Img } from '../Img';

const rise = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-10% 0px' }, transition: { duration: 0.7, ease: [0.2, 0.7, 0.1, 1] } } as const;

export function Matcha() {
  const matchas = menu.find((c) => c.id === 'signature-matchas')!.items;
  return (
    <section className="matcha" aria-labelledby="matcha-h">
      <m.div className="matcha__art" {...rise}>
        <Img src="images/brand/hero-matcha-splash.webp" small={['images/brand/hero-matcha-splash-640.webp', 640]} sizes="(max-width: 900px) 90vw, 45vw" width={1200} height={1200} alt="Iced matcha in a Daily Press cup with a green splash" />
      </m.div>
      <div className="matcha__copy">
        <p className="kicker">section c · the green pages</p>
        <h2 id="matcha-h" className="display">
          samidori matcha, nine ways.
        </h2>
        <p className="section-head__lede">
          every matcha starts with premium samidori. then it gets the house treatment: caramelized banana, salted date, madagascar vanilla bean, ube, cookie butter.
        </p>
        <ul className="matcha__list">
          {matchas.map((m) => (
            <li key={m.id}>
              <span>{m.name.replace(' Matcha', '')}</span>
              <span className="dots" aria-hidden="true" />
              <span>{money(m.price)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function BreakingNews() {
  const reduce = useReducedMotion();
  return (
    <section className="news" aria-labelledby="news-h">
      <div className="news__inner">
        <m.div className="news__stamp" aria-hidden="true" initial={{ scale: reduce ? 1 : 1.6, rotate: -14, opacity: 0 }} whileInView={{ scale: 1, rotate: -8, opacity: 1 }} viewport={{ once: true, margin: '-20% 0px' }} transition={{ type: reduce ? 'tween' : 'spring', stiffness: 260, damping: 14, duration: reduce ? 0 : undefined }}>
          breaking news!!
        </m.div>
        <div className="news__copy">
          <p className="kicker">posted dec 15 · pinned</p>
          <h2 id="news-h" className="display display--md">
            curbside pickup starts monday, december 21.
          </h2>
          <p>
            order ahead, pull up on w village dr behind our back entrance, tap "i'm here" and we bring your order out to the car. your daily press favorites without leaving your seat.
          </p>
        </div>
        <m.div className="news__art" {...rise}>
          <Img src="images/brand/breaking-news-pastry-box.webp" width={800} height={800} sizes="(max-width: 900px) 80vw, 32vw" alt="Open Daily Press pastry box with croissants, a pain au chocolat and a cinnamon roll, the lid says breaking news" />
        </m.div>
      </div>
    </section>
  );
}

export function Winter() {
  const drinks = menu.find((c) => c.id === 'winter-edition')!.items;
  const flavors = Array.from(new Set(drinks.map((d) => d.name.replace(/ (Latte|Matcha)$/, ''))));
  return (
    <section className="winter" aria-labelledby="winter-h">
      <div className="winter__head">
        <p className="kicker">limited run · while it's cold out</p>
        <h2 id="winter-h" className="display">
          the winter edition.
        </h2>
        <p className="section-head__lede">four seasonal flavors. pick each one as a latte or a matcha, {money(drinks[0].price)} either way.</p>
      </div>
      <ol className="winter__list">
        {flavors.map((name, n) => (
          <m.li key={name} {...rise} transition={{ ...rise.transition, delay: n * 0.07 }}>
            <span className="winter__n">0{n + 1}</span>
            <span className="winter__name">{name}</span>
            <span className="winter__how">latte or matcha</span>
          </m.li>
        ))}
      </ol>
    </section>
  );
}

export function OrderAhead() {
  return (
    <section id="order" className="order" aria-labelledby="order-h">
      <m.div className="order__art" {...rise}>
        <Img src="images/brand/order-ahead-drink-carrier.webp" width={800} height={800} sizes="(max-width: 900px) 90vw, 42vw" alt="A Daily Press carrier holding an iced latte, an iced matcha, a hot coffee and a strawberry drink" />
      </m.div>
      <div className="order__copy">
        <p className="kicker">skip the line</p>
        <h2 id="order-h" className="display">
          order ahead.
        </h2>
        <p className="section-head__lede">most orders are ready in about 15 minutes. pay by card or apple pay.</p>
        <ol className="order__steps">
          <li>
            <span className="order__n">1</span>
            <div>
              <h3>order on the website</h3>
              <p>or in the daily press app, once it lands in the app store and google play.</p>
            </div>
          </li>
          <li>
            <span className="order__n">2</span>
            <div>
              <h3>pickup at the counter</h3>
              <p>it's ready when you walk in. pick a later time if you're planning ahead.</p>
            </div>
          </li>
          <li>
            <span className="order__n">3</span>
            <div>
              <h3>or curbside, from dec 21</h3>
              <p>pull up on w village dr, tap "i'm here", and we bring it out.</p>
            </div>
          </li>
        </ol>
        <div className="btn-row">
          <a className="btn btn--ink btn--lg" href={biz.orderUrl}>
            start your order <span aria-hidden="true" className="btn__arrow">→</span>
          </a>
          <a className="btn btn--line btn--lg" href={`tel:${biz.phoneE164}`}>
            or call {biz.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

const tiers = [
  { pts: 25, label: 'just for signing up' },
  { pts: 50, label: '$3 off' },
  { pts: 100, label: 'a free drink' },
  { pts: 150, label: 'free drink + pastry' },
];

export function PressPass() {
  const reduce = useReducedMotion();
  return (
    <section id="press-pass" className="pass" aria-labelledby="pass-h">
      <div className="pass__copy">
        <p className="kicker">rewards</p>
        <h2 id="pass-h" className="display">
          your press pass.
        </h2>
        <p className="section-head__lede">make an account on the website or in the app and you start with 25 press points. every dollar earns one more, online or at the counter. on your birthday, a drink is on us.</p>
        <ol className="pass__tiers">
          {tiers.map((t, n) => (
            <m.li key={t.pts} initial={{ opacity: 0, x: reduce ? 0 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: n * 0.1, duration: reduce ? 0 : 0.5 }}>
              <span className="pass__pts">{t.pts}</span>
              <span className="pass__unit">pts</span>
              <span className="pass__reward">{t.label}</span>
            </m.li>
          ))}
        </ol>
      </div>

      <m.div className="badge" initial={{ rotate: reduce ? -4 : -18, y: reduce ? 0 : -80, opacity: 0 }} whileInView={{ rotate: -4, y: 0, opacity: 1 }} viewport={{ once: true, margin: '-15% 0px' }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 90, damping: 11 }} aria-hidden="true">
        <span className="badge__clip" />
        <div className="badge__top">
          <img src={asset('images/brand/logo-badge.webp')} width={56} height={56} alt="" loading="lazy" />
          <span>the daily press.</span>
        </div>
        <p className="badge__press">press</p>
        <p className="badge__name">your name here</p>
        <div className="badge__meter">
          <span>points</span>
          <span className="badge__bar">
            <m.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.62 }} viewport={{ once: true }} transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : 0.5, ease: [0.2, 0.7, 0.1, 1] }} />
          </span>
          <span>93 / 150</span>
        </div>
        <div className="badge__code" />
      </m.div>
    </section>
  );
}
