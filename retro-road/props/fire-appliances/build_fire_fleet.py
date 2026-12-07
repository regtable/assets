"""Build original replacement Fire Appliances. blender -b -P build_fire_fleet.py -- BASE OUT [MODEL]
BASE contains the original pickup.glb and pump.glb. Assets keep the original named mover nodes.
"""
import bpy,math,sys,os,json,hashlib
from math import sin,cos,pi
from mathutils import Vector as V
def authoring_output(directory, names):
    destination = os.path.realpath(os.path.expanduser(directory))
    existing = [name for name in names if os.path.lexists(os.path.join(destination, name))]
    if existing:
        raise SystemExit("Refusing to overwrite: " + ", ".join(existing) + ". Choose a fresh export folder.")
    os.makedirs(destination, exist_ok=True)
    return destination

args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
if len(args) not in (2, 3, 4):
    raise SystemExit("Usage: blender -b --python-exit-code 1 -P build_fire_fleet.py -- STOCK_INPUT OUTPUT [pickup|pump]")
base = os.path.realpath(os.path.expanduser(args[0]))
selection = args[2:] or ["pickup", "pump"]
baseline = {
    "pickup": "1617d0d6c4003c1eb66ecd1a336c90ce7716193bf1df2c903f76dc9b0d6d6df1",
    "pump": "4a7dc9d715851e3b92ec92a1f57b6c121f4375057f496136d004f75a84accbca",
}
if len(selection) != len(set(selection)) or any(n not in baseline for n in selection):
    raise SystemExit("MODEL must be pickup or pump; each can be requested only once.")
for n in selection:
    p = os.path.join(base, n + ".glb")
    if not os.path.isfile(p):
        raise SystemExit("Missing stock input " + p + ". Use the immutable pre-refresh files listed in README-authoring.md.")
    with open(p, "rb") as stock:
        if hashlib.sha256(stock.read()).hexdigest() != baseline[n]:
            raise SystemExit("Unexpected stock input " + p + ". Use the pre-refresh pinned GLB, not the live refresh.")
out = authoring_output(args[1], [n + ext for n in selection for ext in (".blend", ".glb")])

def lin(x):return x/12.92 if x<.04045 else ((x+.055)/1.055)**2.4
def mat(name,h,metal=.0,rough=.47,emit=0):
 rgb=[lin(int(h[j:j+2],16)/255) for j in (0,2,4)]
 m=bpy.data.materials.new(name);m.diffuse_color=(*rgb,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*rgb,1);p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=rough
 if emit:p.inputs['Emission Color'].default_value=(*rgb,1);p.inputs['Emission Strength'].default_value=emit
 return m
def obj(name,v,f,m,parent=None,sm=False):
 me=bpy.data.meshes.new(name);me.from_pydata(v,[],f);me.update()
 o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o);o.parent=parent
 for p in me.polygons:p.use_smooth=sm
 if m:me.materials.append(m)
 return o
def box(name,p,d,m,bev=.016,parent=None):
 x,y,z=(v*.5 for v in d); ps=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
 o=obj(name,ps,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m,parent);o.location=p
 if bev:
  v=o.modifiers.new('Pressed edge radius','BEVEL');v.width=bev;v.segments=3 if bev>.041 else (2 if bev>.013 else 1);v.harden_normals=True
  bpy.context.view_layer.objects.active=o;bpy.ops.object.modifier_apply(modifier=v.name)
 return o
def tube(name,points,r,m,steps=8,parent=None):
 points=list(map(V,points));vv=[];fac=[]
 for i,p in enumerate(points):
  u=(points[min(i+1,len(points)-1)]-points[max(i-1,0)]).normalized()
  x=u.cross(V((0,0,1))) if abs(u.z)<.92 else u.cross(V((0,1,0)))
  x.normalize();y=u.cross(x)
  vv.extend(tuple(p+r*(cos(j*2*pi/steps)*x+sin(j*2*pi/steps)*y)) for j in range(steps))
 for i in range(len(points)-1):
  for j in range(steps):a=i*steps+j;b=i*steps+(j+1)%steps;fac.append((a,b,b+steps,a+steps))
 fac += [tuple(reversed(range(steps))),tuple(range((len(points)-1)*steps,len(points)*steps))]
 return obj(name,vv,fac,m,parent,True)
def face(name,pts,m,normal):
 q=list(pts)
 if (V(q[1])-V(q[0])).cross(V(q[2])-V(q[0])).dot(V(normal))<0:q.reverse()
 return obj(name,q,[tuple(range(len(q)))],m)
def glass_panel(name,pts,n,trim=.022):
 face(name,pts,M['glass'],n)
 tube(name+' rubber seal',[*pts,pts[0]],trim,M['dark'],6)
