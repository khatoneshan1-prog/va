"""Verify that the signed APK and static web archive embed the tested production game."""
from pathlib import Path
from sys import argv
from zipfile import ZipFile
from hashlib import sha256
import re

apk, site, single = map(Path, argv[1:])
files = [Path(p) for p in ['game.js','style.css','index.html','game.webmanifest']]
files += [p for p in Path('assets').rglob('*') if p.is_file()]
for archive, prefix, extra in [(apk,'assets/game/',[]),(site,'',[Path('sw.js')])]:
    with ZipFile(archive) as z:
        assert z.testzip() is None
        names=z.namelist()
        assert not any(re.search(r'(?i)\.(?:p12|pfx|pem|jks|keystore|key)$|password|/signing/',n) for n in names)
        for f in files+extra:
            assert f.read_bytes()==z.read(prefix+f.as_posix()),f
        if prefix:
            assert 'classes.dex' in names and 'AndroidManifest.xml' in names
            assert len([n for n in names if n.startswith(prefix)])==len(files)
        print(archive.name,len(files+extra),'matching game files',sha256(archive.read_bytes()).hexdigest())

page=single.read_text()
assert page.count('data:audio/mpeg;base64,')==len(list(Path('assets/sound').glob('*.mp3')))
assert 'data:image/webp;base64,' in page and 'data:font/woff2;base64,' in page
assert '<script defer src=' not in page and '<link rel="stylesheet"' not in page
assert 'window.qa=' not in page and 'window.escapeTest' not in page
print(single.name, 'embedded assets and code',sha256(single.read_bytes()).hexdigest())
