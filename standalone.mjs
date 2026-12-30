import { build } from 'esbuild'
import { readFileSync as file, writeFileSync, readdirSync } from 'node:fs'

const text = (path) => file(path, 'utf8')
function data(path) {
  const type = { webp: 'image/webp', png: 'image/png', woff2: 'font/woff2', mp3: 'audio/mpeg' }[
    path.split('.').pop()
  ]
  return 'data:' + type + ';base64,' + file(path).toString('base64')
}
let content = {}
let licenses = []
for (const relative of readdirSync('assets', { recursive: true }).sort()) {
  const path = relative.replaceAll('\\', '/')
  let f = 'assets/' + path
  if (f.endsWith('.txt')) licenses.push(text(f))
  if (
    /^(atlas|photo|face|sina|props|witness|fabric|sky|relief|press|proof|chair|occupied|departure|vacant|return)\.|\.mp3$/.test(
      path,
    )
  )
    content[f] = data(f)
}
const bundle = await build({
  entryPoints: ['src/main.js'],
  bundle: true,
  minify: true,
  write: false,
  target: 'safari15',
  plugins: [
    {
      name: 'inline-files',
      setup(api) {
        api.onLoad({ filter: /src[\\/](mesh|audio|ui)\.js$/ }, (args) => {
          const contents = text(args.path)
            .replace(
              "loader.loadAsync('assets/' + name + '.webp')",
              "loader.loadAsync(embedded['assets/' + name + '.webp'])",
            )
            .replace(
              "fetch('assets/sound/' + name + '.mp3')",
              "fetch(embedded['assets/sound/' + name + '.mp3'])",
            )
            .replace('assets/photo.webp', data('assets/photo.webp'))
          return { contents, loader: 'js' }
        })
      },
    },
  ],
})
const css = text('style.css').replace(/url\((assets\/[^)]+)\)/g, (_, p) => 'url(' + data(p) + ')')
let page = text('index.html')
  .replace(/<link rel="manifest".*\/>/, '')
  .replaceAll('assets/icon.png', data('assets/icon.png'))
  .replace(/<link rel="stylesheet".*\/>/, () => '<style>' + css + '</style>')
  .replace(
    '<script defer src="game.js"></script>',
    () =>
      '<script>const embedded=' +
      JSON.stringify(content) +
      ';' +
      bundle.outputFiles[0].text +
      '</script>',
  )
  .replace(
    '</body>',
    () =>
      '<template id="licenses">' +
      licenses.join('\n').replaceAll('<', '&lt;') +
      '</template></body>',
  )
for (const key of ['assets/sound/wood.mp3','assets/atlas.webp','assets/witness.webp']) {
  if(!content[key] || !page.includes('embedded[')) throw Error('Offline references missing: '+key)
}
if(/fetch\(["']assets|loadAsync\(["']assets/.test(page))throw Error('Network dependency in offline game')
writeFileSync(process.argv[2] || '../Abandoned-Villa-8.0-dev.html', page)
