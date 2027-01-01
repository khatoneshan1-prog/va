"""Publish a reproducible snapshot of the 80005 preview outside mutable worker scopes.

Usage after platforms/pages.py: python3 tests/pin_preview.py path/to/pages/checkout
The pinned location is write-once. A later build needs a new path.
"""
import base64
from hashlib import sha256
import json
from pathlib import Path
import re
import sys

root = Path(sys.argv[1]).resolve()
source = root / 'preview-8'
destination = root / 'preview-8-80005'
worker = (source / 'sw.js').read_text()
assert worker.startswith('const cacheName="av8-preview-f29b5fbc425bab"')
files = json.loads(re.search(r',files=(\[.*?\]);', worker)[1])
assert len(files) == len(set(files)) == 78
assert not destination.is_symlink()
contents = {}
for path in files:
    file = source / path
    assert file.resolve().is_relative_to(source) and not file.is_symlink()
    contents[path] = file.read_bytes()
original = sha256()
for path, data in contents.items():
    original.update(path.encode())
    original.update(data)
assert original.hexdigest()[:14] == 'f29b5fbc425bab'
assert sha256(contents['game.js']).hexdigest() == 'b1d19ee17446fd2cbb8ba69448a4558fd99516388f509766d2fd0b8774671f5e'

# All assets, game code and save names are identical to the tested Pages export.
# Integrity pins also protect the first navigation before the worker takes control.
html = contents['index.html'].decode()
assert 'V 8.0 • PREVIEW R4.1</span>' in html
html = html.replace('PREVIEW R4.1</span>', 'PREVIEW R4.1 · 80005</span>')
html = html.replace('Villa 8 Preview', 'Villa 8 R4.1')
for file in ['game.js', 'style.css']:
    key = f'"{file}"'
    assert html.count(key) == 1
    digest = base64.b64encode(sha256(contents[file]).digest()).decode()
    html = html.replace(key, f'{key} integrity="sha256-{digest}"')
contents['index.html'] = html.encode()
manifest = json.loads(contents['game.webmanifest'])
assert manifest['id'] == manifest['scope'] == manifest['start_url'] == './'
manifest.update(name='Abandoned Villa 8 Preview R4.1', short_name='Villa 8 R4.1')
contents['game.webmanifest'] = (json.dumps(manifest, separators=(',', ':')) + '\n').encode()
digest = sha256()
for path, data in contents.items():
    digest.update(path.encode())
    digest.update(data)
cache = 'av8-build-80005-' + digest.hexdigest()[:14]
worker = worker.replace('av8-preview-f29b5fbc425bab', cache)
worker = worker.replace("key.startsWith('av8-preview-')", "key.startsWith('av8-build-80005-')")
assert 'av8-preview-' not in worker and worker.count('av8-build-80005-') == 2
contents['sw.js'] = worker.encode()
if destination.exists():
    existing = {p.relative_to(destination).as_posix(): p.read_bytes()
                for p in destination.rglob('*') if p.is_file()}
    assert existing == contents, 'Refusing to change an existing versioned distribution'
else:
    for path, data in contents.items():
        out = destination / path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_bytes(data)
print(destination.name, cache, len(contents), 'files')
