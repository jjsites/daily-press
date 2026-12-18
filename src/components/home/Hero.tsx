import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { cut, drinks, PICK_EVENT, plate, thumb } from '../../data/drinks';
import { asset, money } from '../../lib/site';
import { Customizer } from './Customizer';
import { Sheet } from '../Sheet';
import { scrollToSection } from '../../lib/scroll';
import { biz } from '../../lib/site';

const AUTO_MS = 7000;
const EASE = [0.65, 0, 0.35, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');

const srcset = (fn: (id: string, w: 1280 | 1920 | 2560) => string, id: string) =>
  `${asset(fn(id, 1280))} 1280w, ${asset(fn(id, 1920))} 1920w, ${asset(fn(id, 2560))} 2560w`;
// Desktop: the frame covers the hero. Phone: it sits in a band about 56% of the screen tall.
const SIZES = '(max-width: 759px) 100vh, (max-aspect-ratio: 16/9) 178vh, 100vw';
// The backdrop is mostly soft focus, so it can come in a size smaller than the cup layer.
const PLATE_SIZES = '(max-width: 759px) 60vh, (max-aspect-ratio: 16/9) 120vh, 68vw';

export function Hero() {
  const [[i, dir], setState] = useState<[number, number]>([0, 1]);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const [sheet, setSheet] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const d = drinks[i];
  const n = drinks.length;

  const go = useCallback((to: number) => setState(([cur]) => [((to % n) + n) % n, to >= cur ? 1 : -1]), [n]);
  const step = useCallback((by: number) => setState(([cur]) => [(cur + by + n) % n, by > 0 ? 1 : -1]), [n]);
  const takeOver = () => setAuto(false);

  useEffect(() => {
    if (!auto || paused || reduce || sheet) return;
    const t = window.setTimeout(() => step(1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [i, auto, paused, reduce, sheet, step]);

  // The nav sits on top of the hero and takes its colors from the current drink.
  useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--hero-fg', d.fg);
    r.setProperty('--hero-accent', d.accent);
    r.setProperty('--hero-on-accent', d.onAccent);
  }, [d]);

  // Arrow keys while the hero is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [role="listbox"], [role="dialog"]')) return;
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.bottom < 160) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        takeOver();
        step(e.key === 'ArrowRight' ? 1 : -1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  // The menu cards can pick a drink here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const idx = drinks.findIndex((x) => x.id === (e as CustomEvent<string>).detail);
      if (idx >= 0) {
        takeOver();
        go(idx);
      }
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, [go]);

  // Warm the next drink's layers once the page has finished loading.
  useEffect(() => {
    const next = drinks[(i + 1) % n].id;
    const w = window.innerWidth < 760 || window.devicePixelRatio < 1.5 ? 1920 : 2560;
    let t = 0;
    const warm = () => {
      t = window.setTimeout(() => [plate(next, 1280), cut(next, w)].forEach((s) => (new Image().src = asset(s))), i === 0 ? 2500 : 600);
    };
    if (document.readyState === 'complete') warm();
    else window.addEventListener('load', warm, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('load', warm);
    };
  }, [i, n]);

  // Subtle pointer parallax: cup and word drift in opposite directions.
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const cupX = useTransform(sx, [-1, 1], [-14, 14]);
  const wordX = useTransform(sx, [-1, 1], [22, -22]);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return;
    mx.set((e.clientX / window.innerWidth) * 2 - 1);
  };

  const T = reduce ? { duration: 0.25 } : { duration: 1.05, ease: EASE };
  const vars = {
    word: {
      enter: (k: number) => (reduce ? { opacity: 0 } : { x: `${k * 38}%`, opacity: 0, filter: 'blur(18px)' }),
      center: { x: '0%', opacity: 1, filter: 'blur(0px)' },
      exit: (k: number) => (reduce ? { opacity: 0 } : { x: `${k * -38}%`, opacity: 0, filter: 'blur(18px)' }),
    },
    cup: {
      enter: (k: number) => (reduce ? { opacity: 0 } : { x: `${k * 34}%`, rotate: k * 7, opacity: 0, filter: 'blur(14px)' }),
      center: { x: '0%', rotate: 0, opacity: 1, filter: 'blur(0px)' },
      exit: (k: number) => (reduce ? { opacity: 0 } : { x: `${k * -34}%`, rotate: k * -7, opacity: 0, filter: 'blur(14px)' }),
    },
    plate: { enter: { opacity: 0 }, center: { opacity: 1 }, exit: { opacity: 0 } },
  };

  return (
    <m.section
      id="top"
      ref={ref}
      className="hero"
      aria-roledescription="carousel"
      aria-label="Signature drinks"
      initial={false}
      animate={{ backgroundColor: d.bg, color: d.fg }}
      transition={T}
      style={{ ['--bg' as string]: d.bg, ['--fg' as string]: d.fg, ['--accent' as string]: d.accent, ['--on-accent' as string]: d.onAccent }}
      onPointerMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* layered media: plate, giant word, cup */}
      <div className="hero__media">
        <AnimatePresence initial={false} custom={dir}>
          <m.div key={d.id} className="hero__layer" custom={dir}>
            <m.img
              className="hero__plate"
              src={asset(plate(d.id, 1920))}
              srcSet={srcset(plate, d.id)}
              sizes={PLATE_SIZES}
              width={2560}
              height={1440}
              alt=""
              fetchPriority={i === 0 ? 'high' : 'auto'}
              variants={vars.plate}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduce ? { duration: 0.25 } : { duration: 0.9, ease: 'easeInOut' }}
            />
            <m.div className="hero__word-wrap" style={{ x: wordX }} aria-hidden="true">
              <m.span className="hero__word" style={{ color: d.wordColor }} custom={dir} variants={vars.word} initial="enter" animate="center" exit="exit" transition={T}>
                {d.word}
              </m.span>
            </m.div>
            <m.div className="hero__cup-wrap" style={{ x: cupX }}>
              <div className="hero__cup-scale">
              <m.img
                className="hero__cup"
                src={asset(cut(d.id, 1920))}
                srcSet={srcset(cut, d.id)}
                sizes={SIZES}
                width={2560}
                height={1440}
                alt={`${d.item.name} in a Daily Press cup`}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                draggable={false}
                custom={dir}
                variants={vars.cup}
                initial="enter"
                animate="center"
                exit="exit"
                transition={T}
              />
              </div>
            </m.div>
          </m.div>
        </AnimatePresence>
        {/* swipe / drag surface */}
        <m.div
          className="hero__drag"
          aria-hidden="true"
          drag={reduce ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.12}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 60 || Math.abs(info.velocity.x) > 450) {
              takeOver();
              step(info.offset.x < 0 ? 1 : -1);
            }
          }}
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__grid">
        <div className="hero__copy" aria-live="polite">
          <p className="hero__mprice" aria-hidden="true">
            <span>From</span>
            {money(d.item.price)}
          </p>
          <AnimatePresence initial={false} mode="wait">
            <m.div
              key={d.id}
              initial="out"
              animate="in"
              exit="gone"
              variants={{ in: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: reduce ? 0 : 0.25 } } }}
            >
              {[
                <p key="e" className="hero__eyebrow">
                  <span>{pad(i + 1)}</span>
                  <i aria-hidden="true" />
                  <span>{d.eyebrow}</span>
                </p>,
                <h1 key="n" className="hero__name">
                  {d.item.name}
                </h1>,
                <p key="t" className="hero__tagline">
                  {d.tagline}
                </p>,
                <p key="d" className="hero__desc">
                  {d.item.desc}
                </p>,
                <ul key="c" className="hero__chips">
                  {d.chips.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>,
                <p key="p" className="hero__price">
                  <span>From</span>
                  {money(d.item.price)}
                </p>,
              ].map((el, k) => (
                <m.div
                  key={k}
                  variants={{
                    out: reduce ? { opacity: 0 } : { opacity: 0, y: 18 },
                    in: { opacity: 1, y: 0, transition: { duration: reduce ? 0.2 : 0.6, ease: [0.2, 0.7, 0.1, 1] } },
                    gone: { opacity: 0, y: reduce ? 0 : -10, transition: { duration: reduce ? 0.1 : 0.22 } },
                  }}
                >
                  {el}
                </m.div>
              ))}
            </m.div>
          </AnimatePresence>
          <div className="hero__ctas">
            <button type="button" className="hero__btn hero__btn--solid hero__btn--sheet" onClick={() => setSheet(true)}>
              Make it yours
            </button>
            <a className="hero__btn hero__btn--solid hero__btn--order" href={biz.orderUrl}>
              Order ahead
            </a>
            <a
              className="hero__btn hero__btn--ghost"
              href={`${import.meta.env.BASE_URL}#drinks`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('drinks');
              }}
            >
              See all drinks
            </a>
          </div>
        </div>

        <aside className="hero__panel" aria-label={`Customize the ${d.item.name}`}>
          <Customizer key={d.id} drink={d} idPrefix="hp" />
        </aside>
      </div>

      {/* bottom rail */}
      <div className="hero__rail">
        <div className="hero__count" aria-hidden="true">
          <b>{pad(i + 1)}</b>
          <span>/ {pad(n)}</span>
        </div>
        <div className="hero__thumbs" role="group" aria-label="Pick a drink">
          <button type="button" className="hero__arrow" onClick={() => (takeOver(), step(-1))} aria-label="Previous drink">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {drinks.map((x, k) => (
            <button
              key={x.id}
              type="button"
              className={`hero__thumb ${k === i ? 'is-on' : ''}`}
              aria-label={x.item.name}
              aria-pressed={k === i}
              onClick={() => (takeOver(), go(k))}
            >
              <img src={asset(thumb(x.id))} width={88} height={88} alt="" loading="lazy" />
              {k === i && auto && !reduce && (
                <svg className={`hero__ring ${paused || sheet ? 'is-paused' : ''}`} key={`${i}`} viewBox="0 0 52 52" aria-hidden="true" style={{ animationDuration: `${AUTO_MS}ms` }}>
                  <circle cx="26" cy="26" r="24.5" pathLength="100" />
                </svg>
              )}
            </button>
          ))}
          <button type="button" className="hero__arrow" onClick={() => (takeOver(), step(1))} aria-label="Next drink">
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
              <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <p className="hero__hint" aria-hidden="true">
          <i />
          Drag to explore
        </p>
      </div>

      <Sheet open={sheet} onClose={() => setSheet(false)} label={`Customize the ${d.item.name}`} style={{ ['--accent' as string]: d.accent, ['--on-accent' as string]: d.onAccent, ['--bg' as string]: d.bg, ['--fg' as string]: d.fg }}>
        <Customizer key={d.id} drink={d} idPrefix="hs" />
      </Sheet>
    </m.section>
  );
}
