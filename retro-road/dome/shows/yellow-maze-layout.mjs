export const N=9,CELL=1.8,OUT=N*CELL/2,TOP=4.871543,THICK=.115;
const edges=[[0,-1,1,4],[1,0,2,8],[0,1,4,1],[-1,0,8,2]];
function random(seed){let s=(seed|0)||0x1976;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return (s>>>0)/4294967296;};}
export function makeLayout(seed=0x1978){
 const rng=random(seed), count=N*N,start=(count-1)/2,links=new Uint8Array(count),seen=new Uint8Array(count);
 const nearby=i=>edges.map(([dx,dz,b,r])=>[i%N+dx,Math.floor(i/N)+dz,b,r]).filter(([x,z])=>x>=0&&z>=0&&x<N&&z<N).map(([x,z,b,r])=>[z*N+x,b,r]);
 const stack=[start];seen[start]=1;
 while(stack.length){const a=stack.at(-1),avail=nearby(a).filter(([i])=>!seen[i]);if(!avail.length){stack.pop();continue;}const [i,b,r]=avail[Math.floor(rng()*avail.length)];links[a]|=b;links[i]|=r;seen[i]=1;stack.push(i);}
 const extra=[];
 for(let a=0;a<count;a++)for(const [i,b,r] of nearby(a))if(i>a&&!(links[a]&b))extra.push([a,i,b,r]);
 for(let i=0;i<7;i++){const [a,b,m,n]=extra.splice(Math.floor(rng()*extra.length),1)[0];links[a]|=m;links[b]|=n;}
 const neighbors=i=>nearby(i).filter(([,bit])=>links[i]&bit).map(([to])=>to);
 function distances(from){const d=new Int16Array(count);d.fill(-1);d[from]=0;const q=[from];for(let k=0;k<q.length;k++)for(const to of neighbors(q[k]))if(d[to]<0){d[to]=d[q[k]]+1;q.push(to);}return d;}
 const distancesFromStart=distances(start),finish=distancesFromStart.reduce((best,d,i)=>d>distancesFromStart[best]?i:best,start);
 const walls=[];
 for(let i=0;i<count;i++){
  const x=i%N,z=Math.floor(i/N),wx=x*CELL-OUT,wz=z*CELL-OUT;
  // Use unique physical segments. North and west cover each internal seam.
  if(!(links[i]&1))walls.push({x0:wx,z0:wz,x1:wx+CELL,z1:wz,side:0,cell:i});
  if(!(links[i]&8))walls.push({x0:wx,z0:wz,x1:wx,z1:wz+CELL,side:3,cell:i});
  if(x===N-1)walls.push({x0:wx+CELL,z0:wz,x1:wx+CELL,z1:wz+CELL,side:1,cell:i});
  if(z===N-1)walls.push({x0:wx,z0:wz+CELL,x1:wx+CELL,z1:wz+CELL,side:2,cell:i});
 }
 return {rng,start,finish,walls,links,neighbors,distance:distances(finish)};
}
export function center(i){return [(i%N+.5)*CELL-OUT,(Math.floor(i/N)+.5)*CELL-OUT];}
export function cellAt(x,z){return Math.max(0,Math.min(N-1,Math.floor((x+OUT)/CELL)))+N*Math.max(0,Math.min(N-1,Math.floor((z+OUT)/CELL)));}
export function isBlocked(layout,x,z,r=.35){
 if(!Number.isFinite(x)||!Number.isFinite(z)||Math.max(Math.abs(x),Math.abs(z))>=OUT)return true;
 const half=THICK/2,rr=r*r;
 for(const w of layout.walls){
  const dx=Math.max(Math.min(w.x0,w.x1)-half-x, x-Math.max(w.x0,w.x1)-half,0);
  const dz=Math.max(Math.min(w.z0,w.z1)-half-z, z-Math.max(w.z0,w.z1)-half,0);
  if(dx*dx+dz*dz<rr)return true;
 }
 return false;
}
export function slide(layout,x,z,dx,dz,r=.35){
 const n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.075));
 for(let i=0;i<n;i++){
  const xx=x+dx/n,zz=z+dz/n;
  if(!isBlocked(layout,xx,zz,r)){x=xx;z=zz;continue;}
  if(!isBlocked(layout,xx,z,r))x=xx;
  if(!isBlocked(layout,x,zz,r))z=zz;
 }
 return [x,z];
}
