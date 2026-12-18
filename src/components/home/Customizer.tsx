import { useMemo, useState } from 'react';
import { drinkOptions, type Group } from '../../data/options';
import type { Drink } from '../../data/drinks';
import { biz, money } from '../../lib/site';

type Picks = Record<string, string[]>;

const short = (group: string, label: string) => {
  if (group === 'milk') return label.replace(/ Milk$/, '');
  if (group === 'ice') return label.replace(/ Ice$/, '').replace(/^No$/, 'None');
  if (group === 'sweet') return label.replace(/ Sweet$/, '').replace('No Sweetener', 'None');
  if (group === 'extras') return label.replace('Extra Matcha 1g', 'Extra matcha').replace('Extra Cold Foam', 'Extra foam').replace('Extra Shot', 'Extra shot');
  return label;
};

const defaults = (groups: Group[]): Picks =>
  Object.fromEntries(
    groups.map((g) => {
      if (g.key === 'temp') return [g.key, [g.options.find((o) => o.label === 'Iced')?.id ?? g.options[0].id]];
      if (g.mode === 'one') return [g.key, [g.options[0].id]];
      return [g.key, []];
    }),
  );

/**
 * "Make it yours", built from the cafe's real modifier groups and prices.
 * The order button hands off to their order page, where checkout happens.
 */
export function Customizer({ drink, idPrefix }: { drink: Drink; idPrefix: string }) {
  const groups = drinkOptions[drink.id] ?? [];
  const [picks, setPicks] = useState<Picks>(() => defaults(groups));
  const [qty, setQty] = useState(1);

  const each = useMemo(() => {
    let cents = Math.round(drink.item.price * 100);
    for (const g of groups) for (const id of picks[g.key] ?? []) cents += g.options.find((o) => o.id === id)?.cents ?? 0;
    return cents;
  }, [drink, groups, picks]);

  const toggle = (g: Group, id: string) =>
    setPicks((p) => {
      const cur = p[g.key] ?? [];
      if (g.mode === 'one') return { ...p, [g.key]: [id] };
      return { ...p, [g.key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] };
    });

  return (
    <div className="mk">
      <div className="mk__head">
        <p className="mk__title">Make it yours</p>
        <p className="mk__drink">{drink.item.name}</p>
      </div>

      {groups.map((g) => (
        <div className="mk__group" key={g.key} role="group" aria-labelledby={`${idPrefix}-${g.key}`}>
          <p className="mk__label" id={`${idPrefix}-${g.key}`}>
            {g.key === 'extras' && drink.category === 'refreshers' ? 'Boosters' : g.label}
          </p>
          <div className="mk__opts">
            {g.options.map((o) => {
              const on = (picks[g.key] ?? []).includes(o.id);
              return (
                <button key={o.id} type="button" className={`mk__opt ${on ? 'is-on' : ''}`} aria-pressed={on} onClick={() => toggle(g, o.id)}>
                  {short(g.key, o.label)}
                  {o.cents > 0 && <span className="mk__add">+{money(o.cents / 100)}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="mk__foot">
        <div className="mk__qty" role="group" aria-label="Quantity">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="One less" disabled={qty === 1}>
            −
          </button>
          <span aria-live="polite">{qty}</span>
          <button type="button" onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label="One more">
            +
          </button>
        </div>
        <a className="mk__cta" href={biz.orderUrl}>
          Order <span aria-hidden="true">·</span> {money((each * qty) / 100)}
        </a>
      </div>
      <p className="mk__note">You finish checkout on the Daily Press order page.</p>
    </div>
  );
}
