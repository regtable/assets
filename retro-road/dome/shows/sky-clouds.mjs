// Procedural clouds: a single small tile and two texture reads per pixel.
export function createSkyClouds(THREE,doc,eye,radius){
 const c=doc.createElement('canvas');c.width=256;c.height=128;
 const ctx=c.getContext('2d'),im=ctx.createImageData(256,128);
 const smooth=t=>t*t*(3-2*t);
 function layer(x,y,w,h,seed){
  const hash=(a,b)=>{let n=Math.imul(a%w+seed+1,374761393)^Math.imul(b%h+341,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
  const a=Math.floor(x),b=Math.floor(y),tx=smooth(x-a),ty=smooth(y-b);
  return (hash(a,b)*(1-tx)+hash(a+1,b)*tx)*(1-ty)+(hash(a,b+1)*(1-tx)+hash(a+1,b+1)*tx)*ty;
 }
 for(let y=0;y<128;y++)for(let x=0;x<256;x++){
  const n=.65*layer(x/256*9,y/128*6,9,6,7)+.25*layer(x/256*18,y/128*12,18,12,61)+.1*layer(x/256*36,y/128*24,36,24,93),k=(x+y*256)*4;
  im.data[k]=im.data[k+1]=im.data[k+2]=255*n;im.data[k+3]=255;
 }
 ctx.putImageData(im,0,0);
 const tex=new THREE.CanvasTexture(c);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 const uniforms={cloudMap:{value:tex},shift:{value:0},cover:{value:0},light:{value:0}};
 const material=new THREE.ShaderMaterial({uniforms,transparent:true,side:THREE.BackSide,depthWrite:false,toneMapped:false,
 vertexShader:'varying vec2 vUv;varying float alt;void main(){vUv=uv;alt=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform sampler2D cloudMap;uniform float shift,cover,light;varying vec2 vUv;varying float alt;void main(){vec2 q=vUv+vec2(shift,0.);float n=.76*texture2D(cloudMap,q).r+.24*texture2D(cloudMap,q*2.+vec2(-shift,.18)).r;float t=mix(.72,.38,cover);float a=smoothstep(t,t+.21,n)*smoothstep(.02,.23,alt)*(1.-smoothstep(.94,.999,alt))*cover*.76;gl_FragColor=vec4(mix(vec3(.08,.10,.14),vec3(.43,.47,.53),light),a);}'});
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(radius-.10,48,24),material);
 mesh.position.y=eye;mesh.name='Procedural sky clouds';mesh.visible=false;mesh.renderOrder=3;
 let clock=0,cycle=0,target=.7,last='clear';
 return {mesh,update(dt,mode,day){
  dt=Math.max(0,Math.min(.2,dt));clock+=dt;
  if(mode!==last){cycle=0;last=mode;}
  if(mode==='random'&&(cycle-=dt)<=0){target=.17+.66*Math.random();cycle=24+Math.random()*40;}
  const next=mode==='random'?target:mode==='cloudy'?.76:0;
  uniforms.cover.value+=(next-uniforms.cover.value)*(1-Math.exp(-dt*(mode==='clear'?5:.32)));
  uniforms.shift.value=(clock*.002)%1;uniforms.light.value=Math.max(0,Math.min(1,day));
  mesh.visible=uniforms.cover.value>.012;
 },dispose(){tex.dispose();}};
}
