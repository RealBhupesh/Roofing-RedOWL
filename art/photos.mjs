/**
 * Builds every photo in public/images from the licensed originals.
 * Run: npm run images   (originals are cached in art/.cache, which is not committed)
 * Sources, authors and licences: content/credits.ts
 */
import fs from "node:fs";
import sharp from "sharp";

const cache = "art/.cache/photos";
const out = "public/images";
const sources = {
  hero: ["1789684290015-1231896d5549", 3600],
  shingles: ["1573876384005-dabc14a8ccbd", 2400],
  roofer: ["1635424710928-0544e8512eae", 3000],
  storm: ["1589723656159-21fa9ed8f7c3", 3785],
  stormfield: ["1488812690953-601000f207e4", 3600],
  shinglehouse: ["1768067437750-f18d26d3397b", 4800],
  ranch: ["1706800051830-9a441835bc1a", 4928],
  bungalow: ["1572120360610-d971b9d7767c", 4200],
  cedar: ["1770044001869-12315d4d6884", 4200],
  stormhouse: ["1638529241329-aa063b0e9f62", 4200],
  seam: ["1779941373840-a93f6e0d5db0", 4200],
  about: ["1785471722707-7231b1effb8a", 3000],
};

fs.mkdirSync(cache, { recursive: true });
for (const dir of ["hero", "services", "projects", "brand", "anatomy", "materials"])
  fs.mkdirSync(`${out}/${dir}`, { recursive: true });

for (const [name, [id, width]] of Object.entries(sources)) {
  const file = `${cache}/${name}.jpg`;
  if (fs.existsSync(file)) continue;
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=${width}&q=90&fm=jpg`);
  if (!res.ok) throw new Error(`${name}: ${res.status}`);
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

/** box is [left, top, right, bottom] as fractions of the original. */
async function photo(name, target, { box = [0, 0, 1, 1], ratio, width = 2200, grade = {} }) {
  const src = sharp(`${cache}/${name}.jpg`);
  const { width: w, height: h } = await src.metadata();
  const [l, t, r, b] = box;
  const { hue = 0, saturation = 0.82, brightness = 1, warm = true } = grade;
  let img = sharp(
    await src
      .extract({ left: Math.round(l * w), top: Math.round(t * h), width: Math.round((r - l) * w), height: Math.round((b - t) * h) })
      .toBuffer(),
  ).resize({ width, height: Math.round(width / ratio), fit: "cover", withoutEnlargement: false });
  img = img.modulate({ saturation, brightness, hue });
  // A shared, slightly warm print grade so pictures by nine photographers sit together.
  if (warm) img = img.linear([1.0, 0.985, 0.945], [3, 4, 6]);
  await img.webp({ quality: 80, effort: 6 }).toFile(`${out}/${target}.webp`);
}

await photo("shingles", "services/roof-replacement", { ratio: 4 / 3, grade: { saturation: 0.25 } });
await photo("roofer", "services/roof-repair", { box: [0.2, 0, 1, 1], ratio: 4 / 3, grade: { saturation: 0.62 } });
await photo("stormfield", "services/storm-damage", { box: [0.22, 0, 0.97, 0.73], ratio: 4 / 3, grade: { saturation: 0.7, brightness: 1.08 } });

const P = {
  "shingle-style-house": ["shinglehouse", [0, 0, 1, 0.9], [0.36, 0.08, 0.84, 0.46]],
  "copper-ranch": ["ranch", [0.02, 0.12, 0.98, 0.86], [0.3, 0.3, 0.72, 0.62]],
  "craftsman-bungalow": ["bungalow", [0, 0, 1, 1], [0.24, 0.14, 0.8, 0.6]],
  "cedar-dormers": ["cedar", [0, 0, 1, 1], [0.55, 0.4, 1, 0.92]],
  "adobe-cottage": ["stormhouse", [0, 0.02, 1, 1], [0.16, 0.38, 0.8, 0.82]],
  "standing-seam-farmhouse": ["seam", [0, 0, 1, 1], [0.5, 0.12, 0.98, 0.66]],
};
for (const [slug, [name, main, detail]] of Object.entries(P)) {
  const grade = { saturation: name === "shinglehouse" ? 0.72 : name === "stormhouse" ? 0.88 : 0.8 };
  await photo(name, `projects/${slug}`, { box: main, ratio: 3 / 2, width: 2400, grade });
  await photo(name, `projects/${slug}-detail`, { box: detail, ratio: 4 / 3, width: 1600, grade });
}
await photo("about", "brand/porch", { ratio: 3 / 2, width: 2400 });
await photo("storm", "brand/storm-gable", { ratio: 16 / 10, width: 2600, box: [0, 0.16, 0.997, 0.99], grade: { hue: -36, saturation: 0.5, brightness: 0.86, warm: false } });

// Hero: sky removed (art/cutout.mjs), wall vents retouched (art/retouch.py).
await sharp("art/.cache/hero-clean.png").webp({ quality: 84, alphaQuality: 95, effort: 6 }).toFile(`${out}/hero/gable.webp`);

// 3D renders from art/roof.py
for (const n of ["1-deck", "2-shield", "3-underlay", "4-shingles", "5-ridge"])
  await sharp(`art/.cache/renders/${n}.png`).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(`${out}/anatomy/${n.slice(2)}.webp`);
for (const n of ["asphalt", "metal", "copper", "cedar", "slate"])
  await sharp(`art/.cache/renders/m-${n}.png`).webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(`${out}/materials/${n}.webp`);
