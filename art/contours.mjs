/** Draws the fictional coverage map: contour lines of an invented landscape. Run: node art/contours.mjs */
import fs from "node:fs";
const W = 1200, H = 820, S = 10;
const hills = [[250, 210, 190, 1], [520, 120, 150, 0.6], [930, 260, 230, 1.15], [760, 640, 210, 0.9], [330, 640, 240, 0.75], [1130, 720, 160, 0.7], [60, 470, 150, 0.5]];
const h = (x, y) => hills.reduce((s, [a, b, r, k]) => s + k * Math.exp(-((x - a) ** 2 + ((y - b) * 1.15) ** 2) / (2 * (r * 0.62) ** 2)), 0)
  + 0.05 * Math.sin(x / 63 + y / 91) + 0.035 * Math.sin(y / 47 - x / 120) + 0.02 * Math.sin(x / 29) * Math.cos(y / 33);
const f = (n) => n.toFixed(1).replace(/\.0$/, "");
function contour(level) {
  const seg = [];
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) {
    const c = [[x, y], [x + S, y], [x + S, y + S], [x, y + S]], v = c.map(([a, b]) => h(a, b) - level), p = [];
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (v[i] > 0 !== v[j] > 0) { const t = v[i] / (v[i] - v[j]); p.push([c[i][0] + (c[j][0] - c[i][0]) * t, c[i][1] + (c[j][1] - c[i][1]) * t]); } }
    if (p.length >= 2) seg.push([p[0], p[1]]); if (p.length === 4) seg.push([p[2], p[3]]);
  }
  const key = (p) => `${f(p[0])},${f(p[1])}`, map = new Map();
  seg.forEach((s, i) => s.forEach((p) => map.set(key(p), [...(map.get(key(p)) || []), i])));
  const used = new Set(); let d = "";
  const walk = (i, from) => { const line = []; let cur = i, p = from; while (cur !== undefined && !used.has(cur)) { used.add(cur); const s = seg[cur]; p = key(s[0]) === key(p) ? s[1] : s[0]; line.push(p); cur = (map.get(key(p)) || []).find((k) => !used.has(k)); } return line; };
  seg.forEach((s, i) => { if (used.has(i)) return; const a = walk(i, s[0]); const rest = (map.get(key(s[0])) || []).find((k) => !used.has(k)); const b = rest === undefined ? [] : walk(rest, s[0]);
    const line = [...b.reverse(), s[0], ...a]; if (line.length < 6) return; d += "M" + line.filter((_, k) => k % 2 === 0 || k === line.length - 1).map(key).join("L"); });
  return d;
}
let paths = "";
for (let i = 0; i < 17; i++) paths += `<path d="${contour(0.12 + i * 0.07)}" stroke-opacity="${i % 4 === 0 ? 0.55 : 0.26}"/>`;
fs.writeFileSync("public/images/brand/coverage.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke="#17382F" stroke-width="1.2" stroke-linejoin="round">${paths}<path d="M-10 365C120 330 180 420 300 430S470 330 600 360 700 480 820 470 1010 470 1210 540" stroke="#A74A2E" stroke-opacity=".8" stroke-width="2.4"/><path d="M600 360C640 260 690 200 680 -10M430 385C450 520 520 640 500 830" stroke="#A74A2E" stroke-opacity=".5" stroke-width="1.6"/></svg>`);