def glyph(name,label,p,size,m,rot,stretch=1):
 cu=bpy.data.curves.new(name,'FONT');cu.body=label;cu.align_x='CENTER';cu.align_y='CENTER';cu.size=size;cu.extrude=.0006;cu.resolution_u=3;cu.render_resolution_u=3
 fp='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
 if os.path.exists(fp):cu.font=bpy.data.fonts.load(fp,check_existing=True)
 o=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(o);o.location=p;o.rotation_euler=rot;o.scale.x=stretch;cu.materials.append(m)
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH')
 return bpy.context.object
def sideglyph(n,t,x,y,z,sz,m,s,stretch=1):
 return glyph(n,t,(x,y,z),sz,m,(pi/2,0,s*pi/2),stretch)
def cylinder(name,center,r,d,axis,m,segments=24):
 a=V(axis).normalized();x=a.cross(V((0,0,1))) if abs(a.z)<.92 else a.cross(V((0,1,0)));x.normalize();y=a.cross(x);p=V(center)
 v=[tuple(p+a*t*d*.5+r*(cos(j*2*pi/segments)*x+sin(j*2*pi/segments)*y)) for t in [-1,1] for j in range(segments)]
 f=[tuple(reversed(range(segments))),tuple(range(segments,2*segments))]
 for j in range(segments):k=(j+1)%segments;f.append((j,k,k+segments,j+segments))
 return obj(name,v,f,m,sm=False)
def body_loft(name,sections,m):
 v=[];f=[]
 for y,w,z0,z1 in sections:
  v+=[(-.82*w,y,z0),(-.95*w,y,z0+.045),(-w,y,z0+.12),(-w,y,z1-.06),(-.953*w,y,z1-.015),(-.82*w,y,z1),(.82*w,y,z1),(.953*w,y,z1-.015),(w,y,z1-.06),(w,y,z0+.12),(.95*w,y,z0+.045),(.82*w,y,z0)]
 for i in range(len(sections)-1):
  for j in range(12):
   a=i*12+j;b=i*12+(j+1)%12;f.append((a,b,b+12,a+12))
 f += [tuple(reversed(range(12))),tuple(range((len(sections)-1)*12,len(sections)*12))]
 o=obj(name,v,f,m);bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT');o.select_set(False);return o

def fleet_mats():
 return {k:mat(*v) for k,v in {
 'red':('Fire Brigade · vermilion coach enamel','b44635',.18,.28),
 'red2':('Vermilion recessed stiles','8c3026',.16,.44),
 'cream':('Ivory coach enamel','eee0bd',.14,.32),
 'ivory':('Ivory lettering and lenses','f7e9ce',.12,.29,.04),
 'dark':('Graphite rubber seals','262729',.08,.70),
 'rubber':('Road rubber','242325',0,.89),
 'glass':('Smoked blue-grey glazing','4b6061',.33,.16),
 'glass_hi':('Laminated blue trim','688085',.28,.25),
 'alloy':('Anodized aluminum shutters','9a9d94',.68,.37),
 'chrome':('Chrome and polished nickel','c0c4ba',.81,.23),
 'steel':('Blued pressed steel','4c4b43',.40,.57),
 'warm':('Warm shadow in seams','504437',.03,.64),
 'gold':('Gold pinstripe','dda84c',.32,.30),
 'ink':('Fleet lettering ink','402b23',.07,.45),
 'amber':('Amber marker optics','d9862f',.17,.31,.22),
 'tail':('Ruby tailglass','b42b24',.23,.26,.10),
 'yellow':('Amber reflective foil','f1c963',.16,.37),
 'linen':('Folded cotton hose','bca788',0,.86),
 }.items()}
def retain_old_nodes(identifier):
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=os.path.join(base,identifier+'.glb'))
 inst=list(bpy.context.scene.objects)
 keep={o for o in inst if o.name.startswith(('Wheel_','Beacon_'))}
 def visit(o):
  for c in o.children:keep.add(c);visit(c)
 for o in list(keep):visit(o)
 for o in inst:
  if o not in keep:bpy.data.objects.remove(o,do_unlink=True)
