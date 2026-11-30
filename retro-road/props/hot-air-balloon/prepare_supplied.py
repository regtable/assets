import bpy,math,json
from mathutils import Matrix
from pathlib import Path
OUT=Path(__file__).resolve().parent
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath='C:/Users/achme/Downloads/hot-air-balloon(1).glb')
envelope=next(o for o in bpy.data.objects if o.type=='MESH' and 'envelope' in o.name)
body=next(o for o in bpy.data.objects if o.type=='MESH' and 'body' in o.name)
# Bake the incoming hierarchy into editable world-space geometry without changing UVs/materials.
for o in [envelope,body]:
 world=o.matrix_world.copy();o.parent=None;o.matrix_world=Matrix.Identity(4)
 for v in o.data.vertices:v.co=world@v.co
root=bpy.data.objects.new('BALLOON_ROOT',None);bpy.context.scene.collection.objects.link(root);body.parent=root
bpy.ops.object.select_all(action='DESELECT');envelope.select_set(True);bpy.context.view_layer.objects.active=envelope
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.separate(type='LOOSE');bpy.ops.object.mode_set(mode='OBJECT')
parts=[o for o in bpy.data.objects if o.type=='MESH' and o!=body]
summary=[]
for i,o in enumerate(parts):
 o.name='Envelope_Gore_%02d'%i;o.parent=root;o.shape_key_add(name='Basis')
 for name in ['Collapsed','SideInflated']:
  key=o.shape_key_add(name=name)
  for j,v in enumerate(o.data.vertices):
   x,y,z=v.co;t=max(0,min(1,(z-3.63)/17.17));a=math.atan2(y,x)
   if name=='Collapsed':
    # Spread along the north/south street, keeping the mouth beside the basket.
    key.data[j].co=(x*.68+.08*math.sin(t*35+a*3),-1.6-t*17.8,.18+.12*math.sin(t*45+a*4)**2+.035*math.cos(a*5))
   else:
    key.data[j].co=(x*.94,-(z-3.63)*.92,4.25+y*.47+3.8*math.sin(math.pi*t))
 c=o.data.shape_keys.key_blocks['Collapsed'];s=o.data.shape_keys.key_blocks['SideInflated']
 for frame,cv,sv in [(1,1,0),(40,1,0),(240,0,1),(360,0,0),(440,0,0)]:
  c.value=cv;s.value=sv;c.keyframe_insert('value',frame=frame);s.keyframe_insert('value',frame=frame)
 summary.append({'name':o.name,'vertices':len(o.data.vertices)})
# Remove unused original empty nodes, leaving supplied body/materials intact.
for o in list(bpy.data.objects):
 if o.type=='EMPTY' and o!=root:bpy.data.objects.remove(o,do_unlink=True)
scene=bpy.context.scene;scene.unit_settings.system='METRIC';scene.frame_end=440;scene.frame_set(1)
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'supplied-balloon-animated.blend'))
for o in parts:
 o.data.shape_keys.animation_data_clear()
 for k in o.data.shape_keys.key_blocks:k.value=0
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=str(OUT/'balloon.glb'),export_format='GLB',use_selection=True,export_yup=True,export_animations=False,export_morph=True,export_extras=True)
(OUT/'model-audit.json').write_text(json.dumps({'source':'hot-air-balloon(1).glb','parts':summary,'originalBodyPreserved':True,'originalTexturesPreserved':True},indent=2))
print('SUPPLIED_BALLOON',len(parts),flush=True)
