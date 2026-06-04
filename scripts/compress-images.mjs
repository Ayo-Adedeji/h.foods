import sharp from 'sharp'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const assetsDir = path.join(__dirname, '../src/assets')
const backupDir = path.join(__dirname, '../src/assets/_originals')

// Extensions to compress
const IMG_EXTS = ['.jpg', '.jpeg', '.JPG', '.JPEG', '.png', '.PNG']

// Skip these files
const SKIP = ['react.svg', 'vite.svg', 'index.js', 'video 1.mp4']

// Make backup dir
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir)

const files = fs.readdirSync(assetsDir).filter(f => {
  const ext = path.extname(f)
  return IMG_EXTS.includes(ext) && !SKIP.includes(f)
})

console.log(`Compressing ${files.length} images...\n`)

let totalBefore = 0
let totalAfter = 0

for (const file of files) {
  const src = path.join(assetsDir, file)
  const stat = fs.statSync(src)
  totalBefore += stat.size

  // Backup original
  const backupPath = path.join(backupDir, file)
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(src, backupPath)
  }

  // Compress: resize to max 1400px wide, JPEG 82% quality
  const tmpPath = src + '.tmp'
  try {
    await sharp(src)
      .resize({ width: 1400, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(tmpPath)

    const newStat = fs.statSync(tmpPath)
    fs.renameSync(tmpPath, src)
    totalAfter += newStat.size

    const before = (stat.size / 1024 / 1024).toFixed(2)
    const after = (newStat.size / 1024 / 1024).toFixed(2)
    const saved = (((stat.size - newStat.size) / stat.size) * 100).toFixed(0)
    console.log(`✓ ${file.padEnd(45)} ${before}MB → ${after}MB  (-${saved}%)`)
  } catch (err) {
    if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath)
    console.log(`✗ ${file} — skipped (${err.message})`)
  }
}

const savedTotal = ((totalBefore - totalAfter) / 1024 / 1024).toFixed(1)
const savedPct = (((totalBefore - totalAfter) / totalBefore) * 100).toFixed(0)
console.log(`\n✅ Done! Saved ${savedTotal}MB (${savedPct}% reduction)`)
console.log(`   Originals backed up to src/assets/_originals/`)
