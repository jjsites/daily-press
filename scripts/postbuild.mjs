// Runs after `vite build`. Generates the SEO bundle into dist/:
// favicons (from one source), OG image, manifest, robots, sitemap,
// per-route HTML with meta + LocalBusiness JSON-LD, 404 fallback, CNAME.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import sharp from 'sharp';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import pngToIco from 'png-to-ico';
import { config, root, basePath, siteUrl } from './site.mjs';

const dist = resolve(root, 'dist');
const url = siteUrl();
const b = config.business;
const font = readFileSync(resolve(root, 'node_modules/@fontsource/anton/files/anton-latin-400-normal.woff'));
const logoSrc = resolve(root, 'public/images/brand/logo-square.png');
const out = (p) => resolve(dist, p);
const abs = (p) => `${url}/${p.replace(/^\//, '')}`;

async function renderSvg(node, width, height) {
  const svg = await satori(node, { width, height, fonts: [{ name: 'Anton', data: font, weight: 400, style: 'normal' }] });
  return new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();
}
const h = (type, style, children) => ({ type, props: { style, children } });

// ---------- favicons ----------
async function favicons() {
  // Tiny sizes get a bold "DP" mark, the full logo is unreadable at 16px.
  const mark = (size) =>
    renderSvg(
      h('div', { width: size, height: size, display: 'flex', alignItems: 'center', justifyContent: 'center', background: config.theme.butter, borderRadius: size * 0.22, color: config.theme.ink, fontSize: size * 0.66, letterSpacing: size * 0.01, fontFamily: 'Anton', paddingTop: size * 0.04 }, 'DP'),
      size,
      size,
    );
  const small = await Promise.all([16, 32, 48].map(mark));
  writeFileSync(out('favicon-16.png'), small[0]);
  writeFileSync(out('favicon-32.png'), small[1]);
  writeFileSync(out('favicon.ico'), await pngToIco(small));
  for (const [name, size] of [['apple-touch-icon.png', 180], ['icon-192.png', 192], ['icon-512.png', 512]]) {
    await sharp(logoSrc).resize(size, size).png().toFile(out(name));
  }
  // Maskable icon keeps the logo inside the safe zone.
  const inner = await sharp(logoSrc).resize(380, 380).png().toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 4, background: config.theme.butter } })
    .composite([{ input: inner, gravity: 'center' }])
    .png()
    .toFile(out('icon-maskable-512.png'));
}

// ---------- OG image: logo plus a huge tagline only ----------
async function ogImage() {
  const logo = `data:image/png;base64,${(await sharp(logoSrc).resize(280, 280).png().toBuffer()).toString('base64')}`;
  const png = await renderSvg(
    h('div', { width: 1200, height: 630, display: 'flex', alignItems: 'center', background: config.theme.green, padding: 76, gap: 60, fontFamily: 'Anton', color: config.theme.cream }, [
      { type: 'img', props: { src: logo, width: 280, height: 280, style: { borderRadius: 140 } } },
      h('div', { display: 'flex', flexDirection: 'column', fontSize: 128, lineHeight: 0.92, textTransform: 'uppercase' }, [
        h('span', {}, 'Your cafe'),
        h('span', { color: config.theme.butter }, 'on Michigan.'),
      ]),
    ]),
    1200,
    630,
  );
  mkdirSync(out('og'), { recursive: true });
  await sharp(png).jpeg({ quality: 88 }).toFile(out('og/og-default.jpg'));
}

