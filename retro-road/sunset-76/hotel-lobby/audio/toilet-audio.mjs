export function createToiletAudio({baseUrl,AudioClass=globalThis.Audio,events=globalThis.window,clock=()=>performance.now()/1000,random=Math.random}={}) {
  const toilets=[
    {x:-87.4357,z:-78.8,minX:-88,maxX:-83},
    {x:-88.5643,z:-78.22,minX:-93,maxX:-88.02}
  ].map(point=>({...point,audio:new AudioClass(new URL('flush.mp3',baseUrl).href),near:false,cooldown:0}));
  const urinal=new AudioClass(new URL('urinal.mp3',baseUrl).href);
  const sounds=[...toilets.map(t=>t.audio),urinal];
  sounds.forEach(sound=>sound.preload='auto');
  let unlocked=false,disposed=false;
  const interval=()=>150+random()*90;
  let nextUrinal=clock()+interval();
  function stop(sound){sound.pause();sound.currentTime=0;}
  function play(sound){sound.play()?.catch(()=>{});}
  function unlock(){
    if(unlocked||disposed)return;
    unlocked=true;
    for(const sound of sounds){sound.volume=0;sound.play()?.then(()=>stop(sound)).catch(()=>{});}
  }
  events?.addEventListener('pointerdown',unlock);
  events?.addEventListener('keydown',unlock);
  return {
    update(player,muted=false){
      if(disposed)return;
      const now=clock();
      const inRoom=room=>player.x>room.minX&&player.x<room.maxX&&player.z>-80&&player.z<-75.8&&player.y>1.2&&player.y<3;
      const inMens=inRoom(toilets[1]);
      if(now>=nextUrinal){
        nextUrinal=now+interval();
        if(inMens&&unlocked&&!muted&&urinal.paused){urinal.volume=.35;play(urinal);}
      }
      if(!inMens||muted)stop(urinal);
      for(const toilet of toilets){
        if(muted){stop(toilet.audio);toilet.near=false;continue;}
        const distance=Math.hypot(player.x-toilet.x,player.z-toilet.z);
        if(toilet.near&&(!inRoom(toilet)||distance>1.8)){
          toilet.near=false;
          if(unlocked&&now>=toilet.cooldown){toilet.audio.volume=.45;play(toilet.audio);toilet.cooldown=now+8;}
        }
        if(inRoom(toilet)&&distance<1.15&&unlocked&&now>=toilet.cooldown)toilet.near=true;
        toilet.audio.volume=.45*Math.max(0,1-distance/12);
      }
    },
    dispose(){
      if(disposed)return;disposed=true;
      sounds.forEach(sound=>{stop(sound);sound.removeAttribute('src');sound.load();});
      events?.removeEventListener('pointerdown',unlock);events?.removeEventListener('keydown',unlock);
    }
  };
}
