import bpy, math, os, sys
from mathutils import Vector

def authoring_output(directory, names):
    destination = os.path.realpath(os.path.expanduser(directory))
    existing = [name for name in names if os.path.lexists(os.path.join(destination, name))]
    if existing:
        raise SystemExit("Refusing to overwrite: " + ", ".join(existing) + ". Choose a fresh export folder.")
    os.makedirs(destination, exist_ok=True)
    return destination

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
if len(args) != 1:
    raise SystemExit("Usage: blender -b --python-exit-code 1 -P build_helicopter.py -- OUTPUT")
OUT = authoring_output(args[0], ["ems-helicopter.blend", "ems-helicopter.glb"])
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)

def mat(name, color, metallic=0, rough=.4, emission=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF')
    p.inputs['Base Color'].default_value=(*color,1)
    p.inputs['Metallic'].default_value=metallic; p.inputs['Roughness'].default_value=rough
    p.inputs['Emission Color'].default_value=(*color,1); p.inputs['Emission Strength'].default_value=emission
    return m
white=mat('Ivory enamel · Sunset Rescue',(.88,.81,.67),.17,.33)
red=mat('Fleet vermilion',(.54,.046,.022),.20,.36)
navy=mat('Graphite trim',(.018,.028,.045),.35)
glass=mat('Smoked blue-grey laminated glazing',(.054,.102,.111),.31,.19)
steel=mat('Brushed skid aluminium',(.32,.34,.35),.78,.34)
yellow=mat('Warm reflective ochre',(.81,.53,.085),.26,.4)
blue=mat('Deep rescue blue',(.027,.083,.215),.1,.45)
lampR=mat('Red beacon',(.95,.03,.025),emission=3)
lampG=mat('Green navigation lamp',(.04,.85,.2),emission=3)
lampW=mat('Landing lamp',(.9,.95,1),emission=3)

root=bpy.data.objects.new('EMS_Helicopter',None); bpy.context.collection.objects.link(root)
root['license']='CC0-1.0'; root['forward']='+Z in glTF'; root['units']='metres'

def finish(o,name,m,parent=root):
    o.name=name; o.data.materials.append(m); o.parent=parent
    return o
def ell(name,loc,scale,m,parent=root):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc)
    o=bpy.context.object; o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    for p in o.data.polygons:p.use_smooth=True
    return finish(o,name,m,parent)
def box(name,loc,scale,m,parent=root,bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.scale=scale
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=o.modifiers.new('Soft manufactured edges','BEVEL');mod.width=bevel;mod.segments=2
        bpy.ops.object.modifier_apply(modifier=mod.name)
        o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    return finish(o,name,m,parent)
def rod(name,a,b,r,m,parent=root,r2=None):
    d=Vector(b)-Vector(a)
    bpy.ops.mesh.primitive_cone_add(vertices=16,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(Vector(a)+Vector(b))/2)
    o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler()
    for p in o.data.polygons:p.use_smooth=True
    return finish(o,name,m,parent)
def panel(name,verts,m):
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],[list(range(len(verts)))]);mesh.update()
    o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);finish(o,name,m)
    solid=o.modifiers.new('Panel thickness','SOLIDIFY');solid.thickness=.012
    return o
def text(name,word,loc,size,m,rot):
    bpy.ops.object.text_add(location=loc,rotation=rot);o=bpy.context.object;o.data.body=word
    o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.size=size;o.data.extrude=.001;o.data.resolution_u=4;o.data.render_resolution_u=4
    bpy.ops.object.convert(target='MESH');return finish(bpy.context.object,name,m)

# SUNSET RESCUE / air unit: bespoke civilian utility airframe, angular window
# band and two service nacelles. Skin patch edges share the base loft geometry.
rubber=mat('Graphite window gaskets',(.024,.028,.029),.04,.72)
vent=mat('Intake and exhaust cavities',(.019,.023,.022),.3,.61)
throat=mat('Heat-tinted exhaust metal',(.16,.103,.075),.78,.42)
pin=mat('Reflective old gold',(.81,.53,.085),.24,.41)
label=mat('Deep oxblood stenciling',(.072,.025,.018),.06,.55)
roof=mat('Rear-facing ivory trim',(.94,.87,.72),.1,.40)
darkred=mat('Lower brick red weather strip',(.28,.026,.015),.15,.48)

