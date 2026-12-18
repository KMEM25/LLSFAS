// Run from the repository root with node fes-src/build.mjs PATH_TO_HASU_WEB_READER
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
if (!process.argv[2]) throw Error("Pass the Hasu Web Reader directory");
const reader=resolve(process.argv[2]);
const {build}=await import(pathToFileURL(resolve(reader,'node_modules/esbuild/lib/main.js')));
import {readFileSync} from "node:fs";
await build({entryPoints:["fes-src/fes.ts"],alias:{"@reader":reader},bundle:true,minify:true,format:"esm",outfile:"engine/fes.js",define:{"import.meta.env":"{}"},banner:{js:"// Fes x LIVE playback based on Hasu Web Reader (LiveStage and motion)."},plugins:[{name:"catalog",setup(b){
 // Each garment uses only a subset of the shared skin. Include control
 // particles as well as output vertices, even for a mesh with no active verts.
 b.onLoad({filter:/cloth\.ts$/},({path})=>{
   const source=readFileSync(path,"utf8").replaceAll("\r\n","\n");
   // Cloth positions are bounded Float32 stage coordinates. Avoid the
   // variable-arity scaled norm inside each link and collision iteration.
   const contents=("function clothNorm(x:number,y:number,z=0){return Math.sqrt(x*x+y*y+z*z)}\n"+source)
     .replaceAll("Math.hypot(", "clothNorm(")
     .replace("posAttr: clonedAttr,", `posAttr: clonedAttr.setUsage(THREE.DynamicDrawUsage),
        firstFloat: activeList.length ? activeList.reduce((a,b)=>Math.min(a,b))*3 : 0,
        endFloat: activeList.length ? (activeList.reduce((a,b)=>Math.max(a,b))+1)*3 : 0,`)
     .replace("t.posAttr.needsUpdate = true;", `if(t.endFloat>0){
        // Three r128 resets the range after each GPU upload. Restores also
        // only touch vertices in this same immutable span.
        if(t.posAttr.updateRange){
          t.posAttr.updateRange.offset=t.firstFloat;
          t.posAttr.updateRange.count=t.endFloat-t.firstFloat;
        }
        t.posAttr.needsUpdate=true;
      }`)
     .replace(
     "for (let b = 0; b < bones.length; b++) {\n      _mA.multiplyMatrices(bones[b].matrixWorld, invs[b]).multiply(mesh.bindMatrix);",
     `if (!target.usedJoints) {
        const used = new Set();
        for (const offset of target.skinBone) used.add(offset / 16);
        if (target === this.targets[0]) for (const c of this.controlBinds) {
          used.add(c.j0); used.add(c.j1); used.add(c.j2); used.add(c.j3);
        }
        target.usedJoints = Uint32Array.from(used);
      }
      for (const b of target.usedJoints) {
        _mA.multiplyMatrices(bones[b].matrixWorld, invs[b]).multiply(mesh.bindMatrix);`)
     .replace("Math.min(due, MAX_STEPS_PER_FRAME)",
       "Math.min(due, window.mvDisplay?.busy?.() ? 1 : MAX_STEPS_PER_FRAME)");
   if(!contents.includes("target.usedJoints") || !contents.includes("mvDisplay?.busy")) throw Error("Check Reader cloth bindings");
   return {loader:"ts",contents};
 });
 b.onLoad({filter:/timelineEffects\.ts$/},({path})=>({loader:"ts",contents:
  'import {stageData,lightSprite} from "studio-lighting";\n'+readFileSync(path,"utf8")
   .replace('fetch(`${this.base}/${path}`)','stageData(`${this.base}/${path}`)')
   .replace('t = loader.load(url, () => onLoad());','t = new THREE.CanvasTexture(lightSprite(name));')
 }));
 b.onResolve({filter:/^studio-lighting$/},()=>({path:resolve('fes-src/lighting.ts')}));
 b.onLoad({filter:/LiveStage\.ts$/},({path})=>({loader:"ts",contents:'import {stageData} from "studio-lighting";\n'+readFileSync(path,"utf8").replaceAll("\r\n","\n")
 .replace('createCostumeCloth(model, outfitCloth)', 'window.HasunosoraRig.protectCloth(model,createCostumeCloth(model,outfitCloth),outfitCloth.costume)')
 .replace('`${assetBase}/${CROSS_SHADOW_TEXTURE}`','this.index.shadowUrl')
 .replace('fetchCostumeClothJson(`${this.assetBase}/cloth/${costume}_cloth.json`)','window.HasunosoraRig.clothData(costume)')
 .replace("${this.costumeBase}/${costume}/${costume}_avatar.json","${new URL('/api/hasu/avatar/',this.assetBase)}${Number(costume.slice(11))+3000000000}.json")
 .replace("${this.assetBase}/face/${costume}_face.json","${new URL('/api/hasu/face/',this.assetBase)}${Number(costume.slice(11))+3000000000}.json")
 .replace("${dir}/${costume}.glb","${new URL('/api/hasu/model/',this.assetBase)}${Number(costume.slice(11))+3000000000}.glb")
 .replace('rig.model = model;', 'rig.model = model; this.onRig?.(m.cid,rig);')
 .replace('bone.matrixWorld.decompose(_pos, _quat, _scale);','$&rig.sifas?.place(boneName,_pos,_quat,record?.label,holder.children[0]?.children[0]);')
 .replace('this.placeItems(m, rig, t, shown);','$&rig.finishGrip?.(t);')
 .replace('const holder = this.itemHolder(m.cid, entry.item);','if(record?.label==="LiveMic" && boneName==="LeftHand"){rig.grip?.();rig.finishGrip?.(t);}$&')
 // A substituted actor has its own face and secondary motion. Keep the
 // donor body pose for the camera and props, but skip invisible facial morphs.
 .replace('if (rig.face && this.facesFor(m))', 'if (!rig.sifas && rig.face && this.facesFor(m))')
 .replace('fetch(`${this.assetBase}/stage/probe-decode.json`)','stageData("stage/probe-decode.json")')
 .replace('fetch(`${this.liveBase}/effects.json`)','stageData(`${this.liveBase}/effects.json`)')
 .replace('fetch(`${base}/${id}.json`)','stageData(`stage-fx/${id}.json`)')
 .replace('const base = `${this.assetBase}/crowd`;','if(!this.index.hasCrowd)return;const base = this.index.sharedRoot+"/crowd";')
 .replace('this.index.timelines?.length\n        ? fetch(`${this.liveBase}/audience.json`)','this.index.hasAudienceTracks\n        ? fetch(`${this.index.sharedLive}/audience.json`)')
 .replace('new AudienceTimeline(data, this.index.timelines, this.liveBase,','new AudienceTimeline(data, this.index.timelines, this.index.sharedLive,')
 .replace('void this.loadScreens();','if(this.index.hasScreens)void this.loadScreens();')
 .replace('this.applyPose(rig, pose);','rig.release?.();this.applyPose(rig, pose);rig.skirtPose?.();rig.sifas?.(t,this.lips.sample(src.cid,t),blinkAt(m.cid,t),rig.face,this.faceExpression(rig,src,t));')
 .replace('else if (this.onAir && (this.cameraTrack || this.timelineCams)) this.applyBroadcastCamera(t);',
   'else if (this.onAir && (this.cameraTrack || this.timelineCams)) {this.applyBroadcastCamera(t);this.autoCamera?.(t,true);}')
 .replace('else this.controls.update();','else if(this.onAir && this.autoCamera)this.autoCamera(t);else this.controls.update();')
 .replace('await fetch(`${this.assetBase}/stage/${stage}_timed.json`)','await (stage==="3d_stage_02"?fetch(`${this.assetBase}/stage/${stage}_timed.json`):Promise.resolve(new Response(null,{status:404})))')
 .replace('await fetch(`${this.liveBase}/props.json`)','await Promise.resolve(new Response(null,{status:404}))')
 .replace('await fetch(`${this.liveBase}/renderers.json`)','await (this.index.rendererFile==="renderers-v2.json"?stageData(`${this.liveBase}/renderers.json`):this.index.dmx?fetch(`${this.liveBase}/renderers.json`):Promise.resolve(new Response(null,{status:404})))')
 .replace('await fetch(`${this.liveBase}/dmx.json`)','await (this.index.dmx?fetch(`${this.liveBase}/dmx.json`):Promise.resolve(new Response(null,{status:404})))')}));
}}]});

// Reader updates must not silently disconnect the non-broadcast camera path.
const compiled=readFileSync("engine/fes.js","utf8");
for(const hook of ["autoCamera","hasAudienceTracks","hasCrowd","hasScreens"]){
 if(compiled.split(hook).length-1 < (hook==="autoCamera"?4:2))
   throw Error("Missing LiveStage integration: "+hook);
}
