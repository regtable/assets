"""Original editable interior asset; Blender coordinates X/right,Y/north,Z/up.
glTF local X/right,Y/up,Z/south; place root at world (-73,0,20).
No live application code is modified by this generator.
"""
import bpy, math, os, json
from mathutils import Vector
HERE=os.path.dirname(os.path.abspath(__file__))
import sys, random
args=sys.argv[sys.argv.index('--')+1:]
OUT=os.path.abspath(args[0]); os.makedirs(OUT,exist_ok=True)
if os.path.exists(os.path.join(OUT,'sunset-76-hospital.glb')): raise RuntimeError('Use a fresh output directory')
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,c,metal=0,rough=.55,emit=0):
    m=bpy.data.materials.new(name); m.diffuse_color=(*c,1); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*c,1)
    p.inputs['Metallic'].default_value=metal; p.inputs['Roughness'].default_value=rough
    p.inputs['Emission Color'].default_value=(*c,1); p.inputs['Emission Strength'].default_value=emit
    return m
cream=mat('Warm plaster',(.76,.74,.65)); sage=mat('Hospital sage',(.19,.36,.29))
oak=mat('Smoked oak',(.16,.082,.036)); brass=mat('Brushed warm brass',(.72,.46,.13),.8,.27)
white=mat('Clinical enamel',(.85,.87,.82),.1); steel=mat('Satin stainless steel',(.43,.49,.5),.8,.3)
dark=mat('Graphite',(.028,.038,.037)); rubber=mat('Rubber',(.015,.019,.02),0,.85)
teal=mat('Petrol upholstery',(.045,.22,.23)); linen=mat('Warm linen',(.76,.73,.62),0,.9)
red=mat('Fire service oxblood',(.36,.035,.025)); yellow=mat('Reflective amber',(.9,.6,.04))
blue=mat('Medical blue',(.055,.27,.42)); screen=mat('Screen phosphor',(.06,.65,.48),0,.4,1)
glow=mat('Warm diffuser',(.95,.81,.55),0,.4,2); green=mat('Plant foliage',(.065,.21,.095))
floorM=mat('Warm terrazzo',(.4,.44,.39),0,.82); upperM=mat('Station oak flooring',(.28,.15,.07),0,.75)
roots={}
for n in ['Hospital_Ground','Hospital_Upper','Hospital_Stairs']:
    o=bpy.data.objects.new(n,None); bpy.context.collection.objects.link(o); roots[n]=o
    o['asset_license']='CC0-1.0'; o['placement_world']='-73,0,20'; o['units']='metres'
root=roots['Hospital_Ground']; colliders=[]; doors=[]
def finish(o,n,m,parent=None):
    o.name=n; o.parent=parent or root; o.data.materials.append(m); return o
def meshobj(n,p,vs,fs,m,parent=None):
    me=bpy.data.meshes.new(n)
    me.from_pydata(vs,[],fs); me.update()
    o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);o.location=p
    return finish(o,n,m,parent)
def box(n,p,s,m,bev=.035,solid=False,parent=None):
    x,y,z=[v*.5 for v in s]
    vs=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    fs=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    o=meshobj(n,p,vs,fs,m,parent)
    if bev:
        import bmesh
        bm=bmesh.new();bm.from_mesh(o.data)
        bmesh.ops.bevel(bm,geom=list(bm.edges),offset=min(bev,min(s)*.49),segments=2,affect='EDGES')
        bm.normal_update();bm.to_mesh(o.data);bm.free()
    if solid: colliders.append({'name':n,'group':(parent or root).name,'center':[p[0],p[2],-p[1]],'size':[s[0],s[2],s[1]]})
    return o
def cyl(n,p,r,h,m,rot=(0,0,0),verts=20,parent=None):
    N=verts
    vs=[(r*math.cos(i*math.tau/N),r*math.sin(i*math.tau/N),z) for z in [-h*.5,h*.5] for i in range(N)]
    fs=[tuple(range(N-1,-1,-1)),tuple(range(N,2*N))]+[(i,(i+1)%N,(i+1)%N+N,i+N) for i in range(N)]
    o=meshobj(n,p,vs,fs,m,parent);o.rotation_euler=rot
    for f in list(o.data.polygons)[2:]:f.use_smooth=True
    return o
def tube(n,a,b,r,m,parent=None):
    a,b=Vector(a),Vector(b); o=cyl(n,(a+b)/2,r,(b-a).length,m,parent=parent)
    o.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler(); return o
def torus(n,p,r,minor,m,rot=(0,0,0)):
    bpy.ops.mesh.primitive_torus_add(major_segments=28,minor_segments=8,location=p,major_radius=r,minor_radius=minor,rotation=rot)
    o=finish(bpy.context.object,n,m)
    for f in o.data.polygons:f.use_smooth=True
    return o
def text(n,word,p,size,m):
    bpy.ops.object.text_add(location=p,rotation=(math.pi/2,0,0)); o=bpy.context.object
    o.data.body=word; o.data.size=size; o.data.align_x='CENTER';o.data.align_y='CENTER';o.data.extrude=.003
    bpy.ops.object.convert(target='MESH'); return finish(bpy.context.object,n,m)
def wall(n,x,y,w,d,base=0,h=4):
    box(n,(x,y,base+h/2),(w,d,h),cream,.015,True)
    box(n+' sage dado',(x,y,base+.57),(w+.025,d+.025,1.08),sage,.005)
    box(n+' brass rail',(x,y,base+1.15),(w+.04,d+.04,.035),brass,.005)
    box(n+' oak skirting',(x,y,base+.09),(w+.04,d+.04,.17),oak,.005)
