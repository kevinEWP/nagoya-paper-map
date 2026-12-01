// [Chinese, English, latitude, longitude, atlas index, paper height in map units]
const places = {
  ngo:['中部國際機場','Chubu Centrair International Airport',34.8583,136.8053,0,1.35],
  tok:['常滑','Tokoname',34.8903,136.8354], ota:['太田川','Otagawa',35.020,136.892],
  jr:['JR 名古屋站','JR Nagoya Station',35.1709,136.8815,1,.63],
  mt:['名鐵名古屋站','Meitetsu Nagoya Station',35.1699,136.8840],
  hi:['廣島站','Hiroshima Station',34.3974,132.4755],
  okayama:['岡山','Okayama',34.666,133.918], osaka:['新大阪','Shin-Osaka',34.733,135.500],
  kyoto:['京都','Kyoto',34.986,135.758], maibara:['米原','Maibara',35.314,136.29],
  meetup:['名古屋站集合點','Nagoya Station Meeting Point',35.16985,136.88285,30,.22],
  wings:['車站附近晚餐・手羽先','Tebasaki Chicken Wings',35.16985,136.88285,12,.34],
  gifu:['岐阜','Gifu',35.43,136.75], gujo:['郡上','Gujo',35.76,136.95],
  shira:['白川鄉荻町合掌村','Ogimachi, Shirakawa-go',36.2551,136.9066,2,3.32],
  tak:['飛驒高山・上三之町','Sanmachi Suji, Hida Takayama',36.1416,137.2596,3,3.03],
  ramen:['高山拉麵','Takayama Ramen',36.1411,137.2582,13,2.0],
  gujo2:['飛驒清見','Hida Kiyomi',36.071,137.065],
  coffee:['BUCYO COFFEE・小倉吐司','BUCYO COFFEE · Ogura Toast',35.16597,136.8894,14,.36],
  yuen:['犬山遊園站','Inuyama-Yuen Station',35.3884,136.9475],
  inu:['犬山城','Inuyama Castle',35.3884,136.9391,4,.93],
  town:['犬山城下町・午餐','Inuyama Castle Town · Lunch',35.383,136.9391,23,.68],
  inust:['犬山站','Inuyama Station',35.3798,136.9453],
  jingu:['神宮前站','Jingu-mae Station',35.1252,136.9127],
  ats:['熱田神宮','Atsuta Jingu Shrine',35.1272,136.9085,5,.76],
  eel:['蓬萊軒神宮店・鰻魚飯','Atsuta Horaiken Jingu · Hitsumabushi',35.12454,136.9082,15,.4],
  castle:['名古屋城','Nagoya Castle',35.1856,136.8991,6,.85],
  kama:['上前津站','Kamimaezu Station',35.1571,136.9063],
  osu:['大須商店街・午餐','Osu Shopping District · Lunch',35.1597,136.8990,7,.58],
  fuj:['藤之丘站','Fujigaoka Station',35.1823,137.0211],
  park:['愛・地球博記念公園站','Ai-Chikyuhaku-Kinen-Koen Station',35.1769,137.0877],
  witch:['吉卜力公園・魔女之谷','Ghibli Park · Valley of Witches',35.17390,137.09276,8,.27],
  mono:['魔法公主之里','Mononoke Village',35.17674,137.09383,9,.23],
  parkfood:['園區午餐','Lunch at Ghibli Park',35.1731,137.0918,27,.145],
  warehouse:['吉卜力大倉庫','Ghibli’s Grand Warehouse',35.173567,137.089350,10,.34],
  dinner:['名古屋站晚餐','Dinner near Nagoya Station',35.1701,136.8845,26,.28],
  breakfast:['名古屋站早餐','Breakfast near Nagoya Station',35.17045,136.8829,24,.25],
  sakae:['榮站','Sakae Station',35.16999,136.90835],
  mitsu:['名古屋榮三越','Nagoya Sakae Mitsukoshi',35.1681,136.9077,21,.45],
  matsu:['松坂屋・午餐','Matsuzakaya Nagoya · Lunch',35.1657,136.9079,22,.43],
  hisaya:['久屋大通公園','Hisaya-odori Park',35.1724,136.9081,11,.68]
};
// [end time, destination, mode, motion seconds, camera distance, intermediate waypoints]
const shots = [
  [4.3,'ngo','land',2.0,6.4],
  [7.5,'mt','meitetsu',2.3,2.4,['tok','ota']],
  [9.8,'meetup','reunion',1.55,1.95],
  [11.0,'wings','walk',.28,1.47],
  [12.35,'coffee','walk',.33,1.65],
  [16.20,'inu','meitetsu',2.14,3.75,['mt','inust','yuen']],
  [17.75,'town','walk',.54,2.25],
  [19.13,'meetup','meitetsu',1.09,2.18,['inust','mt']],
  [21.35,'ats','meitetsu',1.15,2.65,['mt','jingu']],
  [22.14,'eel','walk',.27,1.48],
  [22.93,'meetup','meitetsu',.60,2.18,['jingu','mt']],
  [27.78,'shira','bus',2.65,13.2,['gifu','gujo']],
  [31.88,'tak','bus',1.59,12.7,['gujo2']],
  [33.11,'ramen','walk',.30,7],
  [34.8,'meetup','bus',1.51,2.18,['gujo2','gujo','gifu']],
  [38.3,'castle','walk',1.4,2.9,['meetup']],
  [40.35,'osu','subway',.84,2.55,['sakae','kama']],
  [41.25,'meetup','walk',.59,2.18],
  [45,'witch','linimo',2.72,1.35,['meetup','jr','fuj','park']],
  [46.65,'mono','walk',.43,1.24],
  [47.7,'parkfood','walk',.27,1.09],
  [50.3,'warehouse','walk',.5,1.29],
  [52.0,'dinner','subway',1.25,1.35,['park','fuj','jr']],
  [53.05,'breakfast','walk',.36,1.25,['meetup']],
  [54.28,'mitsu','subway',.57,1.52,['sakae']],
  [55.45,'matsu','walk',.38,1.6],
  [56.63,'hisaya','walk',.38,1.95],
  [57.17,'mt','subway',.48,2.03,['sakae']],
  [57.75,'meetup','walk',.42,2.05],
  [58.90,'ngo','meitetsu',1.09,6.4,['mt','ota','tok']],
  [60,'ngo','takeoff',1.10,7.35]
];
const days = [
  [0,'Day 1','抵達與會合'],
  [11,'Day 2','犬山城與熱田神宮'],
  [22.93,'Day 3','白川鄉與飛驒高山'],
  [34.8,'Day 4','名古屋城與大須'],
  [41.25,'Day 5','吉卜力公園'],
  [52,'Day 6','榮商圈與返程']
];
const modes = {
  land:['桃園 → NGO','TAOYUAN → CENTRAIR','#a34d39'], takeoff:['NGO → 台北','CENTRAIR → TAIPEI','#a34d39'],
  meitetsu:['名鐵','MEITETSU','#ad473e'], bus:['遊覽車','COACH','#337669'], walk:['步行','ON FOOT','#a37236'],
  reunion:['新幹線 ＋ 步行','SHINKANSEN + WALK','#436c88'], subway:['地鐵','SUBWAY','#bd8533'],
  linimo:['東山線 → Linimo','HIGASHIYAMA LINE → LINIMO','#527e6c']
};
const width=1080, height=1920, scale=36, x0=443, y0=199;
const runningTime=60, pace=runningTime/60;
const scene=new THREE.Scene();
scene.background=new THREE.Color('#d8caba');
scene.fog=new THREE.FogExp2('#e4d8c5',.0018);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(width,height,false);
renderer.setPixelRatio(1);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const film=document.getElementById('film'), ctx=film.getContext('2d',{alpha:false});
const camera=new THREE.PerspectiveCamera(37,width/height,.025,800);
const sunlight=new THREE.DirectionalLight('#fff0d9',2.1);
sunlight.castShadow=true;
sunlight.shadow.mapSize.set(1536,1536);
sunlight.shadow.bias=-.00024;
sunlight.shadow.normalBias=.006;
sunlight.shadow.radius=3;
scene.add(sunlight,sunlight.target,new THREE.HemisphereLight('#fff6e4','#a39878',1.75));
const lerp=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp;
const ease=x=>{x=clamp(x,0,1);return x*x*x*(x*(x*6-15)+10)};
const smooth=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
const tile=(lat,lon)=>[(lon+180)*512/360,(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)*256];
const point=(lat,lon)=>{const [x,y]=tile(lat,lon);return new THREE.Vector3((x-x0)*scale,0,(y-y0)*scale)};
const xy=Object.fromEntries(Object.entries(places).map(([id,p])=>[id,point(p[2],p[3])]));
const mat=(color)=>new THREE.MeshStandardMaterial({color,roughness:.93});
const paper=mat('#ece0c2'), folded=mat('#c2ab84');
function canvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function tex(c){const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t}
function ground(material,w,h,x,z,y){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;
}
function load(url){return new Promise(resolve=>{const i=new Image();i.onload=()=>resolve(i);i.onerror=()=>resolve(null);i.src=url})}
let seed=7319;
function random(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
function grain(c,opacity){
  const g=c.getContext('2d');
  const noise=canvas(256,256), n=noise.getContext('2d'), data=n.createImageData(256,256);
  for(let i=0;i<data.data.length;i+=4){const v=random()<.53?40:255;data.data[i]=data.data[i+1]=data.data[i+2]=v;data.data[i+3]=Math.floor(random()*opacity)}
  n.putImageData(data,0,0);g.fillStyle=g.createPattern(noise,'repeat');g.fillRect(0,0,c.width,c.height);
}
async function mapLayer(z,xa,xb,ya,yb){
  const w=(xb-xa+1)*256,h=(yb-ya+1)*256,c=canvas(w,h), g=c.getContext('2d');
  if(z===9){g.fillStyle='#e8dfc7';g.fillRect(0,0,w,h)}
  const jobs=[];
  for(let y=ya;y<=yb;y++)for(let x=xa;x<=xb;x++){
    jobs.push(load('map-standard/'+z+'-'+x+'-'+y+'.png').then(img=>{
      if(img){
        const u=(x-xa)*256,v=(y-ya)*256;
        g.filter='saturate(0.91) contrast(0.93)';
        g.drawImage(img,u,v,256,256);
        g.filter='none';
      }
    }));
  }
  await Promise.all(jobs);
  if(z!==9){
    g.globalCompositeOperation='destination-in';
    const gx=g.createLinearGradient(0,0,w,0);gx.addColorStop(0,'transparent');gx.addColorStop(.10,'black');gx.addColorStop(.90,'black');gx.addColorStop(1,'transparent');
    g.fillStyle=gx;g.fillRect(0,0,w,h);
    const gy=g.createLinearGradient(0,0,0,h);gy.addColorStop(0,'transparent');gy.addColorStop(.12,'black');gy.addColorStop(.88,'black');gy.addColorStop(1,'transparent');
    g.fillStyle=gy;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-atop';
  }
  grain(c,20);g.globalCompositeOperation='source-over';
  const f=2**(z-9), ww=(xb-xa+1)*scale/f, hh=(yb-ya+1)*scale/f;
  const sheet=ground(new THREE.MeshStandardMaterial({map:tex(c),color:'#faf9f0',roughness:1,transparent:z!==9,depthWrite:z===9,polygonOffset:z!==9,polygonOffsetFactor:-1}),ww,hh,
    (xa/f-x0)*scale+ww/2,(ya/f-y0)*scale+hh/2,z===9?0:(z-9)*.001);
  sheet.renderOrder=z;
  return sheet;
}
const slab=new THREE.Mesh(new THREE.BoxGeometry(360,.24,216),mat('#b2a184'));
slab.position.set(180,-.13,108);slab.receiveShadow=true;scene.add(slab);
ground(mat('#a89174'),1200,1200,180,108,-.27);
const creases=new THREE.Group();scene.add(creases);
for(const x of [90,180,270]){
  const strip=new THREE.Mesh(new THREE.BoxGeometry(.10,.001,216),new THREE.MeshBasicMaterial({color:'#85775e',transparent:true,opacity:.13}));
  strip.position.set(x,.008,108);creases.add(strip);
  const glint=strip.clone();glint.material=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.33});glint.position.x+=.13;creases.add(glint);
}
for(const z of [72,144]){
  const strip=new THREE.Mesh(new THREE.BoxGeometry(360,.001,.095),new THREE.MeshBasicMaterial({color:'#968568',transparent:true,opacity:.13}));strip.position.set(180,.008,z);creases.add(strip);
}
const atlas=[];
function crop(img,index){
  const qx=Math.floor(img.width/4), qy=Math.floor(img.height/4), src=canvas(qx,qy), g=src.getContext('2d');
  g.drawImage(img,(index%4)*qx,Math.floor(index/4)*qy,qx,qy,0,0,qx,qy);
  const d=g.getImageData(0,0,qx,qy).data;
  let l=qx,r=0,t=qy,b=0;
  for(let y=3;y<qy-3;y++)for(let x=3;x<qx-3;x++){
    if(d[(y*qx+x)*4+3]>125){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
  }
  if(l>=r||t>=b)return src;
  const out=canvas(r-l+5,b-t+5);
  out.getContext('2d').drawImage(src,Math.max(0,l-2),Math.max(0,t-2),out.width,out.height,0,0,out.width,out.height);
  return out;
}
const cards=new Map();
const foodOffsets={wings:[-.32,.21],ramen:[1.50,.72],dinner:[.37,.47],breakfast:[-.37,.38]};
function paperFigure(index,h,thickness=.021){
  const art=atlas[index];
  const w=h*art.width/art.height, a=tex(art);
  const group=new THREE.Group();
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:a,alphaTest:.29,side:THREE.DoubleSide,roughness:.88,emissive:'#60523e',emissiveIntensity:.14}));
  mesh.position.set(0,h/2,thickness/2);mesh.castShadow=true;mesh.receiveShadow=true;
  mesh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:a,alphaTest:.29,side:THREE.DoubleSide});
  group.add(mesh);
  const back=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({color:'#f0dec2',alphaMap:null,map:a,alphaTest:.29,side:THREE.DoubleSide,roughness:1}));
  back.position.set(0,h/2,-thickness/2);group.add(back);
  const mask=canvas(88,88), g=mask.getContext('2d');g.drawImage(art,0,0,88,88);
  const alpha=g.getImageData(0,0,88,88).data;
  const solid=(x,y)=>x>=0&&x<88&&y>=0&&y<88&&alpha[(y*88+x)*4+3]>120;
  const verts=[];
  function edge(x,y,X,Y){
    const x1=(x/88-.5)*w,y1=(1-y/88)*h,x2=(X/88-.5)*w,y2=(1-Y/88)*h, z=thickness/2;
    verts.push(x1,y1,z,x2,y2,z,x2,y2,-z,x1,y1,z,x2,y2,-z,x1,y1,-z);
  }
  for(let y=0;y<88;y++)for(let x=0;x<88;x++)if(solid(x,y)){
    if(!solid(x-1,y))edge(x,y,x,y+1);
    if(!solid(x+1,y))edge(x+1,y+1,x+1,y);
    if(!solid(x,y-1))edge(x+1,y,x,y);
    if(!solid(x,y+1))edge(x,y+1,x+1,y+1);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.computeVertexNormals();
  group.add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:'#efdbb7',roughness:1,side:THREE.DoubleSide})));
  return {group,w};
}
function createCard(id,appearance){
  const [, , , ,idx,originalHeight]=places[id];
  if(idx===undefined||!atlas[idx])return;
  const isFood=[12,13,14,15,24,26,27].includes(idx);
  const oversized=[0,1,2,3,4,5,6,7,20,21,22,23].includes(idx);
  const h=originalHeight*(isFood?.73:oversized?.79:.90);
  const root=new THREE.Group();root.position.copy(xy[id]);root.position.y=.014;root.rotation.y=.05;
  // Adjacent artwork uses a small stagger while its pin stays at the surveyed location.
  const offset=foodOffsets[id];
  if(offset){root.position.x+=offset[0];root.position.z+=offset[1]}
  const layers=[];
  const scenery=[0,1,2,3,4,5,6,7,8,9,10,11].includes(idx);
  const specs=scenery?[[idx===2?29:28,h*.65,-h*.37,-h*.25],[idx,h,0,0],[30,h*.22,h*.30,h*.18]]:[[idx,h,0,0]];
  if(['town','osu','matsu'].includes(id))specs.push([25,h*.44,-h*.40,h*.46]);
  for(const [asset,size,x,z] of specs){
    if(!atlas[asset])continue;
    const hinge=new THREE.Group();hinge.position.set(x,0,z);
    const {group,w}=paperFigure(asset,size,Math.max(.006,h*.012));
    const tab=new THREE.Mesh(new THREE.BoxGeometry(w*.60,Math.max(.008,h*.018),size*.18),paper);
    tab.position.z=size*.075;tab.receiveShadow=true;hinge.add(group);
    tab.position.x=x;tab.position.z+=z;root.add(tab,hinge);
    const crease=new THREE.Mesh(new THREE.BoxGeometry(w*.62,Math.max(.009,h*.022),size*.022),folded);
    crease.position.set(x,.002,z+size*.01);root.add(crease);
    layers.push(hinge);
  }
  root.visible=false;scene.add(root);cards.set(id,{root,layers,appearance,id});
}
function makeFamily(indices,h){
  const team=new THREE.Group();
  indices.forEach((idx,i)=>{
    const {group:person,w}=paperFigure(idx,h*(idx===18?.82:1),.008);
    const tab=new THREE.Mesh(new THREE.BoxGeometry(w*.7,.009,h*.23),paper);
    tab.position.z=h*.035;tab.receiveShadow=true;person.add(tab);person.rotation.y=idx===19?-.12:.12;
    person.position.x=(i-(indices.length-1)/2)*h*.52;
    team.add(person);
  });
  scene.add(team);return team;
}
let trio,sister,together;
function makePath(ids){
  const pts=ids.map(id=>typeof id==='string'?xy[id].clone():id.clone());
  const compact=pts.filter((p,i)=>!i||p.distanceTo(pts[i-1])>.005);
  if(compact.length<2)compact.push(compact[0].clone().add(new THREE.Vector3(.002,0,0)));
  return compact.length===2?new THREE.LineCurve3(...compact):new THREE.CatmullRomCurve3(compact,false,'centripetal');
}
const stationTrips=shots.map((s,i)=>{
  const start=i?shots[i-1][0]:0, from=i?shots[i-1][1]:s[1];
  const route=(s[2]==='land'||s[2]==='takeoff')?null:makePath([from,...(s[5]||[]),s[1]]);
  return {s,start,from,route};
});
const departureTimes=Object.fromEntries(placesToDepartureTimes());
function placesToDepartureTimes(){
  return Object.keys(places).map(id=>[id,stationTrips.find(trip=>trip.s[1]===(id==='jr'?'meetup':id))?.s[0]]);
}
const longRail=makePath(['hi','okayama','osaka','kyoto','maibara','jr']);
const landing=makePath([point(34.809,136.801),point(34.837,136.801),point(34.849,136.801),point(34.861,136.801)]);
const departure=makePath([point(34.867,136.801),point(34.853,136.801),point(34.832,136.800),point(34.787,136.764)]);
const paths=[];
function dotted(route,color,appear,count,radius){
  const g=new THREE.CircleGeometry(1,11), m=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.80,depthWrite:false,side:THREE.DoubleSide});
  const dots=new THREE.InstancedMesh(g,m,count);
  const obj=new THREE.Object3D();
  for(let i=0;i<count;i++){
    obj.position.copy(route.getPointAt(i/(count-1)));obj.position.y=.018;
    obj.rotation.x=-Math.PI/2;obj.scale.setScalar(radius);obj.updateMatrix();dots.setMatrixAt(i,obj.matrix);
  }
  dots.count=0;scene.add(dots);paths.push({dots,appear,count});
}
function pin(id,color){
  const root=new THREE.Group();root.position.copy(xy[id]);root.position.y=.023;
  for(const [radius,tint,y] of [[.039,'#fff4d4',0],[.023,color,.002]]){
    const dot=new THREE.Mesh(new THREE.CircleGeometry(radius,22),new THREE.MeshBasicMaterial({color:tint,side:THREE.DoubleSide}));dot.rotation.x=-Math.PI/2;dot.position.y=y;root.add(dot)
  }
  scene.add(root);return root;
}
const pins=[];
function register(){
  for(const {s,start,route} of stationTrips){
    const [,id,mode,travel]=s;
    if(!cards.has(id))createCard(id,start+travel*.75);
    pins.push({marker:pin(id,modes[mode][2]),time:start+travel*.7});
    if(route&&route.getLength()>.08)dotted(route,modes[mode][2],start,Math.min(400,Math.max(9,Math.ceil(route.getLength()/Math.min(.37,s[4]*.073)))),s[4]>.2?Math.min(.08,s[4]*.013):.025);
  }
  createCard('jr',7.5);
  dotted(longRail,'#436c88',4.8,450,.083);
  dotted(landing,'#a34d39',0,22,.052);
  dotted(departure,'#a34d39',58.7,22,.054);
}
function moveVehicle(obj,route,u,size,h=0){
  obj.visible=true;obj.position.copy(route.getPointAt(clamp(u,0,1)));obj.position.y+=h;
  const tangent=route.getTangentAt(clamp(u,.001,.999));
  const angle=Math.atan2(-tangent.z,tangent.x);
  obj.rotation.y=angle;
  obj.scale.setScalar(size);
}
const focus=new THREE.Vector3();
const project=new THREE.Vector3();
function toScreen(p,y=0){project.copy(p);project.y+=y;project.project(camera);return [(project.x+1)*width/2,(1-project.y)*height/2]}
function update(t){
  let i=stationTrips.findIndex(({s})=>t<s[0]);if(i<0)i=stationTrips.length-1;
  const {s,start,from,route}=stationTrips[i], [,id,mode,travel,zoom]=s;
  const duration=s[0]-start, elapsed=t-start, u=clamp(elapsed/travel,0,1), motion=ease(u);
  const destination=xy[id];
  const previous=i?shots[i-1][4]:zoom;
  focus.copy(route?route.getPointAt(motion):destination);
  const fromOffset=foodOffsets[from]||[0,0],toOffset=foodOffsets[id]||[0,0];
  focus.x+=lerp(fromOffset[0],toOffset[0],motion);focus.z+=lerp(fromOffset[1],toOffset[1],motion);
  if(mode==='land')focus.copy(landing.getPointAt(smooth(elapsed/2.22))).lerp(destination,smooth((elapsed-1.72)/.9));
  if(mode==='takeoff')focus.copy(destination).lerp(departure.getPointAt(motion),smooth(elapsed/.38));
  const distance=route?route.getLength():0;
  const pull=mode==='reunion'?7.5:Math.min(distance*.32,21);
  const arc=Math.sin(Math.PI*motion);
  const drift=smooth((elapsed-travel)/Math.max(.4,duration-travel));
  const camDist=lerp(previous*1.065,zoom,motion)+pull*arc+zoom*.065*drift;
  const parkOrbit=smooth((t-43.3)/1.3)*(1-smooth((t-50.3)/1.3));
  const yaw=.25+.12*Math.sin(t*.31)-parkOrbit*.53;
  const elevation=.73+.22*arc;
  camera.position.set(focus.x+Math.sin(yaw)*camDist*.57,camDist*elevation,focus.z+Math.cos(yaw)*camDist*.64);
  const aim=lerp(previous,zoom,motion); camera.lookAt(focus.x,aim*.10,focus.z-.085*aim);
  const range=Math.max(2.3,camDist*.56);
  sunlight.target.position.copy(focus);sunlight.position.copy(focus).add(new THREE.Vector3(-range*.9,range*1.9,range*.68));
  Object.assign(sunlight.shadow.camera,{left:-range,right:range,top:range,bottom:-range,near:.02,far:range*4});
  sunlight.shadow.camera.updateProjectionMatrix();
  for(const {root,layers,appearance,id:cardId} of cards.values()){
    root.visible=t>=appearance;
    const segment=departureTimes[cardId];
    const depart=segment??appearance+.9;
    root.scale.setScalar(1-.15*smooth((t-depart)/.76));
    layers.forEach((hinge,k)=>{
      const fold=smooth((t-appearance-k*.085)/.65);
      hinge.rotation.x=Math.PI*.49*(1-fold)-Math.sin(fold*Math.PI)*.095;
    });
  }
  pins.forEach(({marker,time})=>marker.visible=t>=time);
  for(const {dots,appear,count} of paths){
    const completion=clamp((t-appear)/(appear===4.8?3.4:1.6),0,1);
    dots.count=Math.floor(count*completion);
  }
  poseVehicles(t);
  const walking=route&&((mode==='walk'&&t>11)||(id==='witch'&&motion>.96)||(id==='inu'&&motion>.963)||(id==='ats'&&motion>.965));
  trio.visible=(t>2.05&&t<4.4)||(t>=7.52&&t<9.15);
  sister.visible=t>=8.23&&t<9.15;
  together.visible=t>=9.15&&t<10.46;
  if(t<5){trio.scale.setScalar(2.25);trio.position.copy(xy.ngo).add(new THREE.Vector3(lerp(-.83,.43,smooth((t-2.1)/1.62)),.024,.45))}
  else{trio.scale.setScalar(1);trio.position.copy(xy.mt).lerp(xy.meetup,smooth((t-7.6)/1.6));trio.position.z+=.12;trio.position.y=.025}
  sister.position.copy(xy.jr).lerp(xy.meetup,smooth((t-8.23)/.92));sister.position.z+=.29;sister.position.y=.024;
  together.position.copy(xy.meetup).add(new THREE.Vector3(0,.025,.285));
  together.scale.setScalar(1);
  if(walking&&u<.99&&route.getLength()>.07){
    together.visible=true;
    together.position.copy(focus);together.position.y=.029;together.position.z+=.045;
    together.scale.setScalar(clamp(camDist*.19,.29,1.18));
    together.rotation.y=.16*Math.sin(t*16);
  }else together.rotation.y=0;
  trio.rotation.y=t<5?.19:-.20;
  sister.rotation.y=.19;

  return {s,id,mode,start,elapsed,u,travel,focus:focus.clone(),from};
}
const serif='"Noto Serif CJK TC","Microsoft JhengHei",serif';
const sans='"Microsoft JhengHei",Arial,sans-serif';
function label(text,x,y,size,color,weight=600,family=sans){
  ctx.font=weight+' '+size+'px '+family;ctx.fillStyle=color;ctx.fillText(text,x,y);
}
function box(x,y,w,h,r,color){
  ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill();
}
function rule(x,y,X,Y,color,line=2){
  ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=line;ctx.strokeStyle=color;ctx.stroke();
}
function typography(t,state,visibleX=1,visibleY=1){
  const {id,mode,elapsed,u,travel,start}=state;
  const modeInfo=modes[mode], place=places[id];
  let day=days[0];for(const d of days)if(t>=d[0])day=d;
  const frame=ctx.createLinearGradient(0,0,0,height);
  frame.addColorStop(0,'rgba(45,38,29,0.26)');frame.addColorStop(.24,'rgba(45,38,29,0)');frame.addColorStop(.70,'rgba(45,38,29,0)');frame.addColorStop(1,'rgba(38,34,27,0.29)');
  ctx.fillStyle=frame;ctx.fillRect(0,0,width,height);
  if(t<3.2){
    ctx.save();
    ctx.globalAlpha=smooth((t+.14)/.64)*(1-smooth((t-2.35)/.8));
    ctx.textAlign='center';
    ctx.shadowColor='rgba(248,236,207,.9)';ctx.shadowBlur=21;
    label('名古屋旅遊',540,345,110,'#213b34',750,serif);
    ctx.restore();
  }else{
    box(68,89,344,74,12,'rgba(250,242,221,.94)');
    box(68,89,8,74,4,modeInfo[2]);
    label(day[1],94,136,31,'#28443a',800, 'Georgia, serif');
    rule(190,110,190,143,'#ad9d80',1);
    label(day[2],207,135,22,'#2e473e',680);
  }
  ctx.save();ctx.translate(967,123);
  box(-38,-36,76,98,35,'rgba(253,246,229,.92)');
  ctx.rotate(-(.25+.12*Math.sin(t*.31))*.65);
  ctx.fillStyle='#2e5247';ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(11,12);ctx.lineTo(0,6);ctx.lineTo(-11,12);ctx.closePath();ctx.fill();
  ctx.rotate((.25+.12*Math.sin(t*.31))*.65);
  ctx.textAlign='center';label('N',0,39,19,'#31463b',700,'Georgia, serif');ctx.restore();

  let station=place;
  let modeLabel=modeInfo;
  if(mode==='land'&&elapsed<2.12)station=['桃園起飛・中部國際機場降落','Taiwan Taoyuan → Chubu Centrair'];
  if(mode==='meitetsu'&&id==='inu'&&u<.86)station=places.yuen;
  if(mode==='meitetsu'&&id==='ats'&&u<.88)station=places.jingu;
  if(mode==='linimo'&&u<.84){
    station=ease(u)<.66?places.fuj:places.park;
    modeLabel=ease(u)<.66?['東山線','HIGASHIYAMA LINE','#b18832']:['Linimo','LINIMO','#527e6c'];
  }
  if(mode==='subway'&&id==='mitsu'&&u<.75)station=places.sakae;
  if(mode==='reunion'&&elapsed<.86)station=['姊姊：廣島站 → JR 名古屋站','Hiroshima Station → JR Nagoya Station'];
  if(mode==='reunion'&&elapsed>1.62)modeLabel=['爸媽、弟弟與姊姊會合','FAMILY REUNION','#436c88'];
  if(id==='meetup'&&mode!=='reunion'&&u>.78)modeLabel=['返回名古屋站','BACK TO NAGOYA STATION','#536f63'];
  if(id==='coffee')modeLabel=['早餐','BREAKFAST','#a37236'];
  if(id==='breakfast'&&u<.7)station=['名古屋站寄放行李','Luggage Storage at Nagoya Station'];
  if(id==='meetup'&&start>56)station=['回集合點領行李','Luggage Pick-up at Meeting Point'];
  if(id==='warehouse')modeLabel=['入場','ENTRY','#527e6c'];
  if(mode==='takeoff')station=['返程搭機回台北','Chubu Centrair → Taipei'];
  if(!['land','takeoff','reunion'].includes(mode)&&u>=.84){
    const [px,py]=toScreen(xy[id],.014);
    const x=(px-width/2)/visibleX+width/2,y=(py-height/2)/visibleY+height/2;
    if(x>25&&x<1055&&y>200&&y<1615){
      ctx.beginPath();ctx.arc(x,y,8,0,Math.PI*2);ctx.fillStyle=modeInfo[2];ctx.fill();ctx.lineWidth=2.5;ctx.strokeStyle='#fff0cf';ctx.stroke();
      const right=x<800, w=right?36:-36;
      rule(x,y,x+w,y+21,'#fff2d4',2.4);
      rule(x+w,y+21,x+w*1.7,y+21,'#fff2d4',2.4);
    }
  }
  if(t>=4.7&&t<7.5){
    // This strip is a diagram of the same rail itinerary at a smaller scale.
    ctx.save();ctx.globalAlpha=smooth((t-4.7)/.35)*(1-smooth((t-8.12)/.28));
    box(87,1316,906,158,18,'rgba(248,240,221,.96)');
    label('姊姊搭新幹線',112,1357,25,'#355970',750);
    label('廣島 → 名古屋　約 2 小時 15 分',323,1357,22,'#4b6164',680);
    rule(125,1394,949,1394,'#aeb7a6',3);
    const p=smooth((t-4.78)/3.1);rule(125,1394,125+824*p,1394,'#436c88',5);
    for(const x of [125,388,689,949]){ctx.beginPath();ctx.arc(x,1394,6,0,Math.PI*2);ctx.fillStyle='#426c84';ctx.fill()}
    ctx.beginPath();ctx.arc(125+824*p,1394,10,0,Math.PI*2);ctx.fillStyle='#416b84';ctx.fill();
    label('廣島  Hiroshima',113,1439,22,'#324940',680);
    ctx.textAlign='right';label('JR 名古屋  JR Nagoya',961,1439,22,'#324940',680);
    ctx.restore();
  }
  ctx.save();
  renderTransitTime(state);
  ctx.shadowColor='rgba(68,48,25,0.21)';ctx.shadowBlur=23;ctx.shadowOffsetY=8;
  box(68,1645,944,184,17,'rgba(250,243,225,.97)');
  ctx.restore();
  box(68,1645,10,184,5,modeInfo[2]);
  label(modeLabel[0],106,1693,26,modeLabel[2],760);
  ctx.font='700 18px Arial';
  const m=ctx.measureText(modeLabel[1]).width;
  label(modeLabel[1],976-m,1691,18,modeLabel[2],700,'Arial');
  rule(106,1710,975,1710,'#c3b79c',1);
  ctx.font='750 50px '+sans;
  const size=Math.min(50,50*870/ctx.measureText(station[0]).width);
  label(station[0],104,1768,size,'#263f36',750);
  label(station[1],107,1807,26,'#4e5e52',540,'Arial');
  rule(70,1861,1010,1861,'rgba(251,242,216,.64)',3);
  rule(70,1861,70+940*clamp(t/60,0,1),1861,'#edc085',4);
  label('底圖：日本國土地理院標準地圖',70,1891,17,'#fff3da',680);
}
function draw(t,visibleX=1,visibleY=1){
  const storyTime=t/pace;
  const state=update(storyTime);applyClearance(t);renderer.render(scene,camera);
  ctx.drawImage(renderer.domElement,0,0);
  ctx.save();
  // Keep labels inside the part of the canvas visible in the full-bleed player.
  ctx.translate(width*(1-visibleX)/2,height*(1-visibleY)/2);
  ctx.scale(visibleX,visibleY);
  typography(storyTime,state,visibleX,visibleY);
  ctx.restore();
}
function keyedCrop(img,index){
  const x0=Math.round(img.width*(index%4)/4),x1=Math.round(img.width*(index%4+1)/4);
  const rows=[0,.275,.534,.75,1],row=Math.floor(index/4);
  const y0=Math.round(img.height*rows[row]),y1=Math.round(img.height*rows[row+1]);
  const c=canvas(x1-x0-8,y1-y0-8), g=c.getContext('2d');
  g.drawImage(img,x0+4,y0+4,c.width,c.height,0,0,c.width,c.height);
  const pixels=g.getImageData(0,0,c.width,c.height), data=pixels.data, visited=new Uint8Array(c.width*c.height), queue=[];
  const enqueue=(x,y)=>{
    if(x<0||y<0||x>=c.width||y>=c.height)return;
    const i=y*c.width+x,q=i*4;
    if(visited[i])return;visited[i]=1;
    const lo=Math.min(data[q],data[q+1],data[q+2]),hi=Math.max(data[q],data[q+1],data[q+2]);
    if(data[q+3]<70||(lo>207&&hi-lo<27)){data[q+3]=0;queue.push(i)}
  };
  for(let x=0;x<c.width;x++){enqueue(x,0);enqueue(x,c.height-1)}
  for(let y=0;y<c.height;y++){enqueue(0,y);enqueue(c.width-1,y)}
  for(let k=0;k<queue.length;k++){
    const i=queue[k],x=i%c.width,y=Math.floor(i/c.width);
    enqueue(x-1,y);enqueue(x+1,y);enqueue(x,y-1);enqueue(x,y+1);
  }
  g.putImageData(pixels,0,0);
  let l=c.width,r=0,t=c.height,b=0;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(data[(y*c.width+x)*4+3]>=125){
    l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);
  }
  if(l>=r||t>=b)return c;
  const out=canvas(r-l+5,b-t+5);out.getContext('2d').drawImage(c,l-2,t-2,out.width,out.height,0,0,out.width,out.height);return out;
}
async function initialize(){
  const [landmarks,people]=await Promise.all([
    load('assets/landmarks.png'),load('assets/people-food.png'),
    mapLayer(9,443,452,199,204),mapLayer(12,3603,3608,1619,1622),
    mapLayer(12,3603,3606,1623,1625),mapLayer(11,1801,1806,802,804),
    mapLayer(15,28841,28847,12957,12963),mapLayer(15,28860,28863,12958,12961),mapLayer(15,28844,28847,12964,12966)
  ]);
  if(!landmarks||!people)throw new Error('Missing atlas assets');
  for(let i=0;i<16;i++){atlas[i]=crop(landmarks,i);atlas[16+i]=keyedCrop(people,i)}
  createVehicles();register();
  trio=makeFamily([16,17,18],.214);sister=makeFamily([19],.218);together=makeFamily([16,17,18,19],.214);
  bakeClearance();
  await document.fonts.ready;
  window.renderAt=(time,q=.92)=>{draw(clamp(time,0,runningTime-.001));return film.toDataURL('image/jpeg',q).split(',')[1]};
  window.filmDuration=runningTime;
  window.filmReady=true;
  let visibleX=1,visibleY=1;
  const display=time=>draw(clamp(time,0,runningTime-.001),visibleX,visibleY);
  if(new URLSearchParams(location.search).has('export')){display(0);return}
  let position=0,playing=false,previous=0,frame=0;
  const refresh=()=>{display(position);window.dispatchEvent(new Event('nagoya-time'))};
  function tick(now){
    position=Math.min(runningTime,position+(now-previous)/1000);
    previous=now;
    if(position>=runningTime)playing=false;
    refresh();
    if(playing)frame=requestAnimationFrame(tick);
  }
  window.nagoyaFilm={
    duration:runningTime,
    position:()=>position,
    isPlaying:()=>playing,
    seek(time){position=clamp(time,0,runningTime);previous=performance.now();refresh()},
    play(){
      if(playing)return;
      if(position>=runningTime)position=0;
      playing=true;previous=performance.now();
      frame=requestAnimationFrame(tick);
    },
    pause(){playing=false;cancelAnimationFrame(frame)}
  };
  new ResizeObserver(()=>{
    const ratio=film.clientWidth/film.clientHeight/(width/height);
    const cover=getComputedStyle(film).objectFit==='cover'&&ratio>0;
    visibleX=cover?Math.min(1,ratio):1;
    visibleY=cover?Math.min(1,1/ratio):1;
    if(!playing)refresh();
  }).observe(film);
  refresh();
  window.dispatchEvent(new Event('nagoya-ready'));
}
initialize().catch(error=>{
  window.filmError=error.message;
  window.dispatchEvent(new Event('nagoya-error'));
  console.error(error);
});
