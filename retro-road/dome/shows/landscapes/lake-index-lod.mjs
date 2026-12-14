// Optional index-only simplification of the published lake's shared foliage.
// Original vertex attributes, materials, transforms, GLB and collisions stay intact.
export async function loadLakeIndexLOD(signal) {
 if (typeof DecompressionStream!=='function')return null;
 try {
  const response=await fetch(new URL('./mountain-lake-indices.bin',import.meta.url),{signal});
  if(!response.ok||!response.body)return null;
  const buffer=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const view=new DataView(buffer);
  if(buffer.byteLength%4||view.getUint32(0,false)!==0x444d4c31)return null;
  const data=new Uint32Array(buffer);
  const rows=new Map();
  for(let i=1;i<data.length;){
   const [vertices,original,fingerprint,count]=data.subarray(i,i+4);i+=4;
   if(!count||count%3||count>=original||i+count>data.length)return null;
   const indices=data.subarray(i,i+count);
   if(indices.some(n=>n>=vertices))return null;
   rows.set(vertices+':'+original,{fingerprint,indices});i+=count;
  }
  return rows;
 }catch{return null;}
}
export function applyLakeIndexLOD(THREE,root,rows) {
 if(!rows)return 0;
 const touched=new Set();
 root.traverse(node=>{
  const g=node.geometry,index=g?.index,vertices=g?.attributes.position?.count;
  if(!node.isMesh||!index||index.isInterleavedBufferAttribute||g.groups.length||touched.has(g))return;
  touched.add(g);
  const match=rows.get(vertices+':'+index.count);
  if(!match)return;
  let h=2166136261;for(const v of index.array)h=Math.imul(h^v,16777619);
  if((h>>>0)!==match.fingerprint)return;
  const Typed=vertices<=65536?Uint16Array:Uint32Array;
  g.setIndex(new THREE.BufferAttribute(new Typed(match.indices),1));
 });
 return touched.size;
}