def door(n,x,y,base=0,w=1.5):
    # south-facing partition: actual hinge at left edge, leaf local transforms.
    pivot=bpy.data.objects.new(n+'_Hinge',None); bpy.context.collection.objects.link(pivot)
    pivot.parent=root; pivot.location=(x-w/2,y,base)
    def leafbox(label,p,s,m):
        o=box(label,p,s,m,parent=pivot); o.location=Vector(p)-pivot.location;return o
    leafbox(n+'_Leaf',(x,y,base+1.4),(w,.075,2.8),sage)
    leafbox(n+'_VisionPanel',(x,y-.042,base+1.94),(.55,.012,.6),blue)
    leafbox(n+'_Kickplate',(x,y-.045,base+.24),(w-.12,.015,.36),steel)
    for side in [-1,1]:
        leafbox(n+'_Handle',(x+w*.35,y+side*.07,base+1.05),(.22,.035,.035),brass)
    for xx in [x-w/2-.06,x+w/2+.06]: box(n+'_Jamb',(xx,y,base+1.43),(.1,.16,2.86),oak)
    box(n+'_Header',(x,y,base+2.86),(w+.22,.16,.1),oak)
    # Separate opening and closing actions, for future mixer integration.
    pivot.rotation_euler.z=0; pivot.keyframe_insert(data_path='rotation_euler',frame=1)
    pivot.rotation_euler.z=-math.pi/2; pivot.keyframe_insert(data_path='rotation_euler',frame=31)
    pivot.animation_data.action.name=n+'_Open'; pivot.rotation_euler.z=0
    doors.append({'node':pivot.name,'clip':n+'_Open','hinge':[x-w/2,base,-y],'width':w,'height':2.8})
def room(n,x,y,w,d,base=0):
    wall(n+'_West',x-w/2,y,.16,d,base);wall(n+'_East',x+w/2,y,.16,d,base)
    wall(n+'_North',x,y+d/2,w,.16,base)
    # centred south doorway; no floating or door-mounted labels.
    span=(w-1.7)/2
    for s in [-1,1]:wall(n+'_South',x+s*(.85+span/2),y-d/2,span,.16,base)
    box(n+'_Lintel',(x,y-d/2,base+3.5),(1.7,.16,1),cream,.015)
    door(n,x,y-d/2,base)
def feet(n,x,y,z,w,d,m,h=.65):
    for sx in [-1,1]:
        for sy in [-1,1]:tube(n,(x+sx*(w/2-.15),y+sy*(d/2-.15),z),(x+sx*(w/2-.15),y+sy*(d/2-.15),z+h),.027,m)
def chair(n,x,y,z=0,angle=0):
    assembly=bpy.data.objects.new(n,None);bpy.context.collection.objects.link(assembly);assembly.parent=root
    objects_before=set(bpy.context.scene.objects)
    box(n+'_Seat',(x,y,z+.48),(.72,.72,.15),teal,.09)
    box(n+'_Back',(x,y+.31,z+.86),(.72,.12,.68),teal,.08)
    feet(n+'_Leg',x,y,z,.72,.72,steel,.44)
    for s in [-1,1]:tube(n+'_Arm',(x+s*.37,y-.3,z+.7),(x+s*.37,y+.3,z+.7),.035,oak)
    for o in set(bpy.context.scene.objects)-objects_before:o.parent=assembly;o.location-=Vector((x,y,z))
    assembly.location=(x,y,z);assembly.rotation_euler.z=angle
def castor(n,x,y,z,r=.12):
    cyl(n+'_Tyre',(x,y,z),r,.09,rubber,(0,math.pi/2,0),16)
    cyl(n+'_Hub',(x,y,z),r*.55,.095,steel,(0,math.pi/2,0),16)
def bed(n,x,y,z=0,trolley=False):
    w=.85 if trolley else 1.25;d=2.15
    box(n+'_Base',(x,y,z+.64),(w,d,.18),steel,.06,True)
    box(n+'_Mattress',(x,y,z+.85),(w-.06,d-.06,.26),white,.1)
    box(n+'_Blanket',(x,y-.34,z+1),(w-.09,1.3,.09),sage,.055)
    box(n+'_Pillow',(x,y+.7,z+1.06),(w*.78,.44,.16),linen,.075)
    for s in [-1,1]:
        tube(n+'_SideRail',(x+s*w*.52,y-.68,z+1.12),(x+s*w*.52,y+.65,z+1.12),.025,steel)
        for yy in [-.65,.65]:tube(n+'_RailSupport',(x+s*w*.52,y+yy,z+.65),(x+s*w*.52,y+yy,z+1.12),.022,steel)
        for yy in [-.78,.78]:
            tube(n+'_Leg',(x+s*w*.38,y+yy,z+.17),(x+s*w*.38,y+yy,z+.62),.03,steel)
            castor(n,x+s*w*.38,y+yy,z+.15)
    for yy in [-1.06,1.06]:box(n+'_EndBoard',(x,y+yy,z+1.03),(w,.08,.42),white,.07)
    if not trolley:
        tube(n+'_IV',(x+.95,y+.7,z+.1),(x+.95,y+.7,z+2.35),.023,steel)
        for a in range(5):
            ang=a*math.tau/5;tube(n+'_IVBase',(x+.95,y+.7,z+.1),(x+.95+.35*math.cos(ang),y+.7+.35*math.sin(ang),z+.1),.02,steel)
        tube(n+'_IVHook',(x+.95,y+.7,z+2.35),(x+.65,y+.7,z+2.35),.016,steel)
        box(n+'_FluidBag',(x+.67,y+.7,z+2.1),(.18,.06,.3),white,.05)
        tube(n+'_IVLine',(x+.67,y+.7,z+1.95),(x+.65,y+.7,z+1.35),.006,blue)
        box(n+'_MonitorStand',(x-.94,y+.65,z+.65),(.52,.5,1.3),cream,.04,True)
        box(n+'_ECG',(x-.94,y+.65,z+1.54),(.62,.16,.42),dark,.04)
        box(n+'_ECGScreen',(x-.94,y+.555,z+1.54),(.51,.012,.31),blue,.005)
        points=[(-.23,0),(-.12,0),(-.07,.06),(-.02,-.06),(.025,.12),(.065,0),(.22,0)]
        for (a,b),(c,dz) in zip(points,points[1:]):tube(n+'_ECGTrace',(x-.94+a,y+.54,z+1.54+b),(x-.94+c,y+.54,z+1.54+dz),.004,screen)
