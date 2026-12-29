import { build } from 'esbuild'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  outfile: 'game.js',
  minify: true,
  target: 'safari15',
  legalComments: 'inline',
})
let files = [
  'index.html',
  'game.js',
  'style.css',
  'game.webmanifest',
  ...readdirSync('assets', { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => f.parentPath.replaceAll('\\', '/') + '/' + f.name),
].sort()
let hash = createHash('sha256')
for (const f of files) hash.update(f).update(readFileSync(f))
writeFileSync(
  'sw.js',
  'const cacheName="villa-' +
    hash.digest('hex').slice(0, 14) +
    '",files=' +
    JSON.stringify(files) +
    ';\n' +
    readFileSync('src/offline.js', 'utf8'),
)
