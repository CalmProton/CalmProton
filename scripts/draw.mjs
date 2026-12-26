// Draws everything in art/. No dependencies.
//
//   GITHUB_TOKEN=$(gh auth token) node scripts/draw.mjs
//
// The hero is a proton (two up quarks, one down quark, held together by gluons)
// inside a ring with one spoke per day of the past year's contributions.
// The stats card is a terminal printout of the same data, plus an ASCII avatar.
//
// Everything here is already visible on the public profile.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LOGIN = "CalmProton";
const SINCE = 2018;
const DAYS = 365;

const at = (path) => new URL(path, import.meta.url);
const lettering = JSON.parse(readFileSync(at("lettering.json"), "utf8"));
const portrait = JSON.parse(readFileSync(at("portrait.json"), "utf8"));
const n = (v) => String(Math.round(v * 10) / 10);
const polar = (r, deg) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [r * Math.cos(a), r * Math.sin(a)];
};

const INK = "#4a0d18";
const CREAM = "#fff1ea";

const themes = {
  dark: {
    title: "#fff1ea",
    aside: "#ff9f5a",
    month: "#a98a90",
    // quiet day -> loud day
    ramp: ["#6e3342", "#b23f53", "#f2576b", "#ff9660", "#ffe0ab"],
    now: "#ffffff",
    glow: ["#ff6a5e", 0.34],
    gluon: "#ffb45e",
    sea: "#ff8f86",
  },
  light: {
    title: "#4a0d18",
    aside: "#d2354e",
    month: "#8a6169",
    ramp: ["#edd3cd", "#ffb27d", "#fb6a5f", "#cf2f4e", "#5a101c"],
    now: "#4a0d18",
    glow: ["#ff8a62", 0.42],
    gluon: "#e8791f",
    sea: "#f0675f",
  },
};

// ---------------------------------------------------------------- lettering

function words(key, x, y, size, fill) {
  const s = size / 100;
  return `<path d="${lettering[key].d}" fill="${fill}" transform="translate(${n(x)} ${n(y)}) scale(${s})"/>`;
}

// ------------------------------------------------------------------- quarks
// Each one is drawn around 0,0 and is roughly 100 units across.

const defs = `
<linearGradient id="skin" x1="0" y1=".35" x2="1" y2=".6"><stop offset="0" stop-color="#f9a14c"/><stop offset=".42" stop-color="#fb6f62"/><stop offset="1" stop-color="#fc5470"/></linearGradient>
<linearGradient id="gums" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#f4694f"/><stop offset="1" stop-color="#e0243f"/></linearGradient>`;

const ink = (d, w = 1.6) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, fill, w = 3.6) =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const pupil = (x, y, rx = 4.6, ry = 4) =>
  `<g class="look"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#1d0308"/><circle cx="${x - 1.4}" cy="${y - 1.4}" r="1.1" fill="${CREAM}"/></g>`;

// Up quark one. Runs game servers, and it shows.
const loud = `
${shape("M-49 13C-53-4-50-15-41-24C-30-44 20-50 36-34C51-14 53 14 47 36C42 50 18 53-4 51C-24 50-38 42-38 26L-37 15Z", "url(#skin)")}
${shape("M-37 14C-20 11 2 4 21-5C17 14 7 29-4 39C-17 37-31 32-36 26Z", "url(#gums)", 3)}
${shape("M-37 14C-20 11 2 4 21-5L12 6C-3 13-20 19-36 21Z", CREAM, 2.2)}
${shape("M-36 26C-31 32-17 37-4 39C7 29 17 14 21-5L10 10C5 19-1 26-7 31C-17 30-28 27-36 22Z", CREAM, 2.2)}
${ink("M-26 12.5L-25 18M-15 9.5L-13 16M-4 6L-1 12M7 1.5L9 7M-28 26.3L-29 31M-17.5 29.2L-19 35M-6 31L-3 38M2 22L9 26M9 11L16 12", 1.7)}
${shape("M-46-17C-45-26-31-30-26-24C-21-18-21-7-24-2C-31 1-41 1-45-3C-48-7-47-12-46-17Z", CREAM, 3)}
${shape("M-15-20C-9-32 11-32 15-21C18-10 7-5-4-5C-13-5-18-12-15-20Z", CREAM, 3)}
${pupil(-38, -7)}${pupil(-5, -13, 5, 4.4)}
${ink("M36 6C33 14 40 18 36 27M30 40C26 44 20 46 14 46M-30 44C-24 47-18 48-12 47")}
<path d="M-38-27C-40-52-14-66 10-62C34-58 47-40 47-20C36-27 22-31 6-32C-10-33-26-31-38-27Z" fill="#7f8a45" stroke="${INK}" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M20-59C36-52 45-38 45.5-22C40-25.5 34-28 28-29.5C30-40 27-50 20-59Z" fill="#5f6a33"/>
<path d="M-44-22C-46-27-43-30-38-31C-10-39 26-38 50-23C53-21 53-16 49-16C28-29-12-33-39-21C-41-20-43-20-44-22Z" fill="#99a457" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
${ink("M-24-47C-16-54-6-56 2-55", 2)}`;