def cabinet(n,x,y,z,w=1.6,h=.9):
    box(n,(x,y,z+h/2),(w,.6,h),cream,.025,True)
    box(n+'_Top',(x,y,z+h+.035),(w+.06,.66,.07),white)
    for sx in [-1,1]:
        box(n+'_Door',(x+sx*w*.24,y-.315,z+h/2),(w*.46,.025,h-.12),sage,.008)
        tube(n+'_Pull',(x+sx*w*.08,y-.35,z+h*.42),(x+sx*w*.08,y-.35,z+h*.65),.012,brass)
def sink(n,x,y,z):
    cabinet(n,x,y,z)
    # raised rim and recessed dark bowl rather than a flat box.
    box(n+'_Bowl',(x,y-.03,z+.925),(.57,.39,.025),dark,.09)
    for yy in [-.25,.2]:box(n+'_Rim',(x,y+yy,z+.95),(.65,.07,.065),white,.03)
    for xx in [-.31,.31]:box(n+'_Rim',(x+xx,y-.025,z+.95),(.07,.42,.065),white,.03)
    tube(n+'_Tap',(x,y+.23,z+.96),(x,y+.23,z+1.23),.023,steel)
    tube(n+'_TapSpout',(x,y+.23,z+1.23),(x,y+.03,z+1.23),.023,steel)
def plant(n,x,y,z=0):
    cyl(n+'_Pot',(x,y,z+.28),.33,.55,cream)
    for i in range(7):
        a=i*2.4;tip=(x+.4*math.cos(a),y+.4*math.sin(a),z+1+i*.065)
        tube(n+'_Stem',(x,y,z+.45),tip,.009,green)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12,ring_count=6,location=tip);o=bpy.context.object;o.scale=(.12,.3,.055);o.rotation_euler=(.4,.2,a);finish(o,n+'_Leaf',green)
def lightpanel(n,x,y,z):
    box(n+'_Housing',(x,y,z),(2,.6,.12),dark)
    box(n+'_Diffuser',(x,y,z-.075),(1.87,.5,.035),glow)
    for xx in [x-.7,x+.7]:tube(n+'_CeilingMount',(xx,y,z+.06),(xx,y,5.73 if z<6 else 11.75),.013,steel)

# Renovation: furniture, floors and partitions inside the host's 40 m shell.
random.seed(76)
mint=mat('Glazed mist tile',(.32,.55,.50),.05,.33)
clay=mat('Canyon upholstery',(.47,.20,.105))
amber=mat('Honey linen',(.65,.38,.12),0,.85)
sea=mat('Sea glass linen',(.18,.39,.37),0,.82)
dusk=mat('Indigo linen',(.19,.27,.42),0,.84)
face=mat('Wayfinding ivory',(.88,.82,.65),0,.5,.16)
ink=mat('Negative space',(.035,.053,.05))
ceilm=mat('Ceiling acoustic ivory',(.71,.72,.68),0,.82)
hall=mat('Corridor linoleum sage',(.26,.34,.30),0,.68)
speck=[mat('Terrazzo chip '+str(i),c,0,.84) for i,c in enumerate([(.28,.31,.27),(.56,.58,.49),(.62,.58,.46),(.43,.40,.32)])]
rooms=[]
walk=[]

def slab(n,x0,x1,y0,y1,z,m):
    box(n,((x0+x1)/2,(y0+y1)/2,z-.12),(x1-x0,y1-y0,.24),m,0)
    walk.append({'name':n,'center':[(x0+x1)/2,z,-(y0+y1)/2],'size':[x1-x0,y1-y0]})

def stripe(n,x0,x1,y0,y1,z,m):
    box(n,((x0+x1)/2,(y0+y1)/2,z+.004),(x1-x0,y1-y0,.007),m,0)

def sign(word, x,y,z,north=False,m=oak):
    side=1 if north else -1
    w=max(.75,len(word)*.158)
    box(word+' sign plate',(x,y+side*.098,z),(w,.035,.32),m,.02)
    o=text(word+' lettering',word,(x,y+side*.123,z),.226,face)
    if north:o.rotation_euler.z=math.pi

