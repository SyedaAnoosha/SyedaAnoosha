/**
 * The "GitHub in numbers" graphics, drawn from GitHub's own data.
 *
 *   GITHUB_TOKEN=... npm run stats      (the token is optional locally)
 *
 * Runs every day in .github/workflows/stats.yml, which commits the results to
 * assets/generated. If GitHub cannot be reached the script stops before
 * writing anything, so a failed run never replaces real numbers with zeros.
 *
 * What is counted:
 *   - the contribution calendar on the profile page (public work, plus private
 *     work if "Private contributions" is switched on in profile settings)
 *   - public repositories you own, forks left out
 *   - public pull requests and commits you authored, from GitHub search
 *   - languages by the main language of each repository, as on the portfolio
 */
import { palettes, fonts, text, svg, write, measure } from "./lib.mjs";

const USER = process.env.GITHUB_USER || "SyedaAnoosha";
const token = process.env.GITHUB_TOKEN;
const api = (path) =>
  fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "profile-readme-stats",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }).then((r) => {
    if (!r.ok) throw new Error(`${path}: HTTP ${r.status}`);
    return r.json();
  });

/** The calendar GitHub renders on the profile page, parsed (same as the portfolio). */
async function calendar() {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    headers: { "User-Agent": "profile-readme-stats" },
  });
  if (!res.ok) throw new Error(`contributions: HTTP ${res.status}`);
  const html = await res.text();
  const counts = new Map();
  for (const [, id, label] of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([^<]*)<\/tool-tip>/g)) {
    const n = /^(\d+) contributions? on/.exec(label.trim());
    counts.set(id, n ? Number(n[1]) : 0);
  }
  const days = [];
  for (const [cell] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = /data-date="([^"]+)"/.exec(cell)?.[1];
    const id = /\bid="([^"]+)"/.exec(cell)?.[1];
    const level = Number(/data-level="(\d)"/.exec(cell)?.[1] ?? 0);
    if (date) days.push({ date, level, count: (id && counts.get(id)) || 0 });
  }
  if (!days.length) throw new Error("contributions: calendar not found in the page");
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

function streaks(days) {
  let longest = { length: 0, from: null, to: null };
  let run = { length: 0, from: null, to: null };
  for (const d of days) {
    if (d.count > 0) {
      run = run.length ? { ...run, length: run.length + 1, to: d.date } : { length: 1, from: d.date, to: d.date };
      if (run.length > longest.length) longest = run;
    } else run = { length: 0, from: null, to: null };
  }
  // Today may simply not have started yet, so a streak that ended yesterday
  // still counts as current.
  let i = days.length - 1;
  if (days[i].count === 0) i--;
  let current = { length: 0, from: null, to: null };
  for (; i >= 0 && days[i].count > 0; i--) {
    current = { length: current.length + 1, from: days[i].date, to: current.to ?? days[i].date };
  }
  return { current, longest };
}

const date = (iso, opts = { day: "numeric", month: "short", year: "numeric" }) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { ...opts, timeZone: "UTC" });
const num = (n) => n.toLocaleString("en-GB");
const range = (s) => (s.length ? (s.from === s.to ? date(s.from) : `${date(s.from)} – ${date(s.to)}`) : "No contributions yet");

async function collect() {
  const [repos, prs, commits, days] = await Promise.all([
    api(`/users/${USER}/repos?per_page=100&type=owner`),
    api(`/search/issues?q=${encodeURIComponent(`author:${USER} type:pr`)}&per_page=1`),
    api(`/search/commits?q=${encodeURIComponent(`author:${USER}`)}&per_page=1`),
    calendar(),
  ]);
  const own = repos.filter((r) => !r.fork && r.name !== USER);
  const byLanguage = new Map();
  for (const r of own) if (r.language) byLanguage.set(r.language, (byLanguage.get(r.language) ?? 0) + 1);
  return {
    days,
    contributions: days.reduce((s, d) => s + d.count, 0),
    activeDays: days.filter((d) => d.count > 0).length,
    repositories: own.length,
    stars: own.reduce((s, r) => s + r.stargazers_count, 0),
    pullRequests: prs.total_count,
    commits: commits.total_count,
    languages: [...byLanguage].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
    withLanguage: [...byLanguage.values()].reduce((s, n) => s + n, 0),
    ...streaks(days),
  };
}

