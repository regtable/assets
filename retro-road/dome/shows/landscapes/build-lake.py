import bpy,math,random,json
from pathlib import Path
from mathutils import Vector
out=Path(r'C:/Users/achme/Documents/ChatGPT/latent.fm social radio show system/output/dome-shows');random.seed(76)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def mat(n,c,metal=0,rough=.8):
 m=bpy.data.materials.new(n);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough;return m
moss=mat('Moonlit alpine moss',(.045,.095,.072));rock=mat('Blue slate rock',(.075,.095,.13));pine=mat('Deep evergreen needles',(.018,.068,.053));bark=mat('Pine bark',(.085,.055,.034));pathmat=mat('Pale granite trail',(.24,.27,.29));water=mat('Night lake',(.012,.045,.075),.7,.13);wood=mat('Lookout aged timber',(.16,.10,.055));snow=mat('Distant pale summits',(.23,.29,.36))
# Object coordinates supplied in game axes, converted to Blender Z-up.
def point(x,y,z):return (x,-z,y)
def mesh(n,vs,fs,m):
 me=bpy.data.meshes.new(n);me.from_pydata([point(*v) for v in vs],[],fs);me.update();o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);o.data.materials.append(m);return o
def height(x,z):
 lake=(x/5.3)**2+((z+2.7)/3.6)**2
 if lake<1:return -.38
 return .08+1.85*math.exp(-((x+6.5)**2+(z+2.2)**2)/15)+.7*math.exp(-((x-6)**2+(z-3)**2)/18)
vs=[(0,height(0,0),0)];rings=48;segs=160
for j in range(1,rings+1):
 r=11.55*j/rings
 for i in range(segs):
  a=i*math.tau/segs;x=r*math.cos(a);z=r*math.sin(a);vs.append((x,height(x,z),z))
fs=[]
for i in range(segs):fs.append((0,1+i,1+(i+1)%segs))
for j in range(rings-1):
 a=1+j*segs;b=a+segs
 for i in range(segs):k=(i+1)%segs;fs.extend([(a+i,b+i,b+k),(a+i,b+k,a+k)])
terrain=mesh('Walkable alpine hillside',vs,fs,moss)
# Trail follows the south bank then climbs onto the west cliff.
trail=[(0,8),(0,6),(-1,4.5),(-3,3.5),(-5,2.5),(-6.4,1),(-6.9,-.5),(-7,-2.5)]
for j,((x,z),(xx,zz)) in enumerate(zip(trail,trail[1:])):
 dx=xx-x;dz=zz-z;ln=math.hypot(dx,dz);nx=-dz/ln*.48;nz=dx/ln*.48
 v=[]
 for k in range(13):
  t=k/12;cx=x+dx*t;cz=z+dz*t
  for sg in [-1,1]:v.append((cx+nx*sg,height(cx+nx*sg,cz+nz*sg)+.035,cz+nz*sg))
 mesh('Winding stone footpath',v,[(k*2,k*2+1,k*2+3,k*2+2) for k in range(12)],pathmat)
# Lake ellipse, below shore.
v=[(0,.04,-2.7)]+[(5.16*math.cos(i*math.tau/160),.04,-2.7+3.48*math.sin(i*math.tau/160)) for i in range(160)]
mesh('Lake reflective surface',v,[(0,i+1,(i+1)%160+1) for i in range(160)],water)
def cone(n,x,z,y,r,h,m,vertices=10):
 bpy.ops.mesh.primitive_cone_add(vertices=vertices,radius1=r,radius2=0,depth=h,location=point(x,y+h/2,z));o=bpy.context.object;o.name=n;o.data.materials.append(m);return o
coll=[]
for i in range(72):
 x=random.uniform(-10.3,10.3);z=random.uniform(-9.5,9.5)
 if x*x+z*z>106 or (x/5.9)**2+((z+2.7)/4.1)**2<1 or any(math.hypot(x-a,z-b)<1.1 for a,b in trail):continue
 y=height(x,z);h=random.uniform(1.5,3.5)
 cone('Pine trunk',x,z,y,.10,h*.8,bark)
 for tier in range(4):cone('Pine needle whorl',x,z,y+h*(.22+tier*.16),h*(.23-tier*.04),h*.48,pine,12)
 coll.append({'x':x,'z':z,'radius':.18,'height':h})
# Low distant mountain silhouettes tucked against north rim; never overhead.
for i in range(13):
 a=math.pi+(i/12)*math.pi;x=10.2*math.cos(a);z=10.2*math.sin(a);h=random.uniform(1.6,3.3)
 cone('Mountain silhouette',x,z,.02,random.uniform(1.1,1.8),h,rock,7)
 if i%3==0:cone('Pale mountain peak',x,z,h*.7,.36,h*.3,snow,7)
# Rock outcrop under lookout and lakeside stones.
for i in range(25):
 a=random.random()*math.tau;x=5.65*math.cos(a);z=-2.7+3.95*math.sin(a)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1,location=point(x,height(x,z),z));o=bpy.context.object;o.name='Shore slate';o.scale=(random.uniform(.15,.4),random.uniform(.18,.4),random.uniform(.15,.32));o.data.materials.append(rock)
