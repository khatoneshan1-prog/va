"""Exercise production URLs as-is, without query strings or private credentials."""
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from pathlib import Path
from time import sleep
from urllib.request import urlopen

base = 'https://khatoneshan1-prog.github.io/va/'
apk = 'https://raw.githubusercontent.com/khatoneshan1-prog/va/v8.0.0-dev.5-files/downloads/Villa8-R4.1-Preview.apk'
expected = 'f504683595705aac9c92ac7f3ca5a976a683fdf500c9ac1f1038b5a2991eaf63'


def check(pair):
    url, digest = pair
    for attempt in range(4):
        try:
            with urlopen(url, timeout=25) as response:
                actual = sha256(response.read()).hexdigest()
                if response.status != 200 or actual != digest:
                    raise ValueError((url, response.status, actual, digest))
                if url.endswith(('/', '/game.js', '/sw.js', '.apk')):
                    print(url, response.status, actual, response.headers.get('cache-control'))
                return actual
        except (OSError, ValueError) as error:
            print('Attempt', attempt + 1, url, str(error)[:190])
            if attempt == 3:
                raise
            sleep(4 * (attempt + 1))


for folder in ['preview-8-80005', 'preview-8']:
    paths = sorted(p for p in Path(folder).rglob('*') if p.is_file())
    assert len(paths) == 79
    check((base + folder + '/', sha256((Path(folder)/'index.html').read_bytes()).hexdigest()))
    items = [(base + str(p), sha256(p.read_bytes()).hexdigest()) for p in paths]
    with ThreadPoolExecutor(6) as pool:
        print(folder, len(list(pool.map(check, items))), 'files matched')
check((apk, expected))
