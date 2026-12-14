import {createTrip} from './motion.mjs';
import {createIncidentTrip} from './incident.mjs';
const VEHICLE_BASE='https://cdn.jsdelivr.net/gh/regtable/assets@e30d81c93de652c04df6342e1bdda24f092079a3/retro-road/props/fire-appliances/';
export async function createFleet(group,loader){
 const models=await Promise.all(['pickup','pump'].map(async n=>(await loader.loadAsync(VEHICLE_BASE+n+'.glb')).scene));
 const xs=[-27.5,-20],queue=[],incidents=[],wheels=[],beacons=[],known=new Set();let active=-1,trip=null,elapsed=0,disposed=false,incident=null,announced=false;
 const siren=new Audio('https://raw.githubusercontent.com/regtable/assets/c5af355ee70c76fb8d2225f72b0dd4dba95152ac/retro-road/props/fire-appliances/weewoo.mp3');siren.loop=true;siren.muted=true;siren.volume=0;
 const silence=()=>{siren.muted=true;siren.pause();siren.volume=0;};
 const emit=(phase,extra={})=>{if(incident)window.dispatchEvent(new CustomEvent('balloon-fire-status',{detail:{id:incident.id,phase,...extra}}));};
 const onVisibility=()=>{if(document.hidden)silence();};document.addEventListener('visibilitychange',onVisibility);
 models.forEach((m,i)=>{group.add(m);m.position.set(xs[i],.015,-13.5);m.rotation.y=0;wheels[i]=[];beacons[i]=[];m.traverse(o=>{if(/^Wheel_/.test(o.name))wheels[i].push(o);if(/^Beacon_/.test(o.name)&&o.material){o.material=o.material.clone();beacons[i].push(o);}});});
 function dispatch(i){if(!disposed&&Number.isInteger(i)&&models[i]&&active!==i&&!queue.includes(i)&&!(i===1&&incidents.length))queue.push(i);}
 const onDispatch=e=>dispatch(e.detail?.vehicle==='pickup'?0:e.detail?.vehicle==='pump'?1:e.detail?.vehicle);
 const onIncident=e=>{const d=e.detail;if(disposed||!d?.id||!d.target||![d.target.x,d.target.y,d.target.z].every(Number.isFinite)||known.has(d.id))return;known.add(d.id);incidents.push({id:d.id,target:{...d.target}});if(known.size>32)known.delete(known.values().next().value);window.dispatchEvent(new CustomEvent('balloon-fire-status',{detail:{id:d.id,phase:'queued'}}));};
 const onRelease=e=>{const id=e.detail?.id;if(id===incident?.id)trip?.release?.();for(let i=incidents.length-1;i>=0;i--)if(incidents[i].id===id){incidents.splice(i,1);known.delete(id);}};
 window.addEventListener('fire-dispatch',onDispatch);window.addEventListener('balloon-fire-request',onIncident);window.addEventListener('balloon-fire-release',onRelease);
 return {
  dispatch,needsDoor:i=>active===i&&!!trip?.needsDoor,
  update(dt,doors,playerPos,muted=true){
   if(disposed)return;
   if(active<0){if(incidents.length){incident=incidents.shift();active=1;trip=createIncidentTrip(xs[1],incident.target);announced=false;emit('responding');}else if(queue.length){active=queue.shift();trip=createTrip(xs[active]);incident=null;}else{silence();return;}elapsed=0;}
   const i=active,m=models[i];elapsed+=Number.isFinite(dt)?Math.max(0,dt):0;const travel=trip.update(dt,(doors?.[i]??0)>=.96),p=trip.pose;m.position.set(p.x,.015,p.z);m.rotation.y=p.yaw;m.visible=p.visible;
   wheels[i].forEach(w=>w.rotation.x-=travel/.45);beacons[i].forEach((b,j)=>{if(b.material.emissive){b.material.emissive.setHex(0x006aff);b.material.emissiveIntensity=(Math.floor(elapsed*6)+j)%2?3:0;}});
   const distance=playerPos?Math.hypot(playerPos.x-p.x,playerPos.z-p.z):Infinity;const audible=!muted&&!document.hidden&&distance<120&&trip.siren&&p.x<95&&p.visible;
   if(audible){siren.volume=.3/(1+(distance/12)**2);siren.muted=false;if(siren.paused)siren.play().catch(()=>{});}else silence();
   if(incident&&trip.arrived&&!announced){announced=true;emit('arrived');}
   if(incident&&trip.spraying)emit('spraying',{hose:{from:{x:p.x,y:3,z:p.z},to:{x:incident.target.x,y:incident.target.y+1,z:incident.target.z}}});
   if(trip.done){emit('home');if(incident)known.delete(incident.id);m.position.set(xs[i],.015,-13.5);m.rotation.y=0;m.visible=true;beacons[i].forEach(b=>b.material.emissiveIntensity=0);active=-1;trip=null;incident=null;silence();}
  },
  dispose(){if(disposed)return;disposed=true;silence();siren.removeAttribute('src');siren.load();document.removeEventListener('visibilitychange',onVisibility);window.removeEventListener('fire-dispatch',onDispatch);window.removeEventListener('balloon-fire-request',onIncident);window.removeEventListener('balloon-fire-release',onRelease);const resources=new Set();models.forEach(m=>{group.remove(m);m.traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const mat of [].concat(o.material||[])){resources.add(mat);for(const v of Object.values(mat))if(v?.isTexture)resources.add(v);}});});resources.forEach(r=>r.dispose());queue.length=0;incidents.length=0;}
 };
}
