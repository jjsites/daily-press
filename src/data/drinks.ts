// The six drinks in the hero carousel and the menu cards.
// Names, descriptions and prices come from src/data/menu.ts (scraped from the cafe's order page).
// Images are AI-styled renders built from the cafe's own product photos (see docs/SOURCES.md).
import { findItem } from './menu';

export type Category = 'lattes' | 'matcha' | 'refreshers';

type DrinkInput = {
  id: string;
  word: string;
  eyebrow: string;
  tagline: string;
  chips: string[];
  category: Category;
  /** Backdrop color sampled from the render's edges, so the page and the photo match exactly. */
  bg: string;
  /** Lighter glow behind the cup, for the menu cards. */
  glow: string;
  /** The giant word behind the cup, a deeper tone of the backdrop. */
  wordColor: string;
  /** Text color on this backdrop. */
  fg: string;
  /** Tagline and selected-option color. */
  accent: string;
  /** Text on top of the accent color. */
  onAccent: string;
};

const input: DrinkInput[] = [
  {
    id: 'strawberry-matcha',
    word: 'matcha',
    eyebrow: 'Signature matcha',
    tagline: 'Pink on the bottom. Green on top.',
    chips: ['Samidori matcha', 'Strawberry cold foam', 'Iced'],
    category: 'matcha',
    bg: '#2C4926',
    glow: '#3E6435',
    wordColor: '#213A1C',
    fg: '#FFF8EC',
    accent: '#F7A8BA',
    onAccent: '#2A0E15',
  },
  {
    id: 'caramel-macchiato',
    word: 'caramel',
    eyebrow: 'Signature latte',
    tagline: 'Sweet news travels fast.',
    chips: ['Espresso', 'Caramel', 'Velvety milk'],
    category: 'lattes',
    bg: '#4D2410',
    glow: '#6A3519',
    wordColor: '#64321A',
    fg: '#FFF8EC',
    accent: '#F4B565',
    onAccent: '#2B1505',
  },
  {
    id: 'ube-latte',
    word: 'ube',
    eyebrow: 'Signature latte',
    tagline: 'Purple yam, real espresso.',
    chips: ['Purple yam', 'Espresso', 'Hot or iced'],
    category: 'lattes',
    bg: '#4C2B7B',
    glow: '#623C98',
    wordColor: '#341C5E',
    fg: '#FFF8EC',
    accent: '#D7C4FF',
    onAccent: '#1F1238',
  },
  {
    id: 'mango-dragonfruit',
    word: 'mango',
    eyebrow: 'Refresher',
    tagline: 'Tropical and ice cold.',
    chips: ['Mango', 'Dragonfruit', 'Served cold'],
    category: 'refreshers',
    bg: '#821140',
    glow: '#A01C52',
    wordColor: '#680B32',
    fg: '#FFF8EC',
    accent: '#FFCB4F',
    onAccent: '#3A1600',
  },
  {
    id: 'peach-sunrise',
    word: 'peach',
    eyebrow: 'Refresher',
    tagline: 'A sunrise you can sip.',
    chips: ['Sun-ripened peach', 'Bright', 'Served cold'],
    category: 'refreshers',
    bg: '#AB4013',
    glow: '#C4561E',
    wordColor: '#8E330D',
    fg: '#FFF8EC',
    accent: '#FFE0AE',
    onAccent: '#4A1A04',
  },
  {
    id: 'banana-bread-latte',
    word: 'banana',
    eyebrow: 'Signature latte',
    tagline: 'Banana bread, in a cup.',
    chips: ['House banana syrup', 'Cinnamon', 'Nilla wafers'],
    category: 'lattes',
    bg: '#BA7F13',
    glow: '#CE9327',
    wordColor: '#A36D0C',
    fg: '#221402',
    accent: '#3A2205',
    onAccent: '#FFF3D6',
  },
];

export const drinks = input.map((d) => ({ ...d, item: findItem(d.id) }));
export type Drink = (typeof drinks)[number];

export const plate = (id: string, w: 1280 | 1920 | 2560) => `images/drinks/${id}-plate-${w}.webp`;
export const cut = (id: string, w: 1280 | 1920 | 2560) => `images/drinks/${id}-cut-${w}.webp`;
export const thumb = (id: string) => `images/drinks/${id}-thumb.webp`;
export const cardCut = (id: string) => `images/drinks/${id}-card-cut.webp`;

/** Lets the menu cards switch the hero drink. */
export const PICK_EVENT = 'dp:pick-drink';
