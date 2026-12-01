const miniatureMaterial=new Map();
function finishMiniature(mesh,parent,x,y,z){
  mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function miniatureFinish(color,shine){
  const key=color+':'+shine;
  if(!miniatureMaterial.has(key))miniatureMaterial.set(key,new THREE.MeshStandardMaterial({
    color,roughness:shine?.34:.76,metalness:shine?.12:0
  }));
  return miniatureMaterial.get(key);
}
function block(parent,x,y,z,w,h,d,color,shine=false){
  return finishMiniature(new THREE.Mesh(new THREE.BoxGeometry(w,h,d),miniatureFinish(color,shine)),parent,x,y,z);
}
const ovalGeometry=new THREE.SphereGeometry(1,16,10);
function oval(parent,x,y,z,rx,ry,rz,color,shine=false){
  const mesh=new THREE.Mesh(ovalGeometry,miniatureFinish(color,shine));mesh.scale.set(rx,ry,rz);
  return finishMiniature(mesh,parent,x,y,z);
}
function axle(parent,x,y,z,r,d,color){
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,d,16),miniatureFinish(color,false));
  mesh.rotation.x=Math.PI/2;return finishMiniature(mesh,parent,x,y,z);
}
function shell(parent,x,y,z,w,h,d,r,color){
  const a=w/2,b=h/2,shape=new THREE.Shape();
  shape.moveTo(-a+r,-b);shape.lineTo(a-r,-b);shape.quadraticCurveTo(a,-b,a,-b+r);
  shape.lineTo(a,b-r);shape.quadraticCurveTo(a,b,a-r,b);shape.lineTo(-a+r,b);
  shape.quadraticCurveTo(-a,b,-a,b-r);shape.lineTo(-a,-b+r);shape.quadraticCurveTo(-a,-b,-a+r,-b);
  const material=new THREE.MeshStandardMaterial({color,roughness:.42,metalness:.08});
  const geo=new THREE.ExtrudeGeometry(shape,{depth:d,bevelEnabled:true,bevelThickness:r*.5,bevelSize:r*.46,bevelSegments:2,curveSegments:5,steps:1});
  geo.translate(0,0,-d/2);
  return finishMiniature(new THREE.Mesh(geo,material),parent,x,y,z);
}
function wing(parent,points,depth,color,y){
  const shape=new THREE.Shape(points.map(([x,z])=>new THREE.Vector2(x,-z)));
  const geo=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.009,bevelThickness:.004,bevelSegments:1,steps:1});
  const mesh=new THREE.Mesh(geo,miniatureFinish(color,true));
  mesh.rotation.x=-Math.PI/2;return finishMiniature(mesh,parent,0,y,0);
}
function jet(){
  const group=new THREE.Group(), ivory='#f4eddd', rust='#a13d37', blue='#254752';
  const profile=[[-.83,0],[-.76,.046],[-.63,.078],[.53,.081],[.66,.073],[.77,.043],[.82,0]];
  const body=new THREE.Mesh(new THREE.LatheGeometry(profile.map(([x,r])=>new THREE.Vector2(r,x)),28),
    miniatureFinish(ivory,true));body.rotation.z=-Math.PI/2;finishMiniature(body,group,0,.139,0);
  for(const side of [-1,1]){
    wing(group,[[.23,side*.02],[-.02,side*.56],[-.14,side*.58],[-.07,side*.32],[-.28,side*.04]],.013,ivory,.108);
    wing(group,[[-.52,side*.04],[-.76,side*.29],[-.84,side*.28],[-.76,side*.05]],.009,ivory,.16);
    oval(group,-.061,.077,side*.226,.13,.051,.052,ivory,true);
    oval(group,.054,.077,side*.226,.019,.036,.036,blue,true);
    block(group,-.036,.123,side*.075,1.23,.019,.006,rust);
    for(let i=0;i<17;i++)oval(group,-.54+i*.064,.161,side*.078,.012,.009,.006,blue,true);
    const cockpit=oval(group,.646,.181,side*.047,.045,.017,.028,blue,true);
    cockpit.rotation.z=-.22;
  }
  const rudder=wing(group,[[-.54,0],[-.78,-.235],[-.84,-.236],[-.76,0]],.011,rust,.15);
  rudder.rotation.x=0;
  const gear=new THREE.Group();group.add(gear);group.userData.gear=gear;
  axle(gear,.46,.027,0,.026,.040,'#343638');
  for(const side of [-1,1]){
    block(gear,-.114,.052,side*.077,.016,.052,.016,'#857b6d');
    axle(gear,-.115,.026,side*.077,.027,.034,'#343638');
  }
  return group;
}
const trainStyles={
  muSky:{body:'#f5f5ec',stripe:'#2269a6',glass:'#234556',lower:'#dae3e3',roof:'#b7c3c4',nose:'rounded',count:3},
  meitetsu2200:{body:'#f6f4eb',stripe:'#ba252d',glass:'#302f35',lower:'#d9dcd8',roof:'#b7b8ba',nose:'limited',count:3},
  reunion:{body:'#f7f6ee',stripe:'#2453a0',glass:'#293841',lower:'#e4e5dc',roof:'#c7c9c4',nose:'bullet',count:3},
  n1000:{body:'#c1c9c9',stripe:'#efa928',glass:'#303e44',lower:'#9ca8a7',roof:'#9ba5a6',nose:'wrap',count:3},
  meijo2000:{body:'#dce0dc',stripe:'#9069ac',glass:'#2e3c40',lower:'#b6bfba',roof:'#aab4b3',nose:'door',count:3},
  linimo:{body:'#f5f5ec',stripe:'#387fb8',glass:'#284e66',lower:'#84b0cb',roof:'#d4dbd9',nose:'maglev',count:3},
  bus:{body:'#f6f1e3',stripe:'#337669',glass:'#355564',lower:'#d3d6c8',roof:'#e1e2d3',nose:'coach',count:1}
};
function taperedCab(parent,rings,color){
  const vertices=[],indices=[],sides=24;
  for(const [x,y,h,w,exponent] of rings){
    for(let i=0;i<sides;i++){
      const angle=i*2*Math.PI/sides,dy=Math.sin(angle),dz=Math.cos(angle);
      vertices.push(x,y+Math.sign(dy)*Math.abs(dy)**exponent*h,Math.sign(dz)*Math.abs(dz)**exponent*w);
    }
  }
  for(let i=1;i<rings.length;i++)for(let j=0;j<sides;j++){
    const a=(i-1)*sides+j,b=(i-1)*sides+(j+1)%sides,c=i*sides+j,d=i*sides+(j+1)%sides;
    indices.push(a,c,b,c,d,b);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const finish=miniatureFinish(color,true).clone();finish.side=THREE.DoubleSide;
  finishMiniature(new THREE.Mesh(geo,finish),parent,0,0,0);
}
function trainCab(parent,nose,w,d,sign,style){
  const cab=new THREE.Group();cab.position.x=sign*w*.48;cab.rotation.y=sign<0?Math.PI:0;parent.add(cab);
  const {body,stripe,glass}=style;
  if(nose==='bullet'){
    taperedCab(cab,[[-.14,.218,.132,d*.56,.43],[.01,.208,.116,d*.54,.50],
      [.13,.176,.074,d*.53,.57],[.27,.127,.034,d*.40,.68],[.38,.111,.018,d*.20,.8],[.43,.109,.001,.002,1]],body);
    const windscreen=oval(cab,.037,.295,0,.087,.018,d*.39,glass,true);
    windscreen.rotation.z=-.26;
    for(const side of [-1,1]){
      block(cab,-.021,.173,side*d*.53,.17,.022,.006,stripe);
      oval(cab,.25,.145,side*d*.26,.026,.008,.023,'#fff4cb',true);
    }
    return;
  }
  if(nose==='rounded'||nose==='limited'||nose==='maglev'){
    const color=nose==='limited'?stripe:nose==='maglev'?'#5994bd':body;
    const reach=nose==='maglev'?.148:.127;
    taperedCab(cab,[[-.092,.218,.129,d*.56,.37],[.012,.22,.128,d*.55,.38],
      [reach*.72,.208,.116,d*.49,.48],[reach,.197,.098,d*.40,.62],[reach+.015,.195,.075,d*.23,.68],
      [reach+.018,.195,.0008,.001,1]],color);
    const screen=shell(cab,reach*.74,.259,0,.035,.073,d*.84,.015,glass);
    screen.rotation.z=.32;
    if(nose==='rounded'){
      block(cab,reach+.007,.18,0,.014,.03,d*.70,stripe);
      for(const side of [-1,1])block(cab,.004,.309,side*d*.49,.15,.038,.007,stripe);
    }
    if(nose==='maglev')block(cab,reach+.007,.172,0,.009,.018,d*.47,'#b7daf2');
  }else{
    shell(cab,.011,.25,0,.034,.096,d*.895,.014,glass);
    block(cab,.034,.18,0,.011,.022,d*.84,stripe);
    if(nose==='door')block(cab,.039,.251,0,.009,.103,d*.22,'#c8d0cd');
    if(nose==='wrap')block(cab,.04,.204,0,.010,.029,d*.77,'#535e5f');
  }
  for(const side of [-1,1]){
    const x=nose==='rounded'||nose==='limited'?.108:nose==='maglev'?.121:.043;
    oval(cab,x,.151,side*d*.28,.013,.010,.016,'#fff1c6',true);
  }
}
function transitVehicle(kind){
  const root=new THREE.Group(),style=trainStyles[kind],bus=kind==='bus',bullet=kind==='reunion',maglev=kind==='linimo';
  const {body,stripe,glass,lower,roof,nose,count}=style;
  const w=bus?1.17:bullet?.88:.68,d=bus?.31:.27;
  for(let i=0;i<count;i++){
    const car=new THREE.Group();car.position.x=((count-1)/2-i)*(w+.037);root.add(car);
    const end=i===0||i===count-1, length=bullet&&end?w-.13:w;
    shell(car,0,.218,0,length,.236,d,.038,body);
    block(car,0,.116,0,length*.95,.059,d*.89,lower);
    for(const side of [-1,1]){
      const flank=side*(d/2+.014);
      block(car,0,.170,flank,length*.97,.028,.008,stripe);
      if(bullet||kind==='muSky')block(car,0,.149,flank,length*.96,.007,.006,stripe);
      if(kind==='meitetsu2200')block(car,0,.315,flank,length*.97,.027,.008,stripe);
      if(maglev)block(car,0,.128,flank,length*.93,.019,.007,'#7aaed4');
      for(let j=0;j<(bus?6:5);j++){
        const x=-length*.38+j*length*(bus?.131:.156);
        shell(car,x,.259,flank,length*(bullet?.112:maglev?.135:.112),.065,.003,.009,glass);
        block(car,x,.282,flank+side*.006,length*.065,.005,.003,'#aabec2',true);
      }
      for(const x of [-length*.355,length*.348]){
        if(!bullet||!end)block(car,x,.218,flank+side*.003,.006,.136,.004,'#909b9a');
        if(!maglev)axle(car,x,.062,side*d*.39,bus?.061:.032,bus?.042:.028,'#303737');
        if(bus)axle(car,x,.062,side*d*.47,.027,.014,'#a0a7a4');
        if(maglev)block(car,x,.065,side*d*.28,length*.24,.038,d*.19,'#495d68');
      }
    }
    if(i===0)trainCab(car,nose,length,d,1,style);
    if(i===count-1&&!bus)trainCab(car,nose,length,d,-1,style);
    block(car,-.037,.351,0,length*.54,.021,d*.46,roof);
  }
  return root;
}
