"""Export a separate 8.0 preview into a Pages checkout without changing other versions."""
from hashlib import sha256
import json
from pathlib import Path
import re
import sys

source = Path(__file__).resolve().parents[1]
dest = Path(sys.argv[1]).resolve() / 'preview-8'
sw = (source/'sw.js').read_text()
files = json.loads(re.search(r',files=(\[.*?\]);',sw)[1])
assets = {p.relative_to(source).as_posix() for p in (source/'assets').rglob('*') if p.is_file()}
assert set(files)==assets|{'index.html','game.js','style.css','game.webmanifest'}
assert not dest.is_symlink() and dest.name=='preview-8'
digest=sha256()
for path in files:
    assert not (source/path).is_symlink()
    assert (source/path).suffix in ['.html','.webmanifest','.js','.css','.txt','.mp3','.png','.woff2','.webp']
    a=(source/path).read_bytes()
    if path=='game.js':
        assert a.count(b'"villa5."')==2
        a=a.replace(b'"villa5."',b'"av8-preview."')
        # A controlling root worker cannot satisfy the preview's offline indicator.
        old=b'navigator.serviceWorker.ready.then('
        assert a.count(old)==1
        a=a.replace(old,b'new Promise(resolve=>{const sw=navigator.serviceWorker;const ready=()=>{if(sw.controller?.scriptURL===new URL("./sw.js",location.href).href){sw.removeEventListener("controllerchange",ready);resolve()}};sw.addEventListener("controllerchange",ready);ready()}).then(')
    elif path=='index.html':
        a=a.replace(b'<title>Abandoned Villa',b'<meta name="apple-mobile-web-app-title" content="Villa 8 Preview" />\n    <meta name="robots" content="noindex" />\n    <title>Abandoned Villa 8 Preview')
    elif path=='game.webmanifest':
        m=json.loads(a)
        m.update(name='Abandoned Villa 8 Preview',short_name='Villa 8 Preview',id='./',scope='./')
        a=(json.dumps(m,separators=(',',':'))+'\n').encode()
    digest.update(path.encode()); digest.update(a)
    out=dest/path
    assert out.resolve().is_relative_to(dest)
    out.parent.mkdir(parents=True,exist_ok=True)
    out.write_bytes(a)
sw=re.sub(r'^const cacheName="villa-[a-f0-9]+"', 'const cacheName="av8-preview-'+digest.hexdigest()[:14]+'"',sw)
sw=sw.replace("key.startsWith('villa-')","key.startsWith('av8-preview-')")
assert 'villa-' not in sw and sw.count('av8-preview-')==2
assert not (dest/'sw.js').is_symlink()
(dest/'sw.js').write_text(sw)
print(len(files)+1, 'files',sw[:50])
