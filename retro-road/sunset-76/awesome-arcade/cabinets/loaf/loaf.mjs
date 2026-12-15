import {mountCartridge} from './loaf-screen.mjs';

export async function createLoaf({THREE,GLTFLoader,parent,assetBase,host=document.body}) {
  if(!parent) throw Error('Missing Awesome Arcade room');
  const {scene:cabinet}=await new GLTFLoader().loadAsync(new URL('loaf.glb',assetBase).href);
  cabinet.name='LOAF';
  const surface=mountCartridge({THREE,cabinet});
  const {game,texture}=surface;
  const bounds=new THREE.Box3().setFromObject(cabinet);
  parent.add(cabinet);
  let panel=null,controller=null,elapsed=0,previousFocus,disposed=false;
  const refresh=()=>{ game.draw(); texture.needsUpdate=true; };
  function close(){
    if(!panel)return;
    controller.abort();
    game.clearInput();
    game.canvas.remove();
    panel.remove();
    panel=null;
    previousFocus?.focus?.({preventScroll:true});
    refresh();
  }
  function open(){
    if(panel||disposed)return;
    previousFocus=document.activeElement;
    if(document.pointerLockElement)document.exitPointerLock();
    controller=new AbortController();
    const on=(target,event,handler,capture=false)=>target.addEventListener(event,handler,{capture,signal:controller.signal});
    panel=document.createElement('div');
    panel.setAttribute('role','dialog');
    panel.setAttribute('aria-modal','true');
    panel.setAttribute('aria-label','LOAF arcade game');
    panel.tabIndex=-1;
    panel.style.cssText='position:fixed;inset:0;z-index:2147483647;background:#190d09f7;display:flex;align-items:center;justify-content:center;gap:12px;touch-action:none;user-select:none;outline:none;font:bold 14px system-ui;color:#fff1c2;flex-direction:column';
    const bar=document.createElement('div');
    bar.style.cssText='display:flex;gap:8px;align-items:center;justify-content:center;flex-wrap:wrap';
    const canvas=game.canvas;
    canvas.style.cssText='display:block;width:min(95vw,calc((100dvh - 90px)*1.33333),960px);height:auto;touch-action:none;cursor:pointer;border-radius:8px;box-shadow:0 0 0 3px #cf8144';
    const button=(label,action)=>{
      const el=document.createElement('button');
      el.type='button';el.textContent=label;
      el.style.cssText='border:1px solid #e79452;border-radius:12px;min-width:42px;height:44px;padding:0 10px;background:#542818;color:#ffe9b5;font:bold 18px system-ui;cursor:pointer;touch-action:manipulation';
      on(el,'click',action);
      bar.append(el);
      return el;
    };
    const press=code=>{game.useKey(code,true);game.useKey(code,false);refresh()};
    for(const [symbol,key] of [['←','Left'],['↑','Up'],['↓','Down'],['→','Right']])
      button(symbol,()=>press('Arrow'+key)).setAttribute('aria-label',key);
    const pause=button('Ⅱ',()=>press('Space'));
    pause.setAttribute('aria-label','Pause or resume');
    button('Exit',close);
    const hint=document.createElement('div');
    hint.textContent='Drag, swipe or use arrows';
    hint.style.cssText='font-size:13px;text-align:center';
    panel.append(canvas,bar,hint);
    host.append(panel);
    const layout=()=>{
      const wide=window.innerWidth>window.innerHeight*1.15 && window.innerHeight<560;
      panel.style.flexDirection=wide?'row':'column';
      canvas.style.width=wide?'min(calc(100vw - 125px),124dvh)':'min(95vw,calc((100dvh - 100px)*1.33333),960px)';
      bar.style.width=wide?'98px':'auto';
      hint.hidden=wide;
    };
    layout();on(window,'resize',layout);
    panel.focus({preventScroll:true});
    let pointer=null;
    const aim=e=>{
      const r=canvas.getBoundingClientRect();
      game.pointer((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
    };
    on(canvas,'pointerdown',e=>{
      if(pointer!==null)return;
      e.preventDefault();pointer=e.pointerId;canvas.setPointerCapture(pointer);
      game.start();aim(e);refresh();
    });
    on(canvas,'pointermove',e=>{if(pointer===e.pointerId)aim(e)});
    for(const type of ['pointerup','pointercancel','lostpointercapture'])
      on(canvas,type,e=>{if(pointer===e.pointerId){pointer=null;game.pointer(null,null)}});
    for(const type of ['pointerdown','pointermove','pointerup','click','touchstart','touchmove','touchend','mousedown','mouseup','mousemove'])
      on(panel,type,e=>e.stopPropagation());
    on(window,'keydown',e=>{
      if(e.code==='Escape'){e.preventDefault();e.stopImmediatePropagation();close();return}
      if(game.useKey(e.code,true)){e.preventDefault();e.stopImmediatePropagation();refresh()}
    },true);
    on(window,'keyup',e=>game.useKey(e.code,false),true);
    on(window,'blur',()=>{pointer=null;game.clearInput();refresh()});
    game.start();refresh();
  }
  return {
    get active(){return !!panel},
    handleClick(obj){
      if(!parent.visible||disposed)return false;
      for(let p=obj;p;p=p.parent)if(p===cabinet){open();return true}
      return false;
    },
    update(dt){
      if(disposed)return;
      if(!parent.visible){close();return}
      elapsed+=dt;
      if(elapsed<(panel?1/60:1/5))return;
      surface.update(Math.min(elapsed,panel ? .1 : .2));elapsed=0;
    },
    checkCollision(p,r){
      return !disposed&&p.y<3.6&&p.y>0&&p.x>bounds.min.x-r&&p.x<bounds.max.x+r&&p.z>bounds.min.z-r&&p.z<bounds.max.z+r;
    },
    dispose(){
      if(disposed)return;
      close();disposed=true;cabinet.removeFromParent();surface.dispose();
      const assets=new Set();
      cabinet.traverse(o=>{
        if(!o.isMesh)return;
        assets.add(o.geometry);
        for(const m of [].concat(o.material)){
          assets.add(m);
          for(const v of Object.values(m))if(v?.isTexture)assets.add(v);
        }
      });
      for(const a of assets)a.dispose();
    }
  };
}