def portal(code,label,kind,x0,x1,y0,y1,z,north=False,col=sage):
    x=(x0+x1)/2; y=(y0+y1)/2; fy=y1 if north else y0; by=y0 if north else y1
    w=x1-x0; d=y1-y0; doorw=2.10; gap=2.32
    for sx in [x0,x1]:wall(code+' side wall',sx,y,.17,d,z,4.0)
    wall(code+' back wall',x,by,w,.17,z,4)
    box(code+' acoustic ceiling',(x,y,z+4.06),(w-.07,d-.07,.14),ceilm,.008)
    for k in [-1,0,1]:
        box(code+' ceiling grid',(x,y+k*d*.245,z+3.986),(w-.18,.024,.018),steel,.002)
    for s in [-1,1]:wall(code+' corridor wall',x+s*(w+gap)/4,fy,(w-gap)/2,.17,z,4)
    box(code+' transom',(x,fy,z+3.45),(gap,.17,1.1),cream,.01,True)
    # Original hinge design, turned into the room; set all clinical doors to open inward.
    before=set(bpy.context.scene.objects)
    door(code,x,fy,z,doorw)
    pivot=bpy.data.objects[code+'_Hinge']
    for o in set(bpy.context.scene.objects)-before:
        if o.parent is pivot:
            o.data.materials[0]=col if o.name.endswith('_Leaf') else o.data.materials[0]
    if not north:
        pivot.keyframe_delete(data_path='rotation_euler',frame=31)
        pivot.rotation_euler.z=math.pi/2; pivot.keyframe_insert(data_path='rotation_euler',frame=31)
        pivot.rotation_euler.z=0
    sign(label,x,fy,z+3.09,north,oak if kind!='operating' else teal)
    # Numbered rail and a clinical vinyl floor, leaving the corridor continuous.
    stripe(code+' vinyl inset',x0+.112,x1-.112,y0+.112,y1-.112,z,mint if kind=='operating' else floorM)
    sy=fy+(.24 if north else -.24)
    stripe(code+' threshold accent',x-1.01,x+1.01,sy-.065,sy+.065,z,brass)
    anchor=lambda p:[p[0],p[2],-p[1]]
    rooms.append({'id':code,'label':label,'kind':kind,'floor':int(bool(z)),
                  'bounds_xz':[x0,-y1,x1,-y0],'door':pivot.name,
                  'threshold':anchor((x,fy,z)),
                  'approach':anchor((x,fy+(1.2 if north else -1.2),z)),
                  'entry':anchor((x,fy+(-1.25 if north else 1.25),z))})

def knit(n,x,y,z,w,d,col):
    # Single sculpted grid quilt, rounded edge and softer longitudinal folds.
    vs=[]; fs=[]; nx=20; ny=28
    for j in range(ny+1):
        v=j/ny
        for i in range(nx+1):
            u=i/nx; edge=min(1,max(abs(2*u-1),abs(2*v-1)))
            droop=.115*(max(0,edge-.81)/.19)**2
            f=(.005+.006*math.sin(4*v))*math.sin(38*u+3*v)+.005*math.cos(32*v+4*u)
            rowx=(u-.5)*w*(1-.035*abs(2*v-1)**8)
            vs.append((x+rowx,y+(v-.5)*d,z+f-droop))
    for j in range(ny):
        for i in range(nx):
            k=j*(nx+1)+i;fs.append((k,k+1,k+nx+2,k+nx+1))
    me=bpy.data.meshes.new(n);me.from_pydata(vs,[],fs);me.update()
    o=bpy.data.objects.new(n,me);bpy.context.collection.objects.link(o);finish(o,n,col)
    for p in me.polygons:p.use_smooth=True
    mod=o.modifiers.new('Turned quilt edge','SOLIDIFY');mod.thickness=.018
    bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=mod.name)

def patient(n,x,y,z,col):
    i=len(colliders); prefix=n+'_Bed'
    bed(prefix,x,y,z)
    bpy.data.objects.remove(bpy.data.objects[prefix+'_Blanket'],do_unlink=True)
    knit(prefix+'_Folded_Quilt',x,y-.35,z+1.038,1.21,1.30,col)
    box(prefix+'_TopSheetRoll',(x,y+.27,z+1.03),(1.12,.19,.076),linen,.035)
    # Replace old thin bed hint with a full envelope including monitor and IV foot.
    del colliders[i:]
    colliders.append({'name':prefix,'group':root.name,'center':[x,z+1.21,-(y+.17)],'size':[2.78,2.42,2.56]})
    marker=bpy.data.objects.new(n+'_BedAnchor',None);bpy.context.collection.objects.link(marker)
    marker.parent=root;marker.location=(x,y,z+1);marker['role']='patient_bed';marker['room_id']=n
    rooms[-1]['bed_anchor']=marker.name
    rooms[-1]['bedside']=[x,z,-(y-1.68)]

def art(n,x,y,z,accent,north=False):
    s=1 if north else -1
    box(n+' teak frame',(x,y+s*.11,z),(1.34,.058,.84),oak,.031)
    box(n+' paper',(x,y+s*.142,z),(1.24,.016,.74),face,.015)
    for ix in range(5):
        h=.13+.07*((ix+1)%4)
        box(n+' abstract print',(x-.42+ix*.20,y+s*.155,z-.19+h/2),(.17,.01,h),[accent,brass,sage][ix%3],.013)
    cyl(n+' sun',(x+.28,y+s*.155,z+.17),.104,.009,amber,(math.pi/2,0,0),24)

