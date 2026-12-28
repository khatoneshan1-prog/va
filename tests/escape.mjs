// Build an instrumented script in a temporary directory, never in the published site.
import { build } from 'esbuild'
import { readFileSync } from 'node:fs'

if (!process.argv[2]) throw Error('Run python3 tests/escape.py from the repository root')
const contents = ['src/main.js', 'tests/escape-scenario.js']
  .map((path) => readFileSync(path, 'utf8'))
  .join('\n;\n')

await build({
  stdin: { contents, resolveDir: 'src', loader: 'js' },
  bundle: true,
  outfile: process.argv[2],
  target: 'safari15',
})
