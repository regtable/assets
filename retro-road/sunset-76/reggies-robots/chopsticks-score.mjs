// Euphemia Allan, The Celebrated Chop Waltz (1877), public-domain composition.
// Keyboard adaptation from Michael Bednarek's complete typesetting, CC BY-SA 4.0:
// https://commons.wikimedia.org/wiki/File:Chop_Waltz.png
// Adaptation: explicit repeats, 3/4 pulse, separated melody/accompaniment lanes.
export const CHOPSTICKS_BPM=126;
const C=[[55],[59,62,67],[59,62,67]],G=[[48],[55,59,65],[55,59,65]],cad=[[48,60],[],[]];
const rep=(pair,n=3)=>Array.from({length:n},()=>pair);
const A=[rep([77,79]),rep([77,79]),rep([76,79]),rep([76,79]),rep([74,83]),rep([74,83]),rep([72,84]),[[72,84],[74,83],[76,81]],rep([77,79]),rep([77,79]),rep([76,79]),rep([76,79]),rep([74,83]),rep([74,83]),[[72,84],[79],[76]],[[72],[],[81,84]]];
const B=[[[83,86],[],[81,84]],[[79,83],[],[77,81]],[[76,79],[],[84,88]],[[84,88],[],[76,79]],[[74,77],[],[83,86]],[[83,86],[],[74,77]],[[72,76],[],[76,84]],[[76,84],[],[84,88]],[[86,89],[],[84,88]],[[83,86],[],[81,84]],[[79,83],[],[84,88]],[[84,88],[],[79,83]],[[77,81],[],[86,89]],[[86,89],[],[86]],[[84],[79],[77]],[[72],[],[]]];
const Cpart=A.map((bar,i)=>i===15?[[72],[],[84,88]]:bar.flatMap(pair=>pair.length===2?[[pair[0]],[pair[1]]]:[pair,pair]));
const D=[[[83,86],[],[81,84]],[[79,83],[],[77,81]],[[76,79],'glissE',[]],[[77,81],'glissF',[]],[[76,79],'glissE',[]],[[84,88],[],[83,86]],[[81,84],[],[79,83]],[[77,81],'glissG',[]],[[76,79],'glissE',[]],[[86],[],[81]],[[79],[76],[72]],[[72],[],[]]];
const events=[];let beat=0;
function add(notes,lane,at,duration=.78,section='A'){if(notes.length)events.push({beat:at,duration,notes,lane,section});}
function section(bars,label,last=false){for(let i=0;i<bars.length;i++){const bar=bars[i],half=bar.length===6;const harmony=i===bars.length-1?cad:(Math.floor(i/2)%2===0?C:G);for(let j=0;j<3;j++)add(harmony[j],0,beat+j,.78,label);bar.forEach((notes,j)=>{if(typeof notes==='string'){const start=notes==='glissE'?64:notes==='glissF'?65:67;const white=[];for(let n=start;n<=start+36;n++)if([0,2,4,5,7,9,11].includes(n%12))white.push(n);white.forEach((n,k)=>add([n],1,beat+j+k/white.length,.1,label));}else add(last&&i===bars.length-1&&j===2?[]:notes,1,beat+j*(half?.5:1),half?.4:.78,label);});beat+=3;}}
section(A,'A');section(B,'B');section(B,'B repeat');section(Cpart,'C');section(Cpart,'C repeat');section(D,'D');section(A,'A · da capo / Fine',true);
export const CHOPSTICKS_EVENTS=events.sort((a,b)=>a.beat-b.beat||a.lane-b.lane);
export const CHOPSTICKS_BEATS=beat;
export const CHOPSTICKS_DURATION=beat*60/CHOPSTICKS_BPM;
