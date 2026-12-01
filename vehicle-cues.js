const vehicleCues=[];
const vehicles={};
function addVehicleCue(key,kind,route,start,arrival,leave,size,flight){
  const leg={route,start,arrival,leave,flight};
  const existing=vehicleCues.find(cue=>cue.key===key);
  if(existing){existing.legs.push(leg);return}
  const vehicle=new THREE.Group(),model=kind==='plane'?jet():transitVehicle(kind);
  const materials=new Map(),depth=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaHash:true});
  model.traverse(part=>{
    if(!part.isMesh)return;
    if(!materials.has(part.material)){
      const material=part.material.clone();
      material.alphaHash=true;
      materials.set(part.material,material);
    }
    part.material=materials.get(part.material);
    part.customDepthMaterial=depth;
  });
  vehicle.add(model);vehicle.userData.model=model;vehicle.visible=false;scene.add(vehicle);
  vehicles[key]=vehicle;
  vehicleCues.push({key,vehicle,model,materials:[...materials.values(),depth],legs:[leg],size});
}
function roadsideStop(id,offsetX,offsetZ){
  return xy[id].clone().add(new THREE.Vector3(offsetX,0,offsetZ));
}
function createVehicles(){
  addVehicleCue('arrival','plane',landing,0,2.18,4.78,.91,'land');
  addVehicleCue('shinkansen','reunion',makePath([
    longRail.getPointAt(.960),longRail.getPointAt(.983),roadsideStop('jr',-.55,.24)
  ]),7.38,8.72,10.35,.51);
  const stations={
    'meitetsu:mt':['ngo','mt'],'meitetsu:inu':['mt','yuen'],
    'meitetsu:meetup':['inust','mt'],'meitetsu:ats':['mt','jingu'],
    'meitetsu:ngo':['mt','ngo'],'subway:mitsu':['jr','sakae'],
    'subway:mt':['sakae','jr'],'bus:meetup':['tak','meetup']
  };
  for(const {s,start,from} of stationTrips){
    const [end,id,kind,travel,zoom,via=[]]=s;
    if(!['bus','meitetsu','subway','linimo'].includes(kind))continue;
    const length=travel;
    if(kind==='linimo'||id==='dinner'){
      const inbound=id==='dinner', mid=start+length*(inbound?.45:.56);
      const first=inbound?'linimo':'subway',second=inbound?'subway':'linimo';
      const fromStation=inbound?'park':'jr',toStation=inbound?'jr':'park';
      addVehicleCue(start+'a',first==='subway'?'n1000':first,makePath([roadsideStop(fromStation,-.23,.16),roadsideStop('fuj',-.14,.15)]),
        start,mid-.075,mid+.32,.32);
      addVehicleCue(start+'b',second==='subway'?'n1000':second,makePath([roadsideStop('fuj',.19,-.16),roadsideStop(toStation,.20,.19)]),
        mid+.075,start+travel,end+.34,.29);
      continue;
    }
    const returnFromAtsuta=kind==='meitetsu'&&id==='meetup'&&from==='eel';
    const [origin,destination]=returnFromAtsuta?['jingu','mt']:stations[kind+':'+id]||[from,id];
    const vehicleType=kind==='meitetsu'?(id==='ngo'||id==='mt'?'muSky':'meitetsu2200'):
      kind==='subway'?(id==='osu'?'meijo2000':'n1000'):kind;
    const offset=kind==='bus'?.95:.26;
    const waypoints=via.filter(v=>v!==origin&&v!==destination);
    const path=makePath([roadsideStop(origin,-offset*.7,offset),...waypoints,roadsideStop(destination,-offset*.7,offset)]);
    const size=kind==='bus'?.78:Math.min(kind==='subway'?.35:.43,zoom*.21);
    addVehicleCue(kind==='bus'?'tour-coach':String(start),vehicleType,path,start,start+travel,end+.38,size);
  }
  addVehicleCue('departure','plane',departure,58.90,60,61,.91,'takeoff');
}
function poseVehicles(t){
  for(const cue of vehicleCues){
    const {vehicle,model,materials,legs,size}=cue;
    const legIndex=Math.max(0,legs.findLastIndex(leg=>t>=leg.start));
    const {route,start,arrival,flight}=legs[legIndex];
    const leave=legs.at(-1).leave;
    const entry=flight==='land'?1:smooth((t-legs[0].start+.56)/.49);
    const exit=flight==='takeoff'?1:1-smooth((t-leave)/.42);
    const opacity=entry*exit;
    vehicle.visible=opacity>.002;
    if(!vehicle.visible)continue;
    for(const material of materials)material.opacity=opacity;
    const u=clamp((t-start)/(arrival-start),0,1);
    const progress=ease(u);
    let altitude=.03;
    if(flight==='land')altitude=.045+1.32*(1-smooth(u/.83));
    if(flight==='takeoff')altitude=.045+2.1*smooth((u-.25)/.75);
    moveVehicle(vehicle,route,progress,size,altitude);
    if(legIndex){
      const previous=legs[legIndex-1].route.getTangentAt(.999);
      const heading=Math.atan2(-previous.z,previous.x);
      const turn=vehicle.rotation.y-heading;
      vehicle.rotation.y=heading+Math.atan2(Math.sin(turn),Math.cos(turn))*smooth(u/.38);
    }
    if(flight){
      model.rotation.z=flight==='land'?-.084*(1-smooth(u/.83)):.145*smooth((u-.25)/.75);
      model.userData.gear.visible=true;
    }
  }
}
