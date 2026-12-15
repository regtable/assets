const art={};
const cuts=[[226,593,157,146],[738,596,169,145],[26,588,188,149],[568,594,163,147],[918,594,192,142],[400,601,146,137],[1122,596,174,142],[1309,585,206,161],[27,743,166,130],[215,747,197,127],[427,739,144,136],[576,749,188,120],[774,746,178,125],[957,739,204,140],[1154,744,166,125],[1329,744,178,117],[35,878,161,121],[212,880,168,124],[388,875,172,116],[572,876,184,126],[772,877,164,116],[940,879,191,117],[1154,873,164,131],[1334,878,160,120],[20,86,337,274],[358,135,278,229],[1207,112,310,247]];
function prepare(img){
 return cuts.map(([x,y,w,h])=>{
  const a=document.createElement('canvas');a.width=w;a.height=h;
  const ctx=a.getContext('2d');ctx.drawImage(img,-x,-y);
  const pic=ctx.getImageData(0,0,w,h),data=pic.data;
  for(let j=0;j<data.length;j+=4)if(Math.min(data[j],data[j+1],data[j+2])>231)data[j+3]=0;
  ctx.putImageData(pic,0,0);return a
 })
}
if(typeof Image!=='undefined')for(const key of ['title','sprites']){
 const img=new Image();img.crossOrigin='anonymous';img.onload=()=>{art[key]=key==='sprites'?prepare(img):img};
 img.src=new URL('./loaf-'+key+'.png',import.meta.url).href
}
// LOAF • self-contained 512 x 384 cartridge. Time in seconds.
export const cartridgeInfo={name:'LOAF',width:512,height:384,controls:'Arrows, WASD or swipe. Space to start or pause.'};
const keys=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','KeyD','KeyS','KeyA','KeyW'];
const dx=[1,0,-1,0],dy=[0,1,0,-1],W=20,H=12;
const cream='#fff1c2',gold='#ffbd3b',red='#ff5141',ink='#2b1512',mint='#80edaf';
export function createCartridge({canvas=document.createElement('canvas'),seed=Date.now()}={}){
 canvas.width=512;canvas.height=384;
 const c=canvas.getContext('2d',{alpha:false});
 let rng=seed>>>0,phase='attract',dir,queue,body,food,order,score,best=0,served,timer,age=0,flash=0,anchor,held=new Set();
 const rand=n=>Math.floor(n*((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296));
 const same=(a,b)=>a.x===b.x&&a.y===b.y;
 function restock(){
  let free=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(!body.some(b=>same(b,{x,y})))free.push({x,y});
  if(!free.length){phase='won';food=[];return}
  food=[...new Set(order)].slice(0,free.length).map(type=>({...free.splice(rand(free.length),1)[0],type}));
 }
 function reset(){
  dir=0;queue=[];body=Array.from({length:5},(_,i)=>({x:7-i,y:6}));score=served=timer=flash=0;
  order=[0,1,2];restock();food=[{x:12,y:6,type:0},{x:16,y:2,type:1},{x:8,y:9,type:2}];anchor=null;
 }
 reset();
 function start(){if(phase==='play')return;if(phase!=='paused')reset();phase='play';anchor=null;draw()}
 function turn(d){if(phase!=='play')start();let last=queue.at(-1)??dir;if(queue.length<2&&last%2!==d%2)queue.push(d)}
 function useKey(code,down){
  let d=keys.indexOf(code);
  if(d<0&&!['Space','Enter','KeyP','Escape'].includes(code))return false;
  if(!down){held.delete(code);return true}
  if(held.has(code))return true;held.add(code);
  if(d>=0)turn(d%4);else if(phase==='play'){phase='paused';draw()}else if(code!=='Escape')start();
  return true
 }
 function pointer(u,v){
  if(u==null||v==null||phase!=='play'){anchor=null;return}
  if(anchor){let x=(u-anchor[0])*512,y=(v-anchor[1])*384;if(Math.max(Math.abs(x),Math.abs(y))<17)return;
   turn(Math.abs(x)>Math.abs(y)?x>0?0:2:y>0?1:3)}
  anchor=[u,v]
 }
 function clearInput(){anchor=null;held.clear();queue=[];if(phase==='play'){phase='paused';draw()}}
 function step(){
  dir=queue.shift()??dir;let h={x:body[0].x+dx[dir],y:body[0].y+dy[dir]},hit=food.find(f=>same(f,h));
  if(h.x<0||h.y<0||h.x>=W||h.y>=H||body.slice(0,-1).some(b=>same(b,h))){phase='over';return}
  body.unshift(h);
  if(!hit){body.pop();return}
  score+=10;order.splice(order.indexOf(hit.type),1);
  if(!order.length){served++;score+=100;flash=1;let a=Array.from({length:art.sprites?24:5},(_,i)=>i);order=Array.from({length:3},()=>a.splice(rand(a.length),1)[0])}
  best=Math.max(best,score);food=food.filter(f=>f!==hit);if(!food.length)restock()
 }
 function box(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
 function dot(x,y,r,col){box(x-r,y-r,2*r,2*r,col,r)}
 function text(s,x,y,size,col,face='monospace'){c.fillStyle=col;c.font='900 '+size+'px '+face;c.textAlign='center';c.fillText(s,x,y)}
 function ingredient(x,y,i){
  if(art.sprites){let a=art.sprites[i],f=24/Math.max(a.width,a.height);c.drawImage(a,x-a.width*f/2,y-a.height*f/2,a.width*f,a.height*f);return}
  c.save();c.translate(x,y);dot(0,2,11,'#102026');
  if(i===0){dot(0,0,10,red);dot(0,0,7,'#bc2339');for(let a=0;a<6;a++)dot(Math.cos(a*1.047)*5,Math.sin(a*1.047)*5,1.3,'#ffcb75');dot(0,0,2,cream)}
  if(i===1){box(-10,-7,20,16,gold,2);box(-10,-8,20,5,'#fff278',2);for(let [a,b] of [[-6,3],[1,-4],[6,5]])dot(a,b,2.3,'#da7518')}
  if(i===2){for(let a=0;a<6;a++)dot(5*Math.cos(a*1.047),5*Math.sin(a*1.047),6,a%2?'#65ce57':'#a8ed52');box(-1,-5,2,15,'#287c48');box(-5,-2,10,2,'#287c48')}
  if(i===3){dot(0,0,10,'#c78ef8');dot(0,0,8,cream);dot(0,0,6,'#b052c6');dot(0,0,4,cream);dot(0,0,2,'#bd72df')}
  if(i===4){box(-10,-7,20,14,'#ff8791',6);box(-8,-5,16,10,'#df3f56',5);dot(-4,-1,2,cream);dot(3,2,1.5,cream)}
  c.restore()
 }
 function loaf(points,d){
  if(art.sprites){
   for(let i=points.length-1;i>=0;i--){
    const [x,y]=points[i],angle=i?Math.atan2(points[i-1][1]-y,points[i-1][0]-x):d*Math.PI/2;
    c.save();c.translate(x,y);c.rotate(angle);c.scale(-1,Math.cos(angle)<-.5?-1:1);
    c.drawImage(art.sprites[i===0?24:i===points.length-1?26:25],-14,-11.5,28,23);c.restore()
   }return
  }
  c.lineCap=c.lineJoin='round';
  for(let [w,col,off] of [[25,ink,2],[22,'#ac4817',0],[18,'#f59426',-1],[11,'#ffca58',-3]]){
   c.beginPath();points.forEach(([x,y])=>c.lineTo(x,y+off));c.lineWidth=w;c.strokeStyle=col;c.stroke()
  }
  points.forEach(([x,y],i)=>{if(!i)return;c.save();c.translate(x,y);c.rotate((points[i-1][0]===x?Math.PI/2:0)+.48);box(-3,-8,7,15,'#c05d1f',4);box(-3,-8,4,13,cream,3);c.restore()});
  let [x,y]=points[0];c.save();c.translate(x,y);c.rotate(d*Math.PI/2);for(let a of [-5,5]){dot(2,a,4.3,'white');dot(3,a,2.5,ink)}c.restore()
 }
 function draw(){
  if(phase==='attract'&&art.title){
   box(0,0,512,384,'#381b15');c.drawImage(art.title,0,48,512,288);
   text('COPPER CORNER    •    ARCADE',256,31,16,gold);
   text('SWIPE OR USE ARROWS   /   3 FILLINGS = +100',256,365,15,cream);return
  }
  box(0,0,512,384,ink);box(12,45,488,296,'#fc7551',9);box(15,48,482,290,'#4c2c21',6);
  for(let j=0;j<H;j++)for(let i=j%2;i<W;i+=2)box(16+24*i,49+24*j,24,24,'#563327');
  text('LOAF',51,32,29,gold,'Arial Black, sans-serif');text('SCORE '+String(score).padStart(5,'0'),187,29,17,cream);
  text('ORDER',363,29,16,mint);order.forEach((n,i)=>ingredient(412+i*29,22,n));
  if(phase==='play'||phase==='paused'){
   food.forEach(f=>ingredient(28+f.x*24,61+f.y*24+Math.sin(age*5+f.type)*1.5,f.type));
   loaf(body.map(b=>[28+24*b.x,61+24*b.y]),dir)
  }
  if(phase!=='play'){
   if(phase==='paused')box(15,48,482,290,'#151022dd',6);
   let title=phase==='attract'?'LOAF':phase==='paused'?'PAUSED':phase==='won'?'SOLD OUT!':'TOAST!';
   text('★   COPPER CORNER DELI   ★',256,81,16,mint);
   c.save();c.translate(256,164);c.rotate(-.055);
   for(let [y,col] of [[9,ink],[6,red],[0,gold]])text(title,0,y,title.length>6?62:80,col,'Arial Black, sans-serif');c.restore();
   if(phase==='attract'){
    loaf([[300,208],[276,208],[252,208],[228,208],[204,208],[180,208]],0);
    [0,1,2].forEach((n,i)=>ingredient(333+i*29,207+Math.sin(age*4+i)*3));
    text('EAT ALL THREE FOR +100',256,251,17,cream)
   }else text('SCORE '+score+'   /   SERVED '+served,256,225,20,cream);
   box(124,271,264,43,age%1.6<1.25?red:'#e64335',9);text(phase==='paused'?'TAP TO RESUME':phase==='attract'?'TAP TO START':'TAP TO RETRY',256,300,21,cream)
  }
  text(flash>0?'SANDWICH SERVED!  +100':'SERVED '+served+'     BEST '+best,256,369,18,flash>0?gold:mint);
  for(let y=0;y<384;y+=3)box(0,y,512,1,'#18071b13')
 }
 function update(dt){if(phase!=='play'&&phase!=='attract')return;dt=Math.max(0,Math.min(.25,dt));age+=dt;flash=Math.max(0,flash-dt);
  if(phase==='play'){timer+=dt;const interval=Math.max(.088,.204-served*.012);while(timer>=interval&&phase==='play'){timer-=interval;step()}}
  draw()
 }
 function snapshot(){return {phase,score,best,served,length:body.length,ship:{x:28+24*body[0].x,y:61+24*body[0].y},food:food.map(f=>({...f})),order:[...order]}}
 draw();return {canvas,start,draw,update,useKey,pointer,clearInput,snapshot}
}