// Up quark two. Has already squashed your commits.
const calm = `
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M0-42V-76M0-50C0-60 20-56 20-68" stroke="${INK}" stroke-width="7.5"/><path d="M0-42V-76M0-50C0-60 20-56 20-68" stroke="#ffc46b" stroke-width="3"/></g>
<g fill="${CREAM}" stroke="${INK}" stroke-width="2.8"><circle cx="0" cy="-77" r="6"/><circle cx="20" cy="-69" r="6"/><circle cx="0" cy="-56" r="4.5" fill="#ffc46b"/></g>
${shape("M-48 8C-50-22-30-46 0-46C32-46 51-22 49 10C48 37 28 50 0 50C-28 50-47 36-48 8Z", "url(#skin)")}
${shape("M-37-7C-37-20-8-20-6-7C-5 6-13 12-22 12C-31 12-37 5-37-7Z", CREAM, 3)}
${shape("M4-7C6-21 36-21 37-6C38 7 30 13 20 13C10 13 3 6 4-7Z", CREAM, 3)}
${pupil(-20, 4, 4.8, 4.2)}${pupil(21, 5, 5, 4.4)}
<path d="M-38.5-3.5C-38-22-7-22-4.5-3.5Z" fill="#fb8659"/><path d="M2.5-3C5-23 37-23 38.5-3Z" fill="#fb6a66"/>
${ink("M-39-4.5C-28-2.5-16-2.5-4-4.5M2.5-4C14-2 27-2 39-4", 3.2)}
${ink("M-36-9C-34-20-10-20-7-9M5-9C8-21 34-21 36-9", 2.4)}
${ink("M-20 27C-9 36 12 37 26 25M23 22.5C26 23 28.5 25 29 28.5M-22 24C-22.5 26-22 28-20.5 29.5", 3)}
${ink("M-16-33C-6-38 8-38 18-33M-10-27.5C-3-30 6-30 12-28M38 20C36 28 31 34 25 38")}`;

// The down quark. Upside down, because it is a down quark.
const down = `
${shape("M-45 16C-52-14-36-45-4-47C30-49 50-24 48 6C46 34 30 50 2 50C-24 50-40 38-45 16Z", "url(#skin)")}
${shape("M-26 18C-10 23 14 22 31 13C31 32 18 41 4 41C-12 41-24 33-26 18Z", "url(#gums)", 3)}
<path d="M-9 41C-4 32 16 31 20 37C15 41-2 43-9 41Z" fill="#ff9c8f"/>
${shape("M-26 18C-10 23 14 22 31 13C31 32 18 41 4 41C-12 41-24 33-26 18Z", "none", 3)}
${shape("M-9 20.5L-8 30C-3 31.5 1 31.5 4 31L4 21.2Z", CREAM, 2.4)}${shape("M4 21.2L4 31C9 30.5 13 29.5 16 28.5L16 19Z", CREAM, 2.4)}
${shape("M-40-13C-39-31-13-34-7-20C-3-7-12 7-24 7C-35 7-41-2-40-13Z", CREAM, 3)}
${shape("M0-18C4-34 32-34 36-17C38-3 28 7 17 7C6 7-2-4 0-18Z", CREAM, 3)}
${pupil(-20, -16, 5, 5)}${pupil(17, -16, 3.6, 3.6)}
${ink("M-20-38C-10-42 4-43 14-39M-12-33.5C-6-35.5 0-36 5-34.5M40 14C39 22 36 28 32 32M-3 11.5V12M4 11V11.5")}`;

