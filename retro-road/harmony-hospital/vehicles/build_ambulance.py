"""Rebuild the Sunset 76 ambulance. Run: blender -b --python-exit-code 1 -P build_ambulance.py -- /fresh/output."""
import bpy,math,sys,os
from mathutils import Vector as V
from math import sin,cos,pi
def authoring_output(directory, names):
    destination = os.path.realpath(os.path.expanduser(directory))
    existing = [name for name in names if os.path.lexists(os.path.join(destination, name))]
    if existing:
        raise SystemExit("Refusing to overwrite: " + ", ".join(existing) + ". Choose a fresh export folder.")
    os.makedirs(destination, exist_ok=True)
    return destination

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
if len(args) != 1:
    raise SystemExit("Usage: blender -b --python-exit-code 1 -P build_ambulance.py -- OUTPUT")
out = authoring_output(args[0], ["ems-ambulance.blend", "ems-ambulance.glb"])
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def lin(x):return x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4
def mat(name,h,metal=.0,rough=.47,emit=0):
 rgb=[lin(int(h[j:j+2],16)/255) for j in (0,2,4)]
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emit:p.inputs['Emission Color'].default_value=(*rgb,1);p.inputs['Emission Strength'].default_value=emit
 return m
cream=mat('Ivory enamel','eee0bd',.19,.31);creamlite=mat('Porcelain roof','f7e9ce',.12,.40);red=mat('Vermilion fleet stripe','b44635',.18,.35);low=mat('Baked terracotta lower valance','923928',.16,.40)
sep=mat('Warm shadow in seams','504437',.03,.64);dark=mat('Grille and gaskets','262729',.08,.70);rubber=mat('Tyre rubber','191a1b',0,.88);tread=mat('Road-worn tread','242324',0,.91)
nickel=mat('Satin nickel','9f9e94',.68,.37);chrome=mat('Polished bumper chrome','c0c4ba',.81,.23);steel=mat('Blued pressed steel','4c4b43',.40,.57);sand=mat('Fleet wheel disc','c3b38e',.25,.49);pin=mat('Gold reflective pinline','e1af50',.31,.35)
glass=mat('Smoked blue-grey windscreen','4b6061',.33,.16);highlight=mat('Windscreen soft reflection','688085',.28,.22);glassdark=mat('Privacy-glazed rear windows','35494a',.26,.21)
lamp=mat('Fluted ivory headlamp','eadbb4',.16,.23,.18);amber=mat('Amber marker lens','d9862f',.17,.31,.35);stop=mat('Rear tail lens','a62621',.21,.31,.18);reverse=mat('Reverse lens','c6bfa4',.15,.24,.10);ink=mat('Fleet lettering','402b23',.07,.49)
blueL=mat('BeaconBlueLeft','326cdb',.24,.25,1.6);blueR=mat('BeaconBlueRight','326cdb',.24,.25,1.6);bluegroove=mat('Beacon optic flutes','78a9eb',.38,.27)
root=bpy.data.objects.new('EMS_Ambulance',None);bpy.context.collection.objects.link(root)
root['license']='CC0-1.0';root['units']='metres';root['forward']='+Z in glTF'
def obj(name,v,f,m,parent=root,sm=False):
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update();ob=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(ob);ob.parent=parent
 for p in me.polygons:p.use_smooth=sm
 me.materials.append(m);return ob
def box(name,p,d,m,bev=.018,parent=root):
 x,y,z=(v*.5 for v in d);ps=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
 o=obj(name,ps,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,parent)
 o.location=p
 if bev:
  v=o.modifiers.new('Stamped edge radius','BEVEL');v.width=bev;v.segments=3 if bev>.040 else (2 if bev>.015 else 1);v.harden_normals=True
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=v.name)
 return o
def path(name,points,r,m,parent=root,steps=8):
 points=list(map(V,points));vv=[];fac=[]
 for i,p in enumerate(points):
  u=(points[min(i+1,len(points)-1)]-points[max(i-1,0)]).normalized()
  x=u.cross(V((0,0,1))) if abs(u.z)<.92 else u.cross(V((0,1,0)))
  x.normalize();y=u.cross(x)
  vv.extend(tuple(p+r*(cos(j*2*pi/steps)*x+sin(j*2*pi/steps)*y)) for j in range(steps))
 for i in range(len(points)-1):
  for j in range(steps):a=i*steps+j;b=i*steps+(j+1)%steps;fac.append((a,b,b+steps,a+steps))
 fac+=[tuple(reversed(range(steps))),tuple(range((len(points)-1)*steps,len(points)*steps))]
 return obj(name,vv,fac,m,parent,True)
