// Main north/south street is X=-44; station apron joins the east/west road at Z=-29.
export function createIncidentTrip(bayX,target){
 let phase='depart',point=0,hold=0,released=false,arrived=false;const pose={x:bayX,z:-13.5,yaw:0,visible:true};
 const stopZ=Math.max(-71,Math.min(31,target.z+(target.z<0?8:-8)));
 const outward=[{x:bayX,z:-27},{x:bayX,z:-29},{x:-44,z:-29},{x:-44,z:stopZ}];
 let route=outward;
 return {
  pose,get done(){return phase==='done';},get needsDoor(){return phase==='depart'||phase==='return';},get siren(){return phase==='depart'||phase==='return';},get arrived(){return arrived;},get spraying(){return phase==='spray';},
  release(){released=true;},
  update(dt,doorOpen){
   dt=Number.isFinite(dt)?Math.max(0,Math.min(.1,dt)):0;let travelled=0;
   if(phase==='done')return 0;
   if(phase==='spray'){hold+=dt;if(released||hold>45){phase='return';route=[{x:-44,z:-29},{x:bayX,z:-29},{x:bayX,z:-24},{x:bayX,z:-13.5}];point=0;}return 0;}
   if(!doorOpen&&((phase==='depart'&&pose.z>-26)||(phase==='return'&&point>=2)))return 0;
   let budget=dt*(phase==='return'&&point>=2?2.3:5);
   while(budget>0&&point<route.length){const t=route[point],dx=t.x-pose.x,dz=t.z-pose.z,d=Math.hypot(dx,dz),step=Math.min(budget,d);if(d>.001){pose.x+=dx/d*step;pose.z+=dz/d*step;let yaw=Math.atan2(-dx,-dz);if(phase==='return'&&point>=2)yaw+=Math.PI;let diff=Math.atan2(Math.sin(yaw-pose.yaw),Math.cos(yaw-pose.yaw));pose.yaw+=Math.max(-dt*2.8,Math.min(dt*2.8,diff));}travelled+=step;budget-=step;if(d<=step+.001)point++;}
   if(point>=route.length){if(phase==='depart'){phase='spray';arrived=true;}else phase='done';}return travelled;
  }
 };
}
