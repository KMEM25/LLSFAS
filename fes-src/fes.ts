import * as T from '@reader/node_modules/three/build/three.module.js';
export {createCostumeCloth,tagGltfOrigNames} from '@reader/src/engine/cloth.ts';
import {LiveStage} from '@reader/src/live/LiveStage.ts';
import {ChunkStore} from '@reader/src/live/motion.ts';
import {bridge,makeDirector,prepareHands} from './fbridge';
// Keep the lowest toe above the stage for native rigs. Undo the offset
// before the next authored pose so seeking and paused frames cannot drift.
// For independent skirt chains in seated poses,
// solve vertical contact in world space, then map it back through skinning.
function seatedHem(model){
  let skirt,hips;
  const feet=[],knees=[];
  model.traverse(n=>{
    if(n.isSkinnedMesh && n.name==='Skirt')skirt=n;
    if(n.isBone && /_Hips$/.test(n.name))hips=n;
    if(n.isBone && /_[LR]Foot$/.test(n.name))feet.push(n);
    if(n.isBone && /_[LR]Leg$/.test(n.name))knees.push(n);
  });
  if(!hips || !skirt || feet.length!==2 || knees.length!==2)return;
  const {position,skinIndex,skinWeight}=skirt.geometry.attributes;
  const rest=position.array.slice(),v=new T.Vector3(),delta=new T.Vector3();
  const joints=skirt.skeleton.bones.map(()=>new T.Matrix4());
  const skin=new T.Matrix4(),a=new T.Matrix3(),caps=knees.map(()=>new T.Vector3()),ankles=feet.map(()=>new T.Vector3());
  let active=false;
  return ()=>{
    const hipY=hips.getWorldPosition(v).y;
    const amount=1-T.MathUtils.smoothstep(hipY,.13,.28);
    if(!amount){
      if(active){position.array.set(rest);position.needsUpdate=true;active=false}
      return;
    }
    active=true;
    feet.forEach((f,j)=>f.getWorldPosition(ankles[j]));
    knees.forEach((k,j)=>k.getWorldPosition(caps[j]));
    const {bones,boneInverses}=skirt.skeleton;
    for(let j=0;j<bones.length;j++){
      bones[j].updateWorldMatrix(true,false);
      joints[j].multiplyMatrices(bones[j].matrixWorld,boneInverses[j]).multiply(skirt.bindMatrix);
    }
    const m=skin.elements;
    for(let i=0;i<position.count;i++){
      m.fill(0);
      for(let k=i*4;k<i*4+4;k++){
        const w=skinWeight.array[k];if(!w)continue;
        const e=joints[skinIndex.array[k]].elements;
        for(let j=0;j<16;j++)m[j]+=e[j]*w;
      }
      v.fromArray(rest,i*3).applyMatrix4(skin);
      let floor=.009;
      for(const foot of ankles){
        const r2=(v.x-foot.x)**2+(v.z-foot.z)**2;
        floor=Math.max(floor,(foot.y+.081)*(1-T.MathUtils.smoothstep(r2,.008,.043)));
      }
      let top=hipY+.10;
      for(const knee of caps){
        const r2=(v.x-knee.x)**2+(v.z-knee.z)**2;
        top=Math.max(top,knee.y+.10-Math.sqrt(r2+.0025)*.64);
      }
      const dy=(Math.max(floor,v.y)-v.y-.98*Math.max(0,v.y-top))*amount;
      v.fromArray(rest,i*3);
      if(dy!==0){
        a.setFromMatrix4(skin).invert();
        delta.set(0,dy,0).applyMatrix3(a).clampLength(0,.52);
        v.add(delta);
      }
      position.setXYZ(i,v.x,v.y,v.z);
    }
    position.needsUpdate=true;
  };
}

