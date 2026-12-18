export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smooth-scroll to a section (or the top) without touching the URL.
 * Sections use scroll-margin-top in CSS so the fixed nav never covers headings.
 */
export function scrollToSection(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: 'start' });
  // Move keyboard focus with the scroll for screen reader and keyboard users.
  const focusTarget = el.querySelector<HTMLElement>('h1, h2') ?? el;
  focusTarget.setAttribute('tabindex', '-1');
  focusTarget.focus({ preventScroll: true });
}
