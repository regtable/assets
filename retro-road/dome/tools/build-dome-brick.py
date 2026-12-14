"""Replace the instanced gold panels of dome.glb with a textured drum and six glazed holes.
Requires numpy and Pillow. Usage: python make-brick.py OLD_GLB BRICK_JPG NEW_GLB.
"""
import copy, hashlib, io, json, math, struct, sys
from pathlib import Path
import numpy as np
from PIL import Image
old,texture,out=map(Path,sys.argv[1:])
glb=old.read_bytes()
assert glb[:4]==b'glTF'
ln=struct.unpack_from('<I',glb,12)[0]
doc=json.loads(glb[20:20+ln]); binary=bytearray(glb[28+ln:])
d=copy.deepcopy(doc)
node=next(n for n in d['nodes'] if n['name']=='Icosphere.001')
base=d['meshes'][node['mesh']]
assert node['translation']==[0,6,0] and len(base['primitives'])==1
primitive=base['primitives'][0]
def readacc(i):
 a=doc['accessors'][i];v=doc['bufferViews'][a['bufferView']]
 size={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']]
 return np.frombuffer(glb,offset=28+ln+v.get('byteOffset',0)+a.get('byteOffset',0),
  count=a['count']*size,dtype={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']]).reshape(-1,size)
verts=readacc(primitive['attributes']['POSITION']).astype(float)
norms=readacc(primitive['attributes']['NORMAL']).astype(float)
indices=readacc(primitive['indices']).reshape(-1,3)
triangles=verts[indices]
def view_bytes(x,target=None):
 while len(binary)%4:binary.append(0)
 i=len(d['bufferViews']); b={'buffer':0,'byteOffset':len(binary),'byteLength':len(x)}
 if target:b['target']=target
 d['bufferViews'].append(b);binary.extend(x);return i
def accessor(arr,width,target):
 a=np.asarray(arr,dtype='<f4').reshape(-1,width)
 if width==1:
  a=a.astype('<u4' if a.max()>65535 else '<u2')
 v=view_bytes(a.tobytes(),target)
 i=len(d['accessors']);d['accessors'].append(dict(bufferView=v,componentType={4:5125,2:5123}[a.itemsize] if width==1 else 5126,count=len(a),type='SCALAR' if width==1 else f'VEC{width}',min=a.min(0).tolist(),max=a.max(0).tolist()));return i
im=Image.open(texture).convert('RGB')
# The cinema's stock brick keeps the scene's palette; one mipmapped repeat, not individual bricks.
im.thumbnail((1024,1024),Image.Resampling.LANCZOS); imgio=io.BytesIO(); im.save(imgio,format='JPEG',quality=89,optimize=True)
image=len(d['images']);d['images'].append({'name':'Sunset 76 | brick stretcher bond','bufferView':view_bytes(imgio.getvalue()),'mimeType':'image/jpeg'})
sampler=len(d['samplers']);d['samplers'].append({'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497})
tex=len(d['textures']);d['textures'].append({'source':image,'sampler':sampler})
def mat(name,base,rough,metal=0,**kwargs):
 i=len(d['materials']);d['materials'].append({'name':name,'pbrMetallicRoughness':{'baseColorFactor':base,'roughnessFactor':rough,'metallicFactor':metal},**kwargs});return i
brick=mat('Drum | continuous heritage brick',[1,1,1,1],.92)
d['materials'][brick]['pbrMetallicRoughness']['baseColorTexture']={'index':tex}
frame=mat('Window | blackened bronze',[.067,.041,.020,1],.37,.5,doubleSided=True)
sill=mat('Window | charcoal precast sill',[.115,.104,.087,1],.76,doubleSided=True)
glass=mat('Window | warm smoked architectural glass',[.27,.35,.34,.40],.23,.04,alphaMode='BLEND',doubleSided=True)
W=2.46; H=2.48; LOW=1.34-6; MID=LOW+H/2
def profile(w,h,r):
 pts=[]
 for cu,cv,s in [(w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)]:
  for ds in (0,22.5,45,67.5,90):
   a=math.radians(s+ds);pts.append(np.array([cu+r*math.cos(a),MID+cv+r*math.sin(a)]))
 return pts
shape=profile(W,H,.25)
def clip(poly,u,bound):
 out=[]
 if not poly:return out
 a=poly[-1]; da=np.dot(a[:3],u)-bound
 for b in poly:
  db=np.dot(b[:3],u)-bound
  if (da>=-1e-9)!=(db>=-1e-9):out.append(a+(b-a)*(da/(da-db)))
  if db>=-1e-9:out.append(b)
  a=b;da=db
 return out
class Mesh:
 def __init__(self):self.v=[];self.index=[];self.lookup={}
 def face(self,poly,normal=None,uv=None):
  if len(poly)<3:return
  if normal is None:
   dt=np.cross(poly[1][:3]-poly[0][:3],poly[2][:3]-poly[0][:3]);dn=np.linalg.norm(dt)
   if dn<1e-9:return
   normal=dt/dn
  ids=[]; ang=None
  for i,p in enumerate(poly):
   x,y,z=p[:3]
   if uv is not None:uu,vv=uv[i]
   else:
    t=math.atan2(z,x)
    if ang is None:ang=t
    t=ang+(t-ang+math.pi)%(2*math.pi)-math.pi
    # 32 whole texture repeats around the drum keeps the UV seam continuous.
    uu=t*32/(2*math.pi); vv=(6+y)/2.08
   nm=p[3:6] if len(p)==6 else normal
   q=np.array([x,y,z,*nm,uu,vv],dtype='f')
   k=q.tobytes(); j=self.lookup.get(k)
   if j is None:j=len(self.v);self.lookup[k]=j;self.v.append(q)
   ids.append(j)
  for i in range(1,len(ids)-1):
   if len({ids[0],ids[i],ids[i+1]})==3:self.index.extend((ids[0],ids[i],ids[i+1]))
 def primitive(self,m):
  a=np.array(self.v)
  return dict(attributes={'POSITION':accessor(a[:,:3],3,34962),'NORMAL':accessor(a[:,3:6],3,34962),'TEXCOORD_0':accessor(a[:,6:],2,34962)},
   indices=accessor(self.index,1,34963),material=m,mode=4)
class Window:
 def __init__(self,deg,title):
  self.title=title
  rad=math.radians(deg)
  self.n=np.array([math.cos(rad),0,math.sin(rad)])
  self.t=np.array([-math.sin(rad),0,math.cos(rad)])
  self.planes=[(self.n,9.5)]
  self.cuts=[set((0.,1.)) for _ in shape]
  for a,b in zip(shape,shape[1:]+shape[:1]):
   u,v=b-a;n2=np.array([-v,u]);self.planes.append((n2[0]*self.t+np.array([0,n2[1],0]),np.dot(a,n2)))
 def profile_coord(self,p):return np.array([p[:3]@self.t,p[1]])
 def project(self,uv,rad):return self.t*uv[0]+np.array([0,uv[1],0])+rad*self.n
 def ray(self,uv,outer):
  o=self.project(uv,0);a=triangles[:,0];e1=triangles[:,1]-a;e2=triangles[:,2]-a
  cross=np.cross(self.n,e2);det=np.einsum('ij,ij->i',e1,cross)
  valid=abs(det)>1e-9; inv=np.divide(1,det,out=np.zeros_like(det),where=valid)
  tr=o-a;u=np.einsum('ij,ij->i',tr,cross)*inv; q=np.cross(tr,e1)
  v=(q@self.n)*inv;hit=np.einsum('ij,ij->i',q,e2)*inv
  m=valid&(u>=-1e-5)&(v>=-1e-5)&(u+v<=1+1e-5)&(hit>9.5)
  assert np.any(m),(self.title,uv)
  return max(hit[m]) if outer else min(hit[m])
 def subtract(self,poly):
  if any(all(np.dot(p[:3],n)<b-1e-7 for p in poly) for n,b in self.planes):return [poly]
  remain=poly;out=[]
  for n,b in self.planes:
   if not remain:break
   ex=clip(remain,-n,-b)
   if len(ex)>=3:out.append(ex)
   remain=clip(remain,n,b)
  if not remain:return [poly]
  for i,(a,b) in enumerate(zip(shape,shape[1:]+shape[:1])):
   e=b-a;ls=e@e
   for pt in remain:
    uv=self.profile_coord(pt); rel=uv-a;k=(rel@e)/ls
    if -1e-6<=k<=1+1e-6 and np.linalg.norm(rel-k*e)<2e-6:self.cuts[i].add(round(float(np.clip(k,0,1)),8))
  return out
windows=[Window(ang,f'{side} {i+1}') for side,center in [('East',0),('West',180)] for i,ang in enumerate([center-25,center,center+25])]
skin=Mesh()
for idx in indices:
 p=[np.concatenate((verts[i],norms[i])) for i in idx]
 polys=[p]
 for w in windows:polys=[piece for poly in polys for piece in w.subtract(poly)]
 for p in polys:skin.face(p)
base['name']='Dome drum | continuous brick';base['primitives']=[skin.primitive(brick)]
base['extras']={'wallFinish':'Single continuous brick texture; no separate tiles','baseWindows':6}
node['name']='Dome drum | continuous brick'
jambs=Mesh();trim=Mesh();cills=Mesh();panes=Mesh()
for w in windows:
 uv=[]
 for (a,b),cuts in zip(zip(shape,shape[1:]+shape[:1]),w.cuts):uv.extend(a+k*(b-a) for k in sorted(cuts) if k<1)
 outer=[w.ray(x,True) for x in uv];inner=[w.ray(x,False) for x in uv];assert max(abs(o-i) for o,i in zip(outer,inner))>1
 pane_rad=min(outer)-.27
 def shrink(q,amount):return np.array([q[0]*(1-2*amount/W),MID+(q[1]-MID)*(1-2*amount/H)])
 for i in range(len(uv)):
  j=(i+1)%len(uv);a,b=uv[i],uv[j]
  # a pair of brick-lined reveals closes the thick shell on either side of the glazing.
  for radii,end,flip in [(outer,pane_rad+.028,False),(inner,pane_rad-.028,True)]:
   q=[w.project(a,radii[i]),w.project(b,radii[j]),w.project(b,end),w.project(a,end)]
   if not flip:q=list(reversed(q))
   l=np.linalg.norm(b-a)/2.08
   jambs.face(q,uv=[(0.,0.),(l,0.),(l,abs(end-radii[j])/2.08),(0.,abs(end-radii[i])/2.08)] if flip else [(0.,abs(end-radii[i])/2.08),(l,abs(end-radii[j])/2.08),(l,0.),(0.,0.)])
  # Frames follow the existing facet profile at the exterior, rather than covering bricks with a decal.
  for rad,sign in [(pane_rad+.045,1),(pane_rad-.045,-1)]:
   ai,bi=shrink(a,.065),shrink(b,.065)
   q=[w.project(a,rad),w.project(b,rad),w.project(bi,rad),w.project(ai,rad)]
   trim.face(list(reversed(q)) if sign>0 else q,normal=w.n*sign)
  # Very thin overlap under the brick edge prevents hairline cracks in the pane.
  ia,ib=shrink(a,.032),shrink(b,.032);center=w.project([0,MID],pane_rad)
  panes.face([center,w.project(ib,pane_rad),w.project(ia,pane_rad)],normal=w.n)
 # Project a level stone sill through the recess, staying inside the original drum's maximum envelope.
 for i in range(12):
  u=-W/2+i*W/12;v=-W/2+(i+1)*W/12;y=LOW+.003
  a,b=np.array([u,y]),np.array([v,y])
  ra,rb=w.ray(a,True),w.ray(b,True); r0=pane_rad-.09
  q=[w.project(a,r0),w.project(b,r0),w.project(b,rb),w.project(a,ra)]
  cills.face(q,normal=np.array([0,1,0]))
def addmesh(name,mesh,material):
 mi=len(d['meshes']);ni=len(d['nodes']);d['meshes'].append({'name':name,'primitives':[mesh.primitive(material)]})
 d['nodes'].append({'name':name,'mesh':mi,'translation':[0,6,0]})
 d['scenes'][0]['nodes'].append(ni)
addmesh('Six windows | brick-lined reveals',jambs,brick)
addmesh('Six windows | blackened bronze frames',trim,frame)
addmesh('Six windows | precast sills',cills,sill)
addmesh('Six windows | smoked glass',panes,glass)
# Drop the instanced mosaic and its now-unused seven megabytes of per-tile transforms.
original_index=next(i for i,n in enumerate(d['nodes']) if n['name'].startswith('Gold mosaic |'))
old_mesh=d['nodes'][original_index]['mesh']
assert original_index==len(doc['nodes'])-1 and old_mesh==len(doc['meshes'])-1
d['nodes'].pop(original_index);d['meshes'].pop(old_mesh)
for n in d['nodes']:
 if n['mesh']>old_mesh:n['mesh']-=1
d['scenes'][0]['nodes']=[i-(i>original_index) for i in d['scenes'][0]['nodes'] if i!=original_index]
assert not d.get('animations') and not d.get('skins')
for key in ('extensionsUsed','extensionsRequired'):
 if key in d:
  d[key]=[e for e in d[key] if e!='EXT_mesh_gpu_instancing']
  if not d[key]:d.pop(key)
kept_acc=sorted({i for m in d['meshes'] for p in m['primitives'] for i in [p.get('indices'),*p['attributes'].values()] if i is not None})
accmap={i:k for k,i in enumerate(kept_acc)}
d['accessors']=[d['accessors'][i] for i in kept_acc]
for m in d['meshes']:
 for p in m['primitives']:
  if 'indices'in p:p['indices']=accmap[p['indices']]
  p['attributes']={k:accmap[i] for k,i in p['attributes'].items()}
kept_views=sorted({e['bufferView'] for k in ('accessors','images') for e in d[k] if 'bufferView' in e})
vm={i:k for k,i in enumerate(kept_views)}
packed=bytearray(); views=[]
for i in kept_views:
 while len(packed)%4:packed.append(0)
 view=d['bufferViews'][i];start=view.get('byteOffset',0)
 views.append({**view,'byteOffset':len(packed)});packed.extend(binary[start:start+view['byteLength']])
d['bufferViews']=views
for k in ('accessors','images'):
 for e in d[k]:
  if 'bufferView'in e:e['bufferView']=vm[e['bufferView']]
while len(packed)%4:packed.append(0)
d['buffers']=[{'byteLength':len(packed)}]
j=json.dumps(d,separators=(',',':')).encode();j+=b' '*((-len(j))%4)
out.write_bytes(struct.pack('<4sIIII',b'glTF',2,28+len(j)+len(packed),len(j),0x4e4f534a)+j+struct.pack('<II',len(packed),0x004e4942)+packed)
print(json.dumps(dict(inputBytes=len(glb),outputBytes=out.stat().st_size,jambTriangles=len(jambs.index)//3,brickTriangles=len(skin.index)//3,windows=[w.title for w in windows],sourceBrickSha256=hashlib.sha256(texture.read_bytes()).hexdigest()),indent=2))
