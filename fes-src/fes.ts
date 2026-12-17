import * as T from '@reader/node_modules/three/build/three.module.js';
import {LiveStage} from '@reader/src/live/LiveStage.ts';
import {ChunkStore} from '@reader/src/live/motion.ts';
import {bridge,autoCamera,prepareHands} from './fbridge';
export function create(container,root,item) {
 let stage,store,start,time=0,visible=false,playing=false,frame,observer,serial=0;
 const base=root+'/'+item.date;
 function draw(){
   if(stage && stage.needsUpdate(start+time)){stage.update(start+time);if(playing&&visible)window.mvDisplay.drawn();}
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
   const scale=window.mvDisplay.ratio(container.clientHeight)/Math.min(window.devicePixelRatio,2);
   stage.setResolution(scale);stage.resize();
 }
 return {
   dispose,resize,setVisible(v){visible=v;if(v)resize();idle()},
   setPlaying(v){playing=v;idle()},seek(t){time=t;draw()},playbackFrame(t){time=t;draw()},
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
     start=index.timelines[0].start;
     store=new ChunkStore(base,index);store.prefetch(start);
     stage=new LiveStage(container,store,index,root,base);stage.useAstc=false;stage.cullMembers=true;
     if(!stage.textureCap && index.members.length>=5)stage.textureCap=1024;
     if(item.changes || (index.members.length>=9 && (stage.lowMemory || matchMedia("(pointer: coarse)").matches)))stage.textureCap=512;
     observer=new ResizeObserver(resize);observer.observe(container);
     const substitutes=new Map(),cast=new Map();
     stage.autoCamera=t=>autoCamera(stage,t-start);
     for(const source of [stage.lips,stage.subs]){
       const cache=source.chunks,url=cache.urlFor;
       if(typeof url==='function')cache.urlFor=i=>index.chunks.some(x=>Math.round(x.start/index.chunkSeconds)===i)?url(i):null;
     }
     await Promise.all(project.performers.map(async (slot,j)=>{
       const cid=index.members[j].characterId;
       if(!slot.glb){if(slot.costume===item.default[j].costume)return;cast.set(cid,{costume:'3d_costume_'+(slot.costume-3000000000)});return}
       const gltf=await stage.loader.loadAsync(slot.glb);
       substitutes.set(cid,{model:gltf.scene,controls:slot.controls});
     }));
     if(run!==serial)return;
     let rigError;
     stage.onRig=(cid,rig)=>{
       // Tsuzuri's March 2024 GLB has an extra Model offset above the
       // humanoid root. The motion solver already supplies world-space hips.
       if(rig.model.getObjectByName('3d_costume_3018102201')){
         const model=rig.model.getObjectByName('Model');
         if(model && Math.abs(model.position.y-.849063)<.001){
           model.position.set(0,0,0);
           model.updateMatrix();
         }
       }
       const sub=substitutes.get(cid);
       window.HasunosoraRig.shareSkins(sub?.model || rig.model);
       prepareHands(rig,sub);
       if(!sub){
         const pairs=new Map();
         for(const [k,i] of Object.entries(rig.solver.av.bones)){
           const to=rig.nodes[i];if(to)pairs.set(k,{from:to,to});
         }
         rig.fabric=window.HasunosoraRig.lowerBody(T,rig.model,pairs);
       }
       if(sub){try{rig.sifas=bridge(rig,sub.model,sub.controls)}catch(e){rigError=e;throw e}}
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
     idle();
   },
   diagnostics(){return stage?.diagnostics()}
 }
}
