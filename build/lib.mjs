/**
 * Shared pieces for every graphic in this README: the portfolio palette, the
 * fonts, and a text helper that turns words into outlines.
 *
 * GitHub shows these SVGs as images, and an SVG shown as an image cannot load
 * web fonts. So every word is drawn as a path from the font files in ./fonts,
 * which makes the type render the same everywhere: GitHub, a phone, a preview.
 * Each file still carries a <title> and the README gives each image alt text.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";

const here = dirname(fileURLToPath(import.meta.url));
export const root = join(here, "..");

/*
  "Ice and berry", copied from the portfolio's src/app/globals.css.
  On light grounds every word is deep ink or the strong berry; in dark mode the
  pastel becomes the text accent. Contrast was measured there, not here.
*/
export const palettes = {
  light: {
    band: "#dcebf5",
    // The banner's ground. The site's dark band (#0b0e14) is too close to
    // GitHub's dark page (#0d1117) to show an edge, so dark mode uses --ground.
    banner: "#dcebf5",
    ground: "#f5f9fc",
    surface: "#fcfdfe",
    panel: "#ffffff",
    ink: "#1c2433",
    ink2: "#3e4d63",
    ink3: "#56647a",
    rule: "#c6d3df",
    ruleStrong: "#6f7d93",
    accent: "#b8358a",
    accentStrong: "#9c2a6e",
    wash: "#f5dfee",
    pastel: "#e9b8d9",
    // The calendar's five levels: the berry mixed into the ground.
    levels: ["#dfe6ee", "#ecc8df", "#dc9cc4", "#c9619f", "#b8358a"],
  },
  dark: {
    band: "#0b0e14",
    banner: "#151b26",
    ground: "#151b26",
    surface: "#0d1017",
    panel: "#26303d",
    ink: "#f1f7fb",
    ink2: "#beccd6",
    ink3: "#909ca6",
    rule: "#3d454f",
    ruleStrong: "#616a75",
    accent: "#e07ab8",
    accentStrong: "#e9b8d9",
    wash: "#3b1f3a",
    pastel: "#e9b8d9",
    levels: ["#232b38", "#4a2b47", "#7a3d6c", "#ad5893", "#e07ab8"],
  },
};

const load = (file) => opentype.loadSync(join(here, "fonts", file));

export const fonts = {
  display: load("Fraunces-Display-SemiBold.ttf"),
  figure: load("Fraunces-Text-SemiBold.ttf"),
  sans: load("Figtree-Regular.ttf"),
  sansMedium: load("Figtree-Medium.ttf"),
  sansBold: load("Figtree-SemiBold.ttf"),
  mono: load("IBMPlexMono-Regular.ttf"),
  monoMedium: load("IBMPlexMono-Medium.ttf"),
};

/** Width of a run of text, in px. */
export const measure = (str, font, size) => font.getAdvanceWidth(str, size, { kerning: true });

/**
 * A run of text as a single outlined <path>.
 * anchor: "start" | "middle" | "end", measured from x.
 */
export function text(str, { font, size, x, y, fill, anchor = "start", opacity }) {
  const w = measure(str, font, size);
  const left = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  const d = font.getPath(str, left, y, size, { kerning: true }).toPathData(1);
  return `<path d="${d}" fill="${fill}"${opacity ? ` opacity="${opacity}"` : ""}/>`;
}

/** Breaks a sentence into lines no wider than `max` px. */
export function wrap(str, font, size, max) {
  const lines = [];
  let line = "";
  for (const word of str.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && measure(next, font, size) > max) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function svg({ width, height, title, body }) {
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="t">`,
    `<title id="t">${escape(title)}</title>`,
    body,
    `</svg>`,
    "",
  ].join("\n");
}

export function write(relative, content) {
  const file = join(root, relative);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
  return file;
}

/**
 * The portfolio's mark: the three layers of a feature, flattened into an
 * isometric stack. Top to bottom: the screen (berry), the API (ink), the
 * schema (slate). Same geometry as the site's icon.svg, scaled.
 */
export function layerStack({ cx, top, w, gap, stroke, fills }) {
  const h = w / 2; // each layer is a rhombus half as tall as it is wide
  const layer = (y, fill) =>
    `<path d="M${cx - w / 2} ${y + h / 2} L${cx} ${y} L${cx + w / 2} ${y + h / 2} L${cx} ${y + h} Z" fill="${fill}" stroke="${stroke}" stroke-width="${w / 40}" stroke-linejoin="round"/>`;
  // Drawn bottom first so the upper layers overlap the lower ones.
  return [2, 1, 0].map((i) => layer(top + i * gap, fills[i])).join("\n");
}
