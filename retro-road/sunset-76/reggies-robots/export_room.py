import bpy,json
from pathlib import Path
from mathutils import Vector
BASE=Path(bpy.data.filepath).parent
OUT=BASE/'exports';OUT.mkdir(exist_ok=True)
manifest={'coordinateSystem':'world-space Three.js Y-up','modules':[]}
for col in bpy.data.collections:
 if not col.name.startswith('EXPORT | '):continue
 name=col.name.split(' | ',1)[1].replace(' ','-');objects=list(col.all_objects)
 bpy.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 bpy.context.view_layer.objects.active=next(o for o in objects if o.type=='MESH')
 bpy.ops.export_scene.gltf(filepath=str(OUT/(name+'.glb')),export_format='GLB',use_selection=True,export_extras=True,export_yup=True,export_apply=True,export_animations=True)
 colliders=[];interactions=[]
 for o in objects:
  if o.get('collision') and o.type=='MESH':
   corners=[o.matrix_world@Vector(v) for v in o.bound_box]
   colliders.append({'name':o.name,'min':[min(v.x for v in corners),min(v.z for v in corners),min(-v.y for v in corners)],'max':[max(v.x for v in corners),max(v.z for v in corners),max(-v.y for v in corners)]})
  if o.get('interaction') or o.get('interactionId'):interactions.append({'name':o.name,'properties':{k:o[k] for k in o.keys()}})
 manifest['modules'].append({'file':name+'.glb','colliders':colliders,'interactions':interactions})
(OUT/'reggies-robots.json').write_text(json.dumps(manifest,indent=2))
print('Exported',len(manifest['modules']),'modules; reference shell excluded.')
