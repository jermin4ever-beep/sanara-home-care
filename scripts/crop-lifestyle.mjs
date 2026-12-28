import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/images');
const RAW = path.join(ROOT, 'raw-collages');
const OUT = path.join(ROOT, 'lifestyle');
const TRIM = 12;

fs.mkdirSync(OUT, { recursive: true });

function scoreRowWhite(data, width, y, channels) {
  let white = 0;
  const row = y * width * channels;
  for (let x = 0; x < width; x++) {
    const i = row + x * channels;
    if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) white++;
  }
  return white / width;
}

function scoreColWhite(data, width, height, x, channels) {
  let white = 0;
  for (let y = 0; y < height; y++) {
    const i = (y * width + x) * channels;
    if (data[i] > 240 && data[i + 1] > 240 && data[i + 2] > 240) white++;
  }
  return white / height;
}

function findPeaks(scores, minVal, minSep) {
  const peaks = [];
  for (let i = 2; i < scores.length - 2; i++) {
    if (scores[i] < minVal) continue;
    if (scores[i] >= scores[i - 1] && scores[i] >= scores[i + 1]) {
      if (!peaks.length || i - peaks[peaks.length - 1] >= minSep) peaks.push(i);
      else if (scores[i] > scores[peaks[peaks.length - 1]]) peaks[peaks.length - 1] = i;
    }
  }
  return peaks;
}

function segmentsFromCuts(size, cuts) {
  const all = [0, ...cuts, size].sort((a, b) => a - b);
  const segs = [];
  for (let i = 0; i < all.length - 1; i++) {
    if (all[i + 1] - all[i] > 60) segs.push([all[i], all[i + 1]]);
  }
  return segs;
}

function equalGrid(width, height, cols, rows) {
  const panels = [];
  let idx = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x0 = Math.round((width * c) / cols);
      const x1 = Math.round((width * (c + 1)) / cols);
      const y0 = Math.round((height * r) / rows);
      const y1 = Math.round((height * (r + 1)) / rows);
      panels.push(trimRect(x0, y0, x1, y1, idx++));
    }
  }
  return panels;
}

function trimRect(x0, y0, x1, y1, index) {
  const left = Math.min(x0 + TRIM, x1 - 2);
  const top = Math.min(y0 + TRIM, y1 - 2);
  const right = Math.max(x1 - TRIM, left + 1);
  const bottom = Math.max(y1 - TRIM, top + 1);
  return { index, left, top, width: right - left, height: bottom - top };
}

async function extractPanels(filePath, forced) {
  if (forced) {
    const meta = await sharp(filePath).metadata();
    return {
      width: meta.width,
      height: meta.height,
      panels: equalGrid(meta.width, meta.height, forced.cols, forced.rows),
      rows: forced.rows,
      cols: forced.cols,
      mode: 'forced',
    };
  }

  const img = sharp(filePath);
  const { width, height, channels } = await img.metadata();
  const { data } = await img.raw().ensureAlpha().toBuffer({ resolveWithObject: true });
  const ch = channels || 4;

  const rowScores = Array.from({ length: height }, (_, y) => scoreRowWhite(data, width, y, ch));
  const colScores = Array.from({ length: width }, (_, x) => scoreColWhite(data, width, height, x, ch));

  // Ignore outer frames
  for (let i = 0; i < 10; i++) {
    rowScores[i] = 0;
    rowScores[height - 1 - i] = 0;
    colScores[i] = 0;
    colScores[width - 1 - i] = 0;
  }

  const rowPeaks = findPeaks(rowScores, 0.55, Math.floor(height * 0.18));
  const colPeaks = findPeaks(colScores, 0.45, Math.floor(width * 0.18));

  let rows = segmentsFromCuts(height, rowPeaks);
  let cols = segmentsFromCuts(width, colPeaks);

  // Fallbacks for common branded 1536x1024 2x2 collages
  if (cols.length < 2 && width === 1536 && height === 1024) {
    cols = [
      [0, 768],
      [768, 1536],
    ];
  }
  if (rows.length < 2 && width === 1536 && height === 1024) {
    rows = [
      [0, 512],
      [512, 1024],
    ];
  }

  const panels = [];
  let idx = 0;
  for (const [y0, y1] of rows) {
    for (const [x0, x1] of cols) {
      panels.push(trimRect(x0, y0, x1, y1, idx++));
    }
  }

  return { width, height, panels, rows: rows.length, cols: cols.length, mode: 'auto', rowPeaks, colPeaks };
}

async function savePanel(src, panel, dest) {
  await sharp(src)
    .extract({
      left: panel.left,
      top: panel.top,
      width: panel.width,
      height: panel.height,
    })
    .webp({ quality: 86 })
    .toFile(dest);
}

// Layout overrides — prefer equal grids; auto gutter peaks were unreliable on soft white seams
const FORCE = {
  '01a20ebc-1a95-7ab8-ad6b-5561e0a7a047.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1afb-70a9-8568-e9b29849eb0d.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1b31-73c0-9979-b1a68f46dbd2.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1b9f-7850-b3dd-9d42189ff1d4.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1bd5-714b-805e-2a7901be461a.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1b6a-70e9-b6bd-ae3b25326b40.jpg': { cols: 3, rows: 2 },
  '01a20ebc-1c1d-7cb7-b0d2-03ed23449a0d.jpg': { cols: 2, rows: 2 },
  '01a20ebc-1c47-770f-88e4-cccd7a42b6d8.jpg': { cols: 2, rows: 2 },
};

