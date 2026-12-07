const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const opentype = require("opentype.js");

const ROOT = path.join(__dirname, "..");
/** Syne ExtraBold 800 — le vrai glyphe d’affichage */
const FONT_WOFF = path.join(
  ROOT,
  "node_modules",
  "@fontsource",
  "syne",
  "files",
  "syne-latin-800-normal.woff",
);

const BLUE = "#a8b4d4";
const BLUE_HI = "#c9d2e6";
const BLUE_LO = "#8e9bb8";
const BAR = "#c5cbd6";
const BAR_HI = "#dde2ea";
const BAR_LO = "#9aa3b0";
const BG = "#090a0c";
const SIZE = 512;

/**
 * - Graisse 800 (caractère Syne)
 * - Gap 22 % sous le P
 * - Largeur P = largeur trait
 */
const BAR_W = Math.round(SIZE * 0.52);
const BAR_H = 11;
const GAP_RATIO = 0.22;

/** Encre + lueurs + vignette éditoriale. */
function siteBackdrop() {
  return `<defs>
  <radialGradient id="key" cx="78%" cy="18%" r="58%">
    <stop offset="0%" stop-color="#a8b4d4" stop-opacity="0.07"/>
    <stop offset="45%" stop-color="#a8b4d4" stop-opacity="0.02"/>
    <stop offset="100%" stop-color="#a8b4d4" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="fill" cx="12%" cy="88%" r="55%">
    <stop offset="0%" stop-color="#f3f5f8" stop-opacity="0.015"/>
    <stop offset="100%" stop-color="#f3f5f8" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vignette" cx="50%" cy="48%" r="72%">
    <stop offset="60%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#000" stop-opacity="0.22"/>
  </radialGradient>
</defs>
  <rect width="${SIZE}" height="${SIZE}" fill="${BG}"/>
  <rect width="${SIZE}" height="${SIZE}" fill="url(#key)"/>
  <rect width="${SIZE}" height="${SIZE}" fill="url(#fill)"/>
  <rect width="${SIZE}" height="${SIZE}" fill="url(#vignette)"/>`;
}

const GRAIN_TILE = 480;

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