def box(n,x,y,z,sx,sy,sz,m):
 bpy.ops.mesh.primitive_cube_add(size=1,location=point(x,y,z));o=bpy.context.object;o.name=n;o.scale=(sx,sz,sy);o.data.materials.append(m);return o
ly=height(-7,-2.5)+.05
box('Cliff lookout platform',-7,ly,-2.5,1.8,.12,2.0,wood)
for z in [-3.35,-1.65]:
 for x in [-7.8,-7.3,-6.8,-6.2]:box('Lookout guard post',x,ly+.5,z,.055,1,.055,wood)
 box('Lookout guard top rail',-7,ly+1,z,1.85,.06,.07,wood)
box('Lookout bench seat',-7.6,ly+.45,-2.5,.4,.1,1.1,wood)
box('Lookout bench back',-7.8,ly+.7,-2.5,.08,.5,1.1,wood)
for z in [-2.9,-2.1]:box('Bench leg',-7.6,ly+.2,z,.3,.4,.08,wood)

# Replace all placeholder vegetation and shore rocks with real Botaniq models.
for o in list(bpy.context.scene.objects):
 if o.name.startswith(('Pine trunk','Pine needle','Shore slate','Mountain silhouette','Pale mountain peak')):bpy.data.objects.remove(o,do_unlink=True)
library=Path('C:/Users/achme/polygoniq_asset_packs/botaniq_full')
def game_material(old):
 name='Dome Botaniq | '+old.name
 if name in bpy.data.materials:return bpy.data.materials[name]
 m=mat(name,(.24,.39,.08) if 'Grass' in old.name else (.35,.3,.2),0,.78)
 nodes=[]
 def gather(tree,depth=0):
  if depth>4:return
  for node in tree.nodes:
   if node.type=='TEX_IMAGE' and node.image:nodes.append(node.image)
   elif node.type=='GROUP' and node.node_tree:gather(node.node_tree,depth+1)
 if old.use_nodes:gather(old.node_tree)
 image=next((im for im in nodes if 'diffuse' in im.name.lower()),None)
 if image:
  path=library/'textures'/Path(image.filepath.replace('\\','/')).name
  im=bpy.data.images.load(str(path),check_existing=True) if path.exists() else image
  if max(im.size)>1024:im=im.copy();im.scale(1024,1024)
  im.pack();node=m.node_tree.nodes.new('ShaderNodeTexImage');node.image=im
  bs=m.node_tree.nodes.get('Principled BSDF');m.node_tree.links.new(node.outputs['Color'],bs.inputs['Base Color'])
  if any(t in old.name for t in ['Leaf','Grass','Flower']):m.node_tree.links.new(node.outputs['Alpha'],bs.inputs['Alpha']);m.use_backface_culling=False
  normal=next((im for im in nodes if 'normal' in im.name.lower()),None)
  if normal:
   normal_path=library/'textures'/Path(normal.filepath.replace('\\','/')).name
   if normal_path.exists():
    ni=bpy.data.images.load(str(normal_path),check_existing=True)
    if max(ni.size)>1024:ni=ni.copy();ni.scale(1024,1024)
    ni.colorspace_settings.name='Non-Color';ni.pack();nn=m.node_tree.nodes.new('ShaderNodeTexImage');nn.image=ni
    nm=m.node_tree.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.55;m.node_tree.links.new(nn.outputs['Color'],nm.inputs['Color']);m.node_tree.links.new(nm.outputs['Normal'],bs.inputs['Normal'])
 return m
def asset(rel,name):
 with bpy.data.libraries.load(str(library/'blends/models'/rel),link=False) as (a,b):b.objects=a.objects
 source=next(o for o in b.objects if o and o.type=='MESH')
 bpy.context.collection.objects.link(source);source.name=name
 for mod in list(source.modifiers):source.modifiers.remove(mod)
 source.data=source.data.copy()
 for i,m in enumerate(source.data.materials):source.data.materials[i]=game_material(m)
 return source
def grounded(source,height):
 lo=min(v.co.z for v in source.data.vertices);hi=max(v.co.z for v in source.data.vertices);scale=height/(hi-lo)
 for v in source.data.vertices:v.co.x*=scale;v.co.y*=scale;v.co.z=(v.co.z-lo)*scale

# Photogrammetry rock outcrops replace every primitive mountain cone.
ridge_sources=[]
for rel in ['rocks/bq_Rock_Granite-Photoscan_A_spring-summer-autumn.blend','rocks/bq_Rock_Granite-Photoscan_C_spring-summer-autumn.blend','rocks/bq_Rock_Basalt-Photoscan_B_spring-summer-autumn.blend']:
 o=asset(rel,'Botaniq photoscan ridge prototype');grounded(o,2.9);ridge_sources.append(o)
for i in range(22):
 a=math.pi+(.08+i/21*.84)*math.pi;x=10.3*math.cos(a);z=10.3*math.sin(a)
 source=ridge_sources[i%3];o=source.copy();bpy.context.collection.objects.link(o);o.name='Botaniq photoscanned mountain outcrop';o.location=point(x,-.25,z);o.rotation_euler.z=random.random()*math.tau
 k=random.uniform(.7,1.35);o.scale=(k*random.uniform(.8,1.2),k*.72,k)