/* ---------------------------------------------------------------- drawing */

const card = (W, H, p) => `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="${p.ground}" stroke="${p.rule}"/>`;
const hair = (x, y, w, fill) => `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${fill}"/>`;
const title = (str, p, x = 40, y = 62) => text(str, { font: fonts.display, size: 30, x, y, fill: p.ink });

function overview(s, p) {
  const W = 600;
  const H = 320;
  const rows = [
    ["Contributions in the last year", num(s.contributions)],
    ["Commits, all time", num(s.commits)],
    ["Pull requests", num(s.pullRequests)],
    ["Public repositories", num(s.repositories)],
    ["Stars earned", num(s.stars)],
  ];
  const out = [card(W, H, p), title("On GitHub", p)];
  rows.forEach(([term, value], i) => {
    const y = 92 + i * 44;
    out.push(hair(40, y, W - 80, p.rule));
    out.push(text(term, { font: fonts.sans, size: 19, x: 40, y: y + 29, fill: p.ink2 }));
    out.push(text(value, { font: fonts.monoMedium, size: 19, x: W - 40, y: y + 29, fill: p.ink, anchor: "end" }));
  });
  return svg({
    width: W,
    height: H,
    title: "On GitHub: " + rows.map(([t, v]) => `${t}: ${v}`).join("; "),
    body: out.join("\n"),
  });
}

function streak(s, p) {
  const W = 600;
  const H = 320;
  const out = [card(W, H, p), title("Streak", p)];
  const col = (x, label, run) => {
    out.push(text(num(run.length), { font: fonts.figure, size: 64, x, y: 166, fill: p.accentStrong }));
    const fw = measure(num(run.length), fonts.figure, 64);
    out.push(text(run.length === 1 ? "day" : "days", { font: fonts.sans, size: 19, x: x + fw + 10, y: 166, fill: p.ink2 }));
    out.push(text(label, { font: fonts.sansMedium, size: 19, x, y: 202, fill: p.ink }));
    out.push(text(range(run), { font: fonts.mono, size: 14, x, y: 228, fill: p.ink3 }));
  };
  col(40, "Current streak", s.current);
  col(320, "Longest this year", s.longest);
  out.push(`<rect x="300" y="104" width="1" height="132" fill="${p.rule}"/>`);
  out.push(hair(40, 256, W - 80, p.rule));
  out.push(text("Days with contributions", { font: fonts.sans, size: 19, x: 40, y: 290, fill: p.ink2 }));
  out.push(
    text(`${num(s.activeDays)} of ${num(s.days.length)}`, { font: fonts.monoMedium, size: 19, x: W - 40, y: 290, fill: p.ink, anchor: "end" }),
  );
  return svg({
    width: W,
    height: H,
    title: `Current streak ${s.current.length} days (${range(s.current)}); longest this year ${s.longest.length} days (${range(s.longest)}); ${s.activeDays} of ${s.days.length} days with contributions`,
    body: out.join("\n"),
  });
}

