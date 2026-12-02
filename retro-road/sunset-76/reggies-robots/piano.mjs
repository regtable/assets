import {CHOPSTICKS_EVENTS} from './chopsticks-score.mjs';
// Local, polyphonic percussive piano voice. No SDK calls, background music or global click handlers.
export function createStepPiano({ AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext } = {}) {
  let context=null,master=null,disposed=false,muted=false,mode='free_play',cursor=0;
  const voices=new Set();
  const beats=new Map();for(const e of CHOPSTICKS_EVENTS){if(!beats.has(e.beat))beats.set(e.beat,[]);beats.get(e.beat).push(...e.notes);}const phrase=[...beats.values()].map(notes=>[...new Set(notes)]);
  function ensure(){
    if(disposed||!AudioContextClass)return false;
    if(!context){context=new AudioContextClass();master=context.createGain();master.gain.value=muted?0:.35;master.connect(context.destination);}
    return true;
  }
  function unlock(){if(!ensure())return Promise.resolve(false);return context.resume().then(()=>!disposed&&context.state==='running').catch(()=>false);}
  function note(midi,delay=0){
    if(disposed||muted||!context||context.state!=='running')return false;
    const t=context.currentTime+Math.max(0,delay),f=440*2**((midi-69)/12);
    // Decaying partials and slight inharmonicity create a struck-string timbre.
    for(const [multiple,level,decay]of [[1,.52,1.5],[2,.23,.85],[3,.12,.5],[4,.055,.32]]){
      if(voices.size>=48){const v=voices.values().next().value;v.stop();voices.delete(v);}
      const osc=context.createOscillator(),gain=context.createGain();osc.type='sine';osc.frequency.value=f*multiple*(1+.00015*multiple*multiple);
      gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+.006);gain.gain.exponentialRampToValueAtTime(.0001,t+decay);
      osc.connect(gain);gain.connect(master);voices.add(osc);osc.onended=()=>{voices.delete(osc);osc.disconnect();gain.disconnect();};osc.start(t);osc.stop(t+decay+.025);
    }
    return true;
  }
  return {
    unlock,
    get now(){return context?.currentTime??0;},
    playNotes(notes,delay=0){for(const midi of notes)note(midi,delay);},
    get mode(){return mode;},
    toggleMode(){mode=mode==='free_play'?'tune_steps':'free_play';cursor=0;return mode;},
    strike(midi){if(disposed||muted||!context||context.state!=='running')return [];const notes=mode==='free_play'?[midi]:phrase[cursor++%phrase.length];for(const n of notes)note(n);return notes;},
    setMuted(value){muted=!!value;if(master&&context)master.gain.setTargetAtTime(muted?0:.35,context.currentTime,.025);},
    stop(){for(const v of [...voices]){try{v.stop();}catch{}voices.delete(v);}},
    dispose(){if(disposed)return;disposed=true;for(const v of voices){try{v.stop();}catch{}}voices.clear();master?.disconnect();context?.close().catch(()=>{});context=null;master=null;}
  };
}