def tune_wheels_and_beacons(big):
 for o in list(bpy.context.scene.objects):
  if o.name.startswith('Wheel_'):
   if o.data.materials:o.data.materials[0]=M['rubber']
   if not big:
    for c in o.children:
     if c.type=='MESH': c.data.materials[0]=M['chrome'] if c.name.startswith('Hub') else M['steel']
   else:
    for c in o.children:
     if c.type=='MESH': c.data.materials[0]=M['alloy'] if c.name.startswith('Hub') else M['steel']
   # Tread lines authored inside existing wheel envelope and parented at the original axle.
   R=.52 if big else .405
   side=1 if o.location.x>0 else -1
   for k in range(40 if big else 36):
    a=k*2*pi/(40 if big else 36);pts=[(sin(a)*rr,cos(a)*rr,yy) for yy,rr in [(-.100,R-.009),(-.068,R-.006),(.068,R-.006),(.100,R-.009)]]
    tube('Rolling tire tread siping',pts,.0048,M['steel'],4,o)
   for j,rimR in enumerate([R-.074,R-.055]):
    ring=[(cos(a*2*pi/54)*rimR,sin(a*2*pi/54)*rimR,side*.133) for a in range(55)]
    tube('Rolling tire tread sidewall rule',ring,.0045,M['steel'],4,o)
 for side in [-1,1]:
  x=side*(.488 if big else .386);y=2.89 if big else .56;z=3.1 if big else 2.14
  # Existing named lenses and positions remain one emissive primitive each; make a two-tone metal bar around them.
  for i in range(10):
   xx=x+(-.304+i*.0675 if big else -.240+i*.0534)
   box('Beacon optic ribs',(xx,y+(+.108 if big else +.105),z-.004),(.009,.010,.083),M['glass_hi'],.002)
  box('Beacon foot',(x,y,z-.081),((.752 if big else .606),.237,.048),M['chrome'],.014)
 box('Beacon bar centre',(0,(2.89 if big else .56), (3.026 if big else 2.066)),((.235 if big else .203),.238,.048),M['dark'],.010)

def face_end(big):
 W=1.22 if big else .96
 yfront=3.882 if big else 2.602
 gr_top=1.53 if big else 1.25; gr_y=1.15 if big else 1.062
 ww=1.46 if big else 1.293
 box('Radiator brightwork',(0,yfront+.008,gr_y),(ww,.049,.510 if big else .291),M['chrome'],.028)
 box('Deep black grille aperture',(0,yfront+.037,gr_y),(ww-.096,.016,.430 if big else .222),M['dark'],.017)
 for j in range(7 if big else 5):
  off=(j-3)*.056 if big else (j-2)*.041
  box('Bright stamped radiator louvre',(0,yfront+.047,gr_y+off),(ww-.140,.018,.017),M['alloy'],.004)
 for j in range(12):
  box('Radiator dark vertical ribs',((j-5.5)*(ww-.18)/12,yfront+.039,gr_y),(.017,.018,.418 if big else .205),M['steel'],.004)
 for s in [-1,1]:
  xx=s*(.942 if big else .743); xxlim=1.209 if big else .953
  z=1.171 if big else 1.118
  box('Headlamp chrome escutcheon',(xx,yfront+.010,z),(.382 if big else .280,.053,.257 if big else .223),M['chrome'],.029)
  box('Pressed glass headlamp',(xx,yfront+.043,z),(.293 if big else .218,.026,.182 if big else .161),M['ivory'],.022)
  for j in range(8):
   box('Fluted headlamp optic',(xx+(j-3.5)*(.029 if big else .023),yfront+.057,z),(.004,.005,.139 if big else .117),M['alloy'],.001)
  box('Amber turn signal',(s*(1.031 if big else .805),yfront+.032,z-.182),(.204 if big else .179,.034,.075),M['amber'],.011)
  box('Rubber bumper end guards',(s*(W-.16),yfront+.041,.621 if big else .657),(.087,.041,.184 if big else .163),M['dark'],.019)
 bumpy=3.876 if big else 2.595;bumpz=.660 if big else .621
 box('Sculpted stamped front bumper',(0,bumpy,bumpz),((2.428 if big else 1.951),.121,.186 if big else .151),M['chrome'],.046)
 box('Front registration plate',(0,yfront+.048,bumpz),(.328,.018,.107),M['dark'],.014)
 glyph('Front fleet registration','FIRE  01' if big else 'FIRE  02',(0,yfront+.059,bumpz),.070,M['ivory'],(pi/2,0,pi),stretch=.99)
 return yfront,gr_top
def wheel_arch(y,r,side,w,z0,m):
 pts=[(side*w,y+r*cos(j*pi/30),z0+r*sin(j*pi/30)) for j in range(31)]
 tube('Radiused metal wheel lip',pts,.024,m,8)
def end_markers(y,big):
 w=.994 if big else .784
 for s in [-1,1]:
  for yoffset in [0]:
   for j,(m,z) in enumerate([(M['tail'],.96),(M['amber'],1.103),(M['ivory'],1.236)]):
    box('Rear lamp seal',(s*w,y+yoffset,z),(.173,.044,.138),M['dark'],.018)
    box('Rear stacked signaling lens',(s*w,y+yoffset-.024,z),(.139,.029,.100),m,.016)
    for k in range(4):box('Rear lens molded flutes',(s*w+(k-1.5)*.024,y+yoffset-.040,z),(.004,.005,.071),M['alloy'],.001)
