import bpy,json,bmesh
from pathlib import Path
from mathutils import Vector
BASE=Path(__file__).resolve().parent
OUT=BASE/'edited-room-release';OUT.mkdir(exist_ok=True);(OUT/'rooms').mkdir(exist_ok=True)
bpy.ops.wm.open_mainfile(filepath=str(BASE/'sunset76-upstairs-with-references.blend'))
data=json.loads((BASE/'rooms.json').read_text())
report=[];bad=[]
bpy.context.view_layer.update()
for entry in data['rooms']:
    col=next(c for c in bpy.data.collections if c.get('roomId')==entry['id'] and c.name.startswith('EXPORT'))
    objects=[o for o in col.all_objects if not o.get('referenceOnly') and o.get('exportable',True)]
    assert all(not any(c.name.startswith(('REFERENCE','CONTEXT','PREVIEW')) for c in o.users_collection) for o in objects)
    colliders=[];meshes=[]
    for o in objects:
        if o.type!='MESH':continue
        meshes.append(o)
        bm=bmesh.new();bm.from_mesh(o.data)
        if any(not e.is_manifold for e in bm.edges):bad.append(o.name)
        bm.free()
        if o.get('hotelCollision'):
            corners=[o.matrix_world@Vector(v) for v in o.bound_box]
            colliders.append({'name':o.name,'min':[min(v.x for v in corners),min(v.z for v in corners),min(-v.y for v in corners)],'max':[max(v.x for v in corners),max(v.z for v in corners),max(-v.y for v in corners)]})
    assert colliders,entry['id']
    entry['colliders']=colliders
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.hide_set(False);o.select_set(True)
    bpy.context.view_layer.objects.active=meshes[0]
    bpy.ops.export_scene.gltf(filepath=str(OUT/entry['glb']),export_format='GLB',use_selection=True,export_extras=True,export_yup=True,export_apply=True)
    (OUT/'rooms'/f"room-{entry['id']:02}.json").write_text(json.dumps(entry,indent=2))
    compact=json.dumps(entry,separators=(',',':'))
    factory="import {createHotelRoom} from '../room-runtime.mjs';\nconst fallback = "+compact+";\nexport function createRoom(options={}) {return createHotelRoom({...options,config:options.config||fallback,glbUrl:new URL('./room-%02d.glb',import.meta.url).href});}\nexport default createRoom;\n"%entry['id']
    (OUT/'rooms'/f"room-{entry['id']:02}.mjs").write_text(factory)
    report.append({'id':entry['id'],'meshCount':len(meshes),'colliders':len(colliders),'exportedNames':[o.name for o in meshes]})
(OUT/'rooms.json').write_text(json.dumps(data,indent=2))
(OUT/'export-audit.json').write_text(json.dumps({'source':str(BASE/'sunset76-upstairs-with-references.blend'),'rooms':report,'nonManifoldMeshes':bad,'referenceGeometryExported':False},indent=2))
assert not bad,bad
print('EDITED ROOMS EXPORTED',[(r['id'],r['meshCount'],r['colliders']) for r in report])
