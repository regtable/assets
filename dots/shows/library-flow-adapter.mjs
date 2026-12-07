// Import the SDK in Flow's host, not in an external dome module.
// playOwnedClip must honor signal until it claims the existing crate player;
// stopOwnedClip must stop only this owner's playback, not another room's audio.
export function createFlowAudiobookAdapter({generateSong,extendSong,getSong,playOwnedClip,stopOwnedClip}){
 for(const fn of [generateSong,extendSong,getSong,playOwnedClip,stopOwnedClip]){
  if(typeof fn!=='function')throw new TypeError('The host audiobook bridge is incomplete.');
 }
 const owner='infinite-bookshelves';
 let pending=null;
 return {
  generateSong:payload=>generateSong(payload),
  extendSong:payload=>extendSong(payload),
  async play(id,{signal,page,predecessorId}={}){
   pending?.abort();
   if(signal?.aborted)return;
   const ticket=new AbortController();pending=ticket;
   const cancel=()=>ticket.abort();
   signal?.addEventListener('abort',cancel,{once:true});
   try{
    const clip=await getSong(id);
    if(ticket.signal.aborted||pending!==ticket)return;
    if(!clip?.id)throw new Error('The saved recording could not be loaded.');
    return await playOwnedClip(clip,{owner,signal:ticket.signal,page,predecessorId});
   }finally{
    signal?.removeEventListener('abort',cancel);
    if(pending===ticket)pending=null;
   }
  },
  stop(){pending?.abort();pending=null;return stopOwnedClip(owner);}
 };
}