// Switch only the measured winter uniform, Dream Believers and Aurora Flower families.
// Layered costumes can cost more to refit per vertex than to simulate.
function supportsSprings(av,outfit) {
 if(!/^3d_costume_(?:1001|1006|3001|3024)\d{6}$/.test(outfit))return false;
 return !!window.HasunosoraRig.guestSprings && !!window.ViewerGamePhysics?.reference &&
   ['Hips','LeftUpperLeg','RightUpperLeg','LeftLowerLeg','RightLowerLeg','LeftFoot','RightFoot'].every(k=>av.bones?.[k]!=null);
}
function nativePose(rig,fast) {
 const mesh=rig.model.getObjectByName('Skirt');
 const legs=new Map();
 for(const [key,i] of Object.entries(rig.solver.av.bones)){
   const bone=rig.nodes[i];
   if(bone && /^(Hips|(Left|Right)(UpperLeg|LowerLeg|Foot|Toes))$/.test(key))
     legs.set(key,{from:bone,to:bone});
 }
 const fitted=mesh?.isSkinnedMesh && !mesh.skeleton.bones.some(b=>/skirt/i.test(b.name)) &&
   ['Hips','LeftUpperLeg','RightUpperLeg','LeftLowerLeg','RightLowerLeg','LeftFoot','RightFoot'].every(k=>legs.has(k));
 const legacy=/^Sac(?:DeA|SuA|DcA|DeB)_Hips$/.test(legs.get('Hips')?.to.name);
 // Bind at rest. The concert solver drives the legs directly.
 const adapter=window.HasunosoraRig;
 const useSprings=fast &&
   ['Hips','LeftUpperLeg','RightUpperLeg','LeftLowerLeg','RightLowerLeg','LeftFoot','RightFoot'].every(k=>legs.has(k));
 if(useSprings){
   rig.cloth?.dispose();
   rig.cloth=null;
   rig.model.updateWorldMatrix(true,true);
 }
 const springs=useSprings?adapter.guestSprings(T,rig.model,legs.get('Hips').to):null;
 const seated=springs?adapter.lowerBody(T,rig.model,legs,true,true,false,springs):legacy?window.HasunosoraRig.lowerBody(T,rig.model,legs,true,true,true):rig.cloth?null:fitted?window.HasunosoraRig.lowerBody(T,rig.model,legs,true,true):seatedHem(rig.model);
 const skirt=springs||rig.cloth||legacy?null:skirtPose(rig), release=rig.release, toes=[];
 if(springs && seated){
   rig.solveVisibleHem=(stagger)=>{if(Number.isFinite(rig.hemTime))seated(rig.hemTime,stagger)};
 }
 const model=rig.model, local=new T.Vector3(), rest=new T.Vector3();
 model.traverse(n=>{if(n.isBone && /_[LR]ToeBase$/.test(n.name))toes.push(n)});
 let moved=false;
 rig.release=()=>{
   if(moved){model.position.copy(rest);model.updateMatrix();moved=false}
   release?.();
 };
 return time=>{
   if(toes.length===2 && model.parent){
     const y=Math.min(toes[0].getWorldPosition(local).y,toes[1].getWorldPosition(local).y);
     if(y<-.002 && y>-.12){
       rest.copy(model.position);
       model.getWorldPosition(local);
       local.y-=y*T.MathUtils.smoothstep(-y,.002,.012);
       model.position.copy(model.parent.worldToLocal(local));
       model.updateMatrix();
       moved=true;
     }
   }
   skirt?.();
   // Springs carry state through cuts, but hem contact is solved from the
   // current pose. Defer only that stateless part until the camera is known.
   if(springs){
     springs.step(time);
     rig.hemTime=time;
   }else seated?.(time);
 };
}
// Recorded joint tracks can omit the skirt chains. Swing their roots in
// pelvis space, preserving segment lengths and the authored pleats on seek.
function skirtPose(rig) {
 const model=rig.model;
 let root;
 model.traverse(n=>{if(n.name.endsWith('_SkirtRoot'))root=n});
 if(!root)return;
 const prefix=root.name.slice(0,-9);
 const legs=['L','R'].map(side=>({
   hip:model.getObjectByName(prefix+side+'UpLeg'),
   knee:model.getObjectByName(prefix+side+'Leg'),lift:0,spread:0,cross:0
 }));
 if(legs.some(l=>!l.hip||!l.knee))return;
 // Some exports bake the pelvis basis into each panel instead of SkirtRoot.
 const canonical=new T.Quaternion(-.5,-.5,-.5,.5);
 const basis=canonical.invert().multiply(root.quaternion);
 const undo=basis.clone().invert();
 const center=root.worldToLocal(legs[0].hip.getWorldPosition(new T.Vector3())
   .lerp(legs[1].hip.getWorldPosition(new T.Vector3()),.5));
 const clearance=window.HasunosoraRig.skirtFit(T,model,root,center,
   new T.Vector3(0,-1,0).applyQuaternion(undo),new T.Vector3(0,0,1).applyQuaternion(undo));
 const panels=[];
 for(const node of root.children){
   const match=/_RC_([LR]?)Skirt(Front|Side)(\d+)/.exec(node.name) || /_RC_(F|L|R)Skirt(\d*)$/.exec(node.name);
   if(!match)continue;
   let recorded=false;
   node.traverse(b=>{if(rig.sub.rotate.includes(b)||rig.sub.move.includes(b))recorded=true});
   if(recorded)continue;
   // Numbered panels run from front to back in sets of three to six.
   const side=match[1]==='F'?'':match[1];
   let outer=match[2]==='Side'?1:+match[3]>1 ? .55 : 0;
   if(side && match[3]===undefined){
     const anchor=node.position.clone().applyQuaternion(basis);
     if(anchor.z<-.015)continue;
     outer=1-T.MathUtils.smoothstep(anchor.z,.012,.058);
   }
   // Long pleats drape past the knee. Cancel part of the lift at the
   // distal joint in its own rest frame, without changing any bone length.
   let joint=node,span=0,hem;
   const frame=basis.clone().multiply(node.quaternion);
   while(joint){
     joint=joint.children.find(b=>b.name.includes('_SP_')&&!b.name.startsWith('Extension_'));
     if(!joint)break;
     span+=joint.position.length();
     if(span>.15 && !hem && !joint.name.endsWith('_End')){
       const axis=new T.Vector3(1,0,0).applyQuaternion(frame.clone().invert());
       hem={joint,axis,rest:joint.quaternion.clone()};
     }
     frame.multiply(joint.quaternion);
   }
   panels.push({node,rest:basis.clone().multiply(node.quaternion),side,outer,hem,
     lengthBias:T.MathUtils.smoothstep(span,.38,.53)});
 }
 if(!panels.length)return;
 const inv=new T.Matrix4(),dir=new T.Vector3(),hip=new T.Vector3(),turn=new T.Euler();
 return ()=>{
   root.updateWorldMatrix(true,false);
   inv.copy(root.matrixWorld).invert();
   for(const l of legs){
     l.knee.updateWorldMatrix(true,false);
     dir.setFromMatrixPosition(l.knee.matrixWorld).sub(hip.setFromMatrixPosition(l.hip.matrixWorld)).transformDirection(inv).applyQuaternion(basis);
     // Keep the hem against the thigh during the descent. A sideways
     // step opens the side panel without lifting the whole front.
     const bend=Math.atan2(Math.max(0,dir.z),Math.max(.05,-dir.y));
     // Ease the front panel into a high kick; the hem joint adds the remaining curl.
     const contact=T.MathUtils.smoothstep(bend-clearance,0,.16);
     l.lift=contact*Math.min(1.36,Math.max(0,bend-clearance*.75-.035)
       *(1+.14*T.MathUtils.smoothstep(bend,.68,1.33)));
     // Share lift across the front only when the raised knee crosses
     // the midline. Otherwise let the opposite pleats stay down.
     l.cross=T.MathUtils.smoothstep(dir.x*(l===legs[0]?1:-1),.03,.25);
     l.spread=Math.max(0,Math.abs(dir.x)-.29);
   }
   const peak=Math.max(legs[0].lift,legs[1].lift);
   for(const p of panels){
     const sign=p.side==='L'?1:-1,l=legs[sign===1?0:1];
     const cross=Math.max(legs[0].cross,legs[1].cross);
     const baseShare=.20+(.32+.46*cross)*T.MathUtils.smoothstep(peak,.58,1.38);
     // Long pleats need room around the knee before the lower joint folds in.
     // Keep the opposite panel below the driven one, even on a crossing kick.
     const shared=baseShare+(1-baseShare)*.28*p.lengthBias*T.MathUtils.smoothstep(peak,.32,.76);
     const lift=p.side?Math.max(l.lift,peak*shared):peak;
     const kneeRoom=p.lengthBias*T.MathUtils.smoothstep(lift,.26,.75);
     const pitch=lift*(1-.57*p.outer)*(1-.18*p.lengthBias+.14*kneeRoom);
     if(p.hem){
       const {joint,axis,rest}=p.hem;
       joint.quaternion.setFromAxisAngle(axis,pitch*(.33-.21*Math.max(legs[0].cross,legs[1].cross)+.25*p.lengthBias-.16*kneeRoom)).multiply(rest);
     }
     turn.set(-pitch,0,p.side?sign*p.outer*(l.spread*.55+.04*lift):0);
     p.node.quaternion.setFromEuler(turn).premultiply(undo).multiply(p.rest);
   }
 };
}

