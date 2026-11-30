// Optimises the original Facebook photos into WebP files and writes src/data/imageMeta.json
// (real pixel sizes, used for width/height attributes).
// Run: npm run images
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const SRC = 'source-media/originals'
const OUT = 'public/assets/images'

// [output name, original file]
const FILES = [
  ['hero-cover', 'cover_photo.jpg'],
  ['season4-poster', 'photo01_season4_countdown_7nov.jpg'],
  ['crowd-banner', 'photo03_feb8_season4_clash.jpg'],
  ...[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19].map((n) => [
    `s3-ceremony-${String(n).padStart(2, '0')}`,
    `photo${String(n).padStart(2, '0')}_apr22_2025.jpg`,
  ]),
  ['s3-trophy-18', 'photo18_apr22_2025.jpg'],
  ['tug-of-war-20', 'photo20_apr22_2025.jpg'],
  ['tug-of-war-21', 'photo21_apr22_2025.jpg'],
  ['crowd-22', 'photo22_apr22_2025.jpg'],
  ['crowd-23', 'photo23_apr22_2025.jpg'],
]

await mkdir(OUT, { recursive: true })
const meta = {}
for (const [name, file] of FILES) {
  const input = path.join(SRC, file)
  const info = await sharp(input).metadata()
  const portrait = info.height > info.width
  const sizes = name === 'hero-cover' ? [640, 960, 1280, 1920] : [640, 1600]
  meta[name] = { width: info.width, height: info.height, sizes: {} }
  for (const w of sizes) {
    const out = await sharp(input)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: w <= 640 ? 74 : 80, effort: 5 })
      .toFile(path.join(OUT, `${name}-${w}.webp`))
    meta[name].sizes[w] = { width: out.width, height: out.height }
  }
  console.log(name, portrait ? '(portrait)' : '', info.width + 'x' + info.height)
}
await writeFile('src/data/imageMeta.json', JSON.stringify(meta, null, 2))
console.log('Wrote src/data/imageMeta.json')