// ---------- manifest, robots, sitemap ----------
function textFiles() {
  writeFileSync(
    out('site.webmanifest'),
    JSON.stringify(
      {
        name: config.name,
        short_name: config.shortName,
        description: config.description,
        start_url: basePath,
        scope: basePath,
        display: 'standalone',
        background_color: config.theme.paper,
        theme_color: config.theme.butter,
        icons: [
          { src: `${basePath}icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${basePath}icon-512.png`, sizes: '512x512', type: 'image/png' },
          { src: `${basePath}icon-maskable-512.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      null,
      2,
    ),
  );
  writeFileSync(out('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${abs('sitemap.xml')}\n`);
  const today = new Date().toISOString().slice(0, 10);
  const urls = config.routes
    .map((r) => `  <url><loc>${abs(r.path.replace(/^\//, ''))}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n');
  writeFileSync(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  if (config.customDomain) writeFileSync(out('CNAME'), config.customDomain + '\n');
  writeFileSync(out('.nojekyll'), '');
}

// ---------- per-route HTML ----------
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const dayMap = { sunday: 'Su', monday: 'Mo', tuesday: 'Tu', wednesday: 'We', thursday: 'Th', friday: 'Fr', saturday: 'Sa' };

function jsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': b.type,
    name: config.name,
    description: config.description,
    url: abs(''),
    image: abs('og/og-default.jpg'),
    logo: abs('icon-512.png'),
    telephone: b.phoneE164,
    email: b.email,
    priceRange: b.priceRange,
    servesCuisine: ['Coffee', 'Matcha', 'Sandwiches', 'Desserts'],
    hasMenu: abs('menu/'),
    acceptsReservations: false,
    address: { '@type': 'PostalAddress', streetAddress: b.street, addressLocality: b.city, addressRegion: b.region, postalCode: b.postalCode, addressCountry: b.country },
    openingHoursSpecification: b.hours.map((d) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${d.day[0].toUpperCase()}${d.day.slice(1)}`,
      opens: d.open,
      closes: d.close,
    })),
    openingHours: b.hours.map((d) => `${dayMap[d.day]} ${d.open}-${d.close}`),
    sameAs: [config.social.instagram],
    potentialAction: { '@type': 'OrderAction', target: b.orderUrl },
  };
}

// Fonts used above the fold, preloaded so the hero doesn't shift when they swap in.
const fontPreloads = readdirSync(resolve(dist, 'assets'))
  .filter((f) => /^(anton-latin-400-normal|fraunces-latin-wght-normal|dm-sans-latin-wght-normal)-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" as="font" type="font/woff2" href="${basePath}assets/${f}" crossorigin />`);

function headFor(route, { noindex = false } = {}) {
  const canonical = abs(route.path.replace(/^\//, ''));
  const og = abs('og/og-default.jpg');
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${canonical}" />`,
    `<meta name="theme-color" content="${route.path === '/' ? config.theme.green : config.theme.paper}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(config.name)}" />`,
    `<meta property="og:locale" content="${config.locale}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${og}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(config.name)}: ${esc(config.tagline)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${og}" />`,
    `<link rel="icon" href="${basePath}favicon.ico" sizes="48x48" />`,
    `<link rel="icon" type="image/png" sizes="32x32" href="${basePath}favicon-32.png" />`,
    `<link rel="icon" type="image/png" sizes="16x16" href="${basePath}favicon-16.png" />`,
    `<link rel="apple-touch-icon" href="${basePath}apple-touch-icon.png" />`,
    `<link rel="manifest" href="${basePath}site.webmanifest" />`,
    route.path === '/'
      ? [
          ['plate', '(max-width: 759px) 60vh, (max-aspect-ratio: 16/9) 120vh, 68vw'],
          ['cut', '(max-width: 759px) 100vh, (max-aspect-ratio: 16/9) 178vh, 100vw'],
        ]
          .map(
            ([k, sizes]) =>
              `<link rel="preload" as="image" href="${basePath}images/drinks/strawberry-matcha-${k}-1920.webp" imagesrcset="${[1280, 1920, 2560].map((w) => `${basePath}images/drinks/strawberry-matcha-${k}-${w}.webp ${w}w`).join(', ')}" imagesizes="${sizes}" fetchpriority="high" />`,
          )
          .join('\n    ')
      : route.path === '/menu/'
        ? `<link rel="preload" as="image" href="${basePath}images/menu/americano.webp" imagesrcset="${basePath}images/menu/americano-sm.webp 420w, ${basePath}images/menu/americano.webp 828w" imagesizes="(max-width: 600px) 92vw, (max-width: 1000px) 45vw, 30vw" fetchpriority="high" />`
        : '',
    ...fontPreloads,
    `<script type="application/ld+json">${JSON.stringify(jsonLd())}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
}

async function pages() {
  const template = readFileSync(out('index.html'), 'utf8');
  const { render } = await import(resolve(root, 'dist-ssr/entry-server.js'));
  for (const route of config.routes) {
    const body = render(route.path);
    const html = template.replace('<!--head-meta-->', headFor(route)).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    const dir = out(route.path.replace(/^\//, ''));
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'index.html'), html);
  }
  // SPA fallback: GitHub Pages serves 404.html for unknown paths, the router renders the not found page.
  const notFound = { path: '/404', title: `Page not found · ${config.name}`, description: config.description };
  writeFileSync(out('404.html'), template.replace('<!--head-meta-->', headFor(notFound, { noindex: true })));
}

await favicons();
await ogImage();
textFiles();
await pages();
console.log(`postbuild done for ${url}`);