// ------------------------------------------------------------------- gluons

function spring([x1, y1], [x2, y2], coils, radius) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  const [ux, uy] = [dx / len, dy / len];
  const steps = coils * 14;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * coils * 2 * Math.PI;
    const along = t * len + radius * 0.9 * Math.sin(a);
    const across = radius * Math.cos(a);
    d += `${i ? "L" : "M"}${n(x1 + ux * along - uy * across)} ${n(y1 + uy * along + ux * across)}`;
  }
  return d;
}

// --------------------------------------------------------------------- ring

const INNER = 148;
const REACH = 80;
const GAP = 9; // degrees left open at the top, where the year begins and ends

function ring(days, t) {
  const max = Math.max(...days.map((d) => d.count), 1);
  const step = (360 - GAP) / days.length;
  const buckets = t.ramp.map(() => "");
  let quiet = "";
  let months = "";
  let top = 0;
  let bottom = 0;

  days.forEach((day, i) => {
    const deg = GAP / 2 + step * (i + 0.5);
    const size = Math.sqrt(day.count / max);
    const [x1, y1] = polar(INNER, deg);
    const [x2, y2] = polar(INNER + 4 + size * (REACH - 4), deg);
    top = Math.min(top, y2);
    bottom = Math.max(bottom, y2);
    if (day.count === 0) {
      quiet += `M${n(x1)} ${n(y1)}h0`;
    } else {
      const level = Math.min(t.ramp.length - 1, Math.floor(size * 1.25 * t.ramp.length));
      buckets[level] += `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`;
    }
    const month = new Date(`${day.date}T00:00:00Z`);
    if (month.getUTCDate() === 15) {
      const name = month.toLocaleString("en", { month: "short", timeZone: "UTC" });
      const flip = deg > 90 && deg < 270;
      const s = 0.115;
      months += `<path d="${lettering[name].d}" transform="rotate(${n(deg)}) translate(0 -133) rotate(${flip ? 180 : 0}) translate(${n((-lettering[name].w * s) / 2)} ${flip ? 8 : 0}) scale(${s})"/>`;
    }
  });

  const [lx, ly] = polar(INNER + 3, 360 - GAP / 2 + 2.4);
  const sweep = INNER + REACH / 2;
  const around = 2 * Math.PI * sweep;
  const svg = `
<mask id="sweep" maskUnits="userSpaceOnUse" x="-240" y="-240" width="480" height="480"><circle class="sweep" r="${sweep}" fill="none" stroke="#fff" stroke-width="${REACH + 24}" stroke-dasharray="${n(around)}" transform="rotate(-90)"/></mask>
<g mask="url(#sweep)" fill="none" stroke-linecap="round">
<path d="${quiet}" stroke="${t.ramp[0]}" stroke-width="1.8"/>
${buckets.map((d, i) => d && `<path d="${d}" stroke="${t.ramp[i]}" stroke-width="1.9"/>`).join("\n")}
</g>
<g fill="${t.month}">${months}</g>
<circle class="now" cx="${n(lx)}" cy="${n(ly)}" r="2.8" fill="${t.now}"/>`;
  return { svg, top, bottom };
}

// --------------------------------------------------------------------- hero

