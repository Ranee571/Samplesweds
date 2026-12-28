import { readFileSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { build } from 'vite'

// Build in memory so the normal hosted version in dist/ stays independent.
const { output } = await build({
  build: {
    write: false,
    modulePreload: false,
    assetsInlineLimit: Number.MAX_SAFE_INTEGER,
    rollupOptions: { input: 'malabar-app.html', output: { inlineDynamicImports: true } },
  },
})
const html = output.find(file => file.fileName === 'malabar-app.html').source
const css = output.find(file => file.fileName.endsWith('.css')).source
const js = output.find(file => file.type === 'chunk' && file.isEntry).code

// Vite inlines imported fonts, but leaves references to public/ untouched.
const types = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp3': 'audio/mpeg' }
const embed = (_, path) => {
  const type = types[extname(path)]
  if (!type) throw new Error(`Unsupported mobile asset: ${path}`)
  return `data:${type};base64,${readFileSync(join('public', path)).toString('base64')}`
}
const page = html
  // A quoted media query can contain ">" without ending the link tag.
  .replace(/<link rel="preload" as="image"(?:[^>"']|"[^"]*"|'[^']*')*>/g, '')
  .replace(/<script[^>]*\bsrc="[^"]+"[^>]*><\/script>/, '')
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace('</body>', () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script></body>`)
  .replace(/\.{1,2}\/(flower\.svg|media\/[\w.-]+)/g, embed)

if (/<script[^>]+\bsrc=|<link rel="stylesheet"|url\(["']?[./]/.test(page)) {
  throw new Error('The mobile file still requires external assets.')
}
writeFileSync('Malabar-Wedding.html', page)
console.log(`Malabar-Wedding.html: ${(Buffer.byteLength(page) / 1e6).toFixed(2)} MB`)