// The exported concerts omit the shared foot texture. Generate a soft
// four-lobed contact mask once and let Reader place it on each foot.
let shadowUrl;
function contactMask(){
 if(shadowUrl)return shadowUrl;
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=128;
 const ctx=canvas.getContext('2d'),image=ctx.createImageData(128,128);
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
   const u=((x-63.5)/64)**2,v=((y-63.5)/64)**2;
   image.data[(128*y+x)*4+3]=Math.round(37.5*(Math.exp(-7*u-34*v)+Math.exp(-34*u-7*v)));
 }
 ctx.putImageData(image,0,0);
 return shadowUrl=canvas.toDataURL();
}

// Projected light patterns can require separate vertex programs for every
// morph target count. Queue them on the real HDR target before the first cue.
// Reuse geometry and skeletons without attaching overlays or advancing time.
function prepareProjectors(stage,timeline,loading=false) {
 if(stage.projectorsReady)return;
 const fx=stage.effects?.data.get(timeline);
 if(!stage.gobos || !fx || fx instanceof Promise)return;
 if(!fx.projectors?.length){stage.projectorsReady=true;return}
 const renderer=stage.renderer,previous=renderer.getRenderTarget();
 const group=new T.Group();
 for(const mesh of stage.memberMeshes()){
   const proxy=mesh.isSkinnedMesh ? new T.SkinnedMesh(mesh.geometry,stage.gobos.material) :
     new T.Mesh(mesh.geometry,stage.gobos.material);
   if(mesh.isSkinnedMesh)proxy.skeleton=mesh.skeleton;
   group.add(proxy);
 }
 if(!group.children.length)return;
 try{
   if(stage.bloomPass)renderer.setRenderTarget(stage.bloomPass.source);
   const start=renderer.info.programs.length;
   renderer.compile(group,stage.camera,stage.scene);
   // Three defers link validation to the first uniform lookup.
   if(loading)for(let i=start;i<renderer.info.programs.length;i++)renderer.info.programs[i].getUniforms();
   stage.projectorsReady=true;
 }finally{renderer.setRenderTarget(previous)}
}