def mk(name, vertices, faces, material, parent=root, smooth=False):
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(vertices,[],faces);mesh.update()
    o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o)
    finish(o,name,material,parent)
    if smooth:
        for p in mesh.polygons:p.use_smooth=True
    return o
def curve(name,points,r,m,sides=7,parent=root):
    pp=[Vector(p) for p in points];v=[];f=[]
    for i,p in enumerate(pp):
        d=(pp[min(i+1,len(pp)-1)]-pp[max(0,i-1)]).normalized()
        x=d.cross(Vector((0,0,1))) if abs(d.z)<.95 else d.cross(Vector((0,1,0)))
        x.normalize();y=d.cross(x)
        v.extend([p+r*(math.cos(j*math.tau/sides)*x+math.sin(j*math.tau/sides)*y) for j in range(sides)])
    for i in range(len(pp)-1):
        for j in range(sides): a=i*sides+j;b=i*sides+(j+1)%sides;f.append((a,b,b+sides,a+sides))
    return mk(name,v,f,m,parent,True)
def smallrem(name, positions,r,m):
    v=[];f=[]
    for x,y,z in positions:
        i=len(v);v.extend([(x+r,y,z),(x-r,y,z),(x,y+r,z),(x,y-r,z),(x,y,z+r),(x,y,z-r)])
        f.extend(tuple(i+t for t in a) for a in [(0,2,4),(2,1,4),(1,3,4),(3,0,4),(2,0,5),(1,2,5),(3,1,5),(0,3,5)])
    mk(name,v,f,m)
def intp(a,b,t): return a+(b-a)*t
def sv(v,k):return math.copysign(abs(v)**k,v)
# y stations, half-width, bottom and top of coach shell.
stations=[
 (-2.795,.012,1.28,1.32),(-2.765,.25,1.17,1.72),(-2.69,.49,1.01,1.92),(-2.54,.695,.928,2.08),
 (-2.36,.826,.866,2.28),(-2.14,.925,.828,2.48),(-1.88,1.009,.804,2.632),(-1.61,1.077,.787,2.724),
 (-1.34,1.112,.773,2.764),(-1.05,1.151,.767,2.781),(-.75,1.168,.767,2.798),(-.42,1.173,.77,2.801),
 (-.08,1.173,.772,2.794),(.31,1.173,.781,2.772),(.68,1.165,.798,2.738),(1.01,1.150,.84,2.66),
 (1.34,1.108,.891,2.58),(1.64,1.02,.996,2.50),(1.89,.835,1.18,2.43),(2.09,.585,1.345,2.394),
 (2.25,.348,1.583,2.33),(2.30,.265,1.68,2.31)]
def zyx(y,a,delta=0.):
    i=next((i for i in range(len(stations)-1) if y<=stations[i+1][0]),len(stations)-2)
    A,B=stations[i],stations[i+1]
    t=max(0,min(1,(y-A[0])/(B[0]-A[0])));rx,bot,top=(intp(A[j], B[j],t) for j in (1,2,3))
    return ((rx+delta)*sv(math.sin(a),.64),y,(top+bot)/2+((top-bot)/2+delta)*sv(math.cos(a),.74))
# Use body mesh at 7.5 degree spacing, glazing meshes offset by 5 mm.
aa=48;verts=[zyx(y,i*math.tau/aa) for y,*_ in stations for i in range(aa)]
faces=[]
for j in range(len(stations)-1):
    b=j*aa
    for i in range(aa):
        q=(i+1)%aa
        faces.append((b+i,b+q,b+aa+q,b+aa+i))
