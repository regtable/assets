export function createToiletAudio({baseUrl,AudioClass=globalThis.Audio,events=globalThis.window,clock=()=>performance.now()/1000}={}) {
  const pee=new AudioClass(new URL('pee.mp3',baseUrl).href);
  const flush=new AudioClass(new URL('flush.mp3',baseUrl).href);
  pee.preload=flush.preload='auto';pee.loop=true;
  let unlocked=false,disposed=false,active=false,used=false,entered=0,cooldown=0;
  function stop(sound){sound.pause();sound.currentTime=0;}
  function play(sound){const result=sound.play();result?.catch(()=>{});}
  function unlock(){if(unlocked||disposed)return;unlocked=true;for(const sound of [pee,flush]){sound.volume=0;const result=sound.play();result?.then(()=>{if(sound===pee&&active){sound.volume=.3;}else stop(sound);}).catch(()=>{});}}
  events?.addEventListener('pointerdown',unlock);
  events?.addEventListener('keydown',unlock);
  return {
    update(player,muted=false){
      if(disposed)return;
      const now=clock(),distance=Math.hypot(player.x+87.4357,player.z+78.8);
      const inRoom=player.x>-88&&player.x<-83&&player.z>-80&&player.z<-75.8&&player.y>1.2&&player.y<3;
      const near=inRoom&&distance<1.35,away=!inRoom||distance>1.8;
      if(muted){if(active)used=false;stop(pee);stop(flush);active=false;return;}
      if(active&&away){stop(pee);active=false;if(used){flush.volume=.45;play(flush);cooldown=now+8;}used=false;}
      if(!active&&near&&unlocked&&now>=cooldown&&flush.paused){active=true;entered=now;used=true;pee.volume=.3;play(pee);}
      if(active&&now-entered>20)stop(pee);
      flush.volume=.45*Math.max(0,1-distance/12);
    },
    dispose(){if(disposed)return;disposed=true;stop(pee);stop(flush);pee.removeAttribute('src');flush.removeAttribute('src');pee.load();flush.load();events?.removeEventListener('pointerdown',unlock);events?.removeEventListener('keydown',unlock);}
  };
}
