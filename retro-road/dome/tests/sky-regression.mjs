import {createServer} from 'node:http';
import {createReadStream,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const repo=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const old=process.env.DOME_BASELINE_DOTS&&resolve(process.env.DOME_BASELINE_DOTS);
const three=process.env.DOME_THREE_ROOT?resolve(process.env.DOME_THREE_ROOT):resolve(dirname(require.resolve('three')),'..');
const server=createServer((req,res)=>{
 const pathname=decodeURIComponent(new URL(req.url,'http://local').pathname);
 const [mount,sub]=pathname.slice(1).split(/\/(.*)/s);
 const root={repo,three,live:old}[mount];
 const path=root&&sub&&resolve(root,sub);
 if(!path||!path.startsWith(root+'/')||!existsSync(path)){res.writeHead(404).end();return;}
 const mime=path.endsWith('.html')?'text/html':/\.m?js$/.test(path)?'text/javascript':path.endsWith('.json')?'application/json':'application/octet-stream';
 res.writeHead(200,{'Content-Type':mime,'Access-Control-Allow-Origin':'*'});
 createReadStream(path).pipe(res);
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage(process.env.DOME_NARROW_VIEWPORT?{viewport:{width:390,height:844},hasTouch:true}:{});
 // Keep fixtures offline: the runtime still requests its original published URLs.
 await page.route('https://raw.githubusercontent.com/regtable/assets/main/retro-road/dome/**',async route=>{const suffix=route.request().url().split('/main/dots/')[1];await route.fulfill({response:await page.request.get(origin+'/repo/dots/'+suffix)});});
 await page.route('https://geocoding-api.open-meteo.com/v1/search?**',async route=>{
  if(new URL(route.request().url()).searchParams.get('name')!=='Manchester')return route.abort();
  return route.fulfill({json:{results:[{name:'Manchester',admin1:'England',country:'United Kingdom',latitude:53.48,longitude:-2.24}]},headers:{'access-control-allow-origin':'*'}});
 });
 page.on('pageerror',e=>console.error(e.stack));page.on('console',e=>{console.error(e.text());});
 const baseline=process.argv.includes('--baseline');if(baseline&&!old)throw Error('Set DOME_BASELINE_DOTS to the dots directory of the baseline checkout.');
 const url=origin+'/repo/dots/tests/'+(baseline?'sky-regression.html?baseline&':'sky-click-regression.html?')+(process.argv.includes('--gpu-warm')?'gpuWarm':'');
 await page.goto(url);
 await page.waitForFunction(()=>typeof window.run==='function',{timeout:15000});
 const r=await page.evaluate(()=>window.run());
 if(!baseline){await page.goto(url+'&cacheOnly');await page.waitForFunction(()=>typeof window.run==='function');r.reloaded=await page.evaluate(()=>window.run());}
 console.log(JSON.stringify(r,null,2));
}finally{await browser?.close();server.close();}
