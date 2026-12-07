import test from 'node:test';
import assert from 'node:assert/strict';
import {N,CELL,OUT,makeLayout,center,cellAt,isBlocked,slide} from '../shows/yellow-maze-layout.mjs';

test('100 seeded layouts have 81 connected cells, seven loops, and a reachable destination',()=>{
 const signatures=new Set();
 for(let seed=1;seed<=100;seed++){
  const m=makeLayout(seed*9137);
  assert.equal(m.start,40);
  assert.equal(m.distance.length,N*N);assert(m.distance.every(d=>d>=0));
  assert.equal(m.distance[m.finish],0);assert(m.distance[m.start]>=8);
  assert.equal(Array.from({length:N*N},(_,i)=>m.neighbors(i).length).reduce((a,b)=>a+b,0)/2,N*N-1+7);
  for(let i=0;i<N*N;i++){
   const [x,z]=center(i);assert.equal(cellAt(x,z),i);assert(!isBlocked(m,x,z,.52));
   for(const j of m.neighbors(i)){
    assert(m.neighbors(j).includes(i));
    const [a,b]=center(j),end=slide(m,x,z,a-x,b-z,.52);
    assert(Math.hypot(end[0]-a,end[1]-b)<1e-7);
   }
  }
  signatures.add([...m.links].join(','));
 }
 assert.equal(signatures.size,100);
});
test('walls and perimeter block swept large moves without erasing tangential motion',()=>{
 const layout=makeLayout();
 assert(isBlocked(layout,OUT+.1,0,.35));
 for(const w of layout.walls){
  const mx=(w.x0+w.x1)/2,mz=(w.z0+w.z1)/2;
  const [nx,nz]=[[0,1],[-1,0],[0,-1],[1,0]][w.side];
  const x=mx+nx*.8,z=mz+nz*.8;
  const p=slide(layout,x,z,-nx*2.2,-nz*2.2,.35);
  assert((p[0]-mx)*nx+(p[1]-mz)*nz>=.35);
  const q=slide(layout,x,z,-nx*.8+nz*.2,-nz*.8-nx*.2,.35);
  assert(Math.abs((q[0]-x)*nz-(q[1]-z)*nx)>.1);
 }
});