function languages(s, p, mode) {
  const W = 1200;
  const H = 190;
  // Berry and slate, alternated so neighbouring segments never blend.
  const shades =
    mode === "light"
      ? ["#9c2a6e", "#1c2433", "#d58fbd", "#6f7d93", "#e9b8d9", "#a7b5c4"]
      : ["#e07ab8", "#f1f7fb", "#ad5893", "#909ca6", "#e9b8d9", "#616a75"];
  const top = s.languages.slice(0, 5);
  const rest = s.languages.slice(5).reduce((n, [, c]) => n + c, 0);
  const items = rest ? [...top, ["Other", rest]] : top;

  const out = [card(W, H, p), title("Most used languages", p)];
  out.push(
    text(`Main language of ${s.withLanguage} public repositories`, { font: fonts.mono, size: 14, x: W - 40, y: 60, fill: p.ink3, anchor: "end" }),
  );

  // The bar: one segment per language, 3px apart, ends rounded by a clip.
  const barX = 40;
  const barW = W - 80;
  const gap = 3;
  const usable = barW - gap * (items.length - 1);
  let x = barX;
  const segs = items.map(([, n], i) => {
    const w = (n / s.withLanguage) * usable;
    const r = `<rect x="${x.toFixed(1)}" y="88" width="${w.toFixed(1)}" height="14" fill="${shades[i]}"/>`;
    x += w + gap;
    return r;
  });
  out.push(`<clipPath id="bar"><rect x="${barX}" y="88" width="${barW}" height="14" rx="7"/></clipPath>`);
  out.push(`<g clip-path="url(#bar)">${segs.join("")}</g>`);

  // The key, in one row, spaced by each entry's own width.
  let kx = barX;
  for (const [i, [name, n]] of items.entries()) {
    const pct = `${Math.round((n / s.withLanguage) * 100)}%`;
    out.push(`<rect x="${kx}" y="134" width="12" height="12" rx="3" fill="${shades[i]}"/>`);
    out.push(text(name, { font: fonts.sansMedium, size: 18, x: kx + 20, y: 146, fill: p.ink }));
    const nw = measure(name, fonts.sansMedium, 18);
    out.push(text(pct, { font: fonts.mono, size: 15, x: kx + 28 + nw, y: 146, fill: p.ink3 }));
    kx += 28 + nw + measure(pct, fonts.mono, 15) + 34;
  }

  return svg({
    width: W,
    height: H,
    title:
      "Most used languages, by main language of public repositories: " +
      items.map(([name, n]) => `${name} ${Math.round((n / s.withLanguage) * 100)}%`).join(", "),
    body: out.join("\n"),
  });
}

