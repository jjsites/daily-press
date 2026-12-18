import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig } from 'framer-motion';

const loadFeatures = () => import('./lib/motion-features').then((r) => r.default);
import { Nav } from './components/Nav';
import { Footer } from './components/Footer';
import { OverlayScrollbar } from './components/OverlayScrollbar';
import Home from './pages/Home';
import { site } from './lib/site';

import MenuPage from './pages/MenuPage';
import NotFound from './pages/NotFound';

function useRouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
    const route = site.routes.find((r) => r.path === path);
    document.title = route?.title ?? `Page not found · ${site.name}`;
    const desc = route?.description ?? site.description;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    if (!(history.state && history.state.usr && history.state.usr.scrollTo)) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
}

export default function App() {
  useRouteMeta();
  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
                  <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
              </main>
      <Footer />
      <OverlayScrollbar />
    </MotionConfig>
    </LazyMotion>
  );
}
