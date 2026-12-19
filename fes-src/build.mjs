// Run from the repository root with node fes-src/build.mjs PATH_TO_HASU_WEB_READER
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
if (!process.argv[2]) throw Error("Pass the Hasu Web Reader directory");
const reader=resolve(process.argv[2]);
const {build}=await import(pathToFileURL(resolve(reader,'node_modules/esbuild/lib/main.js')));
import {readFileSync} from "node:fs";
await build({entryPoints:["fes-src/fes.ts"],alias:{"@reader":reader},bundle:true,minify:true,format:"esm",outfile:"engine/fes.js",define:{"import.meta.env":"{}"},banner:{js:"// Fes x LIVE playback based on Hasu Web Reader (LiveStage and motion)."},plugins:[{name:"catalog",setup(b){
 // The decal vertex program uses the original bounding geometry. The lens
 // quad rotates around its centre, so its circumscribed sphere stays valid.
 // Leave the deformed beam meshes alone. Face layers share the face surface
 // and don't need to submit their own triangles to the depth-only pass.
 b.onLoad({filter:/[\\/]live[\\/]dmxRender\.ts$/},({path})=>{
   const src=readFileSync(path,"utf8")
     // A lens flare is a single camera-facing plane. No second backface draw.
     .replace('name: "dmx-flare",', 'name: "dmx-flare", forceSinglePass:true,')
     .replace('part.mesh.frustumCulled = false;', 'part.mesh.frustumCulled = part === b.flare || part === b.gobo;')
     .replace('!o.userData.toonOutlineOf) o.layers.enable(OCCLUDER_LAYER);',
       '!o.userData.toonOutlineOf && !/^(Eye(_[12]|Lens|Shadow)|Brow)$/.test(o.name)) o.layers.enable(OCCLUDER_LAYER);')
     // Only the auxiliary occlusion buffers use fewer pixels on high-DPR
     // phones. Projected samples still use the full viewport coordinates.
     .replace('const w = Math.max(1, Math.floor(viewport.z * pr)), h = Math.max(1, Math.floor(viewport.w * pr));',`
       const vw = Math.max(1, Math.floor(viewport.z * pr)), vh = Math.max(1, Math.floor(viewport.w * pr));
       const scale = this.mobileDepth && pr>1.35 ? .75 : 1;
       const w = Math.ceil(vw*scale), h = Math.ceil(vh*scale);`)
     .replace('Math.floor(viewport.y * pr), w, h);','Math.floor(viewport.y * pr), vw, vh);');
   if(!src.includes('vw, vh);') || !src.includes("part === b.flare"))throw Error("DMX integration");
   return {loader:"ts",contents:src};
 });
 // Some mobile HDR targets expose no usable 2x MSAA. Resolve high-contrast
 // diagonals in the existing composite, with no extra pass or colour buffer.
 b.onLoad({filter:/[\\/]live[\\/]bloom\.ts$/},({path})=>{
   const src=readFileSync(path,"utf8")
     .replace("uniform float uIntensity;", "uniform float uIntensity; uniform vec2 edgePixel;")
     .replace("uIntensity: { value: VENUE_BLOOM.intensity }","$&, edgePixel: { value: new THREE.Vector2() }")
     .replace("const c = this.combine;", `$&
       if (!this.format.samples) c.uniforms.edgePixel.value.set(1 / this.width, 1 / this.height);`)
     .replace("vec4 src = texture2D(tSource, vUv);",`$&
       if (edgePixel.x > 0.0) {
         vec3 l = vec3(0.299,0.587,0.114);
         vec2 d = edgePixel*0.5;
         float a = dot(texture2D(tSource,vUv-d).rgb,l);
         float b = dot(texture2D(tSource,vUv+vec2(d.x,-d.y)).rgb,l);
         float c = dot(texture2D(tSource,vUv+vec2(-d.x,d.y)).rgb,l);
         float e = dot(texture2D(tSource,vUv+d).rgb,l);
         vec2 dir = vec2(a+b-c-e,c+a-b-e)*vec2(-1.0,1.0);
         float contrast = max(abs(dir.x),abs(dir.y));
         if (contrast > 0.075) {
           vec2 stepUV = dir*edgePixel*0.85/contrast;
           vec3 pair = (texture2D(tSource,vUv+stepUV).rgb+texture2D(tSource,vUv-stepUV).rgb)*0.5;
           src.rgb = mix(src.rgb,pair,0.58*smoothstep(0.075,0.35,contrast));
         }
       }`);
   if(!src.includes("edgePixel.value.set") || !src.includes("vec2 stepUV"))throw Error("Bloom integration");
   return {loader:"ts",contents:src};
 });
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
 // On the two large HDR stages the canvas receives only the composite
 // quad. Keep MSAA on the scene, not a second time on its fullscreen copy.
 .replace('alpha: false, depth: true, antialias: true,','alpha: false, depth: true, antialias: !index.singleComposite,')
 .replace('createCostumeCloth(model, outfitCloth)', 'window.HasunosoraRig.protectCloth(model,createCostumeCloth(model,outfitCloth),outfitCloth.costume)')
 .replace('`${assetBase}/${CROSS_SHADOW_TEXTURE}`','this.index.shadowUrl')
 .replace('fetchCostumeClothJson(`${this.assetBase}/cloth/${costume}_cloth.json`)','window.HasunosoraRig.clothData(costume)')
 .replace("${this.costumeBase}/${costume}/${costume}_avatar.json","${new URL('/api/hasu/avatar/',this.assetBase)}${Number(costume.slice(11))+3000000000}.json")
 .replace("${this.assetBase}/face/${costume}_face.json","${new URL('/api/hasu/face/',this.assetBase)}${Number(costume.slice(11))+3000000000}.json")
 .replace("${dir}/${costume}.glb","${new URL('/api/hasu/model/',this.assetBase)}${Number(costume.slice(11))+3000000000}.glb")
 // The organ hall and station exports omit ambient SH. Preserve the baked wood
 // under the reflection when directional light misses the stage.
 .replace('if (isLightbake(src)) return createLightbakeMaterial(src, texture, probe, lit ? light : undefined);',`
      // Festival decorations have the same texture slots as the Reader's
      // lightbake and scrolling wind materials. Keep their timeline uniforms.
      if (shader === "Shader Graphs/RS_VertexWind") {
        const strips = await createUnlitGraphMaterial(src, texture, this.venueClock);
        strips.uniforms.uWind.value = 1;
        strips.transparent = false;
        strips.depthWrite = true;
        return strips;
      }
      if (isLightbake(src) || shader === "Shader Graphs/RS_Kirakira_Byoubu_2510") {
        const mat = await createLightbakeMaterial(src, texture, probe, lit ? light : undefined);
        if (["Sc_bg026_stage_floor", "Sc_bg003_Kanzawa_floor"].includes(src.name) && mat.defines.PBR !== undefined) {
          mat.fragmentShader = mat.fragmentShader.replace("core = env *",
            "lit = max(lit, c * dlm * 0.32); core = env *");
        }
        return mat;
      }`)
 // Current local live packs have no separate timeline prop manifests.
 .replace('private async loadTimelineProps() {','private async loadTimelineProps() { if (!this.index.hasTimelineProps) return;')
 // Restore mapped hall furniture and alpha-tested cherry trees. Never
 // promote textureless helper meshes or additive DMX fixtures to solids.
 .replace('if (shader === "Universal Render Pipeline/Unlit" || builtin || unlitColor) {',`
      if (shader === "Shader Graphs/RS_Shadow_Alpha" && src.map && src.transparent) {
        return new THREE.MeshBasicMaterial({
          name: src.name, map: src.map, color: src.color, side: src.side, transparent: true,
          opacity: src.opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
        });
      }
      const foliage = shader === "Effect/RS_Cutout" || shader === "Effect/RS_Cutout_AddMap";
      if (src.map && (foliage || (shader === "Universal Render Pipeline/Lit" && !src.transparent))) {
        const material = new THREE.MeshBasicMaterial({
          name: src.name, map: src.map, side: src.side, color: src.color,
          alphaTest: foliage ? (src.alphaTest || src.userData.unity?.floats?._Cutoff || 0.5) : src.alphaTest,
          depthWrite: true
        });
        material.alphaToCoverage = foliage && this.renderer.getContext().getContextAttributes()?.antialias === true;
        return material;
      }
      $&`)
 // Only reflective materials need per-mesh bounds to pick a light probe.
 .replace('unityProbe ?? probeFor(probes, bounds(mesh), sky)', 'unityProbe ?? (srcs.some(s=>readsProbe(s)) ? probeFor(probes, bounds(mesh), sky) : undefined)')
 .replace('if (!this.disposed && this.time) this.render();','if (!this.disposed && this.time && !this.resizingForFrame) this.render();')
 // Pad posed joints for hair and accessories, including the existing prop bounds.
 .replace('if (h.visible && local) m.bounds.union(TMP_SPHERE.copy(local).applyMatrix4(TMP_MAT.multiplyMatrices(model.matrixWorld, h.matrix)));',`
      if (h.visible && local) {
        TMP_SPHERE.copy(local).applyMatrix4(TMP_MAT.multiplyMatrices(model.matrixWorld,h.matrix));
        m.bounds.union(TMP_SPHERE);
        if (rig.viewBox) rig.viewBox.union(TMP_SPHERE.getBoundingBox(TMP_BOX));
      }`)
 .replace('TMP_BOX.getBoundingSphere(m.bounds);',`$&
    if (rig.solveVisibleHem) (rig.viewBox ??= new THREE.Box3()).copy(TMP_BOX).expandByScalar(MEMBER_MARGIN);`)
 .replace('TMP_FRUSTUM.intersectsSphere(m.bounds);',`(TMP_FRUSTUM.intersectsSphere(m.bounds) &&
      (!m.active.viewBox || TMP_FRUSTUM.intersectsBox(m.active.viewBox)));`)
 .replace('model.visible = seen;',`$&
      if (seen && m.active.solveVisibleHem) {
        const stagger = this.deferCloth && m.active.clothPhase === this.clothPhase &&
          cam.position.distanceToSquared(m.hips) > 12;
        m.active.solveVisibleHem(stagger);
      }`)
 .replace('rig.model = model;', 'rig.model = model; this.onRig?.(m.cid,rig,this.useSwingBones?.(av,outfitOf(costume)));')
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
 .replace('this.clothJson(outfit)', '(this.skipDonorCloth || this.useSwingBones?.(av,outfit))?null:this.clothJson(outfit)')
 .replace('if (rig.cloth && !rig.pjsk) {','rig.swingPose?.(t); if (rig.cloth && !rig.pjsk) {')
 .replace('} else if (dt > 0) {\n                rig.cloth.update(dt);',`} else if (this.deferCloth && rig.clothPhase===this.clothPhase && dt>0 && dt<.034 &&
                  this.camera.position.distanceToSquared(m.hips)>20) {
                // Keep lastClothT: the solver consumes the accumulated interval next frame.
              } else if (dt > 0) {
                rig.cloth.update(dt);`)
 .replace('this.applyPose(rig, pose);','rig.release?.();this.applyPose(rig, pose);rig.skirtPose?.(t);rig.sifas?.(t,this.lips.sample(src.cid,t),blinkAt(m.cid,t),rig.face,this.faceExpression(rig,src,t));')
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
for(const hook of ["autoCamera","hasAudienceTracks","hasCrowd","hasScreens","solveVisibleHem","viewBox"]){
 if(compiled.split(hook).length-1 < (hook==="autoCamera"?4:2))
   throw Error("Missing LiveStage integration: "+hook);
}
