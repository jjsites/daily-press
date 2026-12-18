// Pre-renders each route to static HTML at build time (see scripts/postbuild.mjs).
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export function render(path: string) {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';
  const location = `${basename === '/' ? '' : basename}${path}`;
  return renderToString(
    <StrictMode>
      <StaticRouter location={location} basename={basename}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
