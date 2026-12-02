// Short scene-inspired medley, not a transcription of the film performance.
// Brief eight-note Heart and Soul quotation; original accompaniment/transition.
// Chopsticks: public-domain Euphemia Allan composition, floor-piano adaptation.
export const CHOPSTICKS_BPM=126;
const events=[];
function add(beat,notes,lane,section,duration=.75){events.push({beat,notes,lane,section,duration});}
const quote=[60,60,60,60,59,57,59,60],quoteBeats=[0,.5,1,3,3.5,4,5,6];
quote.forEach((note,i)=>add(quoteBeats[i],[note],1,'Heart and Soul · brief excerpt',i===7?1.8:.45));
const chords=[[[48],[55,60,64]],[[45],[52,57,60]],[[50],[57,62,65]],[[43],[55,59,62]]];
chords.forEach(([bass,chord],bar)=>{for(let beat=0;beat<4;beat++)add(bar*4+beat,beat%2?chord:bass,0,'Original duet accompaniment');});
[67,64,69,65,71,67,74,72].forEach((note,i)=>add(8+i,[note],1,'Original transition'));
const pairs=[[65,67],[65,67],[64,67],[64,67],[62,71],[62,71],[60,72],null];
pairs.forEach((pair,bar)=>{for(let beat=0;beat<3;beat++){const at=16+bar*3+beat;add(at,pair||[[60,72],[62,71],[64,67]][beat],1,'Chopsticks · short section');add(at,beat===0?(bar<2||bar===4||bar===5?[55]:[48]):bar<2||bar===4||bar===5?[59,62,67]:[55,59,65],0,'Chopsticks · accompaniment');}});
[[67,71],[65,69],[64,67],[60,64,67,72]].forEach((notes,i)=>{add(40+i,notes,1,'Original ending',i===3?1.4:.65);add(40+i,i===3?[48,55,60]:[43,55],0,'Original ending');});
export const CHOPSTICKS_EVENTS=events.sort((a,b)=>a.beat-b.beat||a.lane-b.lane);
export const CHOPSTICKS_BEATS=45;
export const CHOPSTICKS_DURATION=CHOPSTICKS_BEATS*60/CHOPSTICKS_BPM;
