import { useGoRoute } from '../lib/nav';

export default function NotFound() {
  const goRoute = useGoRoute();
  const base = import.meta.env.BASE_URL;
  return (
    <section className="nf">
      <p className="nf__code" aria-hidden="true">
        404
      </p>
      <h1 className="nf__title">This page didn't make today's edition.</h1>
      <p className="nf__text">The link might be old, or the page moved. The drinks are still where you left them.</p>
      <div className="nf__actions">
        <a
          className="btn btn--dark"
          href={base}
          onClick={(e) => {
            e.preventDefault();
            goRoute('/');
          }}
        >
          Back to the front page
        </a>
        <a
          className="btn btn--line"
          href={`${base}menu/`}
          onClick={(e) => {
            e.preventDefault();
            goRoute('/menu/');
          }}
        >
          See the menu
        </a>
      </div>
    </section>
  );
}
