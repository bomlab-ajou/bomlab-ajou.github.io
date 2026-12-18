/**
 * Generates the site's icons and link-preview image:
 *
 *   src/app/favicon.ico            16, 32 and 48px, for tabs and anything that asks for /favicon.ico
 *   src/app/icon.png               128px, for high-density displays
 *   src/app/apple-icon.png         180px, full-bleed tile because iOS rounds the corners itself
 *   public/opengraph-image.png     1200x630, shown when a link is shared (KakaoTalk, Slack, X)
 *
 * The icons use Next.js file-based metadata. The preview image lives in public/
 * instead and is referenced from src/lib/metadata.ts: Next.js only applies a
 * file-based `opengraph-image` to pages that don't set their own `openGraph`,
 * and every page here does, to get its own canonical URL and preview title.
 *
 * The outputs are committed, so this only needs to run again when the logo
 * or the text in src/content/site.ts changes:
 *
 *   npm run generate:brand
 *
 * These are static files rather than `icon.tsx` / `opengraph-image.tsx` routes
 * on purpose. A static export writes generated routes without a file
 * extension, and GitHub Pages picks the Content-Type from the extension, so
 * crawlers would be handed the images as application/octet-stream.
 *
 * Needs Node 22.18+ (it imports site.ts directly). Rendering uses `next/og`,
 * which Next.js already installs, so there is nothing extra to add.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { site } from "../src/content/site.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(join(root, "package.json"));
const { ImageResponse } = require("next/og");
const { createElement: h } = require("react");

const brand = (file) => readFileSync(join(root, "scripts/brand", file));

const fonts = [
  { name: "Inter", data: brand("fonts/inter-400.ttf"), weight: 400, style: "normal" },
  { name: "Inter", data: brand("fonts/inter-600.ttf"), weight: 600, style: "normal" },
  { name: "Mono", data: brand("fonts/jetbrains-mono-500.ttf"), weight: 500, style: "normal" },
];

const svgData = (buffer) => `data:image/svg+xml;base64,${buffer.toString("base64")}`;

/**
 * The lab logo: B, O and M drawn as point tracks. The icons use only the B, in
 * white on an accent tile with the dots enlarged so they still read as a B at
 * 16px; the link-preview card uses the full logo from public/brand/. Drafts and
 * sources are kept outside the repo in bom-lab-assets/logo/.
 */
const tile = svgData(brand("bom-lab-tile.svg"));
const appleTile = svgData(brand("bom-lab-tile-apple.svg"));
const logo = svgData(readFileSync(join(root, "public/brand/bom-lab-logo.svg")));
const LOGO_RATIO = 420.19 / 89.85; // the logo's viewBox

// Light-theme tokens from src/app/globals.css.
const color = {
  canvas: "#ffffff",
  ink: "#18181b",
  muted: "#6b7280",
  line: "#e6e6e9",
  accent: "#1d4ed8",
};

async function render(element, width, height) {
  const response = new ImageResponse(element, { width, height, fonts });
  return Buffer.from(await response.arrayBuffer());
}

function tileImage(src, size) {
  return h(
    "div",
    { style: { width: "100%", height: "100%", display: "flex" } },
    h("img", { src, width: size, height: size }),
  );
}

/** Packs PNG images into an .ico container; every current browser reads PNG entries. */
function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(pngs.length, 4);

  const entries = [];
  let offset = header.length + pngs.length * 16;
  for (const { size, data } of pngs) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
    entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
    entry.writeUInt8(0, 2); // palette size
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

function label(text, textColor) {
  return h(
    "div",
    { style: { fontFamily: "Mono", fontSize: 19, letterSpacing: 2.6, color: textColor } },
    text,
  );
}

/** The expanded name, with the letters that spell BOM picked out in the accent colour. */
function title() {
  const initial = (letter) => h("span", { style: { color: color.accent } }, letter);
  const rest = (text) => h("span", { style: { whiteSpace: "pre" } }, text);
  return h(
    "div",
    {
      style: {
        display: "flex",
        flexDirection: "column",
        fontWeight: 600,
        fontSize: 92,
        lineHeight: 1.04,
        letterSpacing: -3,
      },
    },
    h("div", { style: { display: "flex" } }, initial("B"), rest("ody, "), initial("O"), rest("bject,")),
    h("div", { style: { display: "flex" } }, rest("and "), initial("M"), rest("otion Lab")),
  );
}

function openGraphCard() {
  return h(
    "div",
    {
      style: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: color.canvas,
        color: color.ink,
        fontFamily: "Inter",
        // Generous vertical padding: X crops large cards to 2:1.
        padding: "68px 80px 64px",
      },
    },
    h(
      "div",
      { style: { display: "flex", alignItems: "center", justifyContent: "space-between" } },
      h("img", { src: logo, height: 48, width: Math.round(48 * LOGO_RATIO) }),
      label(site.university.toUpperCase(), color.muted),
    ),
    h(
      "div",
      { style: { display: "flex", flexDirection: "column" } },
      title(),
      h(
        "div",
        { style: { marginTop: 30, fontSize: 33, lineHeight: 1.36, color: color.muted, maxWidth: 900 } },
        site.tagline,
      ),
    ),
    h(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1.5px solid ${color.line}`,
          paddingTop: 26,
        },
      },
      label(site.department.toUpperCase(), color.muted),
      label(site.url.replace(/^https?:\/\//, ""), color.accent),
    ),
  );
}

const icoFrames = [];
for (const size of [16, 32, 48]) {
  icoFrames.push({ size, data: await render(tileImage(tile, size), size, size) });
}
writeFileSync(join(root, "src/app/favicon.ico"), toIco(icoFrames));
writeFileSync(join(root, "src/app/icon.png"), await render(tileImage(tile, 128), 128, 128));
writeFileSync(join(root, "src/app/apple-icon.png"), await render(tileImage(appleTile, 180), 180, 180));
writeFileSync(join(root, "public/opengraph-image.png"), await render(openGraphCard(), 1200, 630));

console.log("Wrote src/app/{favicon.ico,icon.png,apple-icon.png} and public/opengraph-image.png");
