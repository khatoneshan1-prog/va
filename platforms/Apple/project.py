"""Generate an offline two-target Xcode project from the shipping configuration.
Requires PyYAML. XcodeGen can also generate the same targets on a Mac.
"""
import json, re
from hashlib import sha256
from pathlib import Path
import yaml

root = Path(__file__).parent
config = yaml.safe_load((root/'project.yml').read_text())
objects = {}

def ref(name):
    return sha256(name.encode()).hexdigest()[:24].upper()

def add(kind, key, **data):
    uid = ref(key)
    assert uid not in objects
    objects[uid] = dict(isa=kind, **data)
    return uid

def build_settings(name, base):
    configs = []
    for mode in ('Debug', 'Release'):
        settings = {**base, 'SWIFT_OPTIMIZATION_LEVEL': '-Onone' if mode=='Debug' else '-O',
                    'DEBUG_INFORMATION_FORMAT': 'dwarf' if mode=='Debug' else 'dwarf-with-dsym'}
        configs.append(add('XCBuildConfiguration', name+mode, name=mode, buildSettings=settings))
    return add('XCConfigurationList', name+'Configs', buildConfigurations=configs,
               defaultConfigurationIsVisible=0, defaultConfigurationName='Release')

swift = add('PBXFileReference','swift',lastKnownFileType='sourcecode.swift',path='Villa.swift',sourceTree='<group>')
game = add('PBXFileReference','game',lastKnownFileType='text.html',path='Game.html',sourceTree='<group>')
targets, products = [], []
for name, target in config['targets'].items():
    ios = target['platform']=='iOS'
    files = []
    for phase, file in [('Sources',swift),('Frameworks',None),('Resources',game)]:
        members = [add('PBXBuildFile',name+file,fileRef=file)] if file else []
        files.append(add('PBX'+phase+'BuildPhase',name+phase,buildActionMask=2147483647,
                         files=members,runOnlyForDeploymentPostprocessing=0))
    product = add('PBXFileReference',name+'app',explicitFileType='wrapper.application',
                  includeInIndex=0,path=name+'.app',sourceTree='BUILT_PRODUCTS_DIR')
    products.append(product)
    settings = {'PRODUCT_NAME':name,'SDKROOT':'iphoneos' if ios else 'macosx',
                'SUPPORTED_PLATFORMS':'iphoneos iphonesimulator' if ios else 'macosx',
                ('IPHONEOS_DEPLOYMENT_TARGET' if ios else 'MACOSX_DEPLOYMENT_TARGET'):target['deploymentTarget'],
                **target['settings']['base']}
    targets.append(add('PBXNativeTarget',name,buildConfigurationList=build_settings(name,settings),
                       buildPhases=files,buildRules=[],dependencies=[],name=name,productName=name,
                       productReference=product,productType='com.apple.product-type.application'))
group = add('PBXGroup','products',name='Products',children=products,sourceTree='<group>')
top = add('PBXGroup','top',children=[swift,game,group],sourceTree='<group>')
project = add('PBXProject','project',buildConfigurationList=build_settings('project',config['settings']['base']),
              compatibilityVersion='Xcode 14.0',developmentRegion='en',hasScannedForEncodings=0,
              knownRegions=['en','Base'],mainGroup=top,productRefGroup=group,projectDirPath='',
              projectRoot='',targets=targets)
def encode(value, depth=0):
    indent='\t'*depth
    if value is objects:
        result = '{\n'
        for kind in sorted(set(rec['isa'] for rec in objects.values())):
            result += '/* Begin '+kind+' section */\n'
            for uid, rec in objects.items():
                if rec['isa']==kind:
                    result += indent+'\t'+uid+' = '+encode(rec,depth+1)+';\n'
            result += '/* End '+kind+' section */\n'
        return result + indent + '}'
    if isinstance(value,dict):
        return '{\n'+''.join(indent+'\t'+k+' = '+encode(v,depth+1)+';\n' for k,v in value.items())+indent+'}'
    if isinstance(value,list):
        return '('+''.join(encode(item,depth+1)+',' for item in value)+')'
    if isinstance(value,bool): return 'YES' if value else 'NO'
    if isinstance(value,int) or value in objects: return str(value)
    if isinstance(value,float): return json.dumps(str(value))
    if re.fullmatch(r'[A-Za-z_][A-Za-z0-9._]*', value): return value
    return json.dumps(value)
folder=root/'Villa.xcodeproj'
folder.mkdir(exist_ok=True)
data=dict(archiveVersion=1,classes={},objectVersion=56,objects=objects,rootObject=project)
(folder/'project.pbxproj').write_text('// !$*UTF8*$!\n'+encode(data)+'\n')
