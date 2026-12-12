import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createReadStream,existsSync,mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {dirname,resolve,extname} from 'node:path';
const req=createRequire(import.meta.url);
const {chromium}=req(process.env.PLAYWRIGHT_MODULE||'playwright');
const dots=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const fallback=resolve(process.env.DOME_ASSET_ROOT||dots);
const three=process.env.DOME_THREE_ROOT||resolve(dirname(req.resolve('three')),'..');
const prop=resolve(process.env.MAZE_PROP_ROOT||dots);
const out=resolve(process.env.MAZE_QA_OUT||'yellow-annex-qa');
const mime={'.html':'text/html','.mjs':'application/javascript','.js':'application/javascript','.svg':'image/svg+xml','.json':'application/json','.glb':'model/gltf-binary','.jpg':'image/jpeg','.webp':'image/webp','.png':'image/png'};
const server=createServer((request,res)=>{
 const pathname=decodeURIComponent(new URL(request.url,'http://local').pathname);
 const options=pathname.startsWith('/three/')?[[three,pathname.slice(7)]]:pathname.startsWith('/props/')?[[prop,pathname.slice(7)]]:[[dots,pathname.slice(6)],[fallback,pathname.slice(6)]];
 let path;for(const [base,sub] of options){const candidate=resolve(base,sub);if(candidate.startsWith(base+'/')&&existsSync(candidate)){path=candidate;break;}}
 if(!path){res.writeHead(404).end();return;}
 res.writeHead(200,{'Content-Type':mime[extname(path)]||'application/octet-stream','Access-Control-Allow-Origin':'*'});createReadStream(path).pipe(res);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 mkdirSync(out,{recursive:true});
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:1152,height:700}});
 await page.route('https://raw.githubusercontent.com/regtable/assets/main/retro-road/dome/**',async route=>{
  const suffix=route.request().url().split('/main/dots/')[1];await route.fulfill({response:await page.request.get(origin+'/dots/'+suffix)});
 });
 if(process.env.MAZE_PROP_ROOT)await page.route('https://raw.githubusercontent.com/regtable/assets/main/retro-road/**',async route=>{
  const name=new URL(route.request().url()).pathname.split('/').at(-1);await route.fulfill({response:await page.request.get(origin+'/props/'+name)});
 });
 const errors=[],oldArt=[];page.on('pageerror',e=>errors.push(e.message));
 page.on('request',r=>{if(/maze-mirror-art\/img\/|maze-textures\/(?:lobby-clock|check-in|room-directory|sunset-poster|daily-events|gold-tracery)\.jpg|delyria-delights-sold-out/.test(r.url()))oldArt.push(r.url());});
 await page.goto(origin+'/dots/tests/yellow-annex.html');await page.waitForFunction(()=>!!window.yellowAnnexQA);
 const start=await page.evaluate(()=>yellowAnnexQA.start());assert.equal(start.dressing,2);assert(start.exhibitCount>=12);
 await page.screenshot({path:resolve(out,'arrival.png')});
 const exhibit=await page.evaluate(()=>yellowAnnexQA.exhibit());assert.equal(exhibit.archive,151);
 await page.screenshot({path:resolve(out,'mirror-exhibit.png')});
 const result=await page.evaluate(()=>yellowAnnexQA.play());assert.deepEqual(errors,[]);assert.deepEqual(oldArt,[],'legacy imagery was requested');
 console.log(JSON.stringify({browser:browser.version(),...start,...exhibit,...result},null,2));
}finally{await browser?.close();server.close();}
