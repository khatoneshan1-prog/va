"""Wait for real service-worker state changes in the local upgrade tests."""
from time import monotonic, sleep


def wait_until(page, condition, arg=None, timeout=90):
    # wait_for_function can treat a pending JS Promise as truthy. evaluate
    # awaits its value. Poll the resulting boolean so an empty cache or the
    # old active worker cannot be mistaken for a completed upgrade.
    deadline = monotonic() + timeout
    while monotonic() < deadline:
        if page.evaluate(condition, arg):
            return
        sleep(0.1)
    raise AssertionError(f'Worker did not reach the expected state: {condition}')


def wait_installed(page):
    wait_until(page, """async () => {
        const registration = await navigator.serviceWorker.getRegistration()
        return registration?.waiting?.state === 'installed' && !registration.installing
    }""")


def wait_activated(observer, path, target):
    wait_until(observer, """async ([path, target]) => {
        const r = await navigator.serviceWorker.getRegistration(path)
        const keys = await caches.keys()
        return r?.active?.state === 'activated' && !r.waiting && !r.installing &&
               keys.length === 1 && keys[0] === target
    }""", [path, target])