for o in ridge_sources:bpy.data.objects.remove(o,do_unlink=True)
protos=[]
for rel in ['coniferous/bq_Tree_Picea-abies_A_spring-summer-autumn.blend','coniferous/bq_Tree_Abies-concolor_B_spring-summer-autumn.blend']:
 o=asset(rel,'Botaniq alpine conifer');grounded(o,3.4);protos.append(o)
for i,t in enumerate(coll):
 source=protos[i%len(protos)];o=source.copy();bpy.context.collection.objects.link(o);o.location=point(t['x'],height(t['x'],t['z']),t['z']);k=t['height']/3.4;o.scale=(k,k,k);o.rotation_euler.z=random.random()*math.tau
for o in protos:bpy.data.objects.remove(o,do_unlink=True)
for rel,count,size,name in [('rocks/bq_Rock_Granite_A_spring-summer-autumn.blend',26,.45,'Botaniq lakeside granite'),('grass/bq_Grass_Bromus-erectus_A_summer.blend',380,.28,'Botaniq bank grass')]:
 source=asset(rel,name);grounded(source,size)
 for i in range(count):
  for attempt in range(100):
   x=random.uniform(-10.5,10.5);z=random.uniform(-10.5,10.5)
   if x*x+z*z<117 and (x/5.9)**2+((z+2.7)/4.1)**2>1 and all(math.hypot(x-a,z-b)>.85 for a,b in trail):break
  else:continue
  o=source.copy();bpy.context.collection.objects.link(o);o.location=point(x,height(x,z)+.02,z);o.rotation_euler.z=random.random()*math.tau;k=random.uniform(.65,1.3);o.scale=(k,k,k)
 bpy.data.objects.remove(source,do_unlink=True)
# Textured meadow ground with physical UV scale.
im=bpy.data.images.load(str(library/'textures/bq_Grass_Macro_Diffuse_mqt_1024.jpg'));im.pack();node=moss.node_tree.nodes.new('ShaderNodeTexImage');node.image=im;moss.node_tree.links.new(node.outputs['Color'],moss.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
uv=terrain.data.uv_layers.new()
for loop in terrain.data.loops:
 co=terrain.data.vertices[loop.vertex_index].co;uv.data[loop.index].uv=(co.x/2,co.y/2)

# Merge by material to keep draw calls modest.
for m in list(bpy.data.materials):
 obs=[o for o in bpy.context.scene.objects if o.type=='MESH' and not o.name.startswith('Botaniq') and o.data.materials and o.data.materials[0]==m]
 if not obs:continue
 bpy.ops.object.select_all(action='DESELECT')
 for o in obs:o.select_set(True)
 bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join()
# Preview light is kept local; export lighting is supplied by runtime.
world=bpy.context.scene.world;world.color=(.04,.05,.09)
bpy.ops.object.light_add(type='AREA',location=(0,0,12));bpy.context.object.data.energy=1700;bpy.context.object.data.shape='DISK';bpy.context.object.data.size=15
bpy.ops.object.camera_add(location=(15,-20,16));cam=bpy.context.object;cam.rotation_euler=(Vector((0,0,0))-cam.location).to_track_quat('-Z','Y').to_euler();bpy.context.scene.camera=cam
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=24;sc.render.resolution_x=1000;sc.render.resolution_y=800;sc.render.resolution_percentage=100
bpy.ops.wm.save_as_mainfile(filepath=str(out/'mountain-lake.blend'))
bpy.ops.export_scene.gltf(filepath=str(out/'mountain-lake.glb'),export_format='GLB',export_cameras=False,export_lights=False,export_gpu_instances=True)
import struct
f=out/'mountain-lake.glb';raw=f.read_bytes();jlen=struct.unpack_from('<I',raw,12)[0];g=json.loads(raw[20:20+jlen]);tail=raw[20+jlen:]
for m in g.get('materials',[]):
 if m.get('alphaMode')=='BLEND' and m.get('name','').startswith('Dome Botaniq'):m['alphaMode']='MASK';m['alphaCutoff']=.4;m['doubleSided']=True
encoded=json.dumps(g,separators=(',',':')).encode();encoded+=b' '*((-len(encoded))%4);f.write_bytes(struct.pack('<4sII',b'glTF',2,20+len(encoded)+len(tail))+struct.pack('<I4s',len(encoded),b'JSON')+encoded+tail)
for i in range(22):
 a=math.pi+(.08+i/21*.84)*math.pi;coll.append({'x':10.3*math.cos(a),'z':10.3*math.sin(a),'radius':.85,'height':3.5})
(out/'mountain-lake-collisions.json').write_text(json.dumps({'schemaVersion':1,'trunks':coll,'lake':{'x':0,'z':-2.7,'rx':5.3,'rz':3.6},'lookout':{'x':-7,'z':-2.5,'y':ly+.06,'sx':1.8,'sz':2.0}}))
sc.render.filepath=str(out/'mountain-lake-preview.png');bpy.ops.render.render(write_still=True)
