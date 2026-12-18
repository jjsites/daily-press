import { asset, biz, site } from '../lib/site';
import { fmtRange } from '../lib/hours';
import { useGoRoute, useGoTo } from '../lib/nav';

export function Footer() {
  const goTo = useGoTo();
  const goRoute = useGoRoute();
  const base = import.meta.env.BASE_URL;
  const link = (fn: () => void) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    fn();
  };
  const weekdays = biz.hours[1];
  const weekend = biz.hours[6];
  return (
    <footer className="ft">
      <div className="ft__top">
        <div className="ft__brand">
          <img src={asset('images/brand/logo-badge-144.webp')} width={64} height={64} alt="" loading="lazy" />
          <p>
            A cafe on Michigan Ave in West Dearborn. Coffee, matcha, refreshers and sandwiches, made to order.
          </p>
        </div>
        <div className="ft__cols">
          <div>
            <h2>Visit</h2>
            <p>
              {biz.street}
              <br />
              {biz.city}, {biz.region} {biz.postalCode}
            </p>
            <p>
              <a href={biz.mapsUrl} target="_blank" rel="noopener">
                Get directions
              </a>
            </p>
          </div>
          <div>
            <h2>Hours</h2>
            <p>
              Mon to Fri, {fmtRange(weekdays)}
              <br />
              Sat and Sun, {fmtRange(weekend)}
            </p>
          </div>
          <div>
            <h2>Contact</h2>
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
            <h2>Pages</h2>
            <ul>
              <li>
                <a href={base} onClick={link(() => goTo('top'))}>
                  Home
                </a>
              </li>
              <li>
                <a href={`${base}menu/`} onClick={link(() => goRoute('/menu/'))}>
                  Full menu
                </a>
              </li>
              <li>
                <a href={biz.orderUrl}>Order ahead</a>
              </li>
              <li>
                <a href={biz.cateringUrl}>Catering</a>
              </li>
              <li>
                <a href={biz.jobsUrl}>Work here</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="ft__word" aria-hidden="true" data-text="The Daily Press" />
      <div className="ft__base">
        <p>
          © {new Date().getFullYear()} {site.name}. Menu photos by Saba Productions.
        </p>
        <a className="ft__credit" href={site.credit.url} target="_blank" rel="noopener">
          {site.credit.label}
        </a>
      </div>
    </footer>
  );
}
