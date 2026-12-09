// Run from the repository: node dots/tests/woodland-movement.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const data=JSON.parse(readFileSync(new URL('../interior-one-collisions.json',import.meta.url),'utf8'));
const source=readFileSync(new URL('../dome-runtime.mjs',import.meta.url),'utf8');
const factory=Function('fetch',source.replace(/^import .*$/m,'').replace(/\bexport /g,'').replaceAll('import.meta.url',JSON.stringify(import.meta.url))+'\nreturn createDomeInterior;')(
 async()=>({ok:true,json:async()=>data}));
class Vector {
 constructor(x=0,y=0,z=0){Object.assign(this,{x,y,z});}
 copy(v){Object.assign(this,{x:v.x,y:v.y,z:v.z});return this;}
 clone(){return new Vector(this.x,this.y,this.z);}
 sub(v){this.x-=v.x;this.y-=v.y;this.z-=v.z;return this;}
 distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z);}
 lerpVectors(a,b,t){Object.assign(this,{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,z:a.z+(b.z-a.z)*t});return this;}
}
const origin=new Vector(-20,12.02,-65),at=(x,y,z)=>new Vector(x+origin.x,y+origin.y,z+origin.z);
let selected=true;
const woodland=factory({THREE:{Vector3:Vector},group:{position:origin,add(){}},GLTFLoader:class {
 async loadAsync(){return {scene:{removeFromParent(){}}};}
},release(){},getDefinition:()=>({id:'woodland'}),isSelected:()=>selected});
await woodland.prepare();
woodland.update(at(0,2.04,5));
assert(woodland.active,'loaded woodland is active');
const radius=.32;
const move=(current,next)=>{
 woodland.slideMovement(next,current,radius);
 return woodland.checkCollision(next,current,radius)?current:next;
};
const groups=[];
for(const rail of data.rails){
 const prev=groups.at(-1)?.at(-1);
 if(!prev||Math.hypot(prev.b[0]-rail.a[0],prev.b[1]-rail.a[1])>1e-6)groups.push([]);
 groups.at(-1).push(rail);
}
function inside(g,v){
 let hit=false;
 const x=v.x-origin.x,z=v.z-origin.z;
 for(const {a,b} of g)if((a[1]>z)!==(b[1]>z)&&x-a[0]<(z-a[1])*(b[0]-a[0])/(b[1]-a[1]))hit=!hit;
 return hit;
}
function clearance(v){
 return [[-.001,0],[.001,0],[0,-.001],[0,.001]].every(([x,z])=>
  !woodland.checkCollision(new Vector(v.x+x,v.y,v.z+z),v,radius));
}
function escape(start,heading,stride,free,label){
 let c=start,freed=false;
 for(let j=0;j<65;j++){
  const m=move(c,new Vector(c.x+stride*Math.cos(heading),c.y,c.z+stride*Math.sin(heading)));
  assert(c.distanceTo(m)<=stride+1e-9,label+': no recovery teleport');
  c=m;
  if(free(c)){freed=true;break;}
 }
 assert(freed,label+': escapes under uninterrupted input');
}
for(const [x,z] of [[-5.52,-2.64],[3.72,1.92]])for(let k=0;k<4;k++)escape(at(x,2.04,z),k*Math.PI/2,.045,clearance,'overlap '+x+'/'+z+' heading '+k);
let rockCases=0,railCases=0;
for(const i of [13,28,30,32,36,44,57,61]){
 const g=groups[i],x=g.reduce((s,r)=>s+r.a[0],0)/g.length,z=g.reduce((s,r)=>s+r.a[1],0)/g.length;
 for(let k=0;k<12;k++){escape(at(x,2.04,z),k*Math.PI/6,.045,v=>!inside(g,v)&&clearance(v),'solid '+i+' heading '+k);rockCases++;}
}
for(const [i,j,y] of [[12,0,6.871543],[12,7,6.871543],[4,10,6.871543],[6,4,6.871543],[2,2,6.871543],[0,0,2.25],[0,10,3.25],[1,17,4.9]]){
 const r=groups[i][j],x=(r.a[0]+r.b[0])/2,z=(r.a[1]+r.b[1])/2;
 for(let k=0;k<12;k++){escape(at(x,y,z),k*Math.PI/6,.04,clearance,'rail '+i+'/'+j+' heading '+k);railCases++;}
}
for(const sign of [-1,1]){
 let c=at(0,2.04,sign*9.7);const z=c.z;
 for(let i=0;i<20;i++)c=move(c,new Vector(c.x,c.y,c.z-sign*.045));
 assert(Math.abs(Math.abs(c.z-z)-.90)<1e-8,'door passage is clear');
}
for(const [id,a,t,min] of [
 ['upper-ring',at(4.1,6.871543,0),at(2.8,6.871543,0),3.84],
 ['oak',at(1.4,2.04,0),at(.2,2.04,0),1.19],
 ['stair-rail',at(8.45,3,0),at(7.1,3,0),7.29],
]){
 assert(woodland.checkCollision(t.clone(),a,radius),id+' blocks direct crossing');
 assert(move(a,t.clone()).x-origin.x>=min,id+' remains solid after sliding');
}
let c=at(8.45,2.04,0),treads=0;
for(const t of data.surfaces.filter(s=>s.name.startsWith('Sweeping stair tread'))){
 const v=t.polygon,x=v.reduce((s,a)=>s+a[0],0)/v.length,z=v.reduce((s,a)=>s+a[1],0)/v.length;
 const target=at(x,t.y+2,z);c=move(c,target.clone());
 assert(c.distanceTo(target)<.001,t.name+' centre is reachable');
 treads++;
}
let u=at(3.9,6.871543,0);
for(let i=0;i<60;i++){
 const a=Math.atan2(u.z-origin.z,u.x-origin.x);
 u=move(u,new Vector(u.x-Math.sin(a)*.045,u.y,u.z+Math.cos(a)*.045));
}
assert(u.z-origin.z>2.4,'upper railing permits tangential walking');
selected=false;
assert(!woodland.checkCollision(at(.2,2.04,0),at(1.4,2.04,0),radius),'woodland is not a ghost collider in another show');
assert.equal(woodland.surface(at(0,2.04,5),origin.y+.04),null);
woodland.dispose();
console.log(JSON.stringify({overlappingFootprintEscapes:8,rockTreeBenchEscapeCases:rockCases,railEscapeCases:railCases,treadCentres:treads,doorways:2,solidCrossings:3,unselectedIsolation:true}));
