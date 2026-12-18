// The hero carousel and lineup cards. Prices and descriptions come from src/data/menu.ts.
import { findItem } from './menu';

export type Particle = 'ice' | 'leaf' | 'bean' | 'drop' | 'slice' | 'berry' | 'spark';

export type Drink = {
  id: string;
  word: string;
  eyebrow: string;
  tagline: string;
  chips: string[];
  bg: string;
  bgDeep: string;
  accent: string;
  particles: Particle[];
  pairs: string[];
};

const raw: Drink[] = [
  {
    id: 'strawberry-matcha',
    word: 'matcha',
    eyebrow: 'signature matcha',
    tagline: 'fresh off the press.',
    chips: ['samidori matcha', 'strawberry cold foam', 'iced'],
    bg: '#2C5230',
    bgDeep: '#1D3A21',
    accent: '#F6A9BC',
    particles: ['leaf', 'berry', 'ice', 'leaf', 'ice', 'berry'],
    pairs: ['croissant', 'the-caprese-chronicle', 'strawberry-shortcake-can'],
  },
  {
    id: 'caramel-macchiato',
    word: 'caramel',
    eyebrow: 'signature latte',
    tagline: 'sweet news travels fast.',
    chips: ['espresso', 'caramel', 'velvety milk'],
    bg: '#5A311B',
    bgDeep: '#3E2111',
    accent: '#F2B467',
    particles: ['bean', 'drop', 'ice', 'bean', 'ice', 'bean'],
    pairs: ['chocolate-croissant', 'build-your-own-egg-sandwich', 'tiramisu-cake'],
  },
  {
    id: 'ube-latte',
    word: 'ube',
    eyebrow: 'signature latte',
    tagline: 'the purple one.',
    chips: ['purple yam', 'espresso', 'creamy'],
    bg: '#46307D',
    bgDeep: '#2F1F5A',
    accent: '#D4C2FF',
    particles: ['spark', 'ice', 'berry', 'spark', 'ice', 'berry'],
    pairs: ['pecan-roll', 'the-daily-levant', 'coconut-milk-cake'],
  },
  {
    id: 'mango-dragonfruit',
    word: 'mango',
    eyebrow: 'refresher',
    tagline: 'tropical, iced, no notes.',
    chips: ['mango', 'dragonfruit', 'served cold'],
    bg: '#8A1A50',
    bgDeep: '#621036',
    accent: '#FFC94D',
    particles: ['slice', 'ice', 'drop', 'ice', 'slice', 'spark'],
    pairs: ['spicy-avo', 'muffin-vegan-raspberry', 'mango-fruit-cake'],
  },
  {
    id: 'peach-sunrise',
    word: 'peach',
    eyebrow: 'refresher',
    tagline: 'a sunrise you can sip.',
    chips: ['sun-ripened peach', 'bright', 'served cold'],
    bg: '#C24E1E',
    bgDeep: '#8F3410',
    accent: '#FFD9A0',
    particles: ['slice', 'ice', 'spark', 'ice', 'slice', 'drop'],
    pairs: ['classic-avo', 'raspberry-danish', 'berry-parfait'],
  },
  {
    id: 'mint-lemonade',
    word: 'mint',
    eyebrow: 'refresher',
    tagline: 'blended cold, all day.',
    chips: ['lemonade', 'fresh mint', 'blended with ice'],
    bg: '#1C5E52',
    bgDeep: '#103F37',
    accent: '#D6F36A',
    particles: ['leaf', 'ice', 'slice', 'leaf', 'ice', 'spark'],
    pairs: ['the-daily-catch', 'croissant', 'chocolate-chip-cookie'],
  },
];

export const lineup = raw.map((d) => ({ ...d, item: findItem(d.id), pairItems: d.pairs.map(findItem) }));
export type LineupDrink = (typeof lineup)[number];
export const cutout = (id: string) => `images/cutouts/${id}.webp`;
export const thumb = (id: string) => `images/cutouts/${id}-thumb.webp`;

/** Lets other sections (the lineup cards) switch the hero drink. */
export const PICK_EVENT = 'dp:pick-drink';
