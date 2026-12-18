import { m } from 'framer-motion';
import { biz } from '../../lib/site';

const tiers = [
  { pts: '50', reward: '$3 off' },
  { pts: '100', reward: 'A free drink' },
  { pts: '150', reward: 'A free drink and a pastry' },
];

const rise = { initial: { opacity: 0, y: 32 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-8% 0px' } } as const;

export function OrderRewards() {
  return (
    <section id="rewards" className="or" aria-label="Ordering and rewards">
      <m.article className="or__card or__card--order" {...rise} transition={{ duration: 0.8, ease: [0.2, 0.7, 0.1, 1] }}>
        <p className="or__label">Order ahead</p>
        <h2 className="or__title">Ready in about 15 minutes.</h2>
        <dl className="or__rows">
          <div>
            <dt>Pickup</dt>
            <dd>Order on the website and it's waiting at the counter. Pick a later time if you're planning ahead.</dd>
          </div>
          <div>
            <dt>Curbside</dt>
            <dd>Starts Monday, December 21. Order in the app, pull up on W Village Dr behind the back entrance, tap "I'm here" and it comes out to your car.</dd>
          </div>
        </dl>
        <div className="or__actions">
          <a className="btn btn--light" href={biz.orderUrl}>
            Start an order
          </a>
          <a className="or__link" href={`tel:${biz.phoneE164}`}>
            or call {biz.phone}
          </a>
        </div>
      </m.article>

      <m.article className="or__card or__card--pass" {...rise} transition={{ duration: 0.8, delay: 0.08, ease: [0.2, 0.7, 0.1, 1] }}>
        <p className="or__label">The press pass</p>
        <h2 className="or__title">25 points the day you sign up.</h2>
        <p className="or__text">Every dollar earns a point, online or at the counter. On your birthday, a drink is on the house.</p>
        <ol className="or__tiers">
          {tiers.map((t) => (
            <li key={t.pts}>
              <span className="or__pts">{t.pts}</span>
              <span className="or__unit">points</span>
              <span className="or__reward">{t.reward}</span>
            </li>
          ))}
        </ol>
        <div className="or__actions">
          <a className="btn btn--dark" href={biz.accountUrl}>
            Make an account
          </a>
        </div>
      </m.article>
    </section>
  );
}
