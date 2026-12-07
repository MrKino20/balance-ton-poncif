/**
 * Couverture X / Twitter — 1500×500
 * Même matière que l’avatar (encre, lueurs douces, grain aéré, Syne 800).
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const opentype = require("opentype.js");

const ROOT = path.join(__dirname, "..");
const FONT_WOFF = path.join(
  ROOT,
  "node_modules",
  "@fontsource",
  "syne",
  "files",
  "syne-latin-800-normal.woff",
);

const W = 1500;
const H = 500;
const BG = "#090a0c";
const BLUE = "#a8b4d4";
const BLUE_HI = "#c9d2e6";
const BLUE_LO = "#8e9bb8";
const PAPER = "#f3f5f8";
const MIST = "#c5cbd6";
const MUTE = "#9aa1ad";

const TITLE_LEFT = "Balance ton ";
const TITLE_RIGHT = "Poncif";
/** Punchline promesse — métaphore balance + anti-tribune */
const SLOGAN = "On pèse ce qui circule.";

const GRAIN_TILE = 480;

function pathToD(commands) {
  return commands
    .map((c) => {
      switch (c.type) {
        case "M":
          return `M${c.x} ${c.y}`;
        case "L":
          return `L${c.x} ${c.y}`;
        case "C":
          return `C${c.x1} ${c.y1} ${c.x2} ${c.y2} ${c.x} ${c.y}`;
        case "Q":
          return `Q${c.x1} ${c.y1} ${c.x} ${c.y}`;
        case "Z":
          return "Z";
        default:
          return "";
      }
    })
    .join(" ");
}

function transformCommands(commands, scale, ox, oy) {
  return commands.map((c) => {
    const out = { ...c };
    if (c.x != null) out.x = c.x * scale + ox;
    if (c.y != null) out.y = c.y * scale + oy;
    if (c.x1 != null) out.x1 = c.x1 * scale + ox;
    if (c.y1 != null) out.y1 = c.y1 * scale + oy;
    if (c.x2 != null) out.x2 = c.x2 * scale + ox;
    if (c.y2 != null) out.y2 = c.y2 * scale + oy;
    return out;
  });
}

/** Trace à la position stylo (baseline) — comme opentype.getPath(text, x, y). */
function textAt(font, text, fontSize, x, y) {
  const raw = font.getPath(text, x, y, fontSize);
  return pathToD(raw.commands);
}

async function siteGrainTile() {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${GRAIN_TILE}" height="${GRAIN_TILE}" viewBox="0 0 ${GRAIN_TILE} ${GRAIN_TILE}">
  <filter id="n" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" stitchTiles="stitch" result="t"/>
    <feColorMatrix type="saturate" values="0" in="t"/>
  </filter>
  <rect width="100%" height="100%" filter="url(#n)" opacity=".55"/>
</svg>`;
  return sharp(Buffer.from(svg)).ensureAlpha().png().toBuffer();
}

async function composeSiteGrain(basePng) {
  const tile = await siteGrainTile();
  const nX = Math.ceil(W / GRAIN_TILE);
  const nY = Math.ceil(H / GRAIN_TILE);
  const tiled = await sharp({
    create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite(
      Array.from({ length: nX * nY }, (_, i) => ({
        input: tile,
        left: (i % nX) * GRAIN_TILE,
        top: Math.floor(i / nX) * GRAIN_TILE,
      })),
    )
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = tiled;
  for (let i = 3; i < data.length; i += 4) data[i] = Math.round(data[i] * 0.2);
  const grainSoft = await sharp(data, { raw: info }).png().toBuffer();
  return sharp(basePng).composite([{ input: grainSoft, blend: "soft-light" }]).png().toBuffer();
}

async function main() {
  if (!fs.existsSync(FONT_WOFF)) throw new Error("Syne 800 manquant");
  const font = opentype.parse(fs.readFileSync(FONT_WOFF).buffer);

  const titleSize = 68;
  const sloganSize = 22;
  const titleFull = TITLE_LEFT + TITLE_RIGHT;
  const titleProbe = font.getPath(titleFull, 0, 0, titleSize).getBoundingBox();
  const titleInkW = titleProbe.x2 - titleProbe.x1;
  // Centre géométrique strict — la marque « balance », pas de biais optique
  const titleInkLeft = Math.round((W - titleInkW) / 2);
  const titlePenX = titleInkLeft - titleProbe.x1;
  const titleBaseline = 255;

  const leftAdv = font.getAdvanceWidth(TITLE_LEFT, titleSize);
  const leftD = textAt(font, TITLE_LEFT, titleSize, titlePenX, titleBaseline);
  const rightD = textAt(font, TITLE_RIGHT, titleSize, titlePenX + leftAdv, titleBaseline);

  const sloganProbe = font.getPath(SLOGAN, 0, 0, sloganSize).getBoundingBox();
  const sloganInkW = sloganProbe.x2 - sloganProbe.x1;
  const sloganPenX = Math.round((W - sloganInkW) / 2) - sloganProbe.x1;
  const sloganBaseline = titleBaseline + 48;
  const sloganD = textAt(font, SLOGAN, sloganSize, sloganPenX, sloganBaseline);

  // Trait calé sur l’encre du titre (même gauche / même largeur / même nudge)
  const barY = titleBaseline + 14;
  const barH = 5;
  const barW = titleInkW;
  const barX = titleInkLeft;
  const r = barH / 2;

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <radialGradient id="key" cx="72%" cy="20%" r="55%">
      <stop offset="0%" stop-color="${BLUE}" stop-opacity="0.08"/>
      <stop offset="50%" stop-color="${BLUE}" stop-opacity="0.025"/>
      <stop offset="100%" stop-color="${BLUE}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="fill" cx="18%" cy="85%" r="50%">
      <stop offset="0%" stop-color="${PAPER}" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="${PAPER}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
      <stop offset="55%" stop-color="#000" stop-opacity="0"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.28"/>
    </radialGradient>
    <linearGradient id="pFace" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${BLUE_HI}"/>
      <stop offset="45%" stop-color="${BLUE}"/>
      <stop offset="100%" stop-color="${BLUE_LO}"/>
    </linearGradient>
    <linearGradient id="barFace" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#9aa3b0"/>
      <stop offset="40%" stop-color="${MIST}"/>
      <stop offset="100%" stop-color="#dde2ea"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#key)"/>
  <rect width="${W}" height="${H}" fill="url(#fill)"/>
  <rect width="${W}" height="${H}" fill="url(#vignette)"/>

  <path fill="${PAPER}" d="${leftD}"/>
  <path fill="url(#pFace)" d="${rightD}"/>

  <path fill="url(#barFace)" d="M${barX} ${barY} H${barX + barW - r} A${r} ${r} 0 0 1 ${barX + barW - r} ${barY + barH} H${barX} Z"/>

  <path fill="${MUTE}" d="${sloganD}"/>
</svg>`;

  const base = await sharp(Buffer.from(svg)).png().toBuffer();
  const withGrain = await composeSiteGrain(base);
  const out = await sharp(withGrain).modulate({ brightness: 1.02, saturation: 1.03 }).png().toBuffer();

  const dest = path.join(ROOT, "public", "poncif-x-cover.png");
  fs.writeFileSync(dest, out);
  console.log("ok cover", { dest, slogan: SLOGAN, size: `${W}×${H}` });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
