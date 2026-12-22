/**
 * The fixed graphics: banner, section divider and the "at a glance" figures,
 * each in a light and a dark version.
 *
 *   npm run brand
 *
 * Edit the copy below and run it again; the SVGs in assets/brand are rebuilt.
 */
import { palettes, fonts, text, wrap, svg, write, layerStack, measure } from "./lib.mjs";

const banner = {
  name: "Syeda Anoosha Iqtidar",
  // One entry per line, broken where the sentence turns.
  line: ["I build web products end to end:", "the schema, the API and the screen."],
  meta: "Full-stack engineer · Nexcell Solutions · Remote from Pakistan",
  // The three layers of the mark, top to bottom, with what each stands for.
  layers: [
    { label: "screen", note: "Next.js · React" },
    { label: "API", note: "FastAPI · Node" },
    { label: "schema", note: "PostgreSQL" },
  ],
};

const glance = [
  { figure: "3rd", caption: "in my batch at MUET" },
  { figure: "3.81", caption: "CGPA out of 4.0" },
  { figure: "6", caption: "internships, five of them remote" },
];

function drawBanner(p) {
  const W = 1200;
  const H = 340;
  const x = 72;
  const out = [`<rect width="${W}" height="${H}" rx="20" fill="${p.banner}"/>`];

  out.push(text(banner.name, { font: fonts.display, size: 66, x, y: 136, fill: p.ink }));

  const lines = banner.line;
  lines.forEach((l, i) => out.push(text(l, { font: fonts.sans, size: 25, x, y: 186 + i * 36, fill: p.ink2 })));

  const ruleY = 186 + lines.length * 36 + 6;
  out.push(`<rect x="${x}" y="${ruleY}" width="620" height="1" fill="${p.ruleStrong}"/>`);
  out.push(text(banner.meta, { font: fonts.mono, size: 16, x, y: ruleY + 36, fill: p.ink3 }));

  // The mark, with each layer named. Labels sit level with each layer's
  // right-hand point, joined to it by a short hairline.
  const cx = 905;
  const w = 210;
  const gap = 58;
  const top = 58;
  out.push(
    layerStack({
      cx,
      top,
      w,
      gap,
      stroke: p.banner,
      fills: [p.accent, p.ink, p.ruleStrong],
    }),
  );
  banner.layers.forEach((layer, i) => {
    const y = top + i * gap + w / 4;
    const from = cx + w / 2 + 10;
    const lx = from + 34;
    out.push(`<rect x="${from}" y="${y - 0.5}" width="26" height="1" fill="${p.ruleStrong}"/>`);
    out.push(text(layer.label, { font: fonts.monoMedium, size: 16, x: lx, y: y + 1, fill: i === 0 ? p.accentStrong : p.ink }));
    out.push(text(layer.note, { font: fonts.mono, size: 13, x: lx, y: y + 21, fill: p.ink3 }));
  });

  return svg({
    width: W,
    height: H,
    title: `${banner.name}. ${banner.line.join(" ")} ${banner.meta}.`,
    body: out.join("\n"),
  });
}

/** A hairline with the mark at its centre. `bg` is GitHub's page colour. */
function drawDivider(p, bg) {
  const W = 1200;
  const H = 32;
  const mid = W / 2;
  return svg({
    width: W,
    height: H,
    title: "Section divider",
    body: [
      `<rect x="0" y="16" width="${mid - 34}" height="1" fill="${p.rule}"/>`,
      `<rect x="${mid + 34}" y="16" width="${mid - 34}" height="1" fill="${p.rule}"/>`,
      layerStack({ cx: mid, top: 3, w: 28, gap: 6, stroke: bg, fills: [p.accent, p.ink, p.ruleStrong] }),
    ].join("\n"),
  });
}

function drawGlance(p) {
  const W = 1200;
  const cols = 3;
  const cellW = W / cols;
  const rowH = 128;
  const pad = 22;
  const rows = Math.ceil(glance.length / cols);
  const H = rowH * rows + pad * 2;
  const out = [
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${p.ground}" stroke="${p.rule}"/>`,
    // Inner hairlines, stopping short of the frame.
    ...[1, 2].map((c) => `<rect x="${c * cellW}" y="${pad + 18}" width="1" height="${H - pad * 2 - 36}" fill="${p.rule}"/>`),
    // A hairline between rows, if there is more than one.
    ...Array.from({ length: rows - 1 }, (_, r) => `<rect x="${pad + 18}" y="${pad + (r + 1) * rowH}" width="${W - pad * 2 - 36}" height="1" fill="${p.rule}"/>`),
  ];

  glance.forEach((item, i) => {
    const x = (i % cols) * cellW + 44;
    const y = pad + Math.floor(i / cols) * rowH;
    out.push(text(item.figure, { font: fonts.figure, size: 50, x, y: y + 70, fill: p.accentStrong }));
    wrap(item.caption, fonts.sans, 18, cellW - 88).forEach((l, j) =>
      out.push(text(l, { font: fonts.sans, size: 18, x, y: y + 102 + j * 25, fill: p.ink2 })),
    );
  });

  return svg({
    width: W,
    height: H,
    title: "At a glance: " + glance.map((g) => `${g.figure} ${g.caption}`).join("; "),
    body: out.join("\n"),
  });
}

/*
  The contact links, as small filled pills. Same treatment as the portfolio's
  filled button: navy in light mode, berry in dark mode, so a dark page never
  shows a pale slab. Sentence case, no icons, no tracking.
*/
const links = ["LinkedIn", "Email", "Portfolio", "CV"];
const pill = { light: { fill: "#1c2433", ink: "#f5f9fc" }, dark: { fill: "#9c2a6e", ink: "#ffffff" } };

function drawLink(label, mode) {
  const size = 17;
  const H = 40;
  const W = Math.ceil(measure(label, fonts.sansBold, size)) + 44;
  return svg({
    width: W,
    height: H,
    title: label,
    body: [
      `<rect width="${W}" height="${H}" rx="${H / 2}" fill="${pill[mode].fill}"/>`,
      text(label, { font: fonts.sansBold, size, x: W / 2, y: 26, fill: pill[mode].ink, anchor: "middle" }),
    ].join("\n"),
  });
}

const githubBg = { light: "#ffffff", dark: "#0d1117" };

for (const mode of ["light", "dark"]) {
  const p = palettes[mode];
  write(`assets/brand/banner-${mode}.svg`, drawBanner(p));
  write(`assets/brand/divider-${mode}.svg`, drawDivider(p, githubBg[mode]));
  write(`assets/brand/glance-${mode}.svg`, drawGlance(p));
  for (const label of links) write(`assets/brand/link-${label.toLowerCase()}-${mode}.svg`, drawLink(label, mode));
}

// Guard against copy edits that would run into the mark.
const nameWidth = measure(banner.name, fonts.display, 66);
if (72 + nameWidth > 780) console.warn(`The name is ${Math.round(nameWidth)}px wide and may touch the mark.`);
console.log("Brand graphics written to assets/brand.");
