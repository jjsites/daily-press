import { useEffect, useState } from 'react';

/**
 * Tracks which section crosses a thin band just above the middle of the viewport.
 * Returns "top" while the hero is in view. Keeps the last section while the band
 * sits in a gap between sections, so the highlight never flickers.
 */
export function useActiveSection(ids: string[], enabled = true) {
  const [active, setActive] = useState('top');
  const key = ids.join('|');

  useEffect(() => {
    if (!enabled) return;
    const visible = new Map<string, boolean>();
    const update = () => {
      const current = ids.find((id) => visible.get(id));
      setActive((prev) => current ?? (window.scrollY < window.innerHeight * 0.4 ? 'top' : prev));
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        update();
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.4) setActive('top');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);

  return active;
}