// 1ac7 is 2 landscape on top + 3 portrait on bottom — special geometry
async function panelsFor1ac7(filePath) {
  const { width, height } = await sharp(filePath).metadata();
  // Approximate from visual: top row 2 panels ~55% height, bottom 3 panels
  const midY = Math.round(height * 0.52);
  const top = [
    trimRect(0, 0, Math.round(width / 2), midY, 0),
    trimRect(Math.round(width / 2), 0, width, midY, 1),
  ];
  const third = Math.round(width / 3);
  const bottom = [
    trimRect(0, midY, third, height, 2),
    trimRect(third, midY, third * 2, height, 3),
    trimRect(third * 2, midY, width, height, 4),
  ];
  return { width, height, panels: [...top, ...bottom], rows: 2, cols: 3, mode: 'special-1ac7' };
}

const ASSIGNMENTS = [
  { out: 'companionship-sofa.webp', src: '01a20ebc-1b31-73c0-9979-b1a68f46dbd2.jpg', panel: 0 },
  { out: 'companionship-mug.webp', src: '01a20ebc-1afb-70a9-8568-e9b29849eb0d.jpg', panel: 0 },
  { out: 'outdoor-mobility-cane.webp', src: '01a20ebc-1a95-7ab8-ad6b-5561e0a7a047.jpg', panel: 1 },
  { out: 'outdoor-mobility-walker.webp', src: '01a20ebc-1b9f-7850-b3dd-9d42189ff1d4.jpg', panel: 1 },
  { out: 'grocery-shopping-cart.webp', src: '01a20ebc-1b31-73c0-9979-b1a68f46dbd2.jpg', panel: 3 },
  { out: 'grocery-shopping-produce.webp', src: '01a20ebc-1afb-70a9-8568-e9b29849eb0d.jpg', panel: 3 },
  { out: 'transportation-car-assist.webp', src: '01a20ebc-1a95-7ab8-ad6b-5561e0a7a047.jpg', panel: 2 },
  { out: 'transportation-loading-bags.webp', src: '01a20ebc-1b31-73c0-9979-b1a68f46dbd2.jpg', panel: 2 },
  { out: 'post-procedure-escort.webp', src: '01a20ebc-1afb-70a9-8568-e9b29849eb0d.jpg', panel: 2 },
  { out: 'medication-reminders.webp', src: '01a20ebc-1b6a-70e9-b6bd-ae3b25326b40.jpg', panel: 2 },
  { out: 'daily-living-housekeeping.webp', src: '01a20ebc-1b6a-70e9-b6bd-ae3b25326b40.jpg', panel: 5 },
  { out: 'daily-living-hydration.webp', src: '01a20ebc-1ac7-774b-9488-3bdd6580553d.jpg', panel: 2 },
  { out: 'social-engagement-reading.webp', src: '01a20ebc-1b9f-7850-b3dd-9d42189ff1d4.jpg', panel: 0 },
  { out: 'social-engagement-tablet.webp', src: '01a20ebc-1ac7-774b-9488-3bdd6580553d.jpg', panel: 0 },
  // Labeled collage: keep photo only (exclude caption strip under rounded card)
  { out: 'meal-preparation.webp', src: '01a20ebc-1c1d-7cb7-b0d2-03ed23449a0d.jpg', panel: 0, heightRatio: 0.82 },
];

const cache = new Map();

async function panelsFor(srcName) {
  if (cache.has(srcName)) return cache.get(srcName);
  const full = path.join(RAW, srcName);
  let info;
  if (srcName.includes('1ac7')) {
    info = await panelsFor1ac7(full);
  } else {
    info = await extractPanels(full, FORCE[srcName]);
  }
  console.log(
    `${srcName}: ${info.width}x${info.height} → ${info.rows}x${info.cols || '?'} = ${info.panels.length} panels (${info.mode})`
  );
  info.panels.forEach((p) => console.log(`  #${p.index} @${p.left},${p.top} ${p.width}x${p.height}`));
  cache.set(srcName, info);
  return info;
}

async function main() {
  for (const job of ASSIGNMENTS) {
    const info = await panelsFor(job.src);
    let panel = info.panels[job.panel];
    if (!panel) throw new Error(`Missing panel ${job.panel} in ${job.src} (have ${info.panels.length})`);
    if (job.heightRatio) {
      panel = { ...panel, height: Math.max(40, Math.round(panel.height * job.heightRatio)) };
    }
    const dest = path.join(OUT, job.out);
    await savePanel(path.join(RAW, job.src), panel, dest);
    console.log(`✓ ${job.out} (${fs.statSync(dest).size} bytes) from ${job.src}#${job.panel}`);
  }

  const expected = ASSIGNMENTS.map((a) => a.out).sort();
  const actual = fs.readdirSync(OUT).filter((f) => f.endsWith('.webp')).sort();
  console.log('\nCreated:', actual.join(', '));
  const missing = expected.filter((f) => !actual.includes(f));
  if (missing.length) throw new Error(`Missing outputs: ${missing.join(', ')}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