def trolley(n,x,y,z):
    box(n+' steel cart frame',(x,y,z+.54),(.76,.48,.68),steel,.06,True)
    for yy in [-.15,.15]:
        for xx in [-.29,.29]:castor(n,x+xx,y+yy,z+.12,.072)
    for k in range(3):
        box(n+' enamel drawer',(x,y-.255,z+.32+k*.185),(.66,.045,.15),white,.025)
        box(n+' drawer grip',(x,y-.29,z+.32+k*.185),(.25,.025,.028),dark,.008)
    box(n+' surgical tray',(x,y,z+.93),(.88,.58,.06),steel,.026)
    for k in range(3):box(n+' instrument wrap',(x-.26+k*.25,y,z+.985),(.18,.27,.04),mint,.012)

def clinic_light(n,x,y,z,mount):
    box(n+' housing',(x,y,z),(2.16,.66,.14),dark,.035)
    for j in [-1,1]:box(n+' fluorescent diffuser',(x,y+j*.145,z-.078),(1.99,.235,.035),glow,.026)
    for j in [-1,1]:tube(n+' mount',(x+j*.76,y,z),(x+j*.76,y,mount),.024,steel)

def flag(n,x,y,z):
    cyl(n+' body',(x,y,z+.9),.023,1.8,brass,verts=12)
    cyl(n+' foot',(x,y,z+.035),.24,.07,oak,verts=16)
    bpy.ops.mesh.primitive_cone_add(vertices=28,radius1=.40,radius2=.27,depth=.38,location=(x,y,z+1.68))
    finish(bpy.context.object,n+' opal bell',face)
    cyl(n+' opal diffuser',(x,y,z+1.491),.35,.025,glow,verts=28)

def privacy(n,x,y0,y1,z,col):
    # A gathered divider parked along one side rather than across the circulation path.
    tube(n+' curtain ceiling track',(x,y0,z+2.55),(x,y1,z+2.55),.018,steel)
    for y in [y0,y1]:tube(n+' track stay',(x,y,z+2.55),(x,y,z+3.99),.014,steel)
    vs=[];fs=[];N=36;M=12
    for j in range(M+1):
        v=j/M
        for k in range(N+1):
            u=k/N
            f=.044*math.sin(u*math.tau*8)*(1-.40*v)
            vs.append((x+f,y0+(y1-y0)*u,z+.40+2.07*v+.025*math.sin(12*u)*((1-v)**5)))
    for j in range(M):
        for k in range(N):
            a=j*(N+1)+k;fs.append((a,a+1,a+N+2,a+N+1))
    o=meshobj(n+' pleated textile',(0,0,0),vs,fs,col)
    for f in o.data.polygons:f.use_smooth=True
    for k in range(8):
        y=y0+(y1-y0)*(k+.5)/8
        tube(n+' curtain clip',(x,y,z+2.48),(x,y,z+2.56),.009,brass)

def wall_console(n,x,y,z):
    # Oxygen/service outlets, wall task light and metal accessory plates.
    box(n+' enamel headwall',(x,y,z+.08),(2.72,.11,.39),sage,.036)
    box(n+' equipment rail',(x,y+.073,z-.215),(2.40,.043,.06),steel,.012)
    for off,m in [(-.78,blue),(-.48,green),(.5,white),(.8,amber)]:
        cyl(n+' labelled socket',(x+off,y+.072,z+.08),.083,.038,white,(math.pi/2,0,0),18)
        cyl(n+' coloured socket',(x+off,y+.098,z+.08),.041,.026,m,(math.pi/2,0,0),16)
    box(n+' wall luminaire',(x,y+.086,z+.462),(1.14,.18,.16),oak,.047)
    box(n+' wall diffuser',(x,y+.111,z+.39),(1.03,.14,.042),glow,.015)

def floor_speckle():
    chunks={m:([],[]) for m in speck}
    for i in range(3200):
        a=random.uniform(-19.65,19.65);b=random.uniform(-19.65,19.65)
        u=random.uniform(.013,.038);v=random.uniform(.013,.037); m=random.choice(speck);ang=random.random()*math.tau
        vs,fs=chunks[m]; k=len(vs);c=math.cos(ang);s=math.sin(ang)
        for x,y in [(-u,-v),(u,-v),(u,v),(-u,v)]:vs.append((a+x*c-y*s,b+x*s+y*c,.002))
        fs.append((k,k+1,k+2,k+3))
    for m,(vs,fs) in chunks.items():meshobj('Inset terrazzo aggregate',(0,0,0),vs,fs,m)

slab('Ground slab',-19.8,19.8,-19.8,19.8,0,floorM)
floor_speckle()
stripe('Wayfinding run',-18.0,19.8,-4.38,-4.21,0,brass)
stripe('Wayfinding return',16.76,16.93,-10.4,-4.21,0,brass)
for i,(x0,x1,col) in enumerate([(-18.6,-7.35,sage),(-6.95,4.3,blue),(4.7,15.95,clay)],1):
    n='Triage_%02d'%i; x=(x0+x1)/2
    portal(n,'TRIAGE 0%d'%i,'triage',x0,x1,-18.4,-6.5,0,True,col)
    patient(n,x-.65,-12.8,0,col)
    sink(n+' scrub',x+3.6,-9.15,0)
    cabinet(n+' clinical supplies',x-3.25,-9.4,0,1.8,1.65)
    trolley(n+' observation cart',x+2.7,-13.45,0)
    chair(n+' teal visitor chair',x+3.42,-15.65,0,.5)
    clinic_light(n+' lamp',x-.55,-12.4,3.82,3.99)
    art(n+' anatomy colour print',x+3.25,-18.4,2.05,col,True)
    wall_console(n,x-.70,-18.225,1.81)
    privacy(n,x+1.98,-17.25,-15.75,0,linen)
    trolley(n+' sample tray',x-3.84,-16.15,0)
