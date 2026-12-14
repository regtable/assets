import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createReadStream,existsSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {dirname,resolve,extname} from 'node:path';
const req=createRequire(import.meta.url);
const {chromium}=req(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const three=process.env.DOME_THREE_ROOT||resolve(dirname(req.resolve('three')),'..');
const out=resolve(process.env.BOOKSHELF_QA_OUT||'bookshelf-qa-output');
const server=createServer((request,res)=>{
 const pathname=decodeURIComponent(new URL(request.url,'http://local').pathname);
 const pair=pathname==='/'?[root,'tests/library-director.html']:pathname.startsWith('/three/')?[three,pathname.slice(7)]:[root,pathname.slice('/dots/'.length)];
 const path=resolve(...pair);if(!path.startsWith(pair[0]+'/')||!existsSync(path)){res.writeHead(404).end();return;}
 const types={'.html':'text/html','.mjs':'application/javascript','.js':'application/javascript','.svg':'image/svg+xml','.json':'application/json','.glb':'model/gltf-binary'};
 res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream','Access-Control-Allow-Origin':'*'});
 createReadStream(path).pipe(res);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 mkdirSync(out,{recursive:true});browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1040,height:670}});
 await page.route('https://raw.githubusercontent.com/regtable/assets/main/retro-road/dome/**',async route=>{
  const suffix=route.request().url().split('/main/dots/')[1];await route.fulfill({response:await page.request.get(origin+'/dots/'+suffix)});
 });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin);await page.waitForFunction(()=>!!window.libraryDirectorQA);
 if(process.env.DOME_STAIRS_QA){
  const result=await page.evaluate(()=>libraryDirectorQA.stairs());
  console.log(JSON.stringify(result,null,2));assert.deepEqual(errors,[]);
  if(process.env.DOME_STAIRS_QA!=='measure'){
   assert.equal(result.counts.length,3);
   assert.ok(result.counts.every(x=>x.samples>=800&&x.blockedMoves===0),JSON.stringify(result));
   assert.ok(result.counts.some(x=>x.shellHits>0)&&result.restored>0);
   assert.equal(result.rails,3);assert.equal(result.wrapTransitions,3);
  }
 }else{
 const artwork=await page.evaluate(()=>libraryDirectorQA.prepareRail());
 await page.screenshot({path:resolve(out,'rail-in-dome.png')});
 const result=await page.evaluate(()=>libraryDirectorQA.run());assert.deepEqual(errors,[]);
 console.log(JSON.stringify({browser:browser.version(),artwork,...result},null,2));
 }
}finally{await browser?.close();server.close();}
