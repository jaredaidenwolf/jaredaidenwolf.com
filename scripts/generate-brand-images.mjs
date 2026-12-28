/**
 * Generates the site's favicons and social preview image from SVG source.
 *
 * Replaces the Case theme's logo and promo graphic (setup guide Step 5).
 * Uses sharp, which the theme already depends on, so there's nothing to
 * install. Run it from the project root after changing anything below:
 *
 *   node scripts/generate-brand-images.mjs
 *
 * The monogram's letters are drawn as strokes, not font text, so
 * public/favicon.svg looks the same in every browser. The preview card's
 * text is rendered here, with this machine's fonts, into a PNG.
 */
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const BG = '#0D1526'; // the site's navy background; matches site.webmanifest's theme_color
const FG = '#ffffff';
const ACCENT = '#60A5FA'; // the site's dark-mode accent
const SURFACE = '#17233B'; // --color-bg-elevated
const SECONDARY = '#A3AEC2'; // --color-text-secondary

// "JAW" on a 64×64 grid, as stroked paths.
const monogramPaths = `
  <g fill="none" stroke="${FG}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 16 V36 Q16 43 9.5 43 H8.5" />
    <path d="M21 43 L28.5 16 L36 43" />
    <path d="M24 33.5 H33" />
    <path d="M40 16 L43.5 43 L48 27 L52.5 43 L56 16" />
  </g>
  <rect x="6" y="49" width="16" height="4" rx="1" fill="${ACCENT}" />`;

const monogramSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="12" fill="${BG}" />${monogramPaths}
</svg>
`;

// Social preview card, 1200×630 (Open Graph and LinkedIn).
const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}" />
  <g transform="translate(96 96) scale(2.5)">
    <rect width="64" height="64" rx="12" fill="${SURFACE}" />${monogramPaths}
  </g>
  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="${FG}">
    <text x="96" y="370" font-size="76" font-weight="700" letter-spacing="-1.5">Jared Aiden Wolf</text>
    <text x="96" y="430" font-size="36" fill="${SECONDARY}">Full-Stack Developer · AI engineering, built in public</text>
    <text x="96" y="534" font-size="30" fill="${ACCENT}">jaredaidenwolf.com</text>
  </g>
</svg>
`;

const out = (name) => new URL(`../public/${name}`, import.meta.url);

await writeFile(out('favicon.svg'), monogramSvg);

const pngSizes = {
  'favicon-16x16.png': 16,
  'favicon-32x32.png': 32,
  'apple-touch-icon.png': 180,
  'favicon-192x192.png': 192,
  'favicon-512x512.png': 512,
};
for (const [name, size] of Object.entries(pngSizes)) {
  await sharp(Buffer.from(monogramSvg), { density: Math.max(72, (72 * size) / 64) })
    .resize(size, size)
    .png()
    .toFile(out(name).pathname);
}

await sharp(Buffer.from(ogSvg)).png().toFile(out('og-image.png').pathname);

console.log('Wrote favicon.svg, %s, and og-image.png to public/', Object.keys(pngSizes).join(', '));
