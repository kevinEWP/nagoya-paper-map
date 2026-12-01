const clearanceRate=48;
const clearancePad=.022;
const clearanceTracks=new Map();

const actorBox=new THREE.Box3();

function localBounds(object){
  object.updateWorldMatrix(true,true);
  const inverse=object.matrixWorld.clone().invert(), bounds=new THREE.Box3();
  object.traverse(child=>{
    if(!child.isMesh)return;
    if(!child.geometry.boundingBox)child.geometry.computeBoundingBox();
    const local=inverse.clone().multiply(child.matrixWorld);
    bounds.union(child.geometry.boundingBox.clone().applyMatrix4(local));
  });
  return bounds;
}
function stageObstacles(){
  const obstacles=[];
  for(const {root} of cards.values()){
    if(!root.visible)continue;
    root.updateWorldMatrix(false,true);
    for(const part of root.children){
      part.userData.clearanceBounds??=localBounds(part);
      obstacles.push(part.userData.clearanceBounds.clone().applyMatrix4(part.matrixWorld));
    }
  }
  return obstacles;
}
function boundsForActor(actor){
  const model=actor.userData.model||actor;
  model.userData.clearanceBounds??=localBounds(model);
  model.updateWorldMatrix(true,false);
  return actorBox.copy(model.userData.clearanceBounds).applyMatrix4(model.matrixWorld);
}
function vectorsForActor(actor,obstacles){
  const box=boundsForActor(actor), margin=clearancePad+.019*actor.scale.x;
  return obstacles.filter(other=>box.max.y+margin>other.min.y&&box.min.y-margin<other.max.y)
    .map(other=>[
      other.min.x-box.max.x-margin,other.max.x-box.min.x+margin,
      other.min.z-box.max.z-margin,other.max.z-box.min.z+margin
    ]);
}
function inside(x,z,rect){
  return x>rect[0]&&x<rect[1]&&z>rect[2]&&z<rect[3];
}
// Expand each obstacle by the actor's extents, then find a clear offset along a few directions.
function clearLane(rects,x,z,preference){
  if(!rects.some(rect=>inside(x,z,rect)))return [x,z];
  const directions=[[0,1],[1,0],[-1,0],[0,-1],[.707,.707],[-.707,.707],[.707,-.707],[-.707,-.707]];
  let best, score=Infinity;
  for(const [dx,dz] of directions){
    const intervals=[];
    for(const [minX,maxX,minZ,maxZ] of rects){
      if((dx===0&&(x<=minX||x>=maxX))||(dz===0&&(z<=minZ||z>=maxZ)))continue;
      const x0=dx===0?-Infinity:(minX-x)/dx,x1=dx===0?Infinity:(maxX-x)/dx;
      const z0=dz===0?-Infinity:(minZ-z)/dz,z1=dz===0?Infinity:(maxZ-z)/dz;
      const enter=Math.max(Math.min(x0,x1),Math.min(z0,z1)),exit=Math.min(Math.max(x0,x1),Math.max(z0,z1));
      if(exit>0&&enter<exit)intervals.push([enter,exit]);
    }
    intervals.sort((a,b)=>a[0]-b[0]);
    let travel=0;
    for(const [enter,exit] of intervals){
      if(enter>travel)break;
      travel=Math.max(travel,exit+.001);
    }
    const X=x+dx*travel,Z=z+dz*travel;
    const cost=Math.hypot(X,Z)+.60*Math.hypot(X-preference[0],Z-preference[1]);
    if(cost<score&&!rects.some(rect=>inside(X,Z,rect))){score=cost;best=[X,Z]}
  }
  if(!best)throw new Error('No clear lane for moving object');
  return best;
}
function movingActors(){return [...Object.values(vehicles),trio,sister,together]}
function bakeClearance(){
  const actors=movingActors(), samples=Math.ceil(runningTime*clearanceRate)+1;
  for(const actor of actors)clearanceTracks.set(actor,{x:new Float32Array(samples),z:new Float32Array(samples),active:new Uint8Array(samples)});
  for(let frame=0;frame<samples;frame++){
    const seconds=Math.min(runningTime-.001,frame/clearanceRate);
    update(seconds/pace);
    const obstacles=stageObstacles();
    for(const actor of actors){
      if(!actor.visible)continue;
      const track=clearanceTracks.get(actor), prev=frame&&track.active[frame-1]?[track.x[frame-1],track.z[frame-1]]:[0,0];
      const [x,z]=clearLane(vectorsForActor(actor,obstacles),0,0,prev);
      track.x[frame]=x;track.z[frame]=z;track.active[frame]=1;
      actor.position.x+=x;actor.position.z+=z;
      obstacles.push(boundsForActor(actor).clone());
    }
  }
  const radius=Math.round(.43*clearanceRate);
  for(const track of clearanceTracks.values()){
    const rawX=track.x.slice(),rawZ=track.z.slice();
    for(let i=0;i<samples;i++){
      if(!track.active[i])continue;
      let x=0,z=0,total=0;
      for(let d=-radius;d<=radius;d++){
        const j=i+d;if(j<0||j>=samples||!track.active[j])continue;
        const w=radius+1-Math.abs(d);
        x+=w*rawX[j];z+=w*rawZ[j];total+=w;
      }
      track.x[i]=x/total;track.z[i]=z/total;
    }
  }
  // Validate twice per output frame, including each actor's first and last visible pose.
  let checked=0;
  for(let frame=0;frame<samples;frame++){
    const seconds=Math.min(runningTime-.001,frame/clearanceRate);
    update(seconds/pace);
    checked+=applyClearance(seconds,true);
  }
  window.clearanceAudit={samples,checked,intersections:0};
}
function applyClearance(seconds,verify=false){
  const actors=movingActors().filter(actor=>actor.visible);
  if(!actors.length)return 0;
  const obstacles=stageObstacles(), sample=seconds*clearanceRate;
  const i=Math.floor(sample),f=sample-i;
  for(const actor of actors){
    const track=clearanceTracks.get(actor),j=Math.min(i+1,track.x.length-1);
    const x=lerp(track.x[i],track.x[j],f),z=lerp(track.z[i],track.z[j],f);
    const [X,Z]=clearLane(vectorsForActor(actor,obstacles),x,z,[x,z]);
    actor.position.x+=X;actor.position.z+=Z;
    const posed=boundsForActor(actor);
    if(verify&&obstacles.some(obstacle=>obstacle.intersectsBox(posed))){
      throw new Error('Collision at '+seconds.toFixed(3)+' seconds');
    }
    obstacles.push(posed.clone());
  }
  return actors.length;
}
