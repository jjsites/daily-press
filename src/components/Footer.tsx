import { asset, biz, site } from '../lib/site';
import { fmtRange } from '../lib/hours';
import { useGoRoute, useGoTo } from '../lib/nav';
import { useOpenStatus } from '../hooks/useOpenStatus';

export function Footer() {
  const goTo = useGoTo();
  const goRoute = useGoRoute();
  const status = useOpenStatus();
  const base = import.meta.env.BASE_URL;
  const link = (fn: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    fn();
  };
  return (
    <footer className="footer">
      <div className="footer__mast">
        <img src={asset('images/brand/logo-badge.webp')} width={96} height={96} alt="" loading="lazy" />
        <p className="footer__word">the daily press.</p>
        <p className="footer__edition">
          west dearborn edition · est. {biz.opened} · <span className={status.open ? 'is-open' : ''}>{status.label}</span>
        </p>
      </div>
      <div className="footer__grid">
        <div>
          <h2 className="footer__h">visit</h2>
          <p>
            {biz.street}
            <br />
            {biz.city}, {biz.region} {biz.postalCode}
          </p>
          <p>
            <a href={biz.mapsUrl} target="_blank" rel="noopener">
              get directions ↗
            </a>
          </p>
        </div>
        <div>
          <h2 className="footer__h">hours</h2>
          <ul className="footer__hours">
            {biz.hours
              .slice(1)
              .concat(biz.hours[0])
              .map((d) => (
                <li key={d.day}>
                  <span>{d.day.slice(0, 3)}</span>
                  <span>{fmtRange(d)}</span>
                </li>
              ))}
          </ul>
        </div>
        <div>
          <h2 className="footer__h">say hi</h2>
          <p>
            <a href={`tel:${biz.phoneE164}`}>{biz.phone}</a>
            <br />
            <a href={`mailto:${biz.email}`}>{biz.email}</a>
            <br />
            <a href={site.social.instagram} target="_blank" rel="noopener">
              {site.social.instagramHandle}
            </a>
          </p>
        </div>
        <div>
          <h2 className="footer__h">pages</h2>
          <ul className="footer__links">
            <li>
              <a href={base} onClick={link(() => goTo('top'))}>
                front page
              </a>
            </li>
            <li>
              <a href={`${base}menu/`} onClick={link(() => goRoute('/menu/'))}>
                full menu
              </a>
            </li>
            <li>
              <a href={biz.orderUrl}>order ahead</a>
            </li>
            <li>
              <a href={biz.cateringUrl}>catering</a>
            </li>
            <li>
              <a href={biz.jobsUrl}>work here</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__base">
        <p>
          © {new Date().getFullYear()} {site.name} · menu photos by saba productions
        </p>
        <p>
          <a className="footer__credit" href={site.credit.url} target="_blank" rel="noopener">
            {site.credit.label}
          </a>
        </p>
      </div>
    </footer>
  );
}
