import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {dirname,resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import os from 'node:os';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const here=dirname(fileURLToPath(import.meta.url));
const dots=resolve(here,'..');
const room=process.env.BOOKSHELF_MODULE||resolve(dots,'shows/infinite-bookshelves.mjs');
const three=process.env.DOME_THREE_ROOT||resolve(dirname(require.resolve('three')),'..');
const out=resolve(process.env.BOOKSHELF_QA_OUT||'bookshelf-qa-output');
const mime={'.html':'text/html','.mjs':'application/javascript','.js':'application/javascript','.svg':'image/svg+xml','.json':'application/json'};
const remote=/^https:\/\//.test(room);
const server=createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname;
 try{
  if(path==='/room'&&remote){
   // Keep the page import same-origin; the tested HTTP module imports itself from its real CDN URL.
   res.writeHead(200,{'Content-Type':'application/javascript'});
   return res.end('export * from '+JSON.stringify(room));
  }
  let file;
  if(path==='/')file=resolve(here,'library-regression.html');
  if(path==='/room')file=room;
  if(path==='/board')file=resolve(dots,'boards/infinite-bookshelves.svg');
  if(path.startsWith('/three/')){
   const sub=resolve(three,decodeURIComponent(path.slice(7)));
   if(sub.startsWith(three+'/'))file=sub;
  }
  if(!file){res.writeHead(404).end();return;}
  const data=await readFile(file);
  res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream'});
  res.end(data);
 }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
await mkdir(out,{recursive:true});
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const report={browser:browser.version(),timing:'12 animation-frame samples per view (2 if quick mode); renderer submit time excludes GPU completion',sdk:'injected recorder mock; no account or audio generation',platform:`${os.type()} ${os.release()} ${os.arch()}`,cpu:os.cpus()[0]?.model,room:remote?room:'local module',modes:{}};
 const board=await browser.newPage({viewport:{width:768,height:335}});
 const br=await board.goto(process.env.BOOKSHELF_PUBLIC_BOARD||origin+'/board');
 if(br.ok())await board.screenshot({path:resolve(out,'rail-board.png')});
 report.railBoard=br.ok()?'rendered':'not present';
 await board.close();
 for(const touch of [false,true]){
  const name=touch?'touch':'desktop';
  const page=await browser.newPage(touch?{viewport:{width:412,height:780},hasTouch:true,isMobile:true,deviceScaleFactor:1}:{viewport:{width:920,height:584},deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>{console.error(e.stack);errors.push(e.message);});
  const center=()=>({x:page.viewportSize().width/2,y:page.viewportSize().height/2});
  const clickCenter=()=>touch?page.touchscreen.tap(center().x,center().y):page.mouse.click(center().x,center().y);
  const saved=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith('library-clip:'))));
  const sdkCalls=()=>page.evaluate(()=>window.libraryQA.calls.slice());
  const run=(fn)=>page.evaluate(fn);
  page.on('console',m=>{if(m.text().startsWith('geometry:'))console.error(m.text());});
  await page.goto(origin+(process.env.BOOKSHELF_QA_QUICK?'/?quick':''));await page.waitForFunction(()=>!!window.libraryQA);
  if(!touch){
   console.error('checking all three helix paths and geometry');
   await run(()=>window.libraryQA.movement());
   await page.screenshot({path:resolve(out,'plinth-down.png')});
   await run(()=>window.libraryQA.viewHigh());
   await page.screenshot({path:resolve(out,'high-turn-fog.png')});
  }
  const dialog=page.getByRole('dialog',{name:'Choose an audiobook'});
  const title=dialog.getByRole('heading');
  const volumes=dialog.locator('button[aria-pressed]');
  const input=dialog.getByRole('spinbutton');
  const submit=dialog.getByRole('button',{name:'Generate or play page'});
  const status=dialog.locator('[aria-live]');
  const choose=(i)=>volumes.nth(i).click();
  async function openShelf(){
   await run(()=>window.libraryQA.shelf());await clickCenter();
   await dialog.waitFor({state:'visible',timeout:4500});
   assert.equal(await volumes.count(),4,'exactly four covers');
  }
  console.error('checking '+name+' shelf and audiobook paths');
  await run(()=>window.libraryQA.shelf());
  if(!touch)await page.screenshot({path:resolve(out,'bookcase-detail.png')});
  if(touch){
   const {x,y}=center();
   await page.evaluate(([x,y])=>{
    const canvas=document.querySelector('canvas'),send=(type,clientX)=>canvas.dispatchEvent(new PointerEvent(type,{isPrimary:true,pointerId:29,pointerType:'touch',button:0,bubbles:true,clientX,clientY:y}));
    send('pointerdown',x);send('pointermove',x+44);send('pointermove',x);send('pointerup',x);
   },[x,y]);
  }else{
   const {x,y}=center();
   await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+48,y,{steps:6});await page.mouse.move(x,y,{steps:6});await page.mouse.up();
  }
  assert.equal(await dialog.isVisible(),false,'drag-return must not open a shelf');
  await clickCenter();await dialog.waitFor({state:'visible',timeout:4500});
  const header=await title.innerText();
  const covers=await volumes.allTextContents();
  const coverTitles=await volumes.locator('span').allTextContents();
  const box=await dialog.boundingBox(),vp=page.viewportSize();
  assert.ok(Math.abs(box.x+box.width/2-vp.width/2)<2&&Math.abs(box.y+box.height/2-vp.height/2)<2,'modal must be viewport centered');
  const boxes=await Promise.all(Array.from({length:4},(_,i)=>volumes.nth(i).boundingBox()));
  assert.ok(boxes[0].x===boxes[2].x&&boxes[1].x===boxes[3].x&&boxes[0].y===boxes[1].y&&boxes[2].y===boxes[3].y&&boxes[0].x<boxes[1].x&&boxes[0].y<boxes[2].y,'covers must form a 2×2 grid');
  if(!touch)await page.screenshot({path:resolve(out,'shelf-modal.png')});
  await choose(0);
  assert.equal(await input.evaluate(e=>e.ownerDocument.activeElement===e),true,'choose book focuses page input');
  await input.fill('0');await submit.click();
  assert.equal(await input.evaluate(e=>e.validity.rangeUnderflow),true,'zero is invalid');assert.equal((await sdkCalls()).length,0);
  await input.fill('1.5');await submit.click();
  assert.equal(await input.evaluate(e=>e.validity.stepMismatch),true,'fraction is invalid');assert.equal((await sdkCalls()).length,0);
  await input.fill('2');await submit.click();await page.waitForFunction(()=>/page 1/i.test(window.libraryQA.status()));assert.equal((await sdkCalls()).length,0,'cannot extend a missing predecessor');
  for(let i=0;i<4;i++){
   await choose(i);await submit.click();await page.waitForFunction((book)=>window.libraryQA.status().includes('Playing '+book+', page 1'),coverTitles[i],{timeout:6000});
  }
  console.error(name+' generated first pages for four books');
  const beforeExt=await sdkCalls();assert.equal(beforeExt.filter(c=>c.kind==='generate').length,4);
  assert.ok(beforeExt.filter(c=>c.kind==='generate').every(c=>/intro|introduce/i.test(JSON.stringify(c))), 'page 1 calls ask for introduction');
  const first=beforeExt.find(c=>c.kind==='play').id;
  await choose(0);await input.fill('2');await submit.click();await page.waitForFunction(()=>/page 2/.test(window.libraryQA.status()));
  const extended=(await sdkCalls()).find(c=>c.kind==='extend');
  assert.equal(extended.clipId,first,'extension must use saved immediate predecessor');
  assert.ok((await sdkCalls()).some(c=>c.kind==='stop'),'rotating local playback stops owned narration');
  if(touch)await dialog.getByRole('button',{name:'Close'}).tap();else await page.keyboard.press('Escape');
  await dialog.waitFor({state:'hidden'});
  if(!touch){
   await run(()=>window.libraryQA.revisitShelf());await clickCenter();await dialog.waitFor({state:'visible',timeout:4500});
   assert.equal(await title.innerText(),header,'case address survives streamed turn recycling');
   assert.deepEqual(await volumes.allTextContents(),covers,'covers survive streamed turn recycling');
   await page.keyboard.press('Escape');await dialog.waitFor({state:'hidden'});
  }
  await run(()=>window.libraryQA.reopen());await openShelf();
  assert.equal(await title.innerText(),header,'same case must persist across cold room recreation');
  assert.deepEqual(await volumes.allTextContents(),covers,'same covers must persist across cold room recreation');
  await choose(0);await input.fill('2');const beforeReplay=await sdkCalls();await submit.click();await page.waitForFunction(()=>/page 2/.test(window.libraryQA.status()));
  assert.equal((await sdkCalls()).filter(c=>['extend','generate'].includes(c.kind)).length,beforeReplay.filter(c=>['extend','generate'].includes(c.kind)).length,'cached page plays without generation');
  await run(()=>window.libraryQA.defer());await input.fill('3');await submit.click();
  await page.waitForFunction(()=>/Generating/.test(window.libraryQA.status()));
  const countWhenLeaving=(await sdkCalls()).filter(c=>c.kind==='play').length;
  await run(()=>window.libraryQA.leave());await run(()=>window.libraryQA.resolve());
  await dialog.waitFor({state:'hidden'});
  const clips=await saved();
  assert.ok(Object.keys(clips).some(k=>k.endsWith('/page/3')),'late SDK result saved for next visit');
  assert.equal((await sdkCalls()).filter(c=>c.kind==='play').length,countWhenLeaving,'late SDK result must not autoplay');
  await run(()=>{window.libraryQA.reopen();window.libraryQA.shelf();window.libraryQA.inward();});
  await clickCenter();await clickCenter();
  try{await run(()=>window.libraryQA.finishJump());}catch(error){
   const trace=await run(()=>window.libraryQA.pointerTrace.slice(-8));
   throw Error(error.message+'; pointer events: '+JSON.stringify(trace));
  }
  const base=await run(()=>window.libraryQA.report),teardown=await run(()=>window.libraryQA.teardown());
  assert.ok(teardown.memoryAfter.geometries<=teardown.memoryBefore.geometries+1,'geometry memory grows across teardown: '+JSON.stringify(teardown));
  assert.ok(teardown.memoryAfter.textures<=teardown.memoryBefore.textures+1,'texture memory grows across teardown: '+JSON.stringify(teardown));
  assert.equal(teardown.pendingSDK,0);
  assert.deepEqual(errors,[]);
  report.modes[name]={...base,teardown,header,covers,clips:Object.keys(clips),calls:(await sdkCalls()).map(c=>c.kind)};
  await page.close();
 }
 await writeFile(resolve(out,'library-qa.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify(report,null,2));
}finally{await browser?.close();server.close();}
