import { useEffect, useRef, useState } from 'react';

/**
 * Overlay scrollbar. The native one is hidden in CSS so it never takes layout width,
 * which means no horizontal shift between scrollable and non-scrollable pages.
 * Draggable with a mouse, display-only on touch, honors prefers-reduced-motion via CSS.
 */
export function OverlayScrollbar() {
  const thumb = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(true);
  const drag = useRef<{ startY: number; startScroll: number } | null>(null);
  const idle = useRef<number | undefined>(undefined);
  const hover = useRef(false);

  useEffect(() => {
    const el = thumb.current!;
    const measure = () => {
      const vh = window.innerHeight;
      const sh = document.documentElement.scrollHeight;
      if (sh <= vh + 1) {
        setHidden(true);
        return;
      }
      setHidden(false);
      const h = Math.max(40, (vh * vh) / sh);
      const top = (window.scrollY / (sh - vh)) * (vh - h - 8) + 4;
      el.style.height = `${h}px`;
      el.style.transform = `translateY(${top}px)`;
    };
    const wake = () => {
      setVisible(true);
      window.clearTimeout(idle.current);
      idle.current = window.setTimeout(() => {
        if (!drag.current && !hover.current) setVisible(false);
      }, 1100);
    };
    const onScroll = () => {
      measure();
      wake();
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      ro.disconnect();
      window.clearTimeout(idle.current);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startScroll: window.scrollY };
    document.documentElement.classList.add('is-dragging-scrollbar');
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const vh = window.innerHeight;
    const sh = document.documentElement.scrollHeight;
    const h = thumb.current!.offsetHeight;
    const ratio = (sh - vh) / (vh - h - 8);
    window.scrollTo({ top: drag.current.startScroll + (e.clientY - drag.current.startY) * ratio, behavior: 'auto' });
  };
  const onPointerUp = () => {
    drag.current = null;
    document.documentElement.classList.remove('is-dragging-scrollbar');
  };

  return (
    <div
      className={`oscroll ${visible ? 'is-visible' : ''} ${hidden ? 'is-hidden' : ''}`}
      aria-hidden="true"
      onPointerEnter={() => {
        hover.current = true;
        setVisible(true);
      }}
      onPointerLeave={() => {
        hover.current = false;
        setVisible(false);
      }}
    >
      <div ref={thumb} className="oscroll__thumb" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} />
    </div>
  );
}
