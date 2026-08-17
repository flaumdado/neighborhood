/**
 * Compute and persist contentHash for house dossiers.
 *
 * Usage:
 *   pnpm provenance:hash
 *   pnpm provenance:hash -- --house=nyan
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { keccak256, toHex } from 'viem'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')
const housesDir = path.join(root, 'data/houses')

const args = process.argv.slice(2)
const one = args.find((a) => a.startsWith('--house='))?.split('=')[1]

const files = fs.readdirSync(housesDir).filter((f) => f.endsWith('.json'))
const targets = one ? files.filter((f) => f === `${one}.json`) : files
if (targets.length === 0) {
  console.error(one ? `Unknown house dossier: ${one}` : 'No house dossiers found')
  process.exit(1)
}

for (const file of targets) {
  const full = path.join(housesDir, file)
  const doc = JSON.parse(fs.readFileSync(full, 'utf8'))
  const rel = String(doc.mediaPath || '')
  if (!rel.startsWith('/')) {
    console.error(`${file}: mediaPath must start with /`)
    process.exit(1)
  }
  const mediaPath = path.join(root, 'public', rel.slice(1))
  if (!fs.existsSync(mediaPath)) {
    console.error(`${file}: media file missing at ${mediaPath}`)
    process.exit(1)
  }

  const bytes = fs.readFileSync(mediaPath)
  const hash = keccak256(toHex(bytes))
  doc.contentHash = hash

  fs.writeFileSync(full, `${JSON.stringify(doc, null, 2)}\n`, 'utf8')
  console.log(`${doc.id}: ${hash}`)
}

console.log('Done.')
