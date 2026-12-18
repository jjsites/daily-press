// Hydrates the pre-rendered page. Loaded by main.tsx once the first paint is done.
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Routes are pre-rendered at build time; the 404 fallback page is not.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