# The original exterior entrances and the stair entrance all meet open paths.
# The reception faces the existing east entrance, with the desk out of the stretcher lane.
box('Curved walnut reception',(12.4,-.3,.59),(5.5,1.64,1.18),oak,.19,True)
box('Reception ivory counter',(12.4,-.3,1.25),(5.65,1.82,.14),cream,.067)
box('Petrol counter inset',(12.4,-1.13,.62),(5.06,.048,.82),teal,.028)
text('Reception cast lettering','SUNSET 76  /  RECEPTION',(12.4,-1.159,.64),.27,face)
for x in [10.95,13.65]:
    box('Walnut CRT pedestal',(x,-.1,1.41),(.60,.45,.14),oak,.028)
    box('Amber terminal',(x,-.12,1.69),(.64,.47,.47),dark,.075)
    box('Phosphor CRT',(x,-.36,1.72),(.48,.035,.29),sage,.05)
    for k in range(3):box('Terminal amber text',(x-.058,-.384,1.77-k*.052),(.28,.007,.012),amber,.002)
    chair('Reception swivel',x,1.35,0,math.pi)
for x in [-7.2,-5.9,-4.6,-2.65,-1.35,-.05]:
    chair('Waiting seat',x,4.8,0)
for x in [-5.9,-1.35]:
    box('Waiting magazine table',(x,3.16,.42),(1.56,.7,.14),oak,.08,True)
    feet('Table steel legs',x,3.16,0,1.56,.7,steel,.36)
    for i in range(3):box('Vintage magazine',(x-.35+.35*i,3.11,.51),(.22,.32,.024),[amber,cream,clay][i],.006)
for x,y in [(3.1,5.1),(-8.7,5.1),(16.3,1.9),(-17,13.7)]:plant('Waiting ceramic planter',x,y)
wall('Waiting feature wall',-2.95,6.05,11.2,.20,0,3.9)
# Second quiet waiting island leaves an unobstructed rear route at X=-10.
for x in [-6.7,-5.4,-4.1,-2.8]:
    chair('Waiting seat quiet',x,10.28,0,math.pi)
for x in [-7.85,-1.65]:
    box('Waiting side table',(x,10.25,.44),(.79,.8,.14),oak,.064,True)
    feet('Waiting side table legs',x,10.25,0,.79,.8,steel,.36)
flag('Waiting opal standard',-.53,10.22,0)
for yy in [12.1,15.3]:
    stripe('Ground terrazzo accent border',-7.65,4.9,yy,yy+.065,0,sage)
sign('SUNSET 76 MEDICAL CENTRE',-2.95,6.05,2.58)
for x in [-7.1,1.2]:art('Waiting print',x,6.05,1.67,clay)
for x,y in [(1,-2.1),(11,-2.4),(-13,-4.4),(-2,3),(3,10.6),(0,16.2)]:
    clinic_light('Ground corridor pendant',x,y,5.30,5.74)
cabinet('Rear linen storage',-16.8,16.3,0,2.6,1.82)
cabinet('Rear general storage',-16.8,15.35,0,2.6,1.82)
trolley('Ground transfer trolley',-17.1,11.3,0)

root=roots['Hospital_Upper']
# No pole, hole or residual fire-station furniture. Upper floors stay separate for culling.
for a,b,c,d in [(-19.8,19.8,-19.8,5),(-19.8,10,5,14),(18,19.8,5,14),(-19.8,19.8,14,19.8)]:
    slab('Upper deck',a,b,c,d,6,hall)
stripe('Recovery ochre wayfinding',-18.2,18.25,-4.18,-4.01,6,amber)
stripe('Theatre teal wayfinding',-17.9,9.1,2.98,3.16,6,teal)
for i,(x0,x1,col,name) in enumerate([(-18.6,-7.35,sea,'SAGE'),(-6.95,4.3,amber,'AMBER'),(4.7,15.95,dusk,'DUSK')],1):
    n='Healing_%02d'%i;x=(x0+x1)/2
    portal(n,'0%d  •  %s'%(i,name),'healing',x0,x1,-18.4,-6.5,6,True,col)
    patient(n,x-.8,-13.8,6,col)
    # Comfortable recovery bedside: timber locker, armchair, reading lamp, wall bumper, framed print.
    cabinet(n+' bedside locker',x+1.65,-14.3,6,1.08,.75)
    box(n+' padded head panel',(x-.80,-12.62,7.32),(2.54,.09,.72),col,.14)
    for xx in [x-1.28,x-.32]:tube(n+' head panel bracket',(xx,-12.64,6.65),(xx,-12.64,7.38),.035,steel)
    chair(n+' visitor chair',x+3.38,-15.7,6,-.48)
    flag(n+' reading standard',x+4.52,-16.05,6)
    plant(n+' leafy pot',x-4.25,-15.4,6)
    art(n+' healing print',x+2.30,-18.4,8.04,col,True)
    wall_console(n,x-.8,-18.24,7.74)
    box(n+' visitor drinks table',(x+3.13,-16.8,6.46),(.77,.66,.13),oak,.07,True)
    feet(n+' drinks table legs',x+3.13,-16.8,6,.77,.66,steel,.39)
    cyl(n+' carafe',(x+3.05,-16.8,6.68),.105,.29,white,verts=24)
    cyl(n+' water cup',(x+3.30,-16.8,6.575),.068,.097,mint,verts=18)
    clinic_light(n+' ceiling light',x,-12.1,9.84,9.99)
    box(n+' bed runner',(x-.8,-15.16,6.016),(2.46,.55,.028),col,.012)

