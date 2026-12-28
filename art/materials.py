"""Bake tangent X/Y and perceptual roughness for the nine building materials.
Requires NumPy, Pillow and SciPy. Run from repository root.
"""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
albedo=np.asarray(Image.open('assets/atlas.webp').convert('RGB'),np.float32)/255
packed=np.zeros_like(albedo,dtype='uint8')
size=albedo.shape[0]//3
# Height per unit of fine structural detail, coarse variation, roughness.
materials=[(2.2,1.1,.85),(.66,.34,.82),(.97,.6,.48),
           (2.13,1.7,.62),(1.2,.76,.35),(2.3,1.6,.88),
           (.88,.65,.94),(3.1,2.4,.65),(1.64,.8,.55)]
for i,(fine,coarse,rough) in enumerate(materials):
    y,x=divmod(i,3)
    rect=np.s_[y*size:(y+1)*size,x*size:(x+1)*size]
    value=albedo[rect]@np.array([.2126,.7152,.0722])
    grain=gaussian_filter(value,.65)
    ridges=gaussian_filter(value,2.8)
    mean=gaussian_filter(value,9)
    height=fine*(grain-ridges)+coarse*(ridges-mean)
    if i==4:
        # Pale and dark squares are flush. Recess just the grout.
        u,v=np.indices(height.shape)
        grout=np.minimum(abs((u+32)%64-32),abs((v+32)%64-32))
        height=height*.19-.8*np.exp(-grout**2/4)
    dy,dx=np.gradient(height)
    length=np.sqrt(dx**2+dy**2+1)
    r=rough+.33*(mean-grain)+.6*abs(value-grain)+.32*(value.mean()-mean)
    packed[rect]=np.rint(np.dstack((.5-.5*dx/length,.5+.5*dy/length,np.clip(r,.19,.98)))*255)
Image.fromarray(packed).save('assets/relief.webp',lossless=True,method=5)