function activity(s, p) {
  const lead = new Date(`${s.days[0].date}T00:00:00Z`).getUTCDay(); // weeks run Sunday to Saturday
  const cells = [...Array(lead).fill(null), ...s.days];
  const weeks = Math.ceil(cells.length / 7);
  const W = 1200;
  const gridX = 84;
  const gridY = 118;
  // The weeks fill the card's width, 4px apart.
  const step = Math.floor(((W - 40 - gridX + 4) / weeks) * 10) / 10;
  const cell = step - 4;
  const H = gridY + 7 * step + 58;

  const out = [card(W, H, p)];
  out.push(text(num(s.contributions), { font: fonts.display, size: 30, x: 40, y: 62, fill: p.accentStrong }));
  const fw = measure(num(s.contributions), fonts.display, 30);
  out.push(text("contributions in the last year", { font: fonts.display, size: 30, x: 40 + fw + 10, y: 62, fill: p.ink }));

  // Month names over the first week that starts in each month. A label too
  // close to the next one (the part-month at the left edge) is dropped.
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const labels = [];
  for (let w = 0; w < weeks; w++) {
    const first = cells.slice(w * 7, w * 7 + 7).find(Boolean);
    const m = first && new Date(`${first.date}T00:00:00Z`).getUTCMonth();
    if (first && m !== labels.at(-1)?.m) labels.push({ w, m });
  }
  labels.forEach((l, i) => {
    const next = labels[i + 1];
    if ((next && next.w - l.w < 3) || weeks - l.w < 3) return;
    out.push(text(MONTHS[l.m], { font: fonts.mono, size: 13, x: gridX + l.w * step, y: gridY - 12, fill: p.ink3 }));
  });
  [
    ["Mon", 1],
    ["Wed", 3],
    ["Fri", 5],
  ].forEach(([d, r]) => out.push(text(d, { font: fonts.mono, size: 13, x: 40, y: gridY + r * step + 12, fill: p.ink3 })));

  /*
    Motion. GitHub shows this file as an image, so it cannot be hovered the way
    the portfolio's calendar can. The closest honest equivalent: the weeks
    come in left to right when the image loads, then the portfolio's day note
    moves between the busiest days of the year, one at a time, on a loop.
    With reduced motion the grid is drawn at once and the busiest day's note
    simply stays put. Renderers without CSS animation show the plain grid.
  */
  const busiest = s.days
    .filter((d) => d.count > 0)
    .sort((a, b) => b.count - a.count || b.date.localeCompare(a.date))
    .slice(0, 4);
  const slot = 3.2; // seconds each note is shown for
  const loop = slot * busiest.length;
  const share = 100 / Math.max(busiest.length, 1);
  out.push(`<style>
.wk{animation:wk .5s ease-out both}
@keyframes wk{from{opacity:0}to{opacity:1}}
.n{opacity:0;animation:n ${loop}s ease-in-out infinite}
@keyframes n{0%{opacity:0}${(share * 0.12).toFixed(2)}%{opacity:1}${(share * 0.88).toFixed(2)}%{opacity:1}${share.toFixed(2)}%{opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.wk,.n{animation:none}.n0{opacity:1}}
</style>`);

  for (let w = 0; w < weeks; w++) {
    const rects = [];
    for (let r = 0; r < 7; r++) {
      const d = cells[w * 7 + r];
      if (d) rects.push(`<rect x="${gridX + w * step}" y="${gridY + r * step}" width="${cell}" height="${cell}" rx="3" fill="${p.levels[d.level]}"/>`);
    }
    out.push(`<g class="wk" style="animation-delay:${w * 28}ms">${rects.join("")}</g>`);
  }

  const countLabel = (n) => (n === 1 ? "1 contribution" : `${n} contributions`);
  const dayLabel = (iso) => date(iso, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).replace(",", "");
  busiest.forEach((d, i) => {
    const at = lead + s.days.indexOf(d);
    const cx = gridX + Math.floor(at / 7) * step;
    const cy = gridY + (at % 7) * step;
    const a = countLabel(d.count);
    const b = dayLabel(d.date);
    const aw = measure(a, fonts.sansMedium, 15);
    const bw = measure(b, fonts.mono, 12);
    const nw = 12 + aw + 10 + bw + 12;
    const nh = 32;
    const nx = Math.min(Math.max(cx + cell / 2 - nw / 2, 16), W - 16 - nw);
    const ny = cy - 8 - nh;
    out.push(
      `<g class="n n${i}" style="animation-delay:${(1.8 + i * slot).toFixed(1)}s">`,
      `<rect x="${cx - 2}" y="${cy - 2}" width="${cell + 4}" height="${cell + 4}" rx="4" fill="none" stroke="${p.ink}" stroke-width="1.5"/>`,
      `<rect x="${nx}" y="${ny}" width="${nw}" height="${nh}" rx="4" fill="${p.panel}" stroke="${p.ruleStrong}"/>`,
      text(a, { font: fonts.sansMedium, size: 15, x: nx + 12, y: ny + 21, fill: p.ink }),
      text(b, { font: fonts.mono, size: 12, x: nx + 12 + aw + 10, y: ny + 21, fill: p.ink3 }),
      `</g>`,
    );
  });

  // Legend, bottom right; dates covered, bottom left.
  const ly = H - 34;
  out.push(text(`${date(s.days[0].date)} – ${date(s.days.at(-1).date)}`, { font: fonts.mono, size: 13, x: gridX, y: ly + 12, fill: p.ink3 }));
  let lx = W - 40 - measure("More", fonts.mono, 13);
  out.push(text("More", { font: fonts.mono, size: 13, x: lx, y: ly + 12, fill: p.ink3 }));
  lx -= 8;
  for (let l = 4; l >= 0; l--) {
    lx -= cell;
    out.push(`<rect x="${lx}" y="${ly}" width="${cell}" height="${cell}" rx="3" fill="${p.levels[l]}"/>`);
    lx -= 4;
  }
  out.push(text("Less", { font: fonts.mono, size: 13, x: lx - 4, y: ly + 12, fill: p.ink3, anchor: "end" }));

  return svg({
    width: W,
    height: H,
    title:
      `${num(s.contributions)} contributions on GitHub between ${date(s.days[0].date)} and ${date(s.days.at(-1).date)}. ` +
      (busiest.length ? `Busiest days: ${busiest.map((d) => `${d.count} on ${date(d.date)}`).join(", ")}.` : ""),
    body: out.join("\n"),
  });
}

const stats = await collect().catch((e) => {
  console.error(`Could not read GitHub data, nothing was written. ${e.message}`);
  process.exit(1);
});

for (const mode of ["light", "dark"]) {
  const p = palettes[mode];
  write(`assets/generated/overview-${mode}.svg`, overview(stats, p));
  write(`assets/generated/streak-${mode}.svg`, streak(stats, p));
  write(`assets/generated/languages-${mode}.svg`, languages(stats, p, mode));
  write(`assets/generated/activity-${mode}.svg`, activity(stats, p));
}
console.log(
  `Stats written: ${stats.contributions} contributions, ${stats.repositories} repos, streak ${stats.current.length}/${stats.longest.length}.`,
);