def wheel_well_skin(name,x,stations,top,m,wheels):
 # A shallow closed cladding band split at each wheel center; lower edge follows tyre arc.
 xs=x; verts=[]
 for j in range(stations[2]+1):
  y=stations[0]+(stations[1]-stations[0])*j/stations[2]
  zz=stations[3]
  for mid,r,z in wheels:
   dx=abs(y-mid)
   if dx<r:zz=max(zz,z+math.sqrt(max(0,r*r-dx*dx)))
  verts += [(xs,y,zz),(xs,y,top)]
 f=[]
 for j in range(stations[2]):
  a=2*j;f.append((a,a+1,a+3,a+2) if x<0 else (a+2,a+3,a+1,a))
 return obj(name,verts,f,m)
 
def build_pickup():
 # re-formed long bonnet, rolled visible quarter panels, sealed rescue utility body.
 box('Truck ladder frame',(0,0,.461),(1.47,4.82,.235),M['steel'],.043)
 body_loft('Pressed lower body',[(-2.546,.853,.65,1.148),(-2.444,.934,.626,1.204),(-.433,.959,.647,1.216),(.977,.953,.647,1.25),(2.506,.939,.692,1.231),(2.615,.893,.733,1.197)],M['red'])
 for s in [-1,1]:
  wheel_arch(1.67,.432,s,.974,.402,M['chrome']);wheel_arch(-1.66,.432,s,.974,.402,M['chrome'])
  wheel_well_skin('Cut-out wheel arch fascia',s*.971,(-2.50,2.56,140,.663),1.163,M['red'],[(1.67,.434,.402),(-1.66,.434,.402)])
  box('Cab perimeter step',(s*.922,.344,.629),(.282,1.173,.151),M['steel'],.030)
  box('Cab non-slip tread',(s*.943,.344,.702),(.232,1.104,.023),M['dark'],.012)
 # Hood as a real curved body piece; proud shoulders but clear of the wheel motion.
 body_loft('Rounded pickup hood',[(1.05,.881,1.181,1.433),(1.22,.923,1.171,1.453),(1.69,.953,1.164,1.435),(2.40,.948,1.159,1.361),(2.580,.877,1.167,1.279)],M['red'])
 for x in [-.625,.625]:tube('Pressed hood character line',[(x,1.28,1.458),(x*.91,1.75,1.431),(x*.87,2.28,1.382),(x*.85,2.54,1.313)],.009,M['warm'],5)
 body_loft('Ivory cabin cap',[(-.768,.800,1.796,1.940),(-.680,.886,1.785,2.005),(.631,.880,1.783,2.012),(.748,.824,1.792,1.952)],M['cream'])
 box('Cab lower red interior volume',(0,.223,1.253),(1.758,1.928,.485),M['red'],.066)
 for s in [-1,1]:
  pts=[(s*.898,-.683,1.483),(s*.889,.989,1.468),(s*.820,.660,1.860),(s*.848,-.673,1.863)]
  glass_panel('Pickup side glazing',pts,(s,0,0),.017)
  for x in [s*.885]:
   tube('Ivory A-pillar',[(x,.942,1.465),(s*.828,.663,1.907)],.040,M['cream'],8)
   tube('Wide painted C-pillar',[(x,-.719,1.449),(s*.830,-.714,1.903)],.050,M['cream'],8)
  tube('Split crew door window post',[(s*.899,.102,1.473),(s*.860,.095,1.916)],.035,M['cream'],7)
  tube('Stamped door seam',[(s*.974,.977,1.206),(s*.975,.932,.835),(s*.975,.755,.742),(s*.975,.265,.742),(s*.975,.150,1.197)],.009,M['warm'],5)
  tube('Rear crew door shut-line',[(s*.974,.147,1.207),(s*.976,.13,.789),(s*.976,-.356,.741),(s*.974,-.552,.813),(s*.974,-.704,1.205)],.009,M['warm'],5)
  for y in [.346,-.486]: box('Chrome crew-door latch',(s*.980,y,1.367),(.040,.186,.051),M['chrome'],.014)
  box('Ivory side character stripe',(s*.978,.133,1.194),(.018,1.672,.126),M['cream'],.008)
  sideglyph('Crew crest','FIRE RESCUE',s*.995,.123,1.191,.099,M['ink'],s)
  box('Mirror stainless support',(s*1.048,1.00,1.528),(.204,.036,.039),M['chrome'],.013)
  box('Mirror body',(s*1.137,.990,1.627),(.101,.144,.188),M['steel'],.034)
  box('Mirror reflective face',(s*1.137,.913,1.627),(.078,.014,.148),M['chrome'],.011)
  # Equipment pods, independent fire apparatus, retaining rear deck direction.
  box('Rear utility pod',(s*.633,-1.705,1.378),(.599,1.770,.883),M['red'],.064)
  box('Machined shutter surround',(s*.951,-1.675,1.532),(.065,1.425,.575),M['steel'],.041)
  box('Recessed equipment shutter',(s*.990,-1.675,1.531),(.023,1.336,.476),M['alloy'],.034)
  for j in range(10):box('Pressed locker horizontal rib',(s*1.003,-1.675,1.327+j*.044),(.009,1.286,.015),M['steel'],.004)
  box('Equipment flush pull',(s*1.016,-1.672,1.357),(.027,.238,.082),M['chrome'],.013)
  box('Pod topper enamel flash',(s*.939,-1.693,1.825),(.026,1.743,.117),M['cream'],.014)
  sideglyph('Pickup unit plates','UNIT 02',s*.962,-1.688,1.829,.083,M['ink'],s)
  box('Rear fender marker',(s*1.001,-2.271,.992),(.031,.119,.057),M['amber'],.012)
  tube('Equipment rack long rail',[(s*.653,-2.465,1.837),(s*.653,-2.398,1.928),(s*.653,-.873,1.928),(s*.653,-.816,1.837)],.025,M['chrome'])
  box('Upper equipment platform',(0,-1.632,1.829),(1.632,1.480,.120),M['cream'],.039)
 for s in [-1,1]:
  pts=[(s*.019,1.05,1.465),(s*.833,1.025,1.458),(s*.787,.684,1.871),(s*.019,.677,1.890)]
  glass_panel('Pickup divided front windscreen',pts,(0,1,0),.018)
  tube('Windscreen parked wiper',[(s*.153,1.052,1.48),(s*.485,1.000,1.534),(s*.682,.972,1.587)],.009,M['steel'],6)
 glass_panel('Cab rear privacy glass',[(-.738,-.750,1.503),(.738,-.750,1.503),(.706,-.764,1.847),(-.706,-.764,1.847)],(0,-1,0),.019)
 for y in [-1.31,-1.99]:
  for s in [-1,1]:
   box('Bedded rubber roof equipment clamps',(s*.301,y,1.929),(.088,.135,.091),M['dark'],.021)
  tube('Equipment bed crossmember',[(-.638,y,1.947),(.638,y,1.947)],.021,M['chrome'])
 face_end(False)
 end_markers(-2.597,False)
 box('Rear polished utility bumper',(0,-2.599,.639),(1.934,.129,.151),M['chrome'],.045)
 box('Diamond plate rear tread',(0,-2.573,.726),(1.405,.150,.027),M['steel'],.012)
 for j in range(24):box('Rear tread grip',(-.647+j*.056,-2.573,.742),(.015,.122,.012),M['chrome'],.003)
 box('Center rear shutter',(0,-2.543,1.462),(1.149,.093,.602),M['alloy'],.031)
 for j in range(12):box('Rear shutter pressed rib',(0,-2.598,1.203+j*.047),(1.066,.018,.017),M['steel'],.004)
 box('Rear cream deck header',(0,-2.536,1.815),(1.189,.064,.133),M['cream'],.020)
 glyph('Rear unit designation','SUNSET RESCUE  /  02',(0,-2.574,1.815),.084,M['ink'],(pi/2,0,0),.93)
 box('Rear registration plate',(0,-2.662,.644),(.322,.013,.111),M['dark'],.010)
 glyph('Rear fleet registration','FIRE  02',(0,-2.669,.642),.069,M['ivory'],(pi/2,0,0))
 for s in [-1,1]:
  cylinder('Tow eye housing',(s*.541,-2.524,.521),.055,.045,(0,1,0),M['steel'],16)
  cylinder('Tow eye inset',(s*.541,-2.551,.521),.029,.012,(0,1,0),M['dark'],16)

