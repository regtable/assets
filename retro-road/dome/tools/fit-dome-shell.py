"""Seat the authored geodesic shell on Copper Corner's established drum.
Usage: fit-dome-shell.py brick-base.glb shell.glb old-collisions.json dome.glb collisions.json
"""
import json,struct,sys
from pathlib import Path
import numpy as np
base,source,oldcoll,out,newcoll=map(Path,sys.argv[1:])
def read(f):
 b=f.read_bytes();magic,version,total,jl,jtype=struct.unpack_from('<4sIIII',b)
 assert (magic,version,total,jtype)==(b'glTF',2,len(b),0x4e4f534a)
 return json.loads(b[20:20+jl]),b[28+jl:]
d,old=read(base);sd,sb=read(source)
def access(g,b,i):
 a=g['accessors'][i];v=g['bufferViews'][a['bufferView']]
 assert 'byteStride' not in v and 'sparse' not in a
 n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
 return np.frombuffer(b,offset=v.get('byteOffset',0)+a.get('byteOffset',0),
 count=a['count']*n,dtype={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']]).reshape(-1,n)
groupid=next(i for i,n in enumerate(d['nodes']) if n['name']=='Icosphere')
group=d['nodes'][groupid];oldmesh=group['mesh'];oldprim=d['meshes'][oldmesh]['primitives'][0]
oldv=access(d,old,oldprim['attributes']['POSITION']).astype(float)+group['translation']
tmin,tmax=oldv.min(0),oldv.max(0)
assert len(sd['nodes'])==4 and all(set(n)<= {'name','mesh'} for n in sd['nodes'])
newv=np.vstack([access(sd,sb,p['attributes']['POSITION']) for m in sd['meshes'] for p in m['primitives']]).astype(float)
smin,smax=newv.min(0),newv.max(0)
scale=(tmax-tmin)/(smax-smin);translate=tmin-smin*scale
assert np.max(abs((newv*scale+translate).min(0)-tmin))<1e-8 and np.max(abs((newv*scale+translate).max(0)-tmax))<1e-8
assert not sd.get('animations') and not sd.get('textures') and not sd.get('extensionsUsed')
assert not d.get('animations')
d['meshes'].pop(oldmesh)
for n in d['nodes']:
 if n['mesh']>oldmesh:n['mesh']-=1
# Transform as a group to keep the exact source buffers and authored normals.
binary=bytearray(old)
while len(binary)%4:binary.append(0)
bo=len(binary);binary.extend(sb)
v0,a0,m0,ma0,n0=(len(d[k]) for k in ('bufferViews','accessors','meshes','materials','nodes'))
for v in sd['bufferViews']:d['bufferViews'].append({**v,'byteOffset':bo+v.get('byteOffset',0)})
for a in sd['accessors']:d['accessors'].append({**a,'bufferView':a['bufferView']+v0})
d['materials'].extend(sd['materials'])
for m in sd['meshes']:
 for p in m['primitives']:
  assert p.get('mode',4)==4 and 'indices' in p
  p['indices']+=a0;p['material']+=ma0
  p['attributes']={k:v+a0 for k,v in p['attributes'].items()}
 d['meshes'].append(m)
d['nodes'].extend([{**n,'mesh':m0+n['mesh']} for n in sd['nodes']])
group.clear();group.update(name='Geodesic shell | original roof seat',children=list(range(n0,n0+len(sd['nodes']))),translation=translate.tolist(),scale=scale.tolist(),extras={'source':'the-dome-shell.glb','matchedBounds':[tmin.tolist(),tmax.tolist()]})
# These are the original runtime's measured .8-scaled Box3 offset before removing
# the tiles. Freeze the anchor so even the previous trim and thresholds do not shift.
scene=d['scenes'][d.get('scene',0)]
scene.setdefault('extras',{})['dotsShellMountOffset']=[0.010722535196691751,0.031542968750000004,0]
# Keep the unchanged base and original source buffers, discard only dead accesses.
allp=[p for m in d['meshes'] for p in m['primitives']]
kept=sorted({k for p in allp for k in [p['indices'],*p['attributes'].values()]})
am={i:n for n,i in enumerate(kept)}
d['accessors']=[d['accessors'][i] for i in kept]
for p in allp:
 p['indices']=am[p['indices']];p['attributes']={k:am[v] for k,v in p['attributes'].items()}
kept=sorted({a['bufferView'] for k in ('accessors','images') for a in d[k]})
vm={i:n for n,i in enumerate(kept)}; packed=bytearray();views=[]
for i in kept:
 v=d['bufferViews'][i];p=v.get('byteOffset',0)
 while len(packed)%4:packed.append(0)
 views.append({**v,'byteOffset':len(packed)});packed.extend(binary[p:p+v['byteLength']])
d['bufferViews']=views
for k in ('accessors','images'):
 for a in d[k]:a['bufferView']=vm[a['bufferView']]
while len(packed)%4:packed.append(0)
d['buffers']=[{'byteLength':len(packed)}]
jb=json.dumps(d,separators=(',',':')).encode();jb+=b' '*((-len(jb))%4)
out.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(jb)+len(packed),len(jb),0x4e4f534a)+jb+struct.pack('<II',len(packed),0x004e4942)+packed)
# Match the actual new glazed surface and replace just the old upper-lattice collider.
# The bricked drum, rail, stairs and original doorway collision data remain untouched.
p=d['meshes'][d['nodes'][-1]['mesh']]['primitives'][0]
assert 'Glazing' in d['nodes'][-1]['name']
v=access(d,packed,p['attributes']['POSITION'])*scale+translate
idx=access(d,packed,p['indices']).ravel()
coll=json.loads(oldcoll.read_text())
i=next(i for i,c in enumerate(coll['colliders']) if c['name']=='Icosphere')
coll['colliders'][i]={'name':'Geodesic shell | fitted glazing','type':'trimesh','min':v.min(0).tolist(),'max':v.max(0).tolist(),'vertices':v.round(6).tolist(),'indices':idx.tolist()}
newcoll.write_text(json.dumps(coll,separators=(',',':'))+'\n')
print(json.dumps(dict(oldTopMin=tmin.tolist(),oldTopMax=tmax.tolist(),fittedScale=scale.tolist(),fittedTranslate=translate.tolist(),shellWidthMeters=round((tmax[0]-tmin[0])*.8,5),shellRiseMeters=round((tmax[1]-tmin[1])*.8,5),glazedColliderTriangles=len(idx)//3,unchangedColliders=len(coll['colliders'])-1),indent=2))