def polygon(name,pts,m,normal):
 q=list(pts)
 if (V(q[1])-V(q[0])).cross(V(q[2])-V(q[0])).dot(V(normal))<0:q=q[::-1]
 return obj(name,q,[tuple(range(len(q)))],m)
def surf(name,pts,m,normal,size=.023):
 c=sum((V(p) for p in pts),V())/len(pts); inn=[tuple(c+(V(p)-c)*.955) for p in pts]
 polygon(name,inn,m,normal);path(name+' gasket',[*pts,pts[0]],size,dark,steps=6)
def text(name,label,loc,sz,m,rot,bold=True,stretch=1):
 cu=bpy.data.curves.new(name,'FONT');cu.body=label;cu.align_x='CENTER';cu.align_y='CENTER';cu.size=sz;cu.extrude=.0008;cu.bevel_depth=0;cu.resolution_u=4;cu.render_resolution_u=4
 if bold and os.path.exists('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):cu.font=bpy.data.fonts.load('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',check_existing=True)
 o=bpy.data.objects.new(name,cu);o.parent=root;bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=rot;o.scale.x=stretch;cu.materials.append(m)
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');return bpy.context.object
def lathe(name,profile,m,parent=root,steps=64):
 v=[(x,r*sin(2*pi*j/steps),r*cos(2*pi*j/steps)) for x,r in profile for j in range(steps)]
 faces=[]
 for i in range(len(profile)-1):
  for j in range(steps): a=i*steps+j;b=i*steps+(j+1)%steps;faces.append((a,a+steps,b+steps,b))
 faces.extend([tuple(reversed(range(steps))),tuple(range((len(profile)-1)*steps,len(profile)*steps))])
 return obj(name,v,faces,m,parent,True)
# Coach body, with a recessed lower body and raised rolled roof cap.
box('Coachbuilt patient module',(0,.789,1.703),(2.337,3.72,1.94),cream,.114)
box('Crowned insulated roof',(0,.793,2.663),(2.279,3.678,.223),creamlite,.103)
box('Separate chassis',(0,-.04,.551),(1.79,5.15,.21),steel,.042)
box('Rear lower steel skirt',(0,.847,.722),(2.265,3.53,.216),low,.044)
box('Cab sill platform',(0,-1.88,.68),(2.176,1.795,.259),cream,.087)
# Hand-formed body sections in the cab. Original axles stay at (±1.14,-1.98,.46).
def belt(name,stations,m):
 vs=[];faces=[]
 for y,w,z0,z1 in stations:
  zz=z1-z0
  vs.extend([(-w*.72,y,z0),(-w*.94,y,z0+.06),(-w,y,z0+.16),(-w,y,z1-.15),(-w*.92,y,z1-.035),(-w*.79,y,z1),(w*.79,y,z1),(w*.92,y,z1-.035),(w,y,z1-.15),(w,y,z0+.16),(w*.94,y,z0+.06),(w*.72,y,z0)])
 for i in range(len(stations)-1):
  for j in range(12):
   a=i*12+j;b=i*12+(j+1)%12;faces.append((a,b,b+12,a+12))
 faces.extend([tuple(reversed(range(12))),tuple(range((len(stations)-1)*12,len(stations)*12))])
 o=obj(name,vs,faces,m,sm=False);return o
belt('Pressed hood and cab lower',[(-2.817,.99,.745,1.283),(-2.735,1.064,.686,1.389),(-2.44,1.113,.650,1.415),(-2.01,1.122,.655,1.501),(-1.56,1.111,.646,1.531),(-1.022,1.072,.656,1.54)],cream)
box('Cab shear corner panel',(0,-1.22,1.91),(2.096,.355,.86),cream,.09)
box('Rounded cab crown',(0,-1.565,2.292),(2.108,1.363,.241),creamlite,.11)
for s in [-1,1]:
 path('A pillar',[(s*1.018,-2.358,1.455),(s*.945,-1.966,2.215),(s*.94,-1.861,2.314)],.069,cream,steps=8)
 path('Cab shoulder',[(s*1.06,-2.444,1.455),(s*1.084,-2.17,1.532),(s*1.079,-1.024,1.523)],.049,cream)
 # side glazing and exterior doors; corners follow the A-pillar.
 surf('Trapezoid cab side glass',[(s*1.094,-2.267,1.578),(s*1.037,-1.915,2.174),(s*1.050,-1.287,2.164),(s*1.107,-1.245,1.581)],glass,(s,0,0),.025)
 path('Quarter glass divider',[(s*1.084,-1.607,1.58),(s*1.050,-1.610,2.174)],.02,nickel)
 path('Pressed cab door seam',[(s*1.094,-1.192,1.557),(s*1.093,-1.189,.829),(s*1.1,-1.313,.722),(s*1.115,-1.736,.721)],.009,sep,steps=5)
 box('Cab release handle',(s*1.117,-1.306,1.44),(.032,.236,.052),chrome,.015)
 box('Mirror stem',(s*1.235,-2.092,1.728),(.25,.035,.043),chrome,.012)
 box('Mirror satin housing',(s*1.348,-2.102,1.803),(.098,.143,.235),steel,.035)
 box('Mirror reflective face',(s*1.348,-2.022,1.803),(.074,.018,.190),chrome,.014)
 # Coach body stripe, thin gold reflective pinlines and inset privacy glass.
 box('Coach red belt stripe',(s*1.172,.790,1.469),(.021,3.465,.336),red,.009)
 for z in [1.277,1.661]:box('Gold pinline',(s*1.181,.793,z),(.012,3.45,.025),pin,.004)
 box('Cab belt stripe',(s*1.115,-1.747,1.303),(.022,.906,.102),red,.009)
 box('Side privacy glazing seal',(s*1.164,.045,2.22),(.064,1.34,.540),dark,.061)
 box('Side privacy glass',(s*1.199,.045,2.22),(.021,1.248,.466),glassdark,.044)
 box('Sliding chrome divider',(s*1.213,.039,2.22),(.014,.034,.447),nickel,.005)
 box('Window sill visor',(s*1.217,.044,2.495),(.065,1.42,.068),nickel,.022)
 for y,h in [(-.58,1.28),(1.94,1.52)]:
  pts=[(s*1.18,y-.36,.837),(s*1.18,y+.36,.837),(s*1.18,y+.36,h),(s*1.18,y-.36,h)]
  path('Lockable equipment hatch perimeter',[*pts,pts[0]],.009,sep,steps=5)
  box('Recessed equipment latch',(s*1.196,y,h-.093),(.023,.114,.037),chrome,.011)
 for y in [-.84,.33,1.58,2.39]:
  for z in [.88,2.59]:
   box('Coachwork rivet',(s*1.177,y,z),(.016,.027,.027),nickel,.008)
 for y in [-.87,2.46]:
  box('Side clearance marker',(s*1.197,y,2.57),(.044,.12,.085),amber,.025)
 # Rolled fender trims outline the original tyres, without replacing the hull collider.
 for y in [-1.98,1.85]:
  pivot=bpy.data.objects.new('Wheel_'+('L' if s==-1 else 'R')+('F' if y<0 else 'B'),None)
  bpy.context.collection.objects.link(pivot);pivot.parent=root;pivot.location=(s*1.14,y,.46)
  prod=[(-.129,.265),(-.134,.345),(-.125,.400),(-.100,.439),(-.066,.460),(.066,.460),(.100,.439),(.125,.400),(.134,.345),(.129,.265)]
  lathe('Rounded radial tyre',prod,rubber,pivot)
  for rr in [.335,.381,.406]:
   pts=[(s*.135,rr*sin(j*2*pi/48),rr*cos(j*2*pi/48)) for j in range(49)]
   path('Sidewall raised ridges',pts,.006,tread,pivot,5)
  for i in range(54):
   a=i*2*pi/54
   for si in [-1,1]:
    # Rib detail remains just inside the rolling .46 m radius.
    pts=[(si*.020,.454*sin(a),.454*cos(a)),(si*.074,.452*sin(a+.027*si),.452*cos(a+.027*si)),(si*.096,.437*sin(a+.031*si),.437*cos(a+.031*si))]
    path('Recessed tread detail',pts,.004,tread,pivot,4)
  coords=[(s*.118,.274),(s*.137,.267),(s*.144,.244),(s*.133,.231),(s*.140,.17),(s*.161,.122),(s*.180,.073),(s*.176,.001)]
  lathe('Dished fleet steel wheel',coords,sand,pivot)
  lathe('Hubcap trim ring',[(s*.136,.236),(s*.149,.233),(s*.151,.223),(s*.137,.219)],chrome,pivot)
  lathe('Satin hubcap',[(s*.157,.129),(s*.176,.118),(s*.190,.075),(s*.192,.002)],chrome,pivot)
  for i in range(8):
   a=i*2*pi/8
   box('Dark wheel cooling aperture',(s*.147,.176*sin(a),.176*cos(a)),(.014,.052,.050),steel,.013,pivot)
  for i in range(5):
   a=i*2*pi/5;box('Hub stud',(s*.183,.099*sin(a),.099*cos(a)),(.017,.022,.022),nickel,.006,pivot)
  pts=[(s*(1.149 if y<0 else 1.17),y+.505*cos(j*pi/24),.445+.491*sin(j*pi/24)) for j in range(25)]
  path('Pressed fender lip',pts,.026,nickel,steps=8)
  box('Rear rubber mud flap',(s*1.112,y+.478,.296),(.268,.032,.255),rubber,.013)
 # Branding reads naturally on both sides; individual letters are real geometry.
 rot=(pi/2,0,s*pi/2)
 text('Side ambulance legend','AMBULANCE',(s*1.171,1.57,2.431),.230,ink,rot,True,1.00)
 text('Side fleet district','SUNSET RESCUE',(s*1.171,1.57,2.201),.129,ink,rot,True,1.03)
 text('Side fleet unit','UNIT 76',(s*1.184,1.63,1.469),.193,creamlite,rot,True,1.02)
for s in [-1,1]:
 # Sloping split windshield glass.
 surf('Split windscreen',[(s*.022,-2.391,1.546),(s*.959,-2.362,1.538),(s*.883,-1.974,2.211),(s*.023,-1.970,2.233)],glass,(0,-1,0),.022)
 pts=[(s*.126,-2.401,1.567),(s*.46,-2.301,1.737),(s*.743,-2.278,1.791)]
 path('Wiper arm',pts,.012,steel,steps=6)
 path('Wiper rubber blade',[(s*.598,-2.304,1.742),(s*.837,-2.267,1.802)],.011,dark,steps=5)
 # Narrow seals on curved cab corners.
 path('Roof drainage rail',[(s*1.006,-2.104,2.259),(s*1.050,-1.771,2.364),(s*1.054,-1.080,2.331)],.013,nickel)
 box('Chrome headlamp bezel',(s*.831,-2.808,1.103),(.455,.080,.273),chrome,.049)
 box('Sealed beam headlamp',(s*.831,-2.855,1.103),(.361,.044,.203),lamp,.042)
 for j in range(12):
  box('Headlamp vertical lens optics',(s*.831-.146+j*.0265,-2.877,1.103),(.004,.004,.153),creamlite,.0015)
 box('Corner turn lens',(s*.916,-2.796,.877),(.252,.065,.106),amber,.025)
 for j in range(7):
  box('Marker optic bars',(s*.916-.092+j*.03,-2.832,.877),(.005,.004,.086),nickel,.001)
 box('Front bumper guard',(s*.626,-2.930,.662),(.086,.077,.199),rubber,.025)
# Grille openings read at many distances; inset slats and central fleet badge.
box('Wide chrome grille frame',(0,-2.817,1.089),(1.15,.078,.306),chrome,.061)
box('Dark grille aperture',(0,-2.862,1.090),(1.071,.021,.236),dark,.031)
for j in range(5): box('Grille horizontal cast rib',(0,-2.88,1.005+j*.043),(1.037,.021,.018),nickel,.006)
for j in range(7): box('Grille vertical diecast support',(-.44+j*.146,-2.884,1.091),(.013,.018,.199),steel,.004)
box('Rounded front bumper',(0,-2.874,.654),(2.272,.155,.171),chrome,.052)
box('Front plate backing',(0,-2.958,.668),(.343,.023,.127),dark,.018)
text('Front number plate','EMS  076',(0,-2.972,.666),.076,creamlite,(pi/2,0,0),True,1.0)
for s in [-1,1]:
 path('Pressed hood feature lines',[(s*.63,-2.765,1.337),(s*.605,-2.57,1.411),(s*.555,-2.30,1.463),(s*.521,-2.09,1.512)],.009,nickel,steps=6)
# Vintage roof service light bar, matched to the host's exact point-light locations.
box('Low light bar chrome base',(0,-1.75,2.534),(1.927,.363,.126),chrome,.047)
box('Light bar dark centre',(0,-1.75,2.619),(.379,.328,.147),dark,.027)
for s,m in [(-1,blueL),(1,blueR)]:
 box('Blue beacon lens',(s*.52,-1.75,2.672),(.661,.342,.249),m,.083)
 for k in range(11):
  x=s*.52-.274+k*.055
  for y in [-1.920,-1.580]:
   box('Exterior beacon flutes',(x,y,2.67),(.012,.007,.171),m,.003)
for s in [-1,1]:
 box('Rear independent ambulance door',(s*.532,2.646,1.69),(1.011,.117,1.862),cream,.072)
 box('Rear privacy glazing surround',(s*.532,2.713,2.141),(.733,.035,.493),dark,.065)
 box('Rear privacy glazing',(s*.532,2.738,2.141),(.663,.025,.420),glassdark,.062)
 box('Rear red reflective band',(s*.534,2.713,1.441),(.948,.016,.300),red,.014)
 box('Rear recessed door latch',(s*.164,2.735,1.415),(.115,.033,.063),chrome,.016)
 for k in [.966,2.423]:
  box('Rear exposed hinge',(s*.996,2.687,k),(.099,.113,.077),nickel,.018)
 for j,m in enumerate([reverse,stop,amber]):
  box('Vertical rear lamp cluster',(s*1.109,2.659,1.005+j*.157),(.135,.063,.144),m,.021)
  for k in range(4): box('Rear tail optic etched rib',(s*1.109,2.694, .956+j*.157+k*.028),(.101,.005,.005),nickel,.001)
 box('Rear bumper rubber block',(s*.765,2.762,.600),(.176,.080,.132),rubber,.022)
box('Chrome rear bumper step',(0,2.725,.580),(2.363,.156,.168),chrome,.042)
box('Pressed rear step tread',(0,2.721,.672),(1.097,.141,.025),steel,.021)
for j in range(21): box('Rear step stamped grip',(-.497+j*.049,2.721,.689),(.016,.125,.011),rubber,.004)
box('Rear plate surround',(0,2.729,.831),(.30,.031,.108),dark,.013)
text('Rear plate','EMS  076',(0,2.749,.829),.065,creamlite,(pi/2,0,pi))
box('Rear enamel header plate',(0,2.694,2.65),(1.65,.055,.115),cream,.021)
text('Rear header','AMBULANCE',(0,2.723,2.650),.143,ink,(pi/2,0,pi),True,1.05)
text('Side-number roof','76',(0,1.89,2.777),.61,low,(0,0,pi),True,1.12)
box('Inset roof fan',(0,.985,2.748),(.533,.635,.095),chrome,.045)
for k in range(6):box('Vent horizontal louvers',(0,.765+k*.087,2.801),(.402,.035,.018),steel,.007)
# Wheel pivots/materials stay separate; join by parent and finish for efficient GLB.
for ob in list(bpy.context.scene.objects):
 if ob.type=='MESH':
  # Correct manifold and loft winding before joining.
  bpy.ops.object.select_all(action='DESELECT');ob.select_set(True);bpy.context.view_layer.objects.active=ob
  bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,'ems-ambulance.blend'), compress=True)
clusters={}
for ob in list(bpy.context.scene.objects):
 if ob.type=='MESH':clusters.setdefault((ob.parent.name,ob.data.materials[0].name),[]).append(ob)
for (p,m),ls in clusters.items():
 bpy.ops.object.select_all(action='DESELECT')
 for o in ls:o.select_set(True)
 bpy.context.view_layer.objects.active=ls[0]
 if len(ls)>1:bpy.ops.object.join()
 bpy.context.object.name=p+' | '+m
bpy.ops.export_scene.gltf(filepath=os.path.join(out,'ems-ambulance.glb'),export_format='GLB',export_yup=True,export_extras=True)