def build_pump():
 box('Pumper main frame',(0,-.027,.586),(1.851,7.418,.237),M['steel'],.047)
 body_loft('Deep pumper body',[(-3.829,1.008,.701,1.343),(-3.710,1.186,.678,1.441),(-.800,1.221,.690,1.483),(1.083,1.214,.683,1.472),(3.800,1.174,.704,1.466),(3.878,1.102,.778,1.432)],M['red'])
 for s in [-1,1]:
  wheel_arch(2.76,.548,s,1.207,.515,M['chrome']);wheel_arch(-2.40,.548,s,1.207,.515,M['chrome'])
  wheel_well_skin('Front sheet metal arch infill',s*1.210,(-3.79,3.77,170,.719),1.455,M['red'],[(2.76,.551,.515),(-2.4,.551,.515)])
  box('Cab step carrier',(s*1.151,1.785,.716),(.340,.752,.204),M['steel'],.024)
  box('Punched steel access tread',(s*1.192,1.785,.828),(.278,.720,.029),M['chrome'],.012)
  for n in range(9):box('Cab step grip',(s*1.198,1.45+n*.081,.846),(.209,.015,.009),M['dark'],.002)
 # Original cab-over type is retained. Ivory rolled roof with six original-style pillars.
 body_loft('Radiused crew cap',[(1.467,1.045,2.749,2.889),(1.577,1.158,2.756,2.984),(3.385,1.158,2.765,2.984),(3.525,1.093,2.743,2.923)],M['cream'])
 box('Creased front cab apron',(0,3.746,1.362),(2.400,.222,1.004),M['red'],.090)
 box('Cab main casement foundation',(0,2.517,1.577),(2.300,2.165,.384),M['red'],.068)
 for s in [-1,1]:
  for y,a,b in [(1.577,1.144,1.095),(2.583,1.169,1.131),(3.507,1.162,1.094)]:
   tube('Heavy ivory crew pillar',[(s*a,y,1.661),(s*b,y-.067 if y>3 else y,2.827)],.054,M['cream'])
  box('Ivory side window lintel',(s*1.138,2.552,2.785),(.104,1.985,.110),M['cream'],.028)
  for ya,yb in [(1.599,2.552),(2.613,3.491)]:
   pts=[(s*1.172,ya,1.768),(s*1.177,yb,1.769),(s*1.108,yb-.048,2.701),(s*1.113,ya+.020,2.701)]
   glass_panel('Deep crew cabin glazing',pts,(s,0,0),.024)
   tube('Crew window chrome lower brightwork',[(s*1.184,ya,1.737),(s*1.194,yb,1.737)],.012,M['chrome'],6)
  # Closed side panel, subtle seams, unit crest and handles.
  box('Ivory cab door flash',(s*1.174,2.759,1.646),(.066,1.660,.193),M['cream'],.015)
  for y in [1.683,2.578]:
   tube('Crew door shut line',[(s*1.204,y+.021,1.703),(s*1.220,y,.965),(s*1.219,y+.116,.910)],.010,M['warm'],5)
   box('Recessed crew door pull',(s*1.213,y+.234,1.507),(.038,.196,.046),M['chrome'],.013)
  sideglyph('Sunset fire brigade cab badge','SUNSET RESCUE',s*1.209,2.777,1.641,.113,M['ink'],s,.97)
  box('Twin-tube mirror outrigger',(s*1.304,3.351,2.022),(.245,.044,.044),M['chrome'],.011)
  tube('Mirror lower stabilizer',[(s*1.199,3.326,1.801),(s*1.360,3.345,1.951)],.016,M['chrome'],6)
  box('High mirror assembly',(s*1.390,3.366,2.060),(.105,.166,.270),M['steel'],.033)
  box('High mirror reflective face',(s*1.390,3.277,2.059),(.075,.021,.221),M['chrome'],.012)
  box('Front marker grille',(s*.994,3.789,1.699),(.268,.035,.117),M['amber'],.017)
 # Full-width two panes with a shallow rake, separately fashioned wipers.
 for s in [-1,1]:
  pts=[(s*.022,3.602,1.793),(s*1.103,3.589,1.780),(s*1.052,3.462,2.729),(s*.022,3.466,2.759)]
  glass_panel('Split panoramic windshield',pts,(0,1,0),.026)
  tube('Heavy-duty wiper arm',[(s*.224,3.616,1.858),(s*.49,3.591,2.005),(s*.944,3.573,2.148)],.016,M['dark'],6)
  tube('Heavy-duty wiper blade',[(s*.657,3.604,1.986),(s*.948,3.583,2.141)],.012,M['steel'],6)
 box('Front fascia ivory service band',(0,3.826,1.607),(1.548,.122,.189),M['cream'],.027)
 glyph('Front service designation','SUNSET  FIRE', (0,3.894,1.605),.143,M['ink'],(pi/2,0,pi))
 face_end(True)
 # The three lockable equipment bays retain their original role and silhouette.
 box('Main pumphouse body',(0,-1.125,2.004),(2.286,5.278,1.812),M['red'],.103)
 box('Ivory equipment roof fairing',(0,-1.122,2.858),(2.190,5.271,.157),M['cream'],.061)
 for s in [-1,1]:
  # Narrow, rated markings below the equipment compartments.
  box('Warm cream equipment fascia',(s*1.150,-1.104,2.705),(.068,5.108,.324),M['cream'],.030)
  box('Gold reflective rail',(s*1.193,-1.077,1.292),(.024,5.026,.042),M['gold'],.005)
  for k,y in enumerate([.619,-1.133,-2.884]):
   box('Machined deep equipment frame',(s*1.152,y,1.980),(.089,1.595,1.219),M['steel'],.042)
   box('Extruded anti-glare shutter',(s*1.201,y,1.981),(.025,1.493,1.096),M['alloy'],.029)
   for j in range(17):
    z=1.491+j*.061
    box('Locker interlocking dark seam',(s*1.216,y,z),(.010,1.423,.013),M['steel'],.004)
    box('Locker silver moulded rib',(s*1.222,y,z+.020),(.016,1.425,.013),M['chrome'],.004)
   box('Flush lock housing',(s*1.237,y,1.473),(.032,.284,.072),M['dark'],.011)
   box('Lift latch',(s*1.255,y,1.474),(.022,.212,.039),M['chrome'],.007)
   plate=(f'DELIVERY {k+1}' if k!=1 else 'HOSE & TOOLS')
   box('Locker ID inset',(s*1.223,y+.540,2.399),(.014,.265,.077),M['steel'],.012)
   sideglyph('Locker tiny legend',plate,s*1.232,y+.540,2.399,.040,M['ivory'],s,.88)
  sideglyph('Cream fascia lettering','SUNSET FIRE BRIGADE',s*1.189,-.822,2.705,.161,M['ink'],s,.97)
  sideglyph('Fascia fleet mark','PUMP 01',s*1.189,-3.251,2.705,.114,M['red2'],s)
  box('Rear lower service lamp',(s*1.211,-3.476,1.082),(.032,.114,.073),M['amber'],.014)
  for y in [1.313,-3.643]:box('High side clearance lamp',(s*1.189,y,2.833),(.026,.135,.063),M['amber'],.013)
 # Roof ladder slides with grip knurl and dark nesting brackets, travel-stowed only.
 for y in [-3.481,-.406,1.123]:
  for s in [-1,1]:box('Ladder stow angle brackets',(s*.428,y,2.959),(.251,.109,.123),M['dark'],.016)
 for x in [-.412,.412,-.294,.294]:
  for z in [3.012,3.081] if abs(x)>.4 else [3.008]:
   box('Box-section ladder stile',(x,-1.331,z),(.055,4.915,.050),M['chrome'] if abs(x)>.4 else M['alloy'],.010)
 for j in range(16):
  y=-3.635+j*.305
  tube('Round ladder anti-slip rung',[(-.393,y,3.035),(.393,y,3.035)],.029,M['alloy'],10)
  for k in [-1,0,1]:
   tube('Rung etched grip',[(k*.187-.044,y,3.061),(k*.187+.044,y,3.061)],.005,M['steel'],5)
 # Hose bed beside ladder; two tucked textile packs and captive tie straps.
 for s in [-1,1]:
  box('Aluminum hosebed rail',(s*.755,-1.832,2.956),(.501,3.404,.100),M['steel'],.033)
  for j in range(6):
   box('Stowed folded cotton hose',(s*.751,-3.159+j*.475,3.023),(.410,.436,.091),M['linen'],.042)
  for y in [-2.875,-.908]:box('Hosebed hold-down strap',(s*.751,y,3.073),(.434,.109,.022),M['red2'],.009)
 # Rear pump console hardware. Multiple finish surfaces, diagrams and physical gauges.
 end_markers(-3.866,True)
 for s in [-1,1]:
  box('Rear enamel edge jamb',(s*1.147,-3.816,2.012),(.191,.157,1.822),M['red'],.040)
 box('Rear pump instrument cover',(0,-3.804,2.054),(1.749,.184,1.568),M['steel'],.056)
 box('Brushed rear engineering console',(0,-3.905,1.941),(1.633,.046,1.233),M['alloy'],.034)
 box('Recessed gauge shelf',(0,-3.936,2.262),(1.459,.025,.392),M['steel'],.022)
 for j,x in enumerate([-.549,-.179,.179,.549]):
  cylinder('Pressure gauge chrome bezel',(x,-3.950,2.267),.122,.019,(0,1,0),M['chrome'],25)
  cylinder('Pressure gauge dial paper',(x,-3.964,2.267),.100,.010,(0,1,0),M['ivory'],25)
  for k in range(9):
   a=(-.65+k*.1625)*pi
   tube('Gauge graduation',[(x+sin(a)*.073,-3.970,2.267+cos(a)*.073),(x+sin(a)*.090,-3.970,2.267+cos(a)*.090)],.003,M['ink'],5)
  a=(j-1.72)*.31
  tube('Gauge pointer',[(x,-3.971,2.267),(x+sin(a)*.076,-3.971,2.267+cos(a)*.076)],.004,M['red'],5)
  glyph('Gauge tiny identifiers',['INT','P1','P2','P3'][j],(x,-3.972,2.115),.060,M['ivory'],(pi/2,0,0))
 for j,x in enumerate([-.550,0,.550]):
  cylinder('Delivery threaded collar',(x,-3.948,1.733),.169,.047,(0,1,0),M['steel'],28)
  cylinder('Capped delivery valve',(x,-3.971,1.733),.124,.020,(0,1,0),M['chrome'],24)
  cylinder('Delivery valve gasket',(x,-3.975,1.733),.097,.007,(0,1,0),M['dark'],24)
  for a in [0,2*pi/3,4*pi/3]:
   tube('Delivery cap handle',[(x+sin(a)*.042,-3.965,1.733+cos(a)*.042),(x+sin(a)*.140,-3.966,1.733+cos(a)*.140)],.013,M['alloy'],6)
  box('Lever and socket',(x,-3.950,1.446),(.150,.038,.102),M['steel'],.020)
  tube('Color-keyed valve handles',[(x,-3.967,1.448),(x+.080,-3.970,1.477)],.013,[M['red'],M['gold'],M['glass_hi']][j],6)
 for s in [-1,1]:
  for j in range(5):
   z=1.317+j*.112
   q=[(s*.872,-3.907,z-.011),(s*1.018,-3.907,z+.071),(s*1.018,-3.907,z+.112),(s*.872,-3.907,z+.031)]
   face('Rear safety contrast chevron',q,M['yellow'],(0,-1,0))
 box('Rear unit header ivory enamel',(0,-3.834,2.714),(1.752,.146,.186),M['cream'],.027)
 glyph('Pumper rear fascia lettering','PUMP 01  •  SUNSET RESCUE',(0,-3.911,2.716),.110,M['ink'],(pi/2,0,0),.94)
 box('Rear bumper and footboard',(0,-3.873,.668),(2.380,.185,.166),M['chrome'],.045)
 box('Rear pressed tread plate',(0,-3.841,.764),(2.198,.220,.029),M['steel'],.017)
 for j in range(33): box('Rear pumper tread grips',(-1.046+j*.065,-3.843,.784),(.018,.175,.009),M['chrome'],.003)
 box('Pumper registration holder',(0,-3.970,.665),(.329,.014,.111),M['dark'],.011)
 glyph('Pumper rear registration','FIRE  01',(0,-3.978,.662),.070,M['ivory'],(pi/2,0,0))
 for s in [-1,1]:
  tube('Rear recovery eye',[(s*.674,-3.801,.623),(s*.711,-3.871,.546),(s*.747,-3.900,.557)],.029,M['steel'],8)

