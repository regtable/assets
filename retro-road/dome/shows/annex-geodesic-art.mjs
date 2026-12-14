/* Yellow Annex, 1976: deterministic geometric screenprints, generated on demand. */
const palettes=[
 ['#23140d','#572421','#b34323','#e58b25','#f0c651','#ffe6a4','#69445a'],
 ['#261927','#562b47','#a34951','#dd6843','#e59d45','#f5d987','#654571'],
 ['#142b28','#254b41','#4e7860','#d09330','#ecc054','#f3dba1','#8b3b2b'],
 ['#201827','#332b50','#5c4e84','#a75271','#d7845c','#f8d797','#8c452e'],
 ['#2a1a12','#573720','#91612c','#cf8a38','#eebf60','#f8e0a6','#527369'],
 ['#201e2c','#344e60','#5f8884','#b74c36','#e99243','#f8dca1','#734360']
];
const forms=['geodesic orb','cutaway dome','double shell','prismatic lens','bent lattice','orbit cluster','infinity funnel','faceted ring'];
function seedOf(id){let h=2166136261;for(const c of String(id)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function random(seed){return()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};}
const unit=p=>{const n=Math.hypot(...p);return p.map(v=>v/n);};
const mid=(a,b)=>unit(a.map((x,i)=>x+b[i]));
const phi=(1+Math.sqrt(5))/2;
const verts=[[-1,phi,0],[1,phi,0],[-1,-phi,0],[1,-phi,0],[0,-1,phi],[0,1,phi],[0,-1,-phi],[0,1,-phi],[phi,0,-1],[phi,0,1],[-phi,0,-1],[-phi,0,1]].map(unit);
const faces=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
const base=faces.map(f=>f.map(i=>verts[i]));
const split=ff=>ff.flatMap(([a,b,c])=>{const d=mid(a,b),e=mid(b,c),f=mid(c,a);return [[a,d,f],[d,b,e],[e,c,f],[d,e,f]];});
const levels=[base,split(base),split(split(base))];
const f=n=>n.toFixed(1);
export function geodesicDirection(id){
 const r=random(seedOf(id)^0x76b1976),form=forms[Math.floor(r()*forms.length)],palette=palettes[Math.floor(r()*palettes.length)];
 return {form,palette:[...palette],aspectRatio:'3:2'};
}
export function geodesicPrompt(id){
 const {form,palette}=geodesicDirection(id);
 return 'Create an alternate print of this same abstract '+form+' for a 1970s psychedelic geodesic exhibition. Hand-pulled screenprint, triangular structural facets, hypnotic optical interference, period Space Age composition, paper grain and slight ink misregistration. Limit the ink to '+palette.join(', ')+'. Landscape 3:2. No people, faces, characters, mirrors, lettering, typography, logos or photorealism.';
}
export function geodesicSvg(id,{width=552,height=368,overlay=''}={}){
 const {palette:p,form}=geodesicDirection(id),r=random(seedOf(id)^0x4bcae019),type=forms.indexOf(form);
 const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const stroke=(points,color,width,fill='none')=>`<path d="M${points.map(([x,y])=>f(x)+' '+f(y)).join('L')}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"/>`;
 let s=rect(0,0,552,368,p[0])+rect(13,13,526,342,p[1])+'<g clip-path="url(#paper)">';
 const style=Math.floor(r()*4),tilt=r()*2-1;
 for(let k=13;k>=0;k--){
  if(style===0)s+=`<ellipse cx="${f(268+8*k*tilt)}" cy="170" rx="${50+29*k}" ry="${26+16*k}" fill="${p[1+k%4]}" transform="rotate(${f(tilt*25)} 276 184)"/>`;
  else if(style===1){const x=k*45-80,c=p[1+k%4];s+=stroke([[x,-5],[x+169,171],[x+22,378]],c,21);}
  else if(style===2){const x=k*43;s+=stroke([[x-180,-9],[x-39,184],[x-180,379]],p[1+k%4],17);s+=stroke([[734-x,-9],[593-x,184],[734-x,379]],p[1+k%4],17);}
  else{const w=28+25*k,h=17+17*k;s+=stroke([[276-w,184],[276,184-h],[276+w,184],[276,184+h],[276-w,184]],p[1+k%4],k%2?8:13);}
 }
 s+=`<rect x="13" y="13" width="526" height="342" fill="${p[0]}" opacity=".26"/>`;
 const spin=r()*6.28,pitch=.23+r()*1.1,roll=(r()-.5)*1.2;
 function shell(cx,cy,size,variant=0){
  const ca=Math.cos(spin+variant*.32),sa=Math.sin(spin+variant*.32),cb=Math.cos(pitch),sb=Math.sin(pitch),cc=Math.cos(roll),sc=Math.sin(roll);
  const lattice=levels[1+(type===4||type===7?1:0)],back=[],front=[];
  for(const face of lattice){
   const center=face.map(q=>q[1]).reduce((a,b)=>a+b)/3;
   if(type===1&&center<-.08||type===7&&Math.abs(center)>.46||type===6&&center<-.62)continue;
   const xyz=face.map(([x,y,z])=>{
    const ax=x*ca-z*sa,az=x*sa+z*ca,by=y*cb-az*sb,bz=y*sb+az*cb;
    let xx=ax*cc-by*sc,yy=ax*sc+by*cc;
    if(type===3)yy*=.62;
    if(type===4)xx+=yy*yy*.50-.2;
    if(type===6){const q=.61+(.5+center*.5)**2*.9;xx*=q;yy*=1.20;}
    const depth=1/(1.17-bz*.22);
    return [cx+xx*size*depth,cy-yy*size*depth,bz];
   });
   const [u,v,w]=xyz,area=(v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0]);
   (area<0?front:back).push([xyz,(u[2]+v[2]+w[2])/3,r()]);
  }
  let result='';
  for(const [vs,,] of back.sort((a,b)=>a[1]-b[1]))if(type===1||type===4||type===6||type===7)result+=stroke([...vs,vs[0]],p[4],.62);
  for(const [vs,d,noise] of front.sort((a,b)=>a[1]-b[1])){
   const band=Math.max(1,Math.min(5,Math.floor(2.3+2.5*d+1.6*Math.sin(vs[0][0]*.027+vs[0][1]*.018)+noise)));
   result+=stroke([...vs,vs[0]],variant?p[4]:p[0],variant?.9:1.3,variant?'none':p[band]);
  }
  return result;
 }
 const x=276+(r()-.5)*38,y=(overlay?164:183)+(r()-.5)*22,sz=110+r()*20;
 for(let j=0;j<5;j++)s+=`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(139+j*10)}" ry="${f(51+j*8)}" fill="none" stroke="${p[j%2?2:4]}" stroke-width="${j%2?2:3}" transform="rotate(${f(tilt*60+17+j*6)} ${f(x)} ${f(y)})"/>`;
 if(type===2){s+=shell(x-68,y+18,85,1)+shell(x+56,y-11,115);}
 else if(type===5){s+=shell(x-114,y+40,54,1)+shell(x+122,y-56,60,1)+shell(x,y,sz*.85);}
 else s+=shell(x,y,sz);
 s+='<g opacity=".28">';
 for(let i=0;i<600;i++){const xx=15+Math.floor(r()*521),yy=15+Math.floor(r()*337);s+=rect(xx,yy,1+Math.floor(r()*3),r()<.8?1:2,r()<.52?p[0]:p[5]);}
 s+='</g></g>';
 if(overlay){
  const label=overlay.replace(/[^A-Z0-9 &·-]/g,'').replaceAll('&','&amp;');
  s+=rect(31,285,490,49,p[0])+`<text x="276" y="317" text-anchor="middle" fill="${p[5]}" font-family="Georgia,serif" font-weight="bold" font-size="23" letter-spacing="4">${label}</text>`;
 }
 s+=`<rect x="12" y="12" width="528" height="344" fill="none" stroke="${p[5]}" stroke-width="2"/><rect x="21" y="21" width="510" height="326" fill="none" stroke="${p[5]}" opacity=".62"/>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 552 368"><defs><clipPath id="paper"><rect x="23" y="23" width="506" height="322"/></clipPath></defs>${s}</svg>`;
}
export function geodesicImage(id,opts){return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(geodesicSvg(id,opts));}
