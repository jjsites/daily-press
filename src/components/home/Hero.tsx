import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { cutout, lineup, PICK_EVENT, thumb } from '../../data/lineup';
import { asset, biz, money } from '../../lib/site';
import { useOpenStatus } from '../../hooks/useOpenStatus';
import { ParticleShape, particleSlots } from './Particles';

const AUTO_MS = 6500;
const ease = [0.7, 0, 0.2, 1] as const;
const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Drink carousel hero: full-bleed color per drink, a giant word behind a floating cup,
 * flying ingredients, flavor thumbnails, drag or swipe to explore.
 */
export function Hero() {
  const [[i, dir], setState] = useState<[number, number]>([0, 1]);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const status = useOpenStatus();
  const ref = useRef<HTMLElement>(null);
  const d = lineup[i];
  const n = lineup.length;

  const go = useCallback(
    (to: number, direction?: number) => {
      setState(([cur]) => {
        const next = ((to % n) + n) % n;
        if (next === cur) return [cur, 1];
        return [next, direction ?? (next > cur ? 1 : -1)];
      });
    },
    [n],
  );
  const step = useCallback((by: number) => setState(([cur]) => [(cur + by + n) % n, by]), [n]);
  const stop = () => setAuto(false);

  // Auto-advance like a reel until someone takes over.
  useEffect(() => {
    if (!auto || paused || reduce) return;
    const t = window.setTimeout(() => step(1), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [i, auto, paused, reduce, step]);

  // Arrow keys while the hero is on screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest('input, textarea, [role="listbox"], .mnav')) return;
      const r = ref.current?.getBoundingClientRect();
      if (!r || r.bottom < 120) return;
      if (e.key === 'ArrowRight') {
        stop();
        step(1);
      } else if (e.key === 'ArrowLeft') {
        stop();
        step(-1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step]);

  // Lineup cards further down can pick a drink here.
  useEffect(() => {
    const onPick = (e: Event) => {
      const idx = lineup.findIndex((x) => x.id === (e as CustomEvent<string>).detail);
      if (idx >= 0) {
        stop();
        go(idx);
      }
    };
    window.addEventListener(PICK_EVENT, onPick);
    return () => window.removeEventListener(PICK_EVENT, onPick);
  }, [go]);

  // Warm the other cutouts once the page settles.
  useEffect(() => {
    const t = window.setTimeout(() => lineup.slice(1).forEach((x) => (new Image().src = asset(cutout(x.id)))), 1500);
    return () => window.clearTimeout(t);
  }, []);

  // Pointer parallax.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 16 });
  const sy = useSpring(my, { stiffness: 90, damping: 16 });
  const cupX = useTransform(sx, [-1, 1], [-16, 16]);
  const cupY = useTransform(sy, [-1, 1], [-10, 10]);
  const cupR = useTransform(sx, [-1, 1], [-3, 3]);
  const farX = useTransform(sx, [-1, 1], [36, -36]);
  const farY = useTransform(sy, [-1, 1], [24, -24]);
  const wordX = useTransform(sx, [-1, 1], [-24, 24]);
  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const slide = (k: number) => (reduce ? 0 : k * dir);
  const T = { duration: reduce ? 0.2 : 0.9, ease };

  return (
    <m.section
      id="top"
      ref={ref}
      className="dh"
      aria-roledescription="carousel"
      aria-label="Drinks at The Daily Press"
      animate={{ backgroundColor: d.bg }}
      transition={T}
      style={{ ['--accent' as string]: d.accent, ['--deep' as string]: d.bgDeep }}
      onPointerMove={onMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="dh__vignette" aria-hidden="true" />

      {/* giant word */}
      <m.div className="dh__word" aria-hidden="true" style={{ x: wordX }}>
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <m.span
            key={d.word}
            initial={{ x: `${slide(-30)}%`, opacity: 0, filter: reduce ? 'none' : 'blur(12px)' }}
            animate={{ x: '0%', opacity: 1, filter: 'blur(0px)' }}
            exit={{ x: `${slide(30)}%`, opacity: 0, filter: reduce ? 'none' : 'blur(12px)' }}
            transition={T}
          >
            {d.word}
          </m.span>
        </AnimatePresence>
      </m.div>

      <div className="dh__grid">
        {/* left: copy */}
        <div className="dh__copy" aria-live="polite">
          <AnimatePresence initial={false} mode="wait">
            <m.div key={d.id} initial={{ opacity: 0, y: reduce ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduce ? 0 : -14 }} transition={{ duration: reduce ? 0.15 : 0.45, ease }}>
              <p className="dh__eyebrow">
                <span>{pad(i + 1)}</span>
                <i aria-hidden="true" />
                <span>{d.eyebrow}</span>
              </p>
              <h1 className="dh__name">{d.item.name}</h1>
              <p className="dh__tagline">{d.tagline}</p>
              <p className="dh__desc">{d.item.desc}</p>
              <ul className="dh__chips">
                {d.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="dh__price">
                <span>from</span> {money(d.item.price)}
              </p>
            </m.div>
          </AnimatePresence>
          <div className="dh__ctas">
            <a className="btn btn--accent btn--lg" href={biz.orderUrl}>
              order ahead <span aria-hidden="true" className="btn__arrow">→</span>
            </a>
            <span className={`dh__status ${status.open ? 'is-open' : ''} ${status.label ? '' : 'is-pending'}`}>
              <i aria-hidden="true" />
              {status.label}
            </span>
          </div>
        </div>

        {/* center: cup + particles, draggable */}
        <m.div
          className="dh__stage"
          drag={reduce ? false : 'x'}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 500) {
              stop();
              step(info.offset.x < 0 ? 1 : -1);
            }
          }}
        >
          <m.div className="dh__glow" aria-hidden="true" animate={{ backgroundColor: d.accent }} transition={T} />
          <m.div className="dh__far" style={{ x: farX, y: farY }} aria-hidden="true">
            <AnimatePresence initial={false} custom={dir}>
              {d.particles.map((p, k) => {
                const s = particleSlots[k];
                return (
                  <m.span
                    key={`${d.id}-${k}`}
                    className={`dh__particle dh__particle--${k}`}
                    style={{ left: `${50 + s.x}%`, top: `${50 + s.y}%`, width: s.s, height: s.s, marginLeft: -s.s / 2, marginTop: -s.s / 2 }}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, x: 260 * dir, y: 40, rotate: s.r - 90 * dir, scale: 0.4 }}
                    animate={{ opacity: 1, x: 0, y: 0, rotate: s.r, scale: 1 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, x: -260 * dir, y: -40, rotate: s.r + 90 * dir, scale: 0.4 }}
                    transition={{ duration: reduce ? 0.2 : 0.95, delay: reduce ? 0 : s.d, ease }}
                  >
                    <span className="dh__bob" style={{ animationDelay: `${k * -0.7}s` }}>
                      <ParticleShape kind={p} accent={d.accent} />
                    </span>
                  </m.span>
                );
              })}
            </AnimatePresence>
          </m.div>
          <m.div className="dh__cup" style={{ x: cupX, y: cupY, rotate: cupR }}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <m.img
                key={d.id}
                src={asset(cutout(d.id))}
                width={d.id === 'peach-sunrise' || d.id === 'mint-lemonade' || d.id === 'mango-dragonfruit' ? 330 : 432}
                height={640}
                alt={`${d.item.name} in a Daily Press cup`}
                draggable={false}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: 380 * dir, rotate: 14 * dir, scale: 0.86, filter: 'blur(10px)' }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1, filter: 'blur(0px)' }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: -380 * dir, rotate: -14 * dir, scale: 0.86, filter: 'blur(10px)' }}
                transition={T}
              />
            </AnimatePresence>
          </m.div>
          <div className="dh__shadow" aria-hidden="true" />
        </m.div>

        {/* right: pair it with */}
        <aside className="dh__panel" aria-label={`Pairs well with the ${d.item.name}`}>
          <p className="dh__panel-h">pair it with</p>
          <AnimatePresence initial={false} mode="wait">
            <m.ul key={d.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}>
              {d.pairItems.map((p) => (
                <li key={p.id}>
                  <span>{p.name}</span>
                  <span>{money(p.price)}</span>
                </li>
              ))}
            </m.ul>
          </AnimatePresence>
          <div className="dh__panel-foot">
            <span>ready in about 15 min</span>
            <a href={biz.orderUrl} className="dh__panel-btn">
              add to order
            </a>
          </div>
        </aside>
      </div>

      {/* bottom: thumbnails + counter */}
      <div className="dh__rail">
        <button className="dh__arrow" onClick={() => (stop(), step(-1))}>
          <span className="sr-only">previous drink</span>
          <span aria-hidden="true">←</span>
        </button>
        <div className="dh__thumbs" role="group" aria-label="Pick a drink">
          {lineup.map((x, k) => (
            <button
              key={x.id}
              className={`dh__thumb ${k === i ? 'is-on' : ''}`}
              aria-pressed={k === i}
              aria-label={x.item.name}
              onClick={() => {
                stop();
                go(k);
              }}
              style={{ ['--tbg' as string]: x.bg }}
            >
              <img src={asset(thumb(x.id))} width={48} height={72} alt="" loading="lazy" />
              {k === i && auto && !reduce && <span key={`${i}-${paused}`} className={`dh__timer ${paused ? 'is-paused' : ''}`} style={{ animationDuration: `${AUTO_MS}ms` }} />}
            </button>
          ))}
        </div>
        <button className="dh__arrow" onClick={() => (stop(), step(1))}>
          <span className="sr-only">next drink</span>
          <span aria-hidden="true">→</span>
        </button>
        <p className="dh__count" aria-hidden="true">
          <b>{pad(i + 1)}</b> / {pad(n)}
          <span>drag to explore</span>
        </p>
      </div>
    </m.section>
  );
}
