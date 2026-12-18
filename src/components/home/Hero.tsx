import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { asset, biz } from '../../lib/site';
import { dateline } from '../../lib/hours';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import { useGoRoute } from '../../lib/nav';

const flavors = [
  {
    id: 'latte',
    chip: 'iced latte',
    word: 'latte',
    bg: '#FBE49B',
    ink: '#3A2418',
    img: 'images/brand/hero-iced-latte-splash',
    alt: 'An iced latte in a Daily Press cup with espresso splashing around it',
    note: 'the daily press latte',
    detail: 'house madagascar vanilla bean syrup · $7.75',
  },
  {
    id: 'matcha',
    chip: 'matcha',
    word: 'matcha',
    bg: '#EAF0D8',
    ink: '#2F3D1E',
    img: 'images/brand/hero-matcha-splash',
    alt: 'An iced matcha in a Daily Press cup wrapped in a green matcha splash',
    note: 'classic matcha',
    detail: 'premium samidori, lightly sweetened · $8.00',
  },
  {
    id: 'strawberry',
    chip: 'strawberry',
    word: 'berry',
    bg: '#F2BDBE',
    ink: '#4A1F25',
    img: 'images/brand/hero-strawberry-splash',
    alt: 'A pink strawberry drink in a Daily Press cup with fresh strawberries flying around it',
    note: 'strawberry matcha',
    detail: 'in-house strawberry, strawberry cold foam · $8.00',
  },
];

const ROTATE_MS = 5200;

export function Hero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const status = useOpenStatus();
  const goRoute = useGoRoute();
  const f = flavors[i];
  const ref = useRef<HTMLElement>(null);

  // Auto-rotate like a flavor reel, stops for good once someone picks a flavor.
  useEffect(() => {
    if (!auto || paused || reduce) return;
    const t = window.setTimeout(() => setI((n) => (n + 1) % flavors.length), ROTATE_MS);
    return () => window.clearTimeout(t);
  }, [i, auto, paused, reduce]);

  // Warm the other splash images once the page is idle.
  useEffect(() => {
    const id = window.setTimeout(() => {
      flavors.slice(1).forEach((fl) => {
        const im = new Image();
        im.src = asset(`${fl.img}${window.innerWidth < 900 ? '-640' : ''}.webp`);
      });
    }, 1800);
    return () => window.clearTimeout(id);
  }, []);

  // Pointer parallax on the cup.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  const rot = useTransform(sx, [-1, 1], [-4, 4]);
  const tx = useTransform(sx, [-1, 1], [-18, 18]);
  const ty = useTransform(sy, [-1, 1], [-14, 14]);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  // Scroll-out: the cup lifts and the word drifts as the hero leaves.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const cupY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const wordX = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-18%']);

  const pick = (n: number) => {
    setAuto(false);
    setI(n);
  };
  const base = import.meta.env.BASE_URL;

  return (
    <m.section
      id="top"
      ref={ref}
      className="hero"
      animate={{ backgroundColor: f.bg, color: f.ink }}
      transition={{ duration: reduce ? 0 : 0.9, ease: [0.4, 0, 0.2, 1] }}
      onPointerMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="hero__doodles" aria-hidden="true" />

      <m.div className="hero__word" aria-hidden="true" style={{ x: wordX }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <m.span key={f.word} initial={{ y: '60%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '-60%', opacity: 0 }} transition={{ duration: reduce ? 0 : 0.8, ease: [0.7, 0, 0.2, 1] }}>
            {f.word}
          </m.span>
        </AnimatePresence>
      </m.div>

      <div className="hero__strip">
        <span>{dateline()}</span>
        <span className="hide-sm">vol. 1 · west dearborn edition</span>
        <span className={`hero__status ${status.open ? 'is-open' : ''}`}>
          <i aria-hidden="true" />
          {status.label}
        </span>
      </div>

      <div className="hero__grid">
        <div className="hero__copy">
          <m.p className="kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            22001 michigan ave · west dearborn
          </m.p>
          <h1 className="hero__title">
            {['your cafe', 'on michigan.'].map((line, n) => (
              <span className="line" key={line}>
                <span className="line__in" style={{ animationDelay: `${0.05 + n * 0.12}s` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <m.p className="hero__lede" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}>
            signature lattes, samidori matcha and sandwiches with headline names. made when you order, ready in about 15 minutes.
          </m.p>
          <m.div className="btn-row" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }}>
            <a className="btn btn--ink btn--lg" href={biz.orderUrl}>
              order ahead
              <span aria-hidden="true" className="btn__arrow">→</span>
            </a>
            <a
              className="btn btn--line btn--lg"
              href={`${base}menu/`}
              onClick={(e) => {
                e.preventDefault();
                goRoute('/menu/');
              }}
            >
              see the menu
            </a>
          </m.div>

          <div className="flavors" role="group" aria-label="Pick a flavor">
            {flavors.map((fl, n) => (
              <button key={fl.id} type="button" className={`flavor ${n === i ? 'is-on' : ''}`} aria-pressed={n === i} onClick={() => pick(n)}>
                <span className={`flavor__dot flavor__dot--${fl.id}`} aria-hidden="true" />
                {fl.chip}
                {n === i && auto && !reduce && <span key={`${i}-${paused}`} className={`flavor__timer ${paused ? 'is-paused' : ''}`} style={{ animationDuration: `${ROTATE_MS}ms` }} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>

        <m.div className="hero__stage" style={{ y: cupY }}>
          <m.div className="hero__cup" style={{ x: tx, y: ty, rotate: rot }}>
            <AnimatePresence initial={false} mode="popLayout">
              <m.img
                key={f.id}
                src={asset(`${f.img}.webp`)}
                srcSet={`${asset(`${f.img}-640.webp`)} 640w, ${asset(`${f.img}.webp`)} 1200w`}
                sizes="(max-width: 900px) 80vw, 560px"
                width={1200}
                height={1200}
                alt={f.alt}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding="async"
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.82, rotate: -8, y: 40 }}
                animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.08, rotate: 6, y: -30 }}
                transition={{ duration: reduce ? 0.2 : 0.85, ease: [0.2, 0.7, 0.1, 1] }}
              />
            </AnimatePresence>
          </m.div>
          <AnimatePresence mode="wait" initial={false}>
            <m.div key={f.id} className="hero__tag" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: reduce ? 0 : 0.35 }} aria-live="polite">
              <span className="hero__tag-name">{f.note}</span>
              <span className="hero__tag-detail">{f.detail}</span>
            </m.div>
          </AnimatePresence>
        </m.div>
      </div>
    </m.section>
  );
}
