import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {legacyRedirects} from './editorial.mjs';
const root=fileURLToPath(new URL('../dist/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.svg':'image/svg+xml','.webp':'image/webp','.xml':'application/xml','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
const routes=new Map(legacyRedirects().map(r=>[r.from.replace(/\/$/,''),r]));
const server=http.createServer(async(req,res)=>{
 try {
  const url=new URL(req.url,'http://localhost');
  const pathname=decodeURIComponent(url.pathname);
  const route=routes.get(pathname.replace(/\/$/,''));
  if(route && route.status===301){res.writeHead(301,{Location:route.to+url.search});res.end();return;}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
  let file=path.resolve(root,'.'+pathname);
  if(!file.startsWith(root)&&file!==path.resolve(root))throw Error();
  if(route?.status===410){file=path.join(root,'410.html');res.statusCode=410;}
  else if((await fs.stat(file)).isDirectory())file=path.join(file,'index.html');
  const data=await fs.readFile(file);res.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');res.end(req.method==='HEAD'?undefined:data);
 }catch{res.writeHead(404,{'content-type':'text/html; charset=utf-8'});res.end(await fs.readFile(path.join(root,'404.html')).catch(()=>''));}
});
const port=Number(process.env.PORT||4173);
server.listen(port,'127.0.0.1',()=>console.log(`http://127.0.0.1:${port}/`));
