import { m } from 'framer-motion';
import { biz, site } from '../../lib/site';
import { fmtRange } from '../../lib/hours';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import { Img } from '../Img';

export function Visit() {
  const status = useOpenStatus();
  const week = biz.hours.slice(1).concat(biz.hours[0]);
  return (
    <section id="visit" className="visit" aria-labelledby="visit-h">
      <div className="visit__copy">
        <p className="kicker">find us</p>
        <h2 id="visit-h" className="display">
          come by.
        </h2>
        <p className={`visit__status ${status.open ? 'is-open' : ''} ${status.label ? '' : 'is-pending'}`}>
          <i aria-hidden="true" /> {status.label}
        </p>
        <address className="visit__addr">
          {biz.street}
          <br />
          {biz.neighborhood}, {biz.region} {biz.postalCode}
        </address>
        <div className="btn-row">
          <a className="btn btn--ink" href={biz.mapsUrl} target="_blank" rel="noopener">
            google maps ↗
          </a>
          <a className="btn btn--line" href={biz.appleMapsUrl} target="_blank" rel="noopener">
            apple maps ↗
          </a>
        </div>
        <dl className="visit__contact">
          <div>
            <dt>call</dt>
            <dd>
              <a href={`tel:${biz.phoneE164}`}>{biz.phone}</a>
            </dd>
          </div>
          <div>
            <dt>write</dt>
            <dd>
              <a href={`mailto:${biz.email}`}>{biz.email}</a>
            </dd>
          </div>
          <div>
            <dt>follow</dt>
            <dd>
              <a href={site.social.instagram} target="_blank" rel="noopener">
                {site.social.instagramHandle}
              </a>
            </dd>
          </div>
          <div>
            <dt>events</dt>
            <dd>
              <a href={biz.cateringUrl}>ask about catering</a>
            </dd>
          </div>
        </dl>
      </div>

      <div className="visit__hours">
        <h3>hours</h3>
        <table>
          <tbody>
            {week.map((d) => {
              const today = status.day >= 0 && biz.hours[status.day].day === d.day;
              return (
                <tr key={d.day} className={today ? 'is-today' : ''} aria-current={today ? 'date' : undefined}>
                  <th scope="row">
                    {d.day}
                    {today && <span className="visit__today">today</span>}
                  </th>
                  <td>{fmtRange(d)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="visit__note">late on weekends, open till 11 pm saturday and sunday.</p>
      </div>

      <m.div className="visit__art" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
        <Img src="images/brand/pastry-coffee-stack.webp" width={800} height={999} sizes="(max-width: 900px) 60vw, 22vw" alt="A croissant balanced on three stacked Daily Press cups" />
      </m.div>
    </section>
  );
}
