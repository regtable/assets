// Rebuild the optional browser index sidecar without changing the authored GLB.
// From repo root: npm install --no-save meshoptimizer@0.25.0
//                node dots/tools/build-lake-index-lod.mjs
import {readFileSync,writeFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {MeshoptSimplifier}=require(process.env.MESHOPTIMIZER_MODULE||'meshoptimizer');
const base=new URL('../shows/landscapes/',import.meta.url);
const file=readFileSync(new URL('mountain-lake.glb',base)),size=file.readUInt32LE(12);
const gltf=JSON.parse(file.subarray(20,20+size));
function read(i){
 const a=gltf.accessors[i],b=gltf.bufferViews[a.bufferView];
 const types={5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
 const Type=types[a.componentType],count={VEC3:3,VEC2:2,SCALAR:1}[a.type];
 if(!Type||!count||(b.byteStride&&b.byteStride!==Type.BYTES_PER_ELEMENT*count))throw Error('Unexpected accessor layout');
 return new Type(file.buffer,file.byteOffset+28+size+(b.byteOffset??0)+(a.byteOffset??0),a.count*count);
}
function hash(values){let h=2166136261;for(const v of values)h=Math.imul(h^v,16777619);return h>>>0;}
await MeshoptSimplifier.ready;
const rows=[];
for(const mesh of gltf.meshes.filter(m=>/bq_(Tree_(Picea-abies|Abies-concolor)|Grass_Bromus-erectus)/.test(m.name))){
 for(const p of mesh.primitives){
  const src=read(p.indices),positions=read(p.attributes.POSITION),norm=read(p.attributes.NORMAL),uv=read(p.attributes.TEXCOORD_0);
  const count=positions.length/3,attributes=new Float32Array(count*5);
  for(let a=0;a<count;a++){attributes.set(norm.subarray(a*3,a*3+3),a*5);attributes.set(uv.subarray(a*2,a*2+2),a*5+3);}
  const [reduced,error]=MeshoptSimplifier.simplifyWithAttributes(Uint32Array.from(src),positions,3,attributes,5,[.4,.4,.4,.7,.7],null,Math.floor(src.length*.18/3)*3,.03,[]);
  const out=new Uint32Array(4+reduced.length);
  out.set([count,src.length,hash(src),reduced.length]);out.set(reduced,4);rows.push(Buffer.from(out.buffer));
  console.log(mesh.name,src.length/3,'→',reduced.length/3,'triangles, error',error.toFixed(5));
 }
}
if(rows.length!==6)throw Error('Expected six foliage primitives');
const bytes=gzipSync(Buffer.concat([Buffer.from('DML1'),...rows]),{level:9});
writeFileSync(new URL('mountain-lake-indices.bin',base),bytes);
console.log(bytes.length,'bytes');