function hero(days, t) {
  const at = { loud: [-62, -34], calm: [62, -30], down: [0, 71] };
  const size = 0.77;
  const quark = (name, body, turn = 0) =>
    `<g transform="translate(${at[name].join(" ")}) rotate(${turn}) scale(${size})"><g class="float ${name}">${body}</g></g>`;
  const sea = [
    [-88, 34, 0],
    [84, 46, 2.6],
    [2, -98, 5.1],
  ]
    .map(
      ([x, y, wait]) =>
        `<g class="sea" style="animation-delay:${wait}s"><circle cx="${x - 5}" cy="${y}" r="4.5"/><circle cx="${x + 6}" cy="${y + 3}" r="3.2"/></g>`,
    )
    .join("");

  // Crop to the spokes that are actually there.
  const year = ring(days, t);
  const y = Math.floor(238 + year.top - 8);
  const h = Math.ceil(238 + year.bottom + 8) - y;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${y} 846 ${h}" width="846" height="${h}" role="img" aria-label="Calm. Positive. Hasn't decayed yet.">
<defs>${defs}
<radialGradient id="glow"><stop offset="0" stop-color="${t.glow[0]}" stop-opacity="${t.glow[1]}"/><stop offset=".6" stop-color="${t.glow[0]}" stop-opacity="${n(t.glow[1] * 5) / 10}"/><stop offset="1" stop-color="${t.glow[0]}" stop-opacity="0"/></radialGradient>
</defs>
<style>
.float,.look,.sea,.now{transform-box:fill-box;transform-origin:center}
.sea{opacity:0}
@media (prefers-reduced-motion:no-preference){
.sweep{animation:sweep 2.4s cubic-bezier(.3,0,.2,1) backwards}
.float{animation:float 7s ease-in-out infinite alternate}
.calm{animation-duration:9s;animation-delay:-3s}
.down{animation-duration:8s;animation-delay:-5s}
.look{animation:look 11s ease-in-out infinite}
.calm .look{animation-delay:-4s}
.down .look{animation-delay:-7s}
.gluon{animation:hum 3.6s ease-in-out infinite alternate}
.sea{animation:sea 7.8s ease-in-out infinite}
.now{animation:now 2.4s ease-in-out infinite}
}
@keyframes sweep{from{stroke-dashoffset:${n(2 * Math.PI * (INNER + REACH / 2))}}}
@keyframes float{from{transform:translate(-2px,3px) rotate(-2.5deg)}to{transform:translate(2px,-3px) rotate(2.5deg)}}
@keyframes look{0%,38%,100%{transform:none}42%,60%{transform:translate(5px,1px)}64%,80%{transform:translate(2px,-3px)}84%{transform:none}}
@keyframes hum{from{stroke-width:3.2}to{stroke-width:4.4}}
@keyframes sea{0%,100%{opacity:0;transform:scale(.2)}18%,34%{opacity:.9;transform:none}50%{opacity:0;transform:scale(.2)}}
@keyframes now{0%,100%{transform:none}50%{transform:scale(1.7)}}
</style>
<g transform="translate(238 238)">
<circle r="128" fill="url(#glow)"/>
${year.svg}
<g fill="${t.sea}">${sea}</g>
<g class="gluon" fill="none" stroke="${t.gluon}" stroke-width="3.6" stroke-linejoin="round">
<path d="${spring(at.loud, at.calm, 9, 7)}"/><path d="${spring(at.calm, at.down, 9, 7)}"/><path d="${spring(at.down, at.loud, 9, 7)}"/>
</g>
${quark("loud", loud)}${quark("calm", calm)}${quark("down", down, 180)}
</g>
${words("Calm.", 500, 196, 82, t.title)}
${words("Positive.", 500, 276, 82, t.title)}
${words("Hasn't decayed yet.", 503, 326, 34, t.aside)}
</svg>
`;
}

// ----------------------------------------------------------- project quarks

function sticker(label, body, box) {
  const [, , w, h] = box.split(" ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" width="${w}" height="${h}" role="img" aria-label="${label}">
<defs>${defs}</defs>
<style>
.float,.look{transform-box:fill-box;transform-origin:center}
@media (prefers-reduced-motion:no-preference){.float{animation:float 6s ease-in-out infinite alternate}.look{animation:look 9s ease-in-out infinite}}
@keyframes float{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes look{0%,38%,100%{transform:none}42%,60%{transform:translate(5px,1px)}64%,80%{transform:translate(2px,-3px)}84%{transform:none}}
</style>
<g class="float">${body}</g>
</svg>
`;
}

// -------------------------------------------------------------------- stats

const MONO = "ui-monospace,SFMono-Regular,'SF Mono',Menlo,Consolas,'Liberation Mono',monospace";

