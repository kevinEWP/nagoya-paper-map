import {createServer} from 'node:http';
import {createReadStream,existsSync,mkdirSync,statSync} from 'node:fs';
import {writeFile,rename,readFile,mkdtemp} from 'node:fs/promises';
import {dirname,extname,join,resolve,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {tmpdir} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';

const root=dirname(fileURLToPath(import.meta.url));
const edge=process.env.EDGE_PATH || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const ffmpeg=process.env.FFMPEG_PATH || join(root,'vendor','package','ffmpeg.exe');
const type={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.css':'text/css; charset=utf-8'};
const server=createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  const file=resolve(root,'.'+(url.pathname==='/'?'/index.html':decodeURIComponent(url.pathname)));
  if(!file.startsWith(root+sep)||!existsSync(file)||!statSync(file).isFile()){res.writeHead(404).end();return}
  res.writeHead(200,{'content-type':type[extname(file)]||'application/octet-stream'});
  createReadStream(file).pipe(res);
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const origin='http://127.0.0.1:'+server.address().port;
const profile=await mkdtemp(join(tmpdir(),'nagoya-render-'));
mkdirSync(profile,{recursive:true});
const chrome=spawn(edge,[
  '--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking',
  '--disable-background-timer-throttling','--disable-renderer-backgrounding','--enable-unsafe-swiftshader',
  '--remote-debugging-port=0','--user-data-dir='+profile,origin+'/?export'
],{cwd:root,windowsHide:true,stdio:['ignore','ignore','pipe']});
let socket,encoder;
const devtools=awaitableDevTools();
async function awaitableDevTools(){
  let url='', err='';
  chrome.stderr.setEncoding('utf8');
  chrome.stderr.on('data',chunk=>{err+=chunk;url=err.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)/)?.[1]||url});
  for(let i=0;i<500;i++){
    if(chrome.exitCode!==null)throw new Error('Edge exited: '+err.slice(-2000));
    if(!url)url=(await readFile(join(profile,'DevToolsActivePort'),'utf8').catch(()=>'')).trim().split(String.fromCharCode(10))[0].trim();
    if(url){
      const tabs=await fetch('http://127.0.0.1:'+url+'/json/list').then(r=>r.json()).catch(()=>[]);
      const page=tabs.find(x=>x.type==='page');
      if(page)return page.webSocketDebuggerUrl;
    }
    await delay(100);
  }
  throw new Error('Timed out opening Edge: '+err.slice(-2000));
}
function client(ws){
  let seq=0;const calls=new Map();
  ws.addEventListener('message',event=>{
    const response=JSON.parse(event.data), call=calls.get(response.id);
    if(!call)return;
    calls.delete(response.id);
    if(response.error)call.reject(new Error(response.error.message));else call.resolve(response.result);
  });
  return (method,params)=>new Promise((resolve,reject)=>{
    const id=++seq;calls.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
}
try{
  socket=new WebSocket(await devtools);
  await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true})});
  const send=client(socket);
  await send('Page.navigate',{url:origin+'/?export'});
  async function evaluate(expression){
    const r=await send('Runtime.evaluate',{expression,returnByValue:true});
    if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  }
  for(let i=0;;i++){
    const status=await evaluate('window.filmReady ? "ready" : window.filmError || ""');
    if(status==='ready')break;
    if(status)throw new Error(status);
    if(i>=300)throw new Error('Film did not initialize');
    await delay(150);
  }
  console.log('Clearance audit',await evaluate('window.clearanceAudit'));
  const mode=process.argv[2]||'preview';
  if(mode==='preview'){
    const folder=join(root,'vendor','previews');mkdirSync(folder,{recursive:true});
    const samples=process.argv.length>3?process.argv.slice(3).map(Number):[1,2.2,3.45,5.5,6.75,8.2,8.9,12.7,14.3,16.8,19.3,26,27.5,32.6,39.25,42.55,43.25,44.5,51.6,54.1,58.86,59.7];
    for(const [i,time] of samples.entries()){
      const frame=await evaluate('renderAt('+time+',.94)');
      await writeFile(join(folder,'frame-'+String(i).padStart(2,'0')+'.jpg'),Buffer.from(frame,'base64'));
    }
    console.log('Wrote '+samples.length+' verification frames');
  }else if(mode==='export'){
    const fps=24, frames=fps*await evaluate('window.filmDuration');
    const draft=join(root,'nagoya-new-map-render.mp4');
    encoder=spawn(ffmpeg,[
      '-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0',
      '-an','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','19',
      '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart','nagoya-new-map-render.mp4'
    ],{cwd:root,windowsHide:true,stdio:['pipe','inherit','inherit']});
    const finished=once(encoder,'exit');encoder.stdin.on('error',error=>console.error(error.message));
    for(let frame=0;frame<frames;frame++){
      const data=await evaluate('renderAt('+(frame/fps)+',.91)');
      if(!encoder.stdin.write(Buffer.from(data,'base64')))await once(encoder.stdin,'drain');
      if((frame+1)%120===0)console.log('Rendered '+(frame+1)+' / '+frames);
    }
    encoder.stdin.end();
    const [status]=await finished;
    if(status!==0)throw new Error('FFmpeg exited: '+status);
    await rename(draft,join(root,'名古屋旅遊-行程對調版.mp4'));
  }else throw new Error('Use preview or export');
}finally{
  socket?.close();chrome.kill();encoder?.kill();server.close();
}
