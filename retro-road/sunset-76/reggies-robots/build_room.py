import bpy,math,json,bmesh
from pathlib import Path
from mathutils import Vector,Quaternion
OUT=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene;scene.unit_settings.system='METRIC'
root=bpy.data.collections.new('REGGIES ROBOTS | game coordinates');scene.collection.children.link(root)
def collection(name):
 c=bpy.data.collections.new(name);root.children.link(c);return c
ref=collection('REFERENCE ONLY | existing room | NEVER EXPORT');ref.hide_render=False
cols={k:collection('EXPORT | '+k) for k in ['back robot gallery','left glass counter','floor piano','robot dollhouse']}
preview=collection('PREVIEW ONLY | lights and camera');marks=collection('REFERENCE ONLY | tesseract and circulation')
def mat(name,c,metal=0,rough=.45,alpha=1):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,alpha);m.use_nodes=True
 n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*c,alpha);n.inputs['Metallic'].default_value=metal;n.inputs['Roughness'].default_value=rough;n.inputs['Alpha'].default_value=alpha
 if alpha<1:n.inputs['Transmission Weight'].default_value=.75
 return m
black=mat('Black lacquer',(.018,.022,.026),.25,.28);gold=mat('Antique brass',(.53,.32,.085),.75,.27)
wood=mat('Warm walnut',(.13,.055,.027),0,.38);white=mat('Ivory piano keys',(.88,.85,.72),0,.27)
blue=mat('Robot enamel teal',(.055,.28,.32),.4,.29);red=mat('Robot enamel red',(.5,.055,.035),.3,.3)
steel=mat('Brushed steel',(.34,.37,.4),.8,.35);glass=mat('Display cabinet glass',(.65,.84,.86),0,.08,.22)
wall=mat('REFERENCE existing wall',(.11,.095,.08));floor=mat('REFERENCE existing floor',(.12,.09,.06));eye=mat('Warm robot eyes',(.9,.57,.08),.1,.25)
def move(o,col):
 for c in list(o.users_collection):c.objects.unlink(o)
 col.objects.link(o)
def box(name,x,y,z,w,h,d,m,col,bevel=.015,parent=None):
 bpy.ops.mesh.primitive_cube_add(size=1,location=(x,-z,y));o=bpy.context.object;o.name=name;o.dimensions=(w,d,h)
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
 if bevel:
  mod=o.modifiers.new('Rounded manufactured edges','BEVEL');mod.width=min(bevel,min(w,h,d)*.23);mod.segments=3;bpy.ops.object.modifier_apply(modifier=mod.name)
 o.data.materials.append(m);move(o,col)
 if parent:o.parent=parent
 if col==ref:o['referenceOnly']=True;o.hide_select=True
 return o
def empty(name,col,x,y,z):
 bpy.ops.object.empty_add(type='PLAIN_AXES',location=(x,-z,y));o=bpy.context.object;o.name=name;move(o,col);return o
# Exact interior reference faces from sunset76.ts. No room shell is exported.
box('REF | floor',-78,-.04,-75.04,10,.09,9.92,floor,ref,0)
box('REF | north wall',-78,2.95,-80.03,10,5.9,.08,wall,ref,0)
box('REF | west wall',-83.035,2.95,-75.075,.08,5.9,9.85,wall,ref,0)
east=box('REF | east wall (hide for overview)',-72.965,2.95,-75.075,.08,5.9,9.85,wall,ref,0);east.hide_render=True
for x in [-81.5,-74.5]:
 o=box('REF | entrance flank',x,2.95,-70.08,3,5.9,.16,wall,ref,0);o.hide_render=True
box('REF | entrance header',-78,4.95,-70.08,4,1.9,.16,wall,ref,0).hide_render=True
for x in [-79,-77]:
 o=box('REF | sliding door closed',x,2,-70.08,2,4,.04,wood,ref,0);o.display_type='WIRE';o.hide_render=True
ceiling=box('REF | ceiling hidden for editing',-78,5.94,-75.04,10,.08,9.92,wall,ref,0);ceiling.hide_render=True;ceiling.hide_set(True)
# Rear gallery: four columns and four rows between the west return and corner house.
c=cols['back robot gallery']
x0,x1=-82.94,-75.58
width=x1-x0
cx=(x1+x0)/2
walnut=mat('Gallery | oiled ribbon walnut',(.20,.082,.034),0,.35)
# Embedded veneer image, with lengthwise grain on the shelf faces.
import array
size=256
pixels=array.array('f')
for j in range(size):
 for i in range(size):
  u,v=i/size,j/size
  wave=2*math.pi*(v*19+.62*math.sin(2*math.pi*u)+.24*math.sin(4*math.pi*u+6*math.pi*v))
  grain=.5+.5*math.sin(wave)
  fine=.5+.5*math.sin(2*math.pi*73*v+2*math.sin(wave))
  pixels.extend((.28+.15*grain+.025*fine,.145+.10*grain,.08+.057*grain,1))
