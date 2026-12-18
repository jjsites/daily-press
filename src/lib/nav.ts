import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { scrollToSection } from './scroll';

export const homeSections = [
  { id: 'lineup', label: 'lineup' },
  { id: 'signatures', label: 'signatures' },
  { id: 'kitchen', label: 'kitchen' },
  { id: 'order', label: 'pickup' },
  { id: 'press-pass', label: 'press pass' },
  { id: 'visit', label: 'visit' },
];

export const isHome = (pathname: string) => pathname === '/' || pathname === '';
export const isMenu = (pathname: string) => pathname.replace(/\/$/, '') === '/menu';

/** Go to a home section (or "top") from anywhere, keeping the URL free of #fragments. */
export function useGoTo() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (id: string) => {
      if (isHome(pathname)) scrollToSection(id);
      else navigate('/', { state: { scrollTo: id } });
    },
    [navigate, pathname],
  );
}

/** Go to a route; if already there, smooth-scroll to its top instead of doing nothing. */
export function useGoRoute() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  return useCallback(
    (to: string) => {
      const here = to === '/' ? isHome(pathname) : pathname.replace(/\/$/, '') === to.replace(/\/$/, '');
      if (here) scrollToSection('top');
      else navigate(to);
    },
    [navigate, pathname],
  );
}
