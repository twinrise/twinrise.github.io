// Generates the Twinrise avatar concepts as SVG files.
//
//   node scripts/avatar.mjs [output-folder]
//
// Every concept is drawn for a circle crop, because GitHub and most sites show
// avatars as circles. The "orbit" concept is generative: its shapes come from a
// random generator seeded with the name, so the same name always gives the same picture.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "twinrise";
const SIZE = 512;
const C = SIZE / 2;

const palette = {
  night: "#071022",
  deep: "#0c4a6e",
  sky: "#38bdf8",
  blue: "#0369a1",
  gold: "#fde68a",
  orange: "#fb923c",
  pink: "#f472b6",
  violet: "#a78bfa",
  white: "#ffffff",
};

// Small deterministic PRNG (mulberry32) seeded from a string hash (FNV-1a).
const seeded = (text) => {
  let hash = 2_166_136_261;
  for (const char of text) {
    hash = Math.imul(hash ^ char.codePointAt(0), 16_777_619);
  }
  let state = hash >>> 0;
  return () => {
    state = (state + 0x6d_2b_79_f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296;
  };
};

const svg = (body, defs = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">
  <defs>
    <clipPath id="circle"><circle cx="${C}" cy="${C}" r="${C}"/></clipPath>
    ${defs}
  </defs>
  <g clip-path="url(#circle)">
    ${body}
  </g>
</svg>
`;

/** Two suns rising over a still sea: "twin" + "rise". */
const twinSuns = () => {
  const horizon = 326;
  const radius = 126;
  const stripes = Array.from({ length: 7 }, (_, index) => {
    const y = horizon + 22 + index * 24;
    const width = 250 - index * 30;
    const opacity = (0.55 - index * 0.07).toFixed(2);
    return `<rect x="${C - width / 2}" y="${y}" width="${width}" height="7" rx="3.5" fill="url(#reflection)" opacity="${opacity}"/>`;
  }).join("\n    ");

  return svg(
    `<rect width="${SIZE}" height="${SIZE}" fill="url(#sky)"/>
    <circle cx="${C}" cy="${horizon}" r="230" fill="url(#glow)"/>
    <g clip-path="url(#above)">
      <circle cx="${C - 64}" cy="${horizon}" r="${radius}" fill="url(#sunA)"/>
      <circle cx="${C + 64}" cy="${horizon}" r="${radius}" fill="url(#sunB)" opacity="0.92" style="mix-blend-mode:screen"/>
    </g>
    <rect y="${horizon}" width="${SIZE}" height="${SIZE - horizon}" fill="${palette.night}"/>
    ${stripes}`,
    `<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.night}"/>
      <stop offset="0.55" stop-color="${palette.deep}"/>
      <stop offset="0.62" stop-color="${palette.blue}"/>
    </linearGradient>
    <radialGradient id="glow">
      <stop offset="0" stop-color="${palette.sky}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${palette.sky}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="sunA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.gold}"/>
      <stop offset="1" stop-color="${palette.orange}"/>
    </linearGradient>
    <linearGradient id="sunB" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.pink}"/>
      <stop offset="1" stop-color="${palette.violet}"/>
    </linearGradient>
    <linearGradient id="reflection" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${palette.orange}"/>
      <stop offset="1" stop-color="${palette.violet}"/>
    </linearGradient>
    <clipPath id="above"><rect width="${SIZE}" height="${horizon}"/></clipPath>`
  );
};

/** A bold T with a small sun rising beside it, on the site's sky gradient. */
const monogram = () =>
  svg(
    `<rect width="${SIZE}" height="${SIZE}" fill="url(#bg)"/>
    <circle cx="${C + 120}" cy="${C - 130}" r="190" fill="${palette.white}" opacity="0.08"/>
    <rect x="120" y="150" width="232" height="66" rx="33" fill="${palette.white}"/>
    <rect x="203" y="150" width="66" height="236" rx="33" fill="${palette.white}"/>
    <circle cx="384" cy="132" r="40" fill="url(#sun)"/>`,
    `<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${palette.sky}"/>
      <stop offset="1" stop-color="${palette.blue}"/>
    </linearGradient>
    <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${palette.gold}"/>
      <stop offset="1" stop-color="${palette.orange}"/>
    </linearGradient>`
  );

/** Generative: soft color fields and two interlocking rings, seeded by the name. */
const orbit = () => {
  const random = seeded(NAME);
  const colors = [palette.sky, palette.violet, palette.pink, palette.blue, palette.orange];
  const blobs = Array.from({ length: 6 }, (_, index) => {
    const x = 60 + random() * 392;
    const y = 60 + random() * 392;
    const r = 120 + random() * 140;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${colors[index % colors.length]}" opacity="0.85"/>`;
  }).join("\n      ");
  const tilt = (-18 + random() * 10).toFixed(1);

  return svg(
    `<rect width="${SIZE}" height="${SIZE}" fill="${palette.night}"/>
    <g filter="url(#blur)">
      ${blobs}
    </g>
    <rect width="${SIZE}" height="${SIZE}" fill="url(#grain)" opacity="0.18"/>
    <g transform="rotate(${tilt} ${C} ${C})" fill="none" stroke="${palette.white}" stroke-width="22">
      <circle cx="${C - 52}" cy="${C + 18}" r="104"/>
      <circle cx="${C + 52}" cy="${C - 18}" r="104" opacity="0.75"/>
    </g>`,
    `<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="56"/></filter>
    <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch"/></filter>
    <pattern id="grain" width="${SIZE}" height="${SIZE}" patternUnits="userSpaceOnUse">
      <rect width="${SIZE}" height="${SIZE}" filter="url(#noise)"/>
    </pattern>`
  );
};

const concepts = { "twin-suns": twinSuns, monogram, orbit };
const outDir = process.argv[2] ?? "avatars";
mkdirSync(outDir, { recursive: true });
for (const [name, draw] of Object.entries(concepts)) {
  const file = join(outDir, `${name}.svg`);
  writeFileSync(file, draw());
  console.log(`wrote ${file}`);
}
