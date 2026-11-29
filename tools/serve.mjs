import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const assets = new Map([
  ["/",["index.html","text/html; charset=utf-8"]],
  ["/index.html",["index.html","text/html; charset=utf-8"]],
  ["/public-demo.js",["public-demo.js","text/javascript; charset=utf-8"]],
  ["/public-demo.css",["public-demo.css","text/css; charset=utf-8"]],
  ["/src/domain.js",["src/domain.js","text/javascript; charset=utf-8"]],
  ["/src/errors.js",["src/errors.js","text/javascript; charset=utf-8"]],
]);
const server=createServer(async(req,res)=>{
  if(req.method!=="GET"&&req.method!=="HEAD"){res.writeHead(405);res.end();return;}
  const pathname=new URL(req.url,"http://localhost").pathname;
  const asset=assets.get(pathname);
  if(!asset){res.writeHead(404);res.end("Not found");return;}
  try{
    const bytes=await readFile(new URL("../"+asset[0],import.meta.url));
    res.writeHead(200,{"Content-Type":asset[1],"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});
    res.end(req.method==="HEAD"?undefined:bytes);
  }catch{res.writeHead(500);res.end("Unable to read public asset");}
});
server.listen(4173,"127.0.0.1",()=>console.log("Public demo: http://127.0.0.1:4173"));
for(const signal of ["SIGINT","SIGTERM"])process.on(signal,()=>server.close(()=>process.exit(0)));
