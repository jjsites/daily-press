import { asset } from '../lib/site';
import { useGoRoute } from '../lib/nav';

export default function NotFound() {
  const goRoute = useGoRoute();
  const base = import.meta.env.BASE_URL;
  return (
    <section className="notfound">
      <img src={asset('images/brand/breaking-news-pastry-box.webp')} width={800} height={800} alt="A Daily Press pastry box with croissants and a cinnamon roll, the lid reads breaking news" />
      <div>
        <p className="kicker">error 404 · stop the presses</p>
        <h1>this page didn't make today's edition.</h1>
        <p className="lede">the link might be old, or the page moved. the croissants are still here though.</p>
        <div className="btn-row">
          <a className="btn btn--ink btn--lg" href={base} onClick={(e) => { e.preventDefault(); goRoute('/'); }}>
            back to the front page
          </a>
          <a className="btn btn--line btn--lg" href={`${base}menu/`} onClick={(e) => { e.preventDefault(); goRoute('/menu/'); }}>
            see the menu
          </a>
        </div>
      </div>
    </section>
  );
}
