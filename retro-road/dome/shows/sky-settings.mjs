const settingsKey='copper-corner:planetarium:preferences:v1';
const siteKey='copper-corner:planetarium:observer:v1';
export const defaults={names:false,density:'minimal',weather:'clear',planets:true,planetNames:true,comets:true,cometNames:true,objectHints:true,gazeNames:false,meteors:1,trail:1,variation:.45,keyStars:false,zodiacNames:true,zodiacLines:false,zodiacHighlight:true,zodiacBoost:false,otherNames:true,otherLines:false,otherHighlight:true,otherBoost:false};
// Presets own only presentation flags. Observer, clouds and tracer styling
// are independent and survive both preset application and pin clearing.
const bare={names:false,density:'minimal',planets:true,planetNames:false,comets:false,cometNames:false,objectHints:false,gazeNames:false,meteors:0,keyStars:false,zodiacNames:false,zodiacLines:false,zodiacHighlight:false,zodiacBoost:false,otherNames:false,otherLines:false,otherHighlight:false,otherBoost:false};
const skyPresets={
 standard:['Guessing game (default)',Object.fromEntries(Object.keys(bare).map(k=>[k,defaults[k]])),'Faint constellation outlines when you look. Click to reveal names.'],
 clear:['Clear',bare,'An uncluttered sky with no labels, hints, comet paths or meteors.'],
 minimal:['Minimal · Zodiac & planets',{names:true,planetNames:true,objectHints:true,zodiacNames:true,zodiacHighlight:true,meteors:1},'Zodiac labels and planets, with faint zodiac hints.'],
 maximum:['Maximum',{names:true,density:'all',planetNames:true,comets:true,cometNames:true,objectHints:true,gazeNames:false,meteors:3,keyStars:true,zodiacNames:true,zodiacLines:true,zodiacHighlight:true,zodiacBoost:true,otherNames:true,otherLines:true,otherHighlight:true,otherBoost:true},'All names and lines, brighter stars, comets and more meteors.'],
 planets:['Planets only',{names:true,planetNames:true,objectHints:true},'Planet, Sun and Moon labels; no constellation guides or events.'],
 stars:['Constellations & planets',{names:true,density:'all',planetNames:true,objectHints:true,zodiacNames:true,zodiacLines:true,zodiacHighlight:true,otherNames:true,otherLines:true,otherHighlight:true},'All constellation guides, plus the planets, Sun and Moon.'],
 meteor:['Meteors & shower info',{planets:false,meteors:2},'Just the star background and meteor streaks. Opens the active shower readout.'],
 zodiac:['Zodiac only',{names:true,planets:false,zodiacNames:true,zodiacLines:true,zodiacHighlight:true},'The zodiac patterns without other labels or events.'],
 comets:['Comets & planets',{names:true,planetNames:true,comets:true,cometNames:true,objectHints:true},'Planet labels and comet tracks, without constellation overlays.']
};
const range={meteors:[0,5],trail:[.5,2.5],variation:[0,1]};
const bounded=(v,min,max)=>Math.max(min,Math.min(max,v));
function read(doc,key){try{return JSON.parse(doc.defaultView.localStorage.getItem(key));}catch{return null;}}
function write(doc,key,data){try{doc.defaultView.localStorage.setItem(key,JSON.stringify(data));}catch{}}
function setting(k,value){
 if(k==='density')return value==='all'?'all':'minimal';
 if(k==='weather')return ['cloudy','random'].includes(value)?value:'clear';
 if(range[k])return Number.isFinite(value)?bounded(value,...range[k]):defaults[k];
 return typeof value==='boolean'?value:defaults[k];
}
export function loadSettings(doc){
 const src=read(doc,settingsKey);
 return Object.fromEntries(Object.keys(defaults).map(k=>[k,setting(k,src?.[k])]));
}
export function validateObserver(s){
 if(!s||typeof s.name!=='string'||!s.name.trim()||!Number.isFinite(s.latitude)||!Number.isFinite(s.longitude)||Math.abs(s.latitude)>90||Math.abs(s.longitude)>180)return null;
 return {name:s.name.trim().slice(0,120),latitude:s.latitude,longitude:s.longitude,heightMetres:Number.isFinite(s.heightMetres)?bounded(s.heightMetres,-500,9000):0};
}
export const loadObserver=doc=>validateObserver(read(doc,siteKey));
export function parseCoordinates(value){
 const txt=value.trim();
 const num='[+-]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)';
 let source=txt;
 if(/^https:\/\//i.test(txt)){
  try{
   const u=new URL(txt);
   if(!/^(?:(?:www|maps)\.)?google\.[a-z.]+$|^(?:www\.)?openstreetmap\.org$|^maps\.apple\.com$/i.test(u.hostname))return null;
   const osm=u.hash.match(new RegExp('^#map=\\d+/('+num+')/('+num+')'));
   const pin=u.pathname.match(new RegExp('(?:@|/)'+'('+num+'),('+num+')(?:[,/]|$)'));
   source=u.searchParams.get('ll')||u.searchParams.get('q')||u.searchParams.get('query')||
    (u.searchParams.has('mlat')&&u.searchParams.has('mlon')?u.searchParams.get('mlat')+','+u.searchParams.get('mlon'):null)||
    (osm?osm[1]+','+osm[2]:pin?pin[1]+','+pin[2]:'');
  }catch{return null;}
 }
 const pair=source.match(new RegExp('^('+num+')[,;\\s]+('+num+')$'));
 if(!pair)return null;
 const latitude=Number(pair[1]),longitude=Number(pair[2]);
 return validateObserver({name:latitude.toFixed(4)+'°, '+longitude.toFixed(4)+'°',latitude,longitude});
}
const style=`
.copper-sky-dialog{position:fixed;inset:0;margin:auto;box-sizing:border-box;color:#e7f8ff;background:linear-gradient(152deg,rgba(20,49,82,.93),rgba(6,18,38,.94) 66%);border:1px solid #71bed68f;border-radius:22px;padding:0;width:min(530px,calc(100vw - 28px));max-height:88vh;max-height:88dvh;overflow:auto;box-shadow:0 24px 90px #010c26bd,0 0 38px #326bc138,inset 0 1px 0 #ccefff40;font:14px system-ui,sans-serif;color-scheme:dark;backdrop-filter:blur(18px) saturate(1.25)}
.copper-sky-dialog::backdrop{background:#030b22a3;backdrop-filter:blur(8px) saturate(.8)}
.copper-sky-dialog *{box-sizing:border-box}
.copper-sky-dialog header{position:sticky;top:0;z-index:1;background:#0d2943f2;border-bottom:1px solid #5388a88f;padding:14px 17px;display:flex;gap:12px;align-items:center;justify-content:space-between}
.copper-sky-dialog h2{font:700 16px ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;margin:0;color:#e4f8ff}
.copper-sky-dialog h3{margin:12px 0 4px;font:700 12px ui-monospace,monospace;color:#a8daff;text-transform:uppercase;letter-spacing:.085em}
.copper-sky-dialog small{display:block;color:#b7d1e7;line-height:1.45;margin:7px 0}
.copper-sky-dialog .copper-tabs,.copper-sky-dialog form,.copper-sky-dialog .copper-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.copper-sky-dialog .copper-tabs{padding:12px 17px;background:#102a475c}
.copper-sky-dialog .copper-body{padding:2px 17px 18px}
.copper-sky-dialog footer{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;position:sticky;bottom:0;padding:10px 17px;background:#0b213af5;border-top:1px solid #638eac8c;z-index:1}
.copper-sky-dialog footer .copper-row{flex:1}
.copper-sky-dialog footer span{color:#b7d1e7}
.copper-sky-dialog button,.copper-sky-dialog select,.copper-sky-dialog input:not([type=range]):not([type=checkbox]){font:inherit;border-radius:9px;padding:7px 10px;border:1px solid #69a3cc8c;background:#183553e8;color:#eaf8ff;min-height:36px}
.copper-sky-dialog button{cursor:pointer}
.copper-sky-dialog button:hover:not(:disabled){background:#254f75}
.copper-sky-dialog button:disabled{opacity:.6;cursor:default}
.copper-sky-dialog button[aria-pressed=true]{background:#a2dbfd;color:#09283f;border-color:#cef3ff;font-weight:700}
.copper-sky-dialog input[type=search],.copper-sky-dialog input[type=text]{flex:1;min-width:0}
.copper-sky-dialog input[type=range]{min-width:110px;flex:1}
.copper-sky-dialog input{accent-color:#8bd8ff}
.copper-sky-dialog button:focus-visible,.copper-sky-dialog select:focus-visible,.copper-sky-dialog input:focus-visible,.copper-sky-dialog a:focus-visible{outline:2px solid #99e5ff;outline-offset:2px}
.copper-sky-dialog label{min-height:30px}
.copper-sky-dialog .copper-range label{width:min(145px,38%);display:flex;align-items:center}
.copper-sky-dialog .copper-range output{min-width:32px;text-align:right}
.copper-sky-dialog a{color:#a4e4ff}
.copper-sky-dialog [hidden]{display:none!important}
`;
export function createSkySettings({doc,preferences,getObserver,setObserver,getSites,onSettings,onOpen,onExit,skyInfo,targetAction,clearPins}){
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const button=(text,fn)=>{const b=el('button',text);b.type='button';b.addEventListener('click',fn);return b;};
 const dialog=el('dialog');dialog.className='copper-sky-dialog';dialog.setAttribute('aria-label','Sky settings and location');
 const css=el('style',style);dialog.append(css);
 const header=el('header');const heading=el('h2','Sky observatory');header.append(heading,button('Close',()=>dialog.close()));dialog.append(header);
 const nav=el('div');nav.className='copper-tabs';const body=el('div');body.className='copper-body';dialog.append(nav,body);
 const footer=el('footer'),actions=el('div');actions.className='copper-row';
 if(targetAction)actions.append(el('span','Aimed object'),targetAction);
 footer.append(actions,button('Exit sky show',()=>{dialog.close();onExit?.();}));dialog.append(footer);
 const display=el('section'),place=el('section');body.append(display,place);
 const setTab=(view)=>{display.hidden=view!=='settings';place.hidden=view!=='location';settings.setAttribute('aria-pressed',String(!display.hidden));where.setAttribute('aria-pressed',String(!place.hidden));};
 const settings=button('Settings',()=>setTab('settings'));const where=button('Location',()=>setTab('location'));nav.append(settings,where);setTab('settings');
 for(const event of ['pointerdown','pointerup','click','dblclick','wheel','keydown','keyup'])dialog.addEventListener(event,e=>e.stopPropagation());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();}});
 doc.body.append(dialog);
 const syncers=[];
 function change(k,v){preferences[k]=setting(k,v);write(doc,settingsKey,preferences);onSettings?.(k);}
 const presetNote=el('small');presetNote.setAttribute('role','status');
 const preset=el('select');preset.setAttribute('aria-label','Sky preset');
 const choose=el('option','Choose a preset');choose.value='';preset.append(choose);
 for(const [key,[caption]] of Object.entries(skyPresets)){const opt=el('option',caption);opt.value=key;preset.append(opt);}
 const applyPreset=button('Apply preset',()=>{
  const selected=skyPresets[preset.value];if(!selected)return;
  Object.assign(preferences,bare,selected[1]);write(doc,settingsKey,preferences);
  clearPins?.();for(const sync of syncers)sync();onSettings?.('preset');
  if(infoDetails)infoDetails.open=preset.value==='meteor';
  presetNote.textContent=selected[0]+' applied. Saved pins cleared.';
 });
 applyPreset.disabled=true;
 preset.onchange=()=>{const chosen=skyPresets[preset.value];applyPreset.disabled=!chosen;presetNote.textContent=chosen?.[2]||'';};
 display.append(el('h3','Sky presets'));row(display).append(preset,applyPreset);
 row(display).append(button('Clear saved pins',()=>{clearPins?.();presetNote.textContent='Saved names and lines cleared. Display settings kept.';}));
 display.append(el('small','Applying a preset clears saved name and line pins. It keeps your location, cloud cover, and tracer size and variation.'),presetNote);
 function row(parent,cls=''){const r=el('div');r.className='copper-row '+cls;parent.append(r);return r;}
 function check(parent,k,name){const label=el('label'),i=el('input');i.type='checkbox';i.checked=preferences[k];syncers.push(()=>{i.checked=preferences[k];});i.addEventListener('change',()=>change(k,i.checked));label.append(i,doc.createTextNode(' '+name));parent.append(label);return i;}
 const label=el('label','Label coverage '), density=el('select');for(const [name,value] of [['Minimal','minimal'],['All','all']]){const o=el('option',name);o.value=value;density.append(o);}density.value=preferences.density;syncers.push(()=>{density.value=preferences.density;});density.onchange=()=>change('density',density.value);label.append(density);display.append(el('h3','Labels and guide stars'));const top=row(display);check(top,'names','Automatic names');top.append(label);check(row(display),'keyStars','Brighten key guide stars');check(row(display),'gazeNames','Faint name hints on look');
 display.append(el('small','Minimal uses the zodiac and key guide constellations. Faint outlines help you guess. Click to reveal names and pin lines, or opt in to faint name hints.'));
 display.append(el('h3','Planets and comets'));const objects=row(display);check(objects,'planets','Planets, Sun & Moon');check(objects,'planetNames','Planet names');check(objects,'comets','Comet tracks');check(objects,'cometNames','Comet names');check(objects,'objectHints','Hints on look');
 for(const [prefix,title] of [['zodiac','Zodiac constellations'],['other','Other constellations']]){
  display.append(el('h3',title));const controls=row(display);for(const [name,caption] of [['Names','Names'],['Lines','Lines'],['Highlight','Highlight on look'],['Boost','Brighter stars']])check(controls,prefix+name,caption);
 }
 display.append(el('h3','Meteors'),el('small','Visual settings only. Meteor showers still follow the sky calendar.'));
 for(const [k,name,step] of [['meteors','Event intensity',.25],['trail','Tracer size',.1],['variation','Size variation',.05]]){
  const r=row(display,'copper-range'),label=el('label',name),i=el('input'),o=el('output');i.type='range';i.setAttribute('aria-label',name);i.min=range[k][0];i.max=range[k][1];i.step=step;i.value=preferences[k];
  const update=()=>{o.value=k==='variation'?Math.round(i.value*100)+'%':Number(i.value).toFixed(2).replace(/0+$/,'').replace(/\.$/,'')+'×';};update();syncers.push(()=>{i.value=preferences[k];update();});i.oninput=()=>{change(k,Number(i.value));update();};r.append(label,i,o);
 }
 display.append(el('h3','Weather'));const weatherLabel=el('label','Simulated cloud cover '),weather=el('select');for(const [title,v] of [['Clear','clear'],['Drifting clouds','cloudy'],['Random weather','random']]){const o=el('option',title);o.value=v;weather.append(o);}weather.value=preferences.weather;weather.onchange=()=>change('weather',weather.value);weatherLabel.append(weather);display.append(weatherLabel,el('small','Changes cloud cover only. This is not a local weather forecast.'));
 const infoDetails=skyInfo?el('details'):null;
 if(infoDetails){infoDetails.append(el('summary','Sky information'),skyInfo);display.append(infoDetails);}
 const current=el('p'),notice=el('small');notice.setAttribute('role','status');place.append(el('h3','Observing from'),current);
 const presets=el('select');presets.setAttribute('aria-label','Observatory presets');const byId=getSites();for(const [i,s] of byId.entries()){const o=el('option',s.name);o.value=i;presets.append(o);}row(place).append(presets,button('Use observatory',()=>apply(byId[Number(presets.value)])));
 function currentText(){const s=getObserver();current.textContent=s.name+' · '+s.latitude.toFixed(4)+'°, '+s.longitude.toFixed(4)+'°';}
 let request=null,version=0,disposed=false;
 function cancel(){version++;request?.abort();request=null;}
 function apply(s){const valid=validateObserver(s);if(!valid)return;cancel();results.replaceChildren();write(doc,siteKey,valid);setObserver(valid);currentText();notice.textContent='Now observing from '+valid.name+'.';}
 place.append(el('h3','Search a town or postcode'));
 const form=el('form'),town=el('input');town.type='search';town.required=true;town.minLength=2;town.maxLength=100;town.placeholder='e.g. Manchester, UK';town.setAttribute('aria-label','Town or postcode');const submit=el('button','Find places');submit.type='submit';form.append(town,submit);place.append(form);
 const results=el('div');results.className='copper-row';place.append(results);
 const credit=el('a','Place search: Open-Meteo / GeoNames');credit.href='https://open-meteo.com/en/docs/geocoding-api';credit.target='_blank';credit.rel='noopener noreferrer';const small=el('small');small.append(credit);place.append(small);
 form.onsubmit=async e=>{
  e.preventDefault();cancel();const ticket=version;const q=town.value.trim();if(q.length<2)return;
  request=new AbortController();results.replaceChildren();notice.textContent='Looking up places…';
  const url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.searchParams.set('name',q);url.searchParams.set('count','7');url.searchParams.set('language','en');url.searchParams.set('format','json');
  const timer=setTimeout(()=>request?.abort(),9000);
  try{const r=await fetch(url,{signal:request.signal});if(!r.ok)throw Error('lookup');const j=await r.json();if(ticket!==version)return;
   for(const s of j.results||[]){const valid=validateObserver({name:[...new Set([s.name,s.admin1,s.country].filter(Boolean))].join(', '),latitude:s.latitude,longitude:s.longitude,heightMetres:s.elevation});if(valid)results.append(button(valid.name,()=>apply(valid)));}
   notice.textContent=results.children.length?'Choose the matching place.':'No matching places. Try adding a country, or paste coordinates.';
  }catch{if(ticket===version)notice.textContent='Place search is unavailable. Try an observatory or paste coordinates.';}
  finally{clearTimeout(timer);if(ticket===version)request=null;}
 };
 place.append(el('h3','Coordinates, map links or what3words'));
 const coord=el('input');coord.type='text';coord.placeholder='Latitude, longitude or map link';coord.setAttribute('aria-label','Coordinates or map link');
 const words=el('a','Open what3words map');words.href='https://what3words.com/';words.target='_blank';words.rel='noopener noreferrer';
 row(place).append(coord,button('Use coordinates',()=>{const s=parseCoordinates(coord.value);if(s)apply(s);else{const t=coord.value.trim().replace(/^\/\/\//,'');if(/^[\p{L}\p{M}-]+\.[\p{L}\p{M}-]+\.[\p{L}\p{M}-]+$/u.test(t)){words.href='https://what3words.com/'+encodeURIComponent(t);notice.textContent='Open the three-word square on the map, then paste its latitude and longitude here.';}else notice.textContent='Enter decimal latitude and longitude, or paste a full map link.';}}));
 row(place).append(words,button('Use my location',()=>{cancel();const ticket=version;const geo=doc.defaultView?.navigator?.geolocation;if(!geo){notice.textContent='Device location is unavailable here. Paste coordinates instead.';return;}notice.textContent='Waiting for location permission…';geo.getCurrentPosition(({coords:c})=>{if(ticket===version&&!disposed)apply({name:'My location',latitude:c.latitude,longitude:c.longitude,heightMetres:c.altitude});},()=>{if(ticket===version)notice.textContent='Could not use device location. Paste coordinates instead.';},{timeout:8500,maximumAge:60000});}));
 place.append(el('small','Includes full map links with coordinates. Three-word lookups stay on the what3words map.'),notice);
 const trigger=button('',()=>{if(dialog.open)return;doc.exitPointerLock?.();onOpen?.();currentText();notice.textContent='';dialog.showModal();trigger.setAttribute('aria-expanded','true');});
 trigger.title='Sky settings and location';trigger.setAttribute('aria-label',trigger.title);trigger.setAttribute('aria-haspopup','dialog');trigger.setAttribute('aria-expanded','false');
 trigger.style.cssText='display:inline-grid;place-items:center;width:34px;height:34px;border:1px solid #83c9ef99;border-radius:50%;color:#cbefff;background:#173b5cdd;box-shadow:inset 0 1px 0 #aceeff47,0 0 12px #75bcf342;cursor:pointer;';
 const ns='http://www.w3.org/2000/svg',svg=doc.createElementNS(ns,'svg');for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:'19',height:'19',fill:'none',stroke:'currentColor','stroke-width':'1.5','aria-hidden':'true'}))svg.setAttribute(k,v);
 const ring=doc.createElementNS(ns,'circle');ring.setAttribute('cx','12');ring.setAttribute('cy','12');ring.setAttribute('r','9');const arcs=doc.createElementNS(ns,'path');arcs.setAttribute('d','M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18');svg.append(ring,arcs);trigger.append(svg);
 dialog.addEventListener('close',()=>{cancel();trigger.setAttribute('aria-expanded','false');if(trigger.isConnected)trigger.focus({preventScroll:true});});
 return {trigger,isOpen:()=>dialog.open,close(){if(dialog.open)dialog.close();cancel();},dispose(){disposed=true;cancel();dialog.remove();}};
}
