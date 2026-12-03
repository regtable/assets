export function createToiletAudio({baseUrl,AudioClass=globalThis.Audio,events=globalThis.window,clock=()=>performance.now()/1000,random=Math.random}={}) {
  const pee=new AudioClass(new URL('pee.mp3',baseUrl).href);
  const flush=new AudioClass(new URL('flush.mp3',baseUrl).href);
  const mensFlush=new AudioClass(new URL('flush.mp3',baseUrl).href);
  const urinal=new AudioClass(new URL('urinal.mp3',baseUrl).href);
  const allSounds=[pee,flush,mensFlush,urinal];
  allSounds.forEach(sound=>sound.preload='auto');pee.loop=true;
  let mensNear=false,mensCooldown=0;
  const nextInterval=()=>150+random()*90;
  let nextUrinal=clock()+nextInterval();

  let unlocked=false,disposed=false,active=false,used=false,entered=0,cooldown=0;
  function stop(sound){sound.pause();sound.currentTime=0;}
  function play(sound){const result=sound.play();result?.catch(()=>{});}
  function unlock(){if(unlocked||disposed)return;unlocked=true;for(const sound of allSounds){sound.volume=0;const result=sound.play();result?.then(()=>{if(sound===pee&&active){sound.volume=.3;}else stop(sound);}).catch(()=>{});}}
  events?.addEventListener('pointerdown',unlock);
  events?.addEventListener('keydown',unlock);
  return {
    update(player,muted=false){
      if(disposed)return;
      const now=clock(),distance=Math.hypot(player.x+87.4357,player.z+78.8);
      const inRoom=player.x>-88&&player.x<-83&&player.z>-80&&player.z<-75.8&&player.y>1.2&&player.y<3;
      const near=inRoom&&distance<1.35,away=!inRoom||distance>1.8;
      const inMens=player.x>-93&&player.x<-88.02&&player.z>-80&&player.z<-75.8&&player.y>1.2&&player.y<3;
      const mensDistance=Math.hypot(player.x+88.5643,player.z+78.22);
      // Advance the cistern schedule even when nobody is in the room.
      if(now>=nextUrinal){
        nextUrinal=now+nextInterval();
        if(inMens&&unlocked&&!muted&&urinal.paused){urinal.volume=.35;play(urinal);}
      }
      if(!inMens||muted)stop(urinal);
      if(muted){used=false;allSounds.forEach(stop);active=false;mensNear=false;return;}
      if(mensNear&&(!inMens||mensDistance>1.8)){
        mensNear=false;
        if(unlocked&&now>=mensCooldown){mensFlush.volume=.45;play(mensFlush);mensCooldown=now+8;}
      }
      if(inMens&&mensDistance<1.15&&unlocked&&now>=mensCooldown)mensNear=true;
      mensFlush.volume=.45*Math.max(0,1-mensDistance/12);

      if(active&&away){stop(pee);active=false;if(used){flush.volume=.45;play(flush);cooldown=now+8;}used=false;}
      if(!active&&near&&unlocked&&now>=cooldown&&flush.paused){active=true;entered=now;used=true;pee.volume=.3;play(pee);}
      if(active&&now-entered>20)stop(pee);
      flush.volume=.45*Math.max(0,1-distance/12);
    },
    dispose(){if(disposed)return;disposed=true;allSounds.forEach(sound=>{stop(sound);sound.removeAttribute('src');sound.load();});events?.removeEventListener('pointerdown',unlock);events?.removeEventListener('keydown',unlock);}
  };
}