image=bpy.data.images.new('Quarter-cut walnut veneer',size,size)
image.pixels.foreach_set(pixels);image.pack()
tex=walnut.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image
walnut.node_tree.links.new(tex.outputs['Color'],walnut.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
lining=mat('Gallery | deep petrol velvet',(.025,.091,.086),0,.88)
lining.node_tree.nodes.get('Principled BSDF').inputs['Sheen Weight'].default_value=.32
def shelfpart(name,x,y,z,w,h,d,m):
 return box('Gallery | '+name,x,y,z,w,h,d,m,c,.008)
shelfpart('recessed plinth',cx,.08,-79.59,width-.08,.15,.59,wood)
for row in range(5):
 y=.20+.88*row
 shelfpart('walnut shelf',cx,y,-79.57,width,.084,.72,walnut)
 shelfpart('inlaid brass lip',cx,y,-79.205,width-.022,.012,.012,gold)
for col in range(5):
 x=x0+.036+(width-.072)*col/4
 for row in range(4):
  y=.64+.88*row
  shelfpart('walnut stile',x,y,-79.57,.072,.796,.72,walnut)
  shelfpart('vertical brass fillet',x,y,-79.205,.012,.796,.012,gold)
for col in range(4):
 x=x0+.036+(width-.072)*(col+.5)/4
 for row in range(4):
  shelfpart('velvet back %d-%d'%(row+1,col+1),x,.64+.88*row,-79.907,(width-.072)/4-.072,.796,.044,lining)
shelfpart('stepped cornice',cx,3.79,-79.565,width,.05,.75,walnut)
# Left wall counter with low transparent fronts, two shelves, substantial slab top.
c=cols['left glass counter'];box('Counter | plinth',-82.48,.08,-75.35,.9,.15,5.9,lining,c)
box('Counter | walnut top',-82.48,1.15,-75.35,.96,.09,5.96,walnut,c)
for z in [-78.3,-76.825,-75.35,-73.875,-72.4]:box('Counter | end/divider',-82.48,.61,z,.9,1.04,.04,walnut,c)
for y in [.19,.62]:box('Counter | inner shelf',-82.48,y,-75.35,.83,.035,5.86,walnut,c)
box('Counter | wall backing',-82.91,.65,-75.35,.035,1.02,5.9,lining,c)
for z in [-77.56,-76.09,-74.61,-73.14]:
 box('Counter | glass display front',-82.015,.66,z,.012,.91,1.42,glass,c,.001)

for y in [.19,.62,1.15]:
 box('Counter | flush brass stringing',-81.998,y,-75.35,.009,.014,5.92,gold,c,.002)
for z in [-78.3,-76.825,-75.35,-73.875,-72.4]:
 box('Counter | brass glazing bar',-82.001,.66,z,.025,.94,.021,gold,c,.004)
# Walk-on keyboard on east side, with 25 individually identified solid keys.
c=cols['floor piano'];box('Piano | low platform',-73.92,.065,-74.45,1.52,.12,5.92,black,c,.035)
notes=[48,50,52,53,55,57,59,60,62,64,65,67,69,71,72];start=-77.30;step=.38
for i,note in enumerate(notes):
 o=box('KEY | white MIDI '+str(note),-74.035,.14,start+(i+.5)*step,1.23,.08,step-.009,white,c,.009)
 o['pianoNote']=note;o['interaction']='piano.step';o['triggerOn']='enter_or_land';o['keyTravel']=.018
for i,note in [(0,49),(1,51),(3,54),(4,56),(5,58),(7,61),(8,63),(10,66),(11,68),(12,70)]:
 o=box('KEY | black MIDI '+str(note),-73.77,.205,start+(i+1)*step,.70,.065,.21,black,c,.009)
 o['pianoNote']=note;o['interaction']='piano.step';o['triggerOn']='enter_or_land';o['keyTravel']=.015
control=box('Piano | mode selector pedestal',-74.2,.64,-71.18,.5,1.15,.36,wood,c,.035)
control['interaction']='piano.mode';control['modes']='free_play,tune_steps';control['tune']='Chopsticks';control['generationAction']='none'
# Open-front Victorian display house, local +Z faces the room.
c=cols['robot dollhouse']
house=empty('Corner dollhouse | shelf origin',c,-74.31,.008,-78.69)
house.rotation_euler.z=math.radians(-45)
cream=mat('Painted buttercream millwork',(.79,.60,.37),0,.36)
rose=mat('Dusty rose wallpaper',(.52,.23,.17),0,.70)
sage=mat('Sage parlour wallpaper',(.23,.37,.30),0,.72)
tiles=[mat('Fired clay tile '+str(i),v,0,.65) for i,v in enumerate([(.28,.065,.04),(.36,.09,.055),(.22,.048,.038)])]
def piece(name,x,y,z,w,h,d,m):
 return box('Dollhouse | '+name,x,y,z,w,h,d,m,c,.008,house)
piece('walnut display plinth',0,.17,0,2.22,.34,.84,wood)
for y in [.065,.32,.38,1.19,2.0]:
 piece('shelf with nosing',0,y,0,2.25,.065,.87,wood)
 piece('brass shelf bead',0,y,.439,2.25,.018,.012,gold)
for level,m in enumerate([sage,rose]):
 y=.785+level*.81
 piece('wallpaper',0,y,-.395,2.16,.75,.045,m)
 for i in range(-12,13):
  piece('wallpaper pinstripe',i*.083,y,-.369,.008,.73,.006,cream)
 for x in [-1.07,0,1.07]:
  piece('shelf side',x,y,0,.044,.75,.81,cream)
  piece('carved pilaster',x,y,.413,.062,.75,.034,wood)
 for x in [-.54,.54]:
  piece('wainscot',x,y-.265,-.354,1.01,.22,.025,wood)
  piece('chair rail',x,y-.15,-.333,1.01,.025,.036,gold)
  for dx in [-.33,0,.33]:
   piece('panel stile',x+dx,y-.265,-.333,.018,.18,.025,cream)
# Shingled gable and cream bargeboards frame an open attic shelf.
angle=math.radians(38)
for side in [-1,1]:
 for row in range(7):
  x=(row+.5)*.17
  y=2.96-x*math.tan(angle)
  for j in range(5):
   o=piece('roof shingle',side*x,y,(j-2)*.19,.228,.040,.187,tiles[(j+row*2)%3]);o.rotation_euler.y=side*angle
 o=piece('gable fascia',side*.59,2.96-.59*math.tan(angle),.483,1.51,.075,.045,cream);o.rotation_euler.y=side*angle
piece('ridge cap',0,2.983,0,.09,.06,.99,wood)
for i in range(-9,10):
 x=i*.11;h=.88-abs(x)*math.tan(angle)
 piece('attic beadboard',x,2.035+h/2,-.39,.107,h,.035,cream)
piece('chimney',.75,2.55,-.26,.22,.69,.22,tiles[0])
piece('chimney crown',.75,2.90,-.26,.27,.07,.27,cream)

scene.frame_start=1;scene.frame_end=120;scene.frame_set(1)
for x,y,z,name in [(-78,1,-75.8,'TESSERACT RESERVED | 2m clearance'),(-78,.05,-71.2,'ENTRY KEEP CLEAR')]:
 e=empty(name,marks,x,y,z);e.empty_display_type='CUBE';e.empty_display_size=1;e['referenceOnly']=True
# Explicit collision ownership: frames/keyboards have simple platform boxes; small robots nonblocking.
for c in cols.values():
 for o in c.objects:
  if o.type=='MESH':o['exportable']=True
 for o in c.objects:
  if o.type=='MESH' and any(k in o.name for k in ['plinth','platform','walnut top','closed back']):o['collision']=True
bad=[]
for c in cols.values():
 for o in c.objects:
  if o.type!='MESH':continue
  bm=bmesh.new();bm.from_mesh(o.data)
  if any(not e.is_manifold for e in bm.edges):bad.append(o.name)
  bm.free()
assert not bad,bad
scene.world.color=(.16,.16,.16);scene.render.engine='CYCLES';scene.cycles.samples=24
for at,energy,size in [((-78,75,5.5),1600,7),((-78,70,4),1300,6)]:
 bpy.ops.object.light_add(type='AREA',location=at);o=bpy.context.object;o.data.energy=energy;o.data.shape='DISK';o.data.size=size;move(o,preview)
 o.rotation_euler=(Vector((-78,75,1.5))-o.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(-70,66.7,10.8));cam=bpy.context.object;move(cam,preview);cam.rotation_euler=(Vector((-78,75,1.5))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.type='ORTHO';cam.data.ortho_scale=15;scene.camera=cam
scene.render.resolution_x=1400;scene.render.resolution_y=1100;scene.render.resolution_percentage=100
bpy.ops.object.select_all(action='DESELECT')
for a in bpy.context.screen.areas:
 if a.type=='VIEW_3D':a.spaces.active.region_3d.view_location=(-78,75,1.5);a.spaces.active.region_3d.view_distance=16
text=bpy.data.texts.new('README | room workflow');text.write('Reggies Robots, room 2. Game bounds X -83..-73, Z -80..-70.16; floor Y .005, ceiling 5.90. Blender = (game X,-game Z,game Y). Export collections only; reference architecture and preview lights/camera never export. Keys have MIDI metadata, not a wired audio runtime. Display shelves and dollhouse are empty, reserved for replacement robots. Spark actors and their piano duet are supplied externally. Run export_room.py for four world-position GLBs and a collision/interaction manifest. Keep 360-mode host logic in the space; shell is not replaced.\n')
OUT.joinpath('model-audit.json').write_text(json.dumps({'nonManifoldMeshes':bad,'meshCount':sum(o.type=='MESH' for c in cols.values() for o in c.objects),'keys':25,'worldOrigin':[-78,.005,-75.04],'gameIntegration':'not applied'},indent=2))
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'reggies-robots-in-situ.blend'))
scene.render.filepath=str(OUT/'layout-preview.png');bpy.ops.render.render(write_still=True)
print('REGGIES ROBOTS IN-SITU LAYOUT CREATED')