// Without float colour attachments the scene is drawn directly to the
// canvas. Preserve native canvas AA on those devices.
let floatTargets;
function canComposite(){
 if(floatTargets!==undefined)return floatTargets;
 const gl=document.createElement('canvas').getContext('webgl2',{antialias:false});
 floatTargets=!!(gl && (gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')));
 gl?.getExtension('WEBGL_lose_context')?.loseContext();
 return floatTargets;
}

export function create(container,root,item) {
 let stage,store,start,time=0,visible=false,playing=false,frame,observer,serial=0;
 const mobileCast=matchMedia('(pointer: coarse)').matches && item.singers.length>=8;
 const base=root+'/'+item.date;
 // Phase heavy mesh cloth only for distant actors under sustained load.
 // Keep face, skeleton, lighting and camera at display rate. Never defer a seek.
 let period=0,slow=0,frames=0,defer=false,pendingSize=false;
 function draw(){
   if(stage && pendingSize){
     pendingSize=false;
     stage.resizingForFrame=true;
     try {resize()} finally {stage.resizingForFrame=false}
   }
   const t=start+time+(item.introOffset || 0);
   if(stage && stage.needsUpdate(t)){
     const dt=t-period;
     period=t;
     const target=1/Math.min(60,window.mvDisplay.rate());
     if(!playing||dt<=0||dt>.12){slow=frames=0;defer=false}
     else if(stage.members.size>=6){
       if(dt>target*1.35)slow++;
       if(++frames===45){defer=slow>(defer?4:12);frames=slow=0}
     }
     if(stage.dmxRender)stage.dmxRender.mobileDepth=mobileCast;
     stage.deferCloth=defer;
     stage.clothPhase=1-(stage.clothPhase||0);
     stage.update(t);
     if(playing && !stage.projectorsReady && stage.effects)
       prepareProjectors(stage,stage.index.timelines[0].timeline);
     if(playing&&visible)window.mvDisplay.drawn();
   }
 }
 function idle(){
   cancelAnimationFrame(frame);
   if(visible&&!playing&&stage){draw();frame=requestAnimationFrame(idle)}
 }
 function dispose(){
   serial++;cancelAnimationFrame(frame);observer?.disconnect();stage?.dispose();stage=null;
 }
 function resize(){
   if(!stage)return;
   const scale=window.mvDisplay.ratio(container.clientHeight,true)/Math.min(window.devicePixelRatio,2);
   if(stage.resolution===scale){if(!stage.resizingForFrame)stage.resize()}
   else stage.setResolution(scale);
 }
 return {
   dispose,resize,requestPlaybackResize(){if(playing)pendingSize=true;else resize()},setVisible(v){visible=v;if(v)resize();idle()},
   snapshot(){stage.render();return stage.renderer.domElement},
   setPlaying(v){playing=v;if(stage){stage.playback.playing=v;stage.invalidate();}idle()},seek(t){time=t;draw()},playbackFrame(t){time=t;draw()},
   setCamera(mode){stage?.setOnAir(mode!=='orbit');idle()},resetOrbit(){stage?.setCamera('front');idle()},
   freeView:{state:()=>({distance:stage.controls.getDistance()}),setDistance(d){
    const target=stage.controls.target;
    stage.camera.position.sub(target).setLength(Math.min(80,Math.max(.2,d))).add(target);
    stage.controls.update();
   }},
   async load(project,{onProgress}){
     dispose();const run=serial;time=0;
     const r=await fetch(base+'/'+(item.key==='882'?'index':item.key)+'.json');if(!r.ok)throw Error('Fes index '+r.status);
     const index=await r.json();if(run!==serial)return;
     index.members=item.singers.map(id=>index.members.find(m=>m.characterId===id-100000));
     index.members.forEach((m,j)=>{
       const change=item.changes?.[m.characterId];
       if(!change)return;
       const recorded=m.costumes[0],first=item.default[j].costume;
       m.costumes=[{...recorded,costume:'3d_costume_'+(first-3000000000)}];
       if(project.performers[j].costume===first)m.costumes.push({...recorded,from:change[0]});
     });
     // Some early exports flag a switcher track without shipping camera.json.
     index.camera = Boolean(index.camera && item.cam);
     index.dmx=item.dmx;
     index.sharedRoot=root.replace(/\/v1$/, '/v2');
     index.sharedLive=index.sharedRoot+'/'+item.date;
     index.hasCrowd=/^3d_stage_(26|30|33|35|36|37|38|39)$/.test(index.stage);
     index.hasAudienceTracks=/^fes-(20241028-2|20250629|20251031|20251228|20260330)$/.test(item.date);
     index.hasScreens=/^fes-(20250126(-2)?|20251031)$/.test(item.date);
     index.shadowUrl=contactMask();
     index.rendererFile=['fes-20241028-2','fes-20250629'].includes(item.date)?'renderers-v2.json':'renderers.json';
     // Older exports lack visibility commands. Preserve all explicit switches.
     for(const m of index.members)m.footShadow??=[];
     start=index.timelines[0].start;
     // Both seated performers have valid tracks from the first frame.
     if(item.key==='804')for(const m of index.members){
       const entrance=m.visibility?.find(v=>v.visible && v.t>start && v.t<start+4.5);
       if(entrance)entrance.t=start;
     }
     store=new ChunkStore(base,index);store.prefetch(start);
     index.singleComposite=mobileCast && ["502","720"].includes(item.key) && ["3d_stage_30","3d_stage_39"].includes(index.stage) && canComposite();
     stage=new LiveStage(container,store,index,root,base);stage.loader.register(window.HasunosoraRig.restoreEyeHighlight);stage.playback.playing=playing;stage.useAstc=false;stage.useSwingBones=supportsSprings;stage.cullMembers=true;
     if(!stage.textureCap && index.members.length>=5)stage.textureCap=1024;
     if(item.changes || (index.members.length>=9 && (stage.lowMemory || matchMedia("(pointer: coarse)").matches)))stage.textureCap=512;
     observer=new ResizeObserver(resize);observer.observe(container);
     const substitutes=new Map(),cast=new Map();
     stage.autoCamera=makeDirector(stage,start,item);
     for(const source of [stage.lips,stage.subs]){
       const cache=source.chunks,url=cache.urlFor;
       if(typeof url==='function')cache.urlFor=i=>index.chunks.some(x=>Math.round(x.start/index.chunkSeconds)===i)?url(i):null;
     }
     await Promise.all(project.performers.map(async (slot,j)=>{
       const cid=index.members[j].characterId;
       if(!slot.glb){if(slot.costume===item.default[j].costume)return;cast.set(cid,{costume:'3d_costume_'+(slot.costume-3000000000)});return}
       const gltf=await stage.loader.loadAsync(slot.glb);
       substitutes.set(cid,{model:gltf.scene,physics:slot.physics,controls:slot.controls});
     }));
     if(run!==serial)return;
     let rigError;
     stage.skipDonorCloth=substitutes.size===index.members.length;
     const clothPhases=new Map(index.members.map((m,i)=>[m.characterId,i%2]));
     stage.onRig=(cid,rig,fast)=>{
       // Skip the renderer's recursive walk for hidden native rigs only.
       // Pose sampling still updates any transforms it reads explicitly.
       if(fast && !substitutes.has(cid)){
         const root=rig.model,update=root.updateMatrixWorld;
         window.HasunosoraRig.hideTransformBranches?.(root);
         root.updateMatrixWorld=function(force){
           if(this.visible || !rig.solveVisibleHem)update.call(this,force);
         };
       }
       rig.clothPhase=clothPhases.get(cid);
       // Tsuzuri's March 2024 GLB has an extra Model offset above the
       // humanoid root. The motion solver already supplies world-space hips.
       let bindOffset;
       if(rig.model.getObjectByName('3d_costume_3018102201')){
         const model=rig.model.getObjectByName('Model');
         if(model && Math.abs(model.position.y-.849063)<.001){
           bindOffset=model.position.clone();
           model.position.set(0,0,0);
           model.updateMatrix();
         }
       }
       const sub=substitutes.get(cid);
       window.HasunosoraRig.shareSkins(sub?.model || rig.model);
       window.HasunosoraRig.preparePalette?.(sub?.model || rig.model);
       prepareHands(rig,sub);
       if(!sub)rig[fast?'swingPose':'skirtPose']=nativePose(rig,fast);
       else if(rig.cloth){rig.cloth.dispose();rig.cloth=null}
       if(sub){try{rig.sifas=bridge(rig,sub.model,sub.controls,sub.physics,bindOffset)}catch(e){rigError=e;throw e}}
     };
     stage.setCast(cast);
     const timeline=index.timelines[0].timeline;
     stage.timelineCams?.keep(null,timeline);
     stage.setOnAir(true);stage.setStage(true);stage.preload(start);
     const end=performance.now()+120000;
     while(run===serial){
       draw();
       const n=stage.loadedModels();
       onProgress({done:n.loaded,total:n.total+1});
       if(rigError)throw rigError;
       if(n.missing)throw Error('Fes costume unavailable');
       if(store.isReady(start)&&!stage.stageLoading&&!stage.pendingStageModels(start).length&&(stage.lowMemory?stage.rigsLoading()===0:n.loaded===n.total)&&stage.venue&&(!item.dmx||stage.dmx&&stage.lighting)&&(!index.camera||stage.cameraTrack)&&(!item.cam||stage.timelineCams.ready.get(timeline)))break;
       if(performance.now()>end)throw Error('Fes stage load timeout');
       await new Promise(resolve=>setTimeout(resolve,120));
     }
     if(run===serial){
       prepareProjectors(stage,timeline,true);
       idle();
     }
   },
   diagnostics(){return stage?.diagnostics()}
 }
}
