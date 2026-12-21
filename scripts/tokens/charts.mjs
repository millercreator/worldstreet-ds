// builds each platform's chart palette from its brand ramp and writes chart-1..6 into platformTheme in tokens/color.tokens.json
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { hexToOklch, contrast } from "./color-math.mjs";

const file = fileURLToPath(new URL("../../tokens/color.tokens.json", import.meta.url));
const doc = JSON.parse(readFileSync(file, "utf8"));
const ramps = doc.ws.color;
const dry = process.argv.includes("--dry");

const SERIES = 6;
const MIN_DELTA = 0.085;
const MIN_CONTRAST = 3;
// hues that read as loss or error; other platforms keep their series out of it
const LOSS = [5, 45];
const RED_BRANDS = new Set(["red", "scarlet", "coral", "rose"]);

const hexAt = (ramp, step) => ramps[ramp][step].$value.hex;
const hueOf = (ramp) => hexToOklch(hexAt(ramp, "500"))[2];
const lab = (hex) => {
  const [L, C, H] = hexToOklch(hex);
  return [L, C * Math.cos((H * Math.PI) / 180), C * Math.sin((H * Math.PI) / 180)];
};
const delta = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
const inLoss = (ramp) => {
  const h = hueOf(ramp);
  return h >= LOSS[0] && h <= LOSS[1];
};

const lightSurfaces = ["#FFFFFF", ramps.zinc["100"].$value.hex];
const darkSurfaces = [ramps.zinc["950"].$value.hex, ramps.zinc["800"].$value.hex];
const LIGHT_STEPS = ["500", "600", "700", "800"];
const DARK_STEPS = ["400", "300", "500", "200"];

// the first step that clears the contrast bar on every surface the chart can sit on
const pick = (ramp, steps, surfaces) =>
  steps.find((s) => surfaces.every((bg) => contrast(hexAt(ramp, s), bg) >= MIN_CONTRAST));

const families = Object.keys(ramps).filter((r) => r !== "zinc");
const resolved = Object.fromEntries(
  families.map((r) => [r, { light: pick(r, LIGHT_STEPS, lightSurfaces), dark: pick(r, DARK_STEPS, darkSurfaces) }]),
);
const usable = families.filter((r) => resolved[r].light && resolved[r].dark);

const platformBrands = [...new Set(Object.values(doc.ws.platform).map((p) => p.$extensions["ws.platform"].ramp))];
const palettes = {};

// hues spread round the wheel from the brand, in an order that keeps neighbouring series apart
const OFFSETS = [0, 180, 120, 300, 60, 240];
const angle = (a, b) => {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
};

for (const brand of platformBrands) {
  const allowed = usable.filter((r) => r === brand || RED_BRANDS.has(brand) || !inLoss(r));
  const chosen = [brand];
  const dist = (r, c) => Math.min(delta(hexAt(r, resolved[r].light), hexAt(c, resolved[c].light)), delta(hexAt(r, resolved[r].dark), hexAt(c, resolved[c].dark)));
  for (const offset of OFFSETS.slice(1)) {
    const target = (hueOf(brand) + offset) % 360;
    const pool = allowed
      .filter((r) => !chosen.includes(r) && Math.min(...chosen.map((c) => dist(r, c))) >= MIN_DELTA)
      .sort((x, y) => angle(hueOf(x), target) - angle(hueOf(y), target));
    if (!pool.length) throw new Error(`${brand}: no series left for hue offset ${offset}`);
    chosen.push(pool[0]);
  }
  palettes[brand] = chosen;
}

if (dry) {
  for (const [b, c] of Object.entries(palettes)) console.log(b.padEnd(8), c.map((r) => `${r}${resolved[r].light}/${resolved[r].dark}`).join("  "));
  process.exit(0);
}

for (const [name, p] of Object.entries(doc.ws.platform)) {
  const palette = palettes[p.$extensions["ws.platform"].ramp];
  for (const mode of ["light", "dark"]) {
    const theme = doc.platformTheme[name][mode];
    palette.forEach((r, i) => {
      theme[`chart-${i + 1}`] = { $type: "color", $value: `{ws.color.${r}.${resolved[r][mode]}}` };
    });
  }
}
writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
console.log(`charts: wrote ${SERIES} series to ${Object.keys(doc.ws.platform).length} platforms in tokens/color.tokens.json`);
