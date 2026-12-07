import assert from 'node:assert/strict';
import {createFlowAudiobookAdapter} from '../shows/library-flow-adapter.mjs';
let resolve,played=[],stopped=[],generated=[],extended=[];
const sdk={
 generateSong:async x=>(generated.push(x),{id:'page-1'}),
 extendSong:async x=>(extended.push(x),{id:'page-2'}),
 getSong:id=>new Promise(r=>resolve=()=>r({id})),
 playOwnedClip:(clip,options)=>{assert.equal(options.signal.aborted,false);played.push([clip.id,options.owner,options.page]);},
 stopOwnedClip:owner=>stopped.push(owner)
};
const audio=createFlowAudiobookAdapter(sdk);
assert.equal((await audio.generateSong({title:'Test'})).id,'page-1');
assert.equal((await audio.extendSong({clipId:'page-1'})).id,'page-2');
assert.equal(generated[0].title,'Test');
assert.equal(extended[0].clipId,'page-1');
const late=audio.play('page-1');
audio.stop();resolve();await late;
assert.deepEqual(played,[]);
const aborted=new AbortController(),departing=audio.play('page-1',{signal:aborted.signal});
aborted.abort();resolve();await departing;
assert.deepEqual(played,[]);
const wanted=audio.play('page-2',{page:2});resolve();await wanted;
assert.deepEqual(played,[['page-2','infinite-bookshelves',2]]);
assert.deepEqual(stopped,['infinite-bookshelves']);
console.log('SDK bridge: generation/extension pass-through, scoped stop, late lookup guard, and playback passed.');