/** Grain aéré en soft-light (plus filmique qu’un overlay gris). */
async function composeSiteGrain(basePng, outSize) {
  const tile = await siteGrainTile();
  const n = Math.ceil(outSize / GRAIN_TILE);
  const tiled = await sharp({
    create: {
      width: outSize,
      height: outSize,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite(
      Array.from({ length: n * n }, (_, i) => ({
        input: tile,
        left: (i % n) * GRAIN_TILE,
        top: Math.floor(i / n) * GRAIN_TILE,
      })),
    )
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = tiled;
  for (let i = 3; i < data.length; i += 4) {
    data[i] = Math.round(data[i] * 0.22);
  }
  const grainSoft = await sharp(data, { raw: info }).png().toBuffer();

  return sharp(basePng)
    .composite([{ input: grainSoft, blend: "soft-light" }])
    .png()
    .toBuffer();
}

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

async function blueInkBounds(pngBuf) {
  const { data, info } = await sharp(pngBuf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  let minX = width;
  let maxX = 0;
  let minY = height;
  let maxY = 0;
  let found = false;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * channels;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const isBlue = b > 140 && g > 120 && r > 100 && r < 230 && b >= g - 10;
      if (isBlue) {
        found = true;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (!found) throw new Error("Aucun pixel bleu détecté");
  return { minX, maxX, minY, maxY };
}

async function renderP(commands, scale, ox, oy) {
  const d = pathToD(transformCommands(commands, scale, ox, oy));
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  <rect width="${SIZE}" height="${SIZE}" fill="${BG}"/>
  <path fill="${BLUE}" d="${d}"/>
</svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}

function barPath(barX, barY) {
  const r = BAR_H / 2;
  return `M${barX} ${barY} H${barX + BAR_W - r} A${r} ${r} 0 0 1 ${barX + BAR_W - r} ${barY + BAR_H} H${barX} Z`;
}

/** Avatar Twitter : fond + polish. */
function markAvatarSvg(d, barX, barY, ink) {
  const cx = (ink.minX + ink.maxX) / 2;
  const cy = (ink.minY + ink.maxY) / 2;
  const bar = barPath(barX, barY);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  ${siteBackdrop()}
  <defs>
    <linearGradient id="pFace" x1="18%" y1="8%" x2="82%" y2="92%">
      <stop offset="0%" stop-color="${BLUE_HI}"/>
      <stop offset="42%" stop-color="${BLUE}"/>
      <stop offset="100%" stop-color="${BLUE_LO}"/>
    </linearGradient>
    <linearGradient id="barFace" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${BAR_LO}"/>
      <stop offset="35%" stop-color="${BAR}"/>
      <stop offset="100%" stop-color="${BAR_HI}"/>
    </linearGradient>
    <radialGradient id="bloom" cx="${((cx / SIZE) * 100).toFixed(1)}%" cy="${((cy / SIZE) * 100).toFixed(1)}%" r="38%">
      <stop offset="0%" stop-color="${BLUE}" stop-opacity="0.06"/>
      <stop offset="55%" stop-color="${BLUE}" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="${BLUE}" stop-opacity="0"/>
    </radialGradient>
    <filter id="softBloom" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="14"/>
    </filter>
    <filter id="contact" x="-20%" y="-20%" width="140%" height="160%">
      <feOffset dy="3"/>
      <feGaussianBlur stdDeviation="3.5"/>
      <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.45 0"/>
    </filter>
  </defs>
  <ellipse cx="${cx}" cy="${cy}" rx="${(ink.maxX - ink.minX) * 0.72}" ry="${(ink.maxY - ink.minY) * 0.62}" fill="url(#bloom)" filter="url(#softBloom)"/>
  <g filter="url(#contact)" opacity="0.55">
    <path fill="#000" d="${d}"/>
    <path fill="#000" d="${bar}"/>
  </g>
  <path fill="url(#pFace)" d="${d}"/>
  <path fill="${BLUE_HI}" fill-opacity="0.22" d="${d}" transform="translate(0 -0.8)" style="mix-blend-mode:screen"/>
  <path fill="url(#barFace)" d="${bar}"/>
  <path fill="#000" fill-opacity="0.18" d="M${barX} ${barY + BAR_H - 2} H${barX + BAR_W - BAR_H / 2} A${BAR_H / 2} ${BAR_H / 2} 0 0 1 ${barX + BAR_W - BAR_H / 2} ${barY + BAR_H} H${barX} Z"/>
</svg>`;
}

/** Branding plat : formes pleines, zéro grain / dégradé / ombre. */
function markFlatSvg(d, barX, barY, { bg, p, bar }) {
  const barD = barPath(barX, barY);
  const bgRect = bg
    ? `<rect width="${SIZE}" height="${SIZE}" fill="${bg}"/>`
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  ${bgRect}
  <path fill="${p}" d="${d}"/>
  <path fill="${bar}" d="${barD}"/>
</svg>`;
}

async function writePng(svg, outPath, size = 1024) {
  const buf = await sharp(Buffer.from(svg), { density: 288 }).resize(size, size).png().toBuffer();
  fs.writeFileSync(outPath, buf);
  return buf;
}

async function main() {
  if (!fs.existsSync(FONT_WOFF)) throw new Error("Syne 800 manquant");

  const font = opentype.parse(fs.readFileSync(FONT_WOFF).buffer);
  const raw = font.getPath("P", 0, 0, 360);
  const bb = raw.getBoundingBox();
  const gw = bb.x2 - bb.x1;

  let scale = BAR_W / gw;
  let ox = -bb.x1 * scale;
  let oy = -bb.y1 * scale;

  let png = await renderP(raw.commands, scale, ox, oy);
  let ink = await blueInkBounds(png);
  scale *= BAR_W / (ink.maxX - ink.minX);

  ox = -bb.x1 * scale;
  oy = -bb.y1 * scale;
  png = await renderP(raw.commands, scale, ox, oy);
  ink = await blueInkBounds(png);

  const pW = ink.maxX - ink.minX;
  const pH = ink.maxY - ink.minY;
  const gap = Math.max(Math.round(pH * GAP_RATIO), BAR_H + 4);
  const blockH = pH + gap + BAR_H;

  const blockTop = (SIZE - blockH) / 2;
  const blockLeft = (SIZE - pW) / 2;
  ox += blockLeft - ink.minX;
  oy += blockTop - ink.minY;

  png = await renderP(raw.commands, scale, ox, oy);
  ink = await blueInkBounds(png);

  ox += SIZE / 2 - (ink.minX + ink.maxX) / 2;
  const pH2 = ink.maxY - ink.minY;
  const gap2 = Math.max(Math.round(pH2 * GAP_RATIO), BAR_H + 4);
  const blockH2 = pH2 + gap2 + BAR_H;
  oy += (SIZE - blockH2) / 2 - ink.minY;

  png = await renderP(raw.commands, scale, ox, oy);
  ink = await blueInkBounds(png);

  const gapFinal = Math.max(Math.round((ink.maxY - ink.minY) * GAP_RATIO), BAR_H + 4);
  const barX = (SIZE - BAR_W) / 2;
  const barY = ink.maxY + gapFinal;

  const d = pathToD(transformCommands(raw.commands, scale, ox, oy));
  const pub = path.join(ROOT, "public");
  fs.mkdirSync(path.join(ROOT, "fonts"), { recursive: true });
  fs.copyFileSync(FONT_WOFF, path.join(ROOT, "fonts", "syne-latin-800-normal.woff"));

  // ——— Avatar (Twitter / profil) ———
  const avatarSvg = markAvatarSvg(d, barX, barY, ink);
  fs.writeFileSync(path.join(pub, "poncif-icon.svg"), avatarSvg, "utf8");
  const avatarBase = await sharp(Buffer.from(avatarSvg), { density: 288 }).resize(1024, 1024).png().toBuffer();
  const avatar = await sharp(await composeSiteGrain(avatarBase, 1024))
    .modulate({ brightness: 1.02, saturation: 1.04 })
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(pub, "poncif-logo.png"), avatar);
  fs.writeFileSync(path.join(ROOT, "app", "icon.png"), await sharp(avatar).resize(64, 64).png().toBuffer());

  // ——— Branding plat ———
  const flatDark = markFlatSvg(d, barX, barY, { bg: BG, p: BLUE, bar: BAR });
  const flatLight = markFlatSvg(d, barX, barY, { bg: "#f3f5f8", p: BG, bar: "#2a2e38" });
  const flatMono = markFlatSvg(d, barX, barY, { bg: "#ffffff", p: "#000000", bar: "#000000" });
  const flatInk = markFlatSvg(d, barX, barY, { bg: null, p: BLUE, bar: BAR });

  fs.writeFileSync(path.join(pub, "poncif-mark.svg"), flatInk, "utf8");
  fs.writeFileSync(path.join(pub, "poncif-mark-mono.svg"), flatMono, "utf8");

  const flatDarkPng = await writePng(flatDark, path.join(pub, "poncif-flat-dark.png"));
  const flatLightPng = await writePng(flatLight, path.join(pub, "poncif-flat-light.png"));
  const flatMonoPng = await writePng(flatMono, path.join(pub, "poncif-flat-mono.png"));

  // Favicon plat (lisibilité 64 → 16)
  fs.writeFileSync(
    path.join(pub, "poncif-favicon-flat.png"),
    await sharp(flatDarkPng).resize(64, 64).png().toBuffer(),
  );

  // Planche comparatif 2×2
  const cell = 512;
  const tiles = [
    await sharp(avatar).resize(cell, cell).png().toBuffer(),
    await sharp(flatDarkPng).resize(cell, cell).png().toBuffer(),
    await sharp(flatLightPng).resize(cell, cell).png().toBuffer(),
    await sharp(flatMonoPng).resize(cell, cell).png().toBuffer(),
  ];

  const compare = await sharp({
    create: { width: cell * 2, height: cell * 2, channels: 3, background: "#111" },
  })
    .composite(
      tiles.map((input, i) => ({
        input,
        left: (i % 2) * cell,
        top: Math.floor(i / 2) * cell,
      })),
    )
    .png()
    .toBuffer();
  fs.writeFileSync(path.join(pub, "poncif-logo-compare.png"), compare);

  console.log("ok variants", {
    avatar: "public/poncif-logo.png",
    flatDark: "public/poncif-flat-dark.png",
    flatLight: "public/poncif-flat-light.png",
    flatMono: "public/poncif-flat-mono.png",
    markSvg: "public/poncif-mark.svg",
    compare: "public/poncif-logo-compare.png",
    gap: gapFinal,
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