const terminals = {
  dark: { rim: "#30363d", user: "#ff7a6b", key: "#ffad66", dots: "#5b4a50", value: "#fff1ea", face: ["#ffa552", "#fb6a62", "#ff5474"], pop: "#fff1ea" },
  light: { rim: "#d0d7de", user: "#c22845", key: "#b4500b", dots: "#cdb5b3", value: "#4a0d18", face: ["#ef7d1a", "#ec4a4f", "#d92b52"], pop: "#4a0d18" },
};
terminals.phone = { ...terminals.dark, back: "#0d1117" };

// textLength pins every line to the same grid whichever monospace font is used.
function line(x, y, size, runs, extra = "") {
  const cols = runs.reduce((sum, [text]) => sum + text.length, 0);
  const spans = runs.map(([text, fill]) => `<tspan fill="${fill}">${text}</tspan>`).join("");
  return `<text x="${n(x)}" y="${n(y)}" font-size="${size}" textLength="${n(cols * size * 0.6)}" ${extra}>${spans}</text>`;
}

function face(rows, x, y, size, t) {
  // Eyes and teeth on dark, ink lines on light: the densest characters stand out.
  const layer = (keep, fill, weight) =>
    rows
      .map((row, i) => {
        const text = [...row].map((c) => (keep(c) ? c : " ")).join("").trimEnd();
        const lead = text.length - text.trimStart().length;
        if (!text.trim()) return "";
        return line(x + lead * size * 0.6, y + (i + 1) * size * 1.2, size, [[text.trimStart(), fill]], `class="row" style="animation-delay:${i * 26}ms" font-weight="${weight}"`);
      })
      .join("");
  const dense = (c) => c === "@";
  return layer((c) => !dense(c), "url(#face)", 600) + layer(dense, t.pop, 600);
}

function printout(sections, x, y, cols, size, t) {
  const lead = Math.round(size * 1.62);
  let i = 0;
  let out = "";
  for (const [title, rows] of sections) {
    if (i) i += 0.6;
    const from = x + (title.length + 1) * size * 0.6;
    const delay = () => `class="row" style="animation-delay:${Math.round(150 + i * 80)}ms"`;
    out += line(x, y + i * lead, size, [[title, t.user]], delay());
    out += `<path d="M${n(from)} ${n(y + i * lead - size * 0.32)}H${n(x + cols * size * 0.6)}" stroke="${t.dots}" ${delay()}/>`;
    i++;
    for (const [key, value] of rows) {
      const dots = ".".repeat(cols - key.length - value.length - 3);
      out += line(x, y + i * lead, size, [[`${key}: `, t.key], [`${dots} `, t.dots], [value, t.value]], delay());
      i++;
    }
  }
  return { svg: out, height: (i - 1) * lead };
}

function card(sections, name) {
  const t = terminals[name];
  const phone = name === "phone";
  const w = phone ? 400 : 846;
  const text = phone ? printout(sections, 18, 34, 43, 14, t) : printout(sections, 332, 45, 54, 15, t);
  const h = phone ? text.height + 56 : text.height + 72;
  const rows = portrait[name];
  const cell = 6.1;
  const art = phone ? "" : face(rows, 34, (h - rows.length * cell * 1.2) / 2 - 2, cell, t);
  const stops = t.face.map((c, i) => `<stop offset="${i / 2}" stop-color="${c}"/>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${n(h)}" width="${w}" height="${n(h)}" role="img" aria-label="GitHub stats for ${LOGIN}">
<defs><linearGradient id="face" gradientUnits="userSpaceOnUse" x1="34" y1="120" x2="290" y2="190">${stops}</linearGradient></defs>
<style>
text{font-family:${MONO};white-space:pre}
@media (prefers-reduced-motion:no-preference){.row{animation:row .25s ease-out backwards}}
@keyframes row{from{opacity:0}}
</style>
<rect x=".5" y=".5" width="${w - 1}" height="${n(h - 1)}" rx="12" fill="${t.back ?? "none"}" stroke="${t.rim}"/>
${art}
${text.svg}
</svg>
`;
}

// --------------------------------------------------------------------- data

async function github() {
  const thisYear = new Date().getUTCFullYear();
  const years = Array.from({ length: thisYear - SINCE + 1 }, (_, i) => SINCE + i);
  const calendar = "contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}";
  const query = `{
    user(login:"${LOGIN}"){
      past:contributionsCollection{${calendar}}
      ${years.map((y) => `y${y}:contributionsCollection(from:"${y}-01-01T00:00:00Z",to:"${y}-12-31T23:59:59Z"){${calendar}}`).join("\n")}
      repositories(first:100,privacy:PUBLIC,isFork:false,ownerAffiliations:OWNER){nodes{languages(first:20){edges{size node{name}}}}}
    }
    merged:search(type:ISSUE,first:100,query:"author:${LOGIN} type:pr is:merged is:public -user:${LOGIN}"){issueCount nodes{...on PullRequest{repository{nameWithOwner}}}}
  }`;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, "content-type": "application/json" },
    body: JSON.stringify({ query }),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  const { data, errors } = await res.json();
  if (errors || !data?.user) throw new Error(`GitHub answered ${JSON.stringify(errors)}`);
  return { ...data, years: years.map((y) => data.user[`y${y}`].contributionCalendar) };
}