def surgical(n,x,y,z):
    box(n+' table plinth',(x,y,z+.17),(.86,1.38,.31),dark,.105,True)
    box(n+' column',(x,y,z+.57),(.47,.54,.62),steel,.065)
    for off,size in [(-.73,.73),(.045,.81),(.69,.40)]:
        box(n+' articulated tray',(x,y+off,z+.92),(.83,size,.11),steel,.047)
        box(n+' surgical pad',(x,y+off,z+1.02),(.77,size-.06,.14),teal,.064)
    for dx in [-.58,.58]:
        tube(n+' articulated arm rest post',(x,y-.18,z+.94),(x+dx,y-.18,z+.94),.032,steel)
        box(n+' padded arm support',(x+dx,y-.18,z+.99),(.21,.51,.09),teal,.039)
    # Twin enamel reflector heads and separately modeled opal lenses.
    tube(n+' ceiling anchor',(x,y,z+3.993),(x,y,z+3.46),.071,steel)
    for s in [-1,1]:
        a=(x+s*1.13,y+s*.27,z+3.46);b=(x+s*.73,y+s*.32,z+2.89)
        tube(n+' swivel boom',(x,y,z+3.46),a,.058,steel)
        cyl(n+' arm joint',a,.105,.15,white,verts=18)
        tube(n+' drop arm',a,b,.045,steel)
        cyl(n+' theatre reflector',b,.53,.195,white,verts=36)
        for i in range(7):
            t=math.tau*i/6
            r=0 if i==6 else .29
            cyl(n+' lens',(b[0]+r*math.cos(t),b[1]+r*math.sin(t),b[2]-.108),.126,.032,glow,verts=22)
        cyl(n+' grip',(b[0],b[1],b[2]-.18),.052,.165,steel,verts=16)
    marker=bpy.data.objects.new(n+'_TableAnchor',None);bpy.context.collection.objects.link(marker)
    marker.parent=root;marker.location=(x,y,z+1.1);marker['role']='operating_table';marker['room_id']=n
    rooms[-1]['table_anchor']=marker.name
    rooms[-1]['bedside']=[x+1.32,z,-y]
    colliders[-1]['size']=[1.50,1.11,2.22];colliders[-1]['center']=[x,z+.555,-y]

for i,(x0,x1) in enumerate([(-18.6,-5.1),(-4.6,8.9)],1):
    n='Operating_%02d'%i;x=(x0+x1)/2
    portal(n,'THEATRE 0%d'%i,'operating',x0,x1,5.75,17.7,6,False,teal)
    # Scrub and instrument zones flank the table and leave a clear approach.
    for k in [-1,1]:sink(n+' scrub sink',x+4.0+k*.90,16.4,6)
    cabinet(n+' sterile cabinets',x-4.0,16.41,6,3.25,2.05)
    surgical(n,x+.5,12.3,6)
    trolley(n+' steel instrument cart',x-1.64,12.56,6)
    trolley(n+' anaesthesia cart',x+2.89,13.94,6)
    for k in range(3):
        box(n+' tile joint',(x-4.35+4.35*k,17.60,7.56),(4.30,.024,.45),mint,.010)
    for k in [-1,1]:
        clinic_light(n+' fluorescent bank',x+k*3.85,11.2,9.86,9.99)
    box(n+' vitals monitor main',(x+2.89,13.98,7.28),(.66,.18,.42),dark,.05)
    box(n+' vitals grayscale screen',(x+2.89,13.871,7.29),(.50,.01,.28),screen,.03)

box('Upper nursing station',(1.9,-.1,6.59),(4.30,1.45,1.18),oak,.16,True)
box('Upper nursing counter',(1.9,-.1,7.225),(4.45,1.57,.12),cream,.06)
box('Nursing face',(1.9,-.84,6.59),(3.96,.039,.76),teal,.034)
text('Nursing front sign','NURSES STATION',(1.9,-.869,6.62),.26,face)
for x in [1.2,2.6]:box('Nurse call terminal',(x,-.06,7.48),(.68,.23,.40),dark,.05)
for x in [-11,-2,9,15.7]:clinic_light('Upper spine fixture',x,-3,10.73,11.78)
for x in [-11,-2.7,7.9]:clinic_light('Upper theatre approach fixture',x,3.45,10.73,11.78)
for x,y,z in [(-17.7,-1,6),(8.9,-.5,6),(18.6,15.25,6)]:plant('Upper foliage',x,y,z)
# Switchback staircase: 36 x 166.7mm risers, 300mm going, two 2.4m-wide flights.
root=roots['Hospital_Stairs']; stair_tops=[]
for flight,x in [(0,11.4),(1,15)]:
    for i in range(18):
        y=5.3+(i+.5)*.3 if flight==0 else 10.7-(i+.5)*.3
        z=(i+1)/6 if flight==0 else 3+(i+1)/6
        box('Stair_%d_Tread_%02d'%(flight,i+1),(x,y,z-.06),(2.4,.3,.12),oak,.01)
        box('Stair brass nosing',(x,y+(-.143 if flight==0 else .143),z+.006),(2.4,.035,.015),brass,.003)
        stair_tops.append({'center':[x,z,-y],'size':[2.4,.3],'flight':flight})
    for side in [-1,1]:
        xx=x+side*1.2;start=5.15 if flight==0 else 10.85;end=10.85 if flight==0 else 5.15
        z0=.05 if flight==0 else 3;z1=3 if flight==0 else 6
        tube('Stair stringer',(xx,start,z0-.1),(xx,end,z1-.1),.075,dark)
        tube('Stair handrail',(xx,start,z0+1.02),(xx,end,z1+1.02),.036,brass)
        for i in range(10):
            t=i/9; yy=start+(end-start)*t;zz=z0+(z1-z0)*t
            tube('Stair baluster',(xx,yy,zz),(xx,yy,zz+1),.018,dark)