def save(identifier):
 # Save source with editable parts and names first. The runtime moves only original Wheel_* and Beacon_* nodes.
 bpy.context.scene['variant']='Sunset 76 / '+identifier
 bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out,identifier+'.blend'), compress=True)
 groups={}
 for o in list(bpy.context.scene.objects):
  if o.type!='MESH' or o.parent or o.name.startswith(('Wheel_','Beacon_')):continue
  if len(o.data.materials)==1:groups.setdefault(o.data.materials[0],[]).append(o)
 for m,ls in groups.items():
  if len(ls)<2:continue
  bpy.ops.object.select_all(action='DESELECT')
  for o in ls:o.select_set(True)
  bpy.context.view_layer.objects.active=ls[0];bpy.ops.object.join();bpy.context.object.name='Static | '+m.name
 # Batched rolling look detail under the original pivot; keep original rim/lug children unmodified apart from materials.
 for pivot in [o for o in bpy.context.scene.objects if o.name.startswith('Wheel_')]:
  ls=[o for o in pivot.children if o.name.startswith('Rolling tire tread')]
  if len(ls)>1:
   bpy.ops.object.select_all(action='DESELECT')
   for o in ls:o.select_set(True)
   bpy.context.view_layer.objects.active=ls[0];bpy.ops.object.join();bpy.context.object.name='Tire tread · '+pivot.name.removeprefix('Wheel_')
 bpy.ops.export_scene.gltf(filepath=os.path.join(out,identifier+'.glb'),export_format='GLB',export_yup=True,export_extras=True)
for identifier in selection:
 retain_old_nodes(identifier); M=fleet_mats()
 if identifier=='pickup':build_pickup()
 else:build_pump()
 tune_wheels_and_beacons(identifier=='pump')
 save(identifier)