const daysOf = (calendar) =>
  calendar.weeks.flatMap((w) => w.contributionDays).map((d) => ({ date: d.date, count: d.contributionCount }));

function streaks(days) {
  let longest = 0;
  let run = 0;
  days.forEach(({ count }, i) => {
    // A quiet today doesn't end a streak until the day is over.
    if (count) run++;
    else if (i < days.length - 1) run = 0;
    longest = Math.max(longest, run);
  });
  return { longest, current: run };
}

function languages(repos) {
  const sizes = {};
  for (const repo of repos) for (const { size, node } of repo.languages.edges) sizes[node.name] = (sizes[node.name] ?? 0) + size;
  const total = Object.values(sizes).reduce((a, b) => a + b, 0);
  return Object.entries(sizes)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([name, size]) => `${name} ${Math.round((size / total) * 100)}%`)
    .join(", ");
}

const { user, merged, years } = await github();
const past = user.past.contributionCalendar;
const days = daysOf(past).slice(-DAYS);
const today = days.at(-1).date;
// An empty year means the request went wrong. Keep yesterday's drawing.
if (!days.some((d) => d.count > 0)) throw new Error("Calendar came back empty");

const streak = streaks(years.flatMap(daysOf).filter((d) => d.date <= today));
const busiest = days.reduce((a, b) => (b.count > a.count ? b : a));
const shortDate = new Date(`${busiest.date}T00:00:00Z`).toLocaleString("en", { month: "short", day: "numeric", timeZone: "UTC" });
const num = (v) => v.toLocaleString("en");
const plural = (v, word) => `${num(v)} ${word}${v === 1 ? "" : "s"}`;

const stats = [
  [
    `${LOGIN.toLowerCase()}@github`,
    [
      ["Languages", languages(user.repositories.nodes)],
      ["Open-source PRs", `${num(merged.issueCount)} merged in ${plural(new Set(merged.nodes.map((p) => p.repository.nameWithOwner)).size, "repo")}`],
      ["Contributions", `${num(years.reduce((sum, y) => sum + y.totalContributions, 0))} since ${SINCE}`],
      ["Longest streak", plural(streak.longest, "day")],
    ],
  ],
  [
    "Past year",
    [
      ["Contributions", num(past.totalContributions)],
      ["Active days", `${days.filter((d) => d.count).length} of ${days.length}`],
      ["Busiest day", `${num(busiest.count)} on ${shortDate}`],
      ["Current streak", plural(streak.current, "day")],
    ],
  ],
];

mkdirSync(at("../art/"), { recursive: true });
const save = (name, svg) => writeFileSync(at(`../art/${name}.svg`), svg);
save("proton-dark", hero(days, themes.dark));
save("proton-light", hero(days, themes.light));
save("quark-loud", sticker("An up quark in a helmet, grinning", loud, "-60 -78 120 136"));
save("quark-calm", sticker("A calm up quark with a commit graph growing out of its head", calm, "-60 -88 120 146"));
for (const name of ["dark", "light", "phone"]) save(`stats-${name}`, card(stats, name));
console.log(`Drew ${days.length} days, ${days[0].date} to ${days.at(-1).date}`);