box('Stair half landing',(13.2,11.925,2.93),(6,2.45,.14),oak,.015)
box('Stair top threshold',(15,5.15,5.93),(2.4,.3,.14),oak,.01)
for yy in [13.1]:
    tube('Landing railing',(10.2,yy,4.05),(16.2,yy,4.05),.035,brass)
    for xx in [10.2,11.2,12.2,13.2,14.2,15.2,16.2]:tube('Landing post',(xx,yy,3),(xx,yy,4.05),.018,dark)
# Landing guard only far edge; inner y=10.85 flight entrances remain open.
for xx in [10,18]:
    tube('Upper stair opening guard',(xx,5,7.1),(xx,14,7.1),.035,brass)
    for yy in [5,6,7,8,9,10,11,12,13,14]:tube('Upper stair post',(xx,yy,6),(xx,yy,7.1),.018,dark)
tube('Upper opening end guard',(10,14,7.1),(18,14,7.1),.035,brass)
# Southern edge of stair opening is closed except at the actual 2.4 m top threshold.
for lo,hi in [(10,13.8),(16.2,18)]:
    tube('Stair south guard',(lo,5,7.1),(hi,5,7.1),.036,brass)
    for i in range(4):
        xx=lo+(hi-lo)*i/3
        tube('Stair south post',(xx,5,6),(xx,5,7.1),.021,dark)
guards=[([10,6.55,-9.5],[.09,1.1,9]),([18,6.55,-9.5],[.09,1.1,9]),
        ([14,6.55,-14],[8,1.1,.09]),([11.9,6.55,-5],[3.8,1.1,.09]),
        ([17.1,6.55,-5],[1.8,1.1,.09]),([13.2,3.55,-13.1],[6,.99,.09])]
for k,(ctr,size) in enumerate(guards):colliders.append({'name':'Stair guard '+str(k+1),'group':root.name,'center':ctr,'size':size})
for o in bpy.context.scene.objects:
    if 'Waiting seat' in o.name and o.type=='EMPTY':
        x,y,z=o.location;colliders.append({'name':o.name,'group':'Hospital_Ground','center':[x,z+.56,-y],'size':[.85,1.12,.83]})
bpy.context.preferences.filepaths.save_version=0
scene=bpy.context.scene; scene.render.fps=24; scene.frame_set(1)
manifest={'license':'CC0-1.0','units':'metres','placement_world':[-73,0,20],'gltf_axes':'X east, Y up, Z south',
 'footprint_local':{'min':[-19.8,0,-19.8],'max':[19.8,12,19.8]},'upper_floor_y':6,
 'front_door_world':[-53,0,30],'rear_door_world':[-83,0,0],
 'rooms':rooms,'walkable_slabs':walk,
 'stairs':{'risers':36,'riser_height':1/6,'going':.3,'width':2.4,'treads':stair_tops,
           'half_landing':{'center':[13.2,3,-11.925],'size':[6,2.45]},
           'top_threshold':{'center':[15,6,-5.15],'size':[2.4,.3]}},
 'doors':doors,'static_boxes':colliders,
 'notes':['Replace old interior, stairs and collision data together; retain host exterior shell, roof, doors and helipad.',
          'No fire pole or pole runtime. Upper deck covers the old pole opening.',
          'Doors open inward over 1.25 s. Add dynamic door collision in the host. Bed anchors leave healing behavior to the host.',
          'The upper deck is also the downstairs ceiling; keep it mounted for full-scene play.']}
with open(os.path.join(OUT,'hospital-layout.json'),'w') as f:json.dump(manifest,f,indent=2)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT,'sunset-76-hospital.blend'),compress=True)
# Batch static geometry by root/material for low draw calls. Keep door hierarchies.
bpy.context.view_layer.update()
groups={}
for o in list(scene.objects):
    if o.type!='MESH':continue
    ancestor=o
    hinged=None
    while ancestor.parent:
        ancestor=ancestor.parent
        if ancestor.name.endswith('_Hinge'):hinged=ancestor
    if ancestor not in roots.values():continue
    target=hinged or ancestor
    world=o.matrix_world.copy();o.parent=target;o.matrix_world=world
    groups.setdefault((target.name,o.data.materials[0].name),[]).append(o)
for (p,m),obs in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in obs:o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0]
    bpy.context.view_layer.update()
    if len(obs)>1:bpy.ops.object.join()
    bpy.context.object.name=p+'__'+m
def export(filename,subset):
    bpy.ops.object.select_all(action='DESELECT')
    for o in scene.objects:
        ancestor=o
        while ancestor.parent:ancestor=ancestor.parent
        if ancestor in subset:o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT,filename),export_format='GLB',use_selection=True,export_yup=True,export_extras=True,export_animations=True,export_animation_mode='ACTIONS',export_anim_slide_to_zero=True,export_cameras=False,export_lights=False)
export('sunset-76-hospital.glb',list(roots.values()))
export('hospital-ground.glb',[roots['Hospital_Ground']])
export('hospital-upper.glb',[roots['Hospital_Upper']])
export('hospital-stairs.glb',[roots['Hospital_Stairs']])
