import { m } from 'framer-motion';
import { biz, site } from '../../lib/site';
import { fmtRange } from '../../lib/hours';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import { Img } from '../Img';

export function Visit() {
  const status = useOpenStatus();
  const week = biz.hours.slice(1).concat(biz.hours[0]);
  return (
    <section id="visit" className="vs" aria-labelledby="vs-h">
      <m.div className="vs__photo" initial={{ opacity: 0, scale: 1.03 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, margin: '-8% 0px' }} transition={{ duration: 1, ease: [0.2, 0.7, 0.1, 1] }}>
        <Img defer src="images/brand/latte-lineup.jpg" width={1200} height={630} sizes="(max-width: 1100px) 92vw, 1280px" alt="Five Daily Press lattes and matchas lined up on the counter" />
      </m.div>

      <div className="vs__grid">
        <div className="vs__info">
          <h2 id="vs-h" className="sec-title">
            Come by
          </h2>
          <address className="vs__addr">
            {biz.street}
            <br />
            {biz.neighborhood}, {biz.region} {biz.postalCode}
          </address>
          <p className={`vs__status ${status.open ? 'is-open' : ''} ${status.label ? '' : 'is-pending'}`}>
            <i aria-hidden="true" />
            {status.label || 'Hours below'}
          </p>
          <div className="vs__actions">
            <a className="btn btn--dark" href={biz.mapsUrl} target="_blank" rel="noopener">
              Directions
            </a>
            <a className="btn btn--line" href={biz.appleMapsUrl} target="_blank" rel="noopener">
              Apple Maps
            </a>
          </div>
          <dl className="vs__contact">
            <div>
              <dt>Call</dt>
              <dd>
                <a href={`tel:${biz.phoneE164}`}>{biz.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${biz.email}`}>{biz.email}</a>
              </dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href={site.social.instagram} target="_blank" rel="noopener">
                  {site.social.instagramHandle}
                </a>
              </dd>
            </div>
            <div>
              <dt>Events</dt>
              <dd>
                <a href={biz.cateringUrl}>Ask about catering</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="vs__hours">
          <h3>Hours</h3>
          <table>
            <tbody>
              {week.map((d) => {
                const today = status.day >= 0 && biz.hours[status.day].day === d.day;
                return (
                  <tr key={d.day} className={today ? 'is-today' : ''} aria-current={today ? 'date' : undefined}>
                    <th scope="row">
                      {d.day[0].toUpperCase() + d.day.slice(1)}
                      {today && <span className="vs__today">Today</span>}
                    </th>
                    <td>{fmtRange(d)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
