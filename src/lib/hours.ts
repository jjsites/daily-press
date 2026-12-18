import { biz } from './site';

const TZ = 'America/Detroit';
export const days = biz.hours.map((h) => h.day);

const toMin = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

export const fmtTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'pm' : 'am';
  const hr = h % 12 || 12;
  return m ? `${hr}:${String(m).padStart(2, '0')} ${suffix}` : `${hr} ${suffix}`;
};

export const fmtRange = (d: { open: string; close: string }) => `${fmtTime(d.open)} to ${fmtTime(d.close)}`;

/** Current day index (0 = sunday) and minutes past midnight in Dearborn. */
export function detroitNow(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = days.indexOf(get('weekday').toLowerCase());
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export function dateline(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', { timeZone: TZ, weekday: 'long', month: 'long', day: 'numeric' }).format(date).toLowerCase();
}

export function openStatus(date = new Date()) {
  const { day, minutes } = detroitNow(date);
  const today = biz.hours[day];
  const open = minutes >= toMin(today.open) && minutes < toMin(today.close);
  if (open) return { open, day, label: `open now · until ${fmtTime(today.close)}` };
  if (minutes < toMin(today.open)) return { open, day, label: `closed · opens today at ${fmtTime(today.open)}` };
  const next = biz.hours[(day + 1) % 7];
  return { open, day, label: `closed · opens tomorrow at ${fmtTime(next.open)}` };
}
