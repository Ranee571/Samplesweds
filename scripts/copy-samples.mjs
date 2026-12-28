import { copyFileSync, existsSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'

// Vite publishes only the gallery and the Malabar app. The invitation samples
// are standalone HTML files at the repo root, so the hosted gallery 404s
// unless they are copied into the build output.
const samples = [
  'First-Birthday.html',
  'Kerala-Housewarming.html',
  'Housewarming.html',
  'Sreelesh-and-Aswathi.html',
  'First-Dance.html',
  'Arabic-Wedding.html',
  'Burgundy-Wedding.html',
  'Noora-and-Ilyas.html',
  'Malabar-Wedding.html'
]

mkdirSync('dist', { recursive: true })

for (const file of samples) {
  const source = resolve(file)
  if (!existsSync(source)) throw new Error(`Missing invitation sample: ${file}`)
  copyFileSync(source, resolve('dist', file))
}

console.log(`Copied ${samples.length} invitation samples into dist/`)
