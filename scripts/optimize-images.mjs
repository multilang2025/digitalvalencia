// Resizes and compresses the masters in assets/images/ to WebP: node scripts/optimize-images.mjs <output folder>
// Then upload the folder's content to img/ in the Supabase bucket digitalvalencia-assets with cache-control max-age=31536000.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const out = process.argv[2]
if (!out) throw new Error('usage: node scripts/optimize-images.mjs <output folder>')
const IN = 'assets/images'
// Widths must match app/data/images.js.
const jobs = [
  ['hero-ciutat-de-les-arts.jpg', 'hero-ciutat', [480, 640, 828, 1080, 1376], 74],
  ['mike-bastin.jpg', 'mike-bastin', [96, 192, 389], 82],
  ...fs.readdirSync(path.join(IN, 'services')).map((f) => [`services/${f}`, `services/${path.parse(f).name}`, [480, 640, 828, 1080, 1344], 78]),
  ...fs.readdirSync(path.join(IN, 'guides')).map((f) => [`guides/${f}`, `guides/${path.parse(f).name}`, [480, 640, 828, 1080, 1280, 1600], 78]),
]
for (const [src, name, widths, quality] of jobs) {
  fs.mkdirSync(path.dirname(path.join(out, name)), { recursive: true })
  for (const width of widths) {
    await sharp(path.join(IN, src)).resize({ width }).webp({ quality, effort: 6, smartSubsample: true }).toFile(path.join(out, `${name}-${width}.webp`))
  }
}