faces.extend([tuple(reversed(range(aa))),tuple(range((len(stations)-1)*aa,len(stations)*aa))])
body=mk('Formed aluminium ambulance fuselage',verts,faces,white,smooth=True)
body.data.materials.append(red);body.data.materials.append(darkred)
for j,p in enumerate(body.data.polygons):
    if j>=len(faces)-2:continue
    angle=abs(((j%aa)+.5)*math.tau/aa)
    angle=min(angle,math.tau-angle)
    y=stations[j//aa][0]
    if angle>math.radians(157) and -2.5 < y < 1.83:p.material_index=2
    elif math.radians(105)<angle<math.radians(136) and -2.70<y<1.96:p.material_index=1
# Conforming window, each perimeter is independently gasketed and metal-edged.
def pane(name,sections,sgn,material=glass):
    rows=7; points=[]; uv=[]
    for r in range(len(sections)-1):
        for k in range(4):
            t=k/4
            uv.append(tuple(intp(sections[r][j],sections[r+1][j],t) for j in range(3)))
    uv.append(sections[-1]);col=13
    for u,l,h in uv:
        points.extend(zyx(u,math.radians(sgn*intp(l,h,j/(col-1))),.0105) for j in range(col))
    f=[]
    for i in range(len(uv)-1):
        for j in range(col-1):
            a=i*col+j;q=(a,a+1,a+1+col,a+col);f.append(q if sgn>0 else tuple(reversed(q)))
    mk(name,points,f,material,smooth=True)
    gasket=[points[i*col] for i in range(len(uv))]+points[-col+1:]+[points[i*col+col-1] for i in range(len(uv)-2,-1,-1)]+list(reversed(points[:col-1]))+[points[0]]
    curve(name+' molded seal',gasket,.017,rubber,8)
    for a in [0,-1]:
        curve(name+' anodized edging',[(v[0]*1.005,v[1],v[2]+.004) for v in ([points[i*col] for i in range(len(uv))] if a==0 else [points[i*col+col-1] for i in range(len(uv))])],.006,steel,5)
for s in [-1,1]:
    pane('Compound forward windscreen '+str(s),[(-2.66,6,74),(-2.54,6,75),(-2.36,12,71),(-2.14,21,67),(-1.88,33,61),(-1.73,43,56)],s)
    pane('Crew door glazing '+str(s),[(-2.28,76,97),(-2.14,72,98),(-1.88,65,100),(-1.61,61,100),(-1.41,59,100)],s)
    pane('Framed sliding medical cabin glass '+str(s),[(-1.24,63,95),(-1.05,60,95),(-.75,59,96),(-.42,59,96),(-.1,59,96),(.222,61,96),(.48,64,94)],s)
    pane('Medical quarter glazing '+str(s),[(.64,66,94),(.86,67,95),(1.01,68,95),(1.28,72,92),(1.39,76,89)],s)
    for angle,matr,r in [(103,pin,.012),(137,darkred,.014)]:
        curve('Tapered line above and below belt', [zyx(y,math.radians(s*angle),.013) for y in (-2.61,-2.54,-2.36,-2.14,-1.88,-1.61,-1.34,-1.05,-.75,-.42,-.08,.31,.68,1.01,1.34,1.64,1.89,2.09)],r,matr)
    for y in [-1.32,.56,1.55]:
        curve('Recessed coach door parting line',[zyx(y,math.radians(s*a),.007) for a in [57,68,79,90,101,111,120,130,136]],.008,rubber,5)
    curve('Medical slide rail', [zyx(y,math.radians(s*52),.012) for y in (-1.12,-.89,-.62,-.3,0,.31,.55,.78,1.01,1.24)],.015,steel,7)
    for y in [-1.04,.42,1.18]:
        x,_,z=zyx(y,s*math.radians(99),.020)
        box('Recessed door handle pocket',(x,y,z),(.035,.191,.062),rubber,bevel=.02)
        box('Fold-flat nickel door release',(x+s*.017,y,z+.003),(.036,.133,.030),steel,bevel=.012)
    for y in [-2.5,-2.24,-2.0,-1.75,-1.50,-1.25,-1.0,-.75,-.5,-.25,0,.25,.5,.75,1.0,1.25,1.50]:
        x,_,z=zyx(y,s*math.radians(147),.015)
        smallrem('Coach flush fastener',[(x,y,z)],.009,steel)
    # Livery is on the broad, constant-width section, not the tapering tail.
    text('Air EMS fleet name','SUNSET RESCUE',(s*1.182,-.27,1.532),.144,label,(math.pi/2,0,s*math.pi/2))
    text('Civil medical unit marking','AIR MED 076',(s*1.190,-.272,1.269),.109,roof,(math.pi/2,0,s*math.pi/2))
    x,y,z=zyx(-1.75,s*math.radians(84),.012)
    box('Pitot base cap',(x,y,z),(.07,.10,.079),steel,bevel=.013)
    rod('Civil instrument pickup',(x,y,z),(x+s*.047,y-.152,z),.014,steel)
    points=[zyx(y,s*math.radians(a),.026) for y,a in ((-2.456,53),(-2.435,42),(-2.368,31))]
    curve('Windscreen wiper linkage',points,.012,rubber)
    ell('Navigation lamp metal saddle',(s*1.18,.92,1.7),(.049,.073,.042),steel)
    ell('Navigation lens',(s*1.226,.92,1.7),(.054,.067,.050),lampR if s==-1 else lampG)
    # Distinct folded drip gutter, louvered powerpods and hollow-looking double exhaust.
    ell('Twin-engine removable nacelle',(s*.447,.72,2.692),(.372,1.067,.324),roof)
    curve('Cowling separation seam',[(s*.725,y,z) for y,z in [(-.019,2.76),(.20,2.871),(.5,2.895),(.78,2.892),(1.12,2.852),(1.43,2.783)]],.012,steel)
    intake=ell('Front induction black cavity',(s*.448,-.178,2.785),(.249,.059,.168),vent)
    intake.rotation_euler.x=.12
    for j in range(5):
        box('Intake stainless horizontal slat',(s*.448,-.227,2.689+j*.041),(.357 if j in [0,4] else .427,.032,.014),steel,bevel=.004)
    rod('Brushed turbine exhaust nozzle',(s*.467,1.365,2.717),(s*.467,1.908,2.658),.151,throat,r2=.165)
    rod('Dark exhaust inner throat',(s*.467,1.886,2.66),(s*.467,1.917,2.656),.136,vent)
    rod('Exhaust rolled aluminium rim',(s*.467,1.897,2.66),(s*.467,1.912,2.656),.168,steel)
    rod('Exhaust open core',(s*.467,1.910,2.659),(s*.467,1.917,2.655),.138,vent)
    for j in range(11):
        box('Power bay stamped ventilation fins',(s*.751,.23+j*.084,2.777),(.024,.047,.103),vent,bevel=.009)
    # Exact original landing rails guarantee unchanged Y=0 and original anchor.
    rod('Grounded aluminium skid rail',(s*1.3,-1.92,.095),(s*1.3,1.94,.095),.095,steel)
    rod('Upswept skid toe',(s*1.3,-1.92,.095),(s*1.3,-2.25,.32),.095,steel)
    for y in [-1.15,1.2]:
        rod('Braced landing-sled spreader',(s*.77,y,.91),(s*1.3,y,.12),.065,steel)
        rod('Twin suspension link',(s*.870,y-.094,.708),(s*1.24,y-.109,.168),.032,throat)
        box('Aircraft saddle attachment',(s*.754,y,.858),(.218,.211,.084),steel,bevel=.021)
    for y in [-1.39,1.49]:
        rod('Skid black clamp sleeve',(s*1.3,y-.133,.097),(s*1.3,y+.133,.097),.096,rubber)
    for j in range(8):
        box('Anti-slip boarding pad',(s*1.294,-.82+j*.068,.191),(.119,.044,.011),rubber,bevel=.005)
    rod('Side boarding step cross member',(s*.88,-.58,.32),(s*1.24,-.58,.23),.034,steel)
# New rolled tail boom in exact stock pose and footprint.
rod('Single-piece tail boom',(0,1.65,1.95),(0,6.25,2.5),.43,white,r2=.14)
rod('Fleet red tail guard',(0,4.56,2.297),(0,5.09,2.361),.251,red,r2=.218)
rod('Leading tail gold collar',(0,4.51,2.29),(0,4.57,2.298),.253,pin,r2=.249)
rod('Trailing tail gold collar',(0,5.077,2.36),(0,5.131,2.366),.218,pin,r2=.215)
panel('Exact-height vertical tail stabilizer',[(0,5.4,2.25),(0,6.4,2.35),(0,6.05,4.1),(0,5.65,4.05)],red)
for s in [-1,1]:
    panel('Ivory tail registration panel',[(s*.012,5.58,2.76),(s*.012,6.30,2.77),(s*.012,6.21,3.22),(s*.012,5.57,3.20)],white)
    text('Tail number','76',(s*.024,5.931,2.985),.236,label,(math.pi/2,0,s*math.pi/2))
box('Riveted horizontal stabilizer',(0,4.76,2.35),(2.50,.66,.08),white,bevel=.025)
for s in [-1,1]:
    box('Red stabilizer tip',(s*1.19,4.76,2.4),(.13,.67,.22),red,bevel=.02)
curve('Tail steering linkage channel',[(0,2.13,2.395),(0,2.65,2.454),(0,3.2,2.484),(0,3.8,2.529),(0,4.44,2.559),(0,5.22,2.615),(0,5.73,2.641)],.020,steel)
# Worklight and antennas are civilian health/transport equipment.
rod('Rotor support mast',(0,0,2.72),(0,0,3.5),.1,steel)
ell('Turbine access mast fairing',(0,0,2.927),(.307,.324,.231),navy)
for z,r in [(3.06,.18),(3.143,.144),(3.277,.112)]:
    rod('Mast wear sleeve',(0,0,z-.028),(0,0,z+.028),r,steel)
ell('Stationary anti-collision beacon',(0,.90,3.071),(.072,.072,.067),lampR)
ell('Recessed lower-nose light bezel',(0,-2.438,1.046),(.198,.108,.117),steel)
ell('Recessed lower-nose worklight',(0,-2.52,1.046),(.152,.059,.093),lampW)
rod('VHF aerial',(0,1.414,2.853),(0,1.665,3.28),.017,navy)
rod('Aerial base foot',(0,1.418,2.827),(0,1.442,2.90),.060,steel)
main=bpy.data.objects.new('MainRotor',None);bpy.context.collection.objects.link(main);main.parent=root;main.location=(0,0,3.5)
ell('Rotor hub',(0,0,0),(.25,.25,.11),steel,main)
for a in range(4):
    angle=a*math.pi/2
    blade=box('Main blade '+str(a),(0,0,0),(.28,5.1,.055),navy,main,bevel=.025)
    blade.location=(math.sin(angle)*2.8,math.cos(angle)*2.8,0);blade.rotation_euler.z=-angle
    tip=box('Rotor yellow tip '+str(a),(0,0,0),(.28,.35,.057),yellow,main)
    tip.location=(math.sin(angle)*5.18,math.cos(angle)*5.18,0);tip.rotation_euler.z=-angle
tail=bpy.data.objects.new('TailRotor',None);bpy.context.collection.objects.link(tail);tail.parent=root;tail.location=(.23,6.1,2.6)
rod('Tail rotor axle',(-.1,0,0),(.1,0,0),.085,steel,tail)
for a in range(4):
    angle=a*math.pi/2
    blade=box('Tail blade '+str(a),(0,0,0),(.05,.12,.82),navy,tail,bevel=.015)
    blade.location=(0,math.sin(angle)*.46,math.cos(angle)*.46);blade.rotation_euler.x=-angle
ell('Beacon',(0,.9,3.01),(.08,.08,.08),lampR)
ell('Landing spotlight',(0,-2.46,1.04),(.18,.08,.12),lampW)
rod('Roof aerial',(0,1.5,2.83),(0,1.65,3.32),.014,navy)

# Join geometry by material within each rigid assembly to keep draw calls low.
assemblies={}
for o in list(bpy.context.scene.objects):
    if o.type=='MESH': assemblies.setdefault((o.parent.name,o.data.materials[0].name),[]).append(o)
for (parent_name,material_name),objects in assemblies.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    if len(objects)>1:bpy.ops.object.join()
    bpy.context.object.name=parent_name+'_'+material_name
    # Bake angles of static assemblies into their meshes so the exported world
    # bounds stay tight; keep original rotor nodes and their child transforms.
    if parent_name=='EMS_Helicopter':
        bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)

# Export real rotor animation clips as well as named runtime pivots.
bpy.context.scene.render.fps=30
for o,axis,name in [(main,2,'MainRotorSpin'),(tail,0,'TailRotorSpin')]:
    o.rotation_mode='XYZ'
    for f,angle in [(1,0),(31,math.tau)]:
        o.rotation_euler[axis]=angle;o.keyframe_insert(data_path='rotation_euler',index=axis,frame=f)
    action=o.animation_data.action;action.name=name
    curves=([fc for layer in action.layers for strip in layer.strips for bag in strip.channelbags for fc in bag.fcurves] if hasattr(action,"layers") else action.fcurves)
    for fc in curves:
        for k in fc.keyframe_points:k.interpolation='LINEAR'
    track=o.animation_data.nla_tracks.new();track.name=name;track.strips.new(name,1,action)
    o.animation_data.action=None
bpy.context.scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'ems-helicopter.blend'), compress=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,'ems-helicopter.glb'),export_format='GLB',export_yup=True,export_extras=True,export_animations=True,export_animation_mode='NLA_TRACKS')

