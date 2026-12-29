"""Cross-build a universal, offline macOS WKWebView host. Requires Zig 0.14."""
import os, plistlib, struct, subprocess, sys, tempfile, zipfile
from pathlib import Path
src = Path(__file__).parent
html, out = map(Path,sys.argv[1:])
zig = os.environ.get('ZIG','zig')
# TAPI import lists only. The system supplies these libraries at runtime.
runtime = '/usr/lib/libobjc.A.dylib'
imports = {
    runtime: ['_objc_msgSend','_objc_autoreleasePoolPush','_objc_autoreleasePoolPop',
              '_objc_alloc','_objc_alloc_init','_objc_opt_new','__objc_empty_cache',
              '_objc_opt_self','_objc_retain','_objc_release'],
    'Foundation': ['___CFConstantStringClassReference'],
    'AppKit': [], 'WebKit': []
}
classes = {runtime:['NSObject'], 'Foundation':['NSBundle'],
           'AppKit':['NSApplication','NSWindow','NSMenu','NSMenuItem'],
           'WebKit':['WKWebView','WKWebViewConfiguration']}
with tempfile.TemporaryDirectory() as tmp:
    links=[]
    for i,(name, symbols) in enumerate(imports.items()):
        lib=Path(tmp)/f'lib{i}.tbd'
        path = name if name==runtime else f'/System/Library/Frameworks/{name}.framework/Versions/{"C" if name in ["AppKit","Foundation"] else "A"}/{name}'
        data = '--- !tapi-tbd\ntbd-version: 4\ntargets: [ x86_64-macos, arm64-macos ]\n'
        data += "install-name: '"+path+"'\nexports:\n  - targets: [ x86_64-macos, arm64-macos ]\n"
        data += '    objc-classes: [ '+', '.join(classes[name])+' ]\n'
        if symbols: data += '    symbols: [ '+', '.join(symbols)+' ]\n'
        lib.write_text(data+'...\n')
        links.append(str(lib))
    fat = bytearray(struct.pack('>II',0xcafebabe,2))
    image=bytearray(16384)
    for target,cpu,sub in [('x86_64',0x01000007,3),('aarch64',0x0100000c,0)]:
        path=Path(tmp)/target
        subprocess.run([zig,'cc','-target',target+'-macos.13.0','-DVILLA_PORTABLE',
            '-Os','-Wall','-Werror','-fno-objc-arc','-fno-objc-exceptions',
            str(src/'Villa.m'),*links,'-o',str(path)],check=True)
        data=path.read_bytes()
        assert struct.unpack_from('<IIII',data)==(0xfeedfacf,cpu,sub,2)
        assert b'/WebKit.framework/' in data and b'loadFileURL:allowingReadAccessToURL:' in data
        image.extend(bytes(-len(image)%16384))
        fat.extend(struct.pack('>IIIII',cpu,sub,len(image),len(data),14))
        image.extend(data)
    image[:len(fat)]=fat
info=dict(CFBundleExecutable='Villa',CFBundlePackageType='APPL',CFBundleName='Villa 8 Preview',
    CFBundleIdentifier='studio.s2007.abandonedvilla.preview8mac',CFBundleVersion='80001',
    CFBundleShortVersionString='8.0.0',LSMinimumSystemVersion='13.0',NSHighResolutionCapable=True,
    NSPrincipalClass='NSApplication',CFBundleIconFile='Villa.icns')
prefix='Villa 8 Preview.app/Contents/'
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    binary=zipfile.ZipInfo(prefix+'MacOS/Villa')
    binary.external_attr=0o100755<<16
    z.writestr(binary,bytes(image))
    z.writestr(prefix+'Info.plist',plistlib.dumps(info))
    icon=(src.parents[1]/'assets/icon.png').read_bytes()
    z.writestr(prefix+'Resources/Villa.icns',struct.pack('>4sI4sI',b'icns',len(icon)+16,b'ic09',len(icon)+8)+icon)
    z.write(html,prefix+'Resources/Game.html')
    z.write(src/'README.txt','README.txt')
with zipfile.ZipFile(out) as z:
    assert not z.testzip() and z.read(prefix+'Resources/Game.html')==html.read_bytes()
    assert z.getinfo(binary.filename).external_attr>>16==0o100755
print(out, 'universal arm64 and x86_64 with verified offline HTML')
