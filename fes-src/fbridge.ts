import * as T from '@reader/node_modules/three/build/three.module.js';
  const sourceNames = {
    Hips: "Hips", Spine: "Spine", Chest: "Spine1", UpperChest: "Spine2", Neck: "Neck", Head: "Head",
  };
  for (const side of ["Left", "Right"]) {
    for (const [human, source] of Object.entries({
      UpperLeg: "UpLeg", LowerLeg: "Leg", Foot: "Foot", Toes: "ToeBase",
      Shoulder: "Shoulder", UpperArm: "Arm", LowerArm: "ForeArm", Hand: "Hand",
    })) sourceNames[side + human] = side + source;
    for (const finger of ["Thumb", "Index", "Middle", "Ring", "Little"]) {
      for (const [index, joint] of ["Proximal", "Intermediate", "Distal"].entries()) {
        sourceNames[side + finger + joint] = side + "Hand" + (finger === "Little" ? "Pinky" : finger) + (index + 1);
      }
    }
  }

  function jointDepth(node) {
    let depth = 0;
    for (; node.parent; node = node.parent) depth++;
    return depth;
  }

    function attachDetachedFace(root) {
      const name = node => node?.userData.originalName || node?.name.replace(/__\d+$/, "");
      let anchor;
      const detached = [];
      root.traverse(node => {
        if (name(node) !== "Head_Face") return;
        if (name(node.parent) === "Head_All") anchor = node;
        else if (/_facedynamic$/i.test(name(node.parent))) detached.push(node);
      });
      if (!anchor) return;
      for (const face of detached) {
        if (!face.children.some(child => name(child) === "Face_Root")) continue;
        anchor.parent.add(face);
        face.position.copy(anchor.position);
        face.quaternion.copy(anchor.quaternion);
        face.scale.copy(anchor.scale);
        face.updateMatrix();
      }
    }


// Reuse SIFAS's vertex mask and camera-distance scaling on the Fes renderer.
function addMemberOutlines(model){
  const shader=window.SifasMaterial;
  if(!shader)return;
  const nodes=[];
  model.traverse(n=>{
    if(n.isSkinnedMesh && n.visible && n.geometry.attributes.normal &&
       !/eye|brow|mouth|cheek/i.test(n.name))nodes.push(n);
  });
  const cache=new Map();
  for(const node of nodes){
    const source=node.material;
    if(!source.map || source.transparent || !source.visible)continue;
    let line=cache.get(source);
    if(!line){
      line=new T.ShaderMaterial({
        side:T.BackSide,vertexShader:shader.outlineVertexShader,
        fragmentShader:shader.outlineFragmentShader,
        uniforms:{uMainTex:{value:source.map},uResolutionRatio:{value:1},
          uTintColor:{value:new T.Vector4(.32,.28,.36,1)},
          uAmbientColor:{value:new T.Vector4(0,0,0,0)},
          uOutlineScale:{value:1},uOutlineEdited:{value:0},uOutlineQuantized:{value:0}}
      });
      line.defaultAttributeValues._sifas_color=[.65,0,1,1];
      line.defaultAttributeValues._sifas_outline_width=[-1];
      line.userData.viewerHelper=true;
      cache.set(source,line);
    }
    const hull=new T.SkinnedMesh(node.geometry,line);
    hull.name='SIFAS outline';
    hull.userData.viewerHelper=true;
    hull.bindMode=node.bindMode;
    hull.bind(node.skeleton,node.bindMatrix);
    hull.morphTargetInfluences=node.morphTargetInfluences;
    hull.morphTargetDictionary=node.morphTargetDictionary;
    hull.frustumCulled=false;
    hull.renderOrder=node.renderOrder+.01;
    node.add(hull);
  }
}

export function bridge(rig,model,controls,catalog,bindOffset){
    const springs=window.MVStudioPhysics?.create(model,catalog);
    let lastTime;
    const release=rig.release;
    rig.release=()=>{springs?.restorePose();release?.()};
    const sourceRoot=rig.model,source=new Map(),target=new Map(),morphs=new Map();
    attachDetachedFace(model);
    // Read the animated forward-pass uniforms of the original performer at draw time.
    const lights = new Map();
    for(const slot of rig.slots){
      const u=slot.materials[0]?.uniforms;
      if(u?._KeyLightColor && !lights.has(slot.category)) lights.set(slot.category,u);
    }
    const neutral=new T.Vector4(1,1,1,1);
    function bindLight(mat,part){
      if(!mat.color || !lights.size)return;
      // Both games apply member lights in gamma space. Keep stored texels
      // through shading and bloom, just like the Fes forward pass.
      if(mat.map)mat.map.colorSpace=T.NoColorSpace;
      const u=lights.get(part) || lights.get(2) || lights.values().next().value;
      const base=mat.color.clone();
      const direction={value:new T.Vector3()},edge={value:new T.Vector3()},shade={value:new T.Vector3()};
      mat.customProgramCacheKey=()=>"cross-cast-light-v2";
      mat.onBeforeCompile=shader=>{
        Object.assign(shader.uniforms,{castDirection:direction,castEdge:edge,castShade:shade});
        shader.vertexShader="varying vec3 castNormal,castEye;\n"+shader.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          #ifdef USE_SKINNING
            castNormal=normalMatrix*objectNormal;
          #else
            castNormal=normalMatrix*normal;
          #endif
          castEye=-mvPosition.xyz;`);
        shader.fragmentShader="varying vec3 castNormal,castEye;uniform vec3 castDirection,castEdge,castShade;\n"+shader.fragmentShader.replace("#include <colorspace_fragment>","").replace("#include <opaque_fragment>",`
          vec3 cn=normalize(castNormal);
          vec3 cl=normalize(mat3(viewMatrix)*castDirection);
          float lightBand=smoothstep(-.31,.23,dot(cn,cl));
          float rimBand=pow(1.-clamp(dot(cn,normalize(castEye)),0.,1.),3.);
          outgoingLight*=mix(castShade,vec3(1.),lightBand);
          outgoingLight+=castEdge*rimBand*(.4+.6*lightBand)*min(diffuse,vec3(1.));
          // Preserve hue and dress detail when key and rim overlap before bloom.
          float peak=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));
          float excess=max(0.,peak-.82);
          outgoingLight*=1.-(excess*excess)/((.18+excess)*max(peak,.001));
          #include <opaque_fragment>`);
      };
      mat.onBeforeRender=()=>{
        const key=u._OverrideMainLightColor?.value ? u._KeyLightColor.value : u._MainLightColor?.value || neutral;
        const main=u._MainLightPosition?.value,offset=u._MainLightOffset?.value;
        direction.value.set(main?.x??-.35,main?.y??.8,main?.z??.5);
        if(offset)direction.value.add(offset);
        if(direction.value.lengthSq()<.0001)direction.value.set(-.35,.8,.5);
        const rim=u._RimColor?.value,shadow=u._1stShadowColor?.value;
        // UberToon uses RGB radiance directly. Its fourth channel is often zero.
        const gainEdge=part===0 ? .13 : .22;
        edge.value.set(rim?.x||0,rim?.y||0,rim?.z||0).clampScalar(0,1.35).multiplyScalar(gainEdge);
        shade.value.set(shadow?.x??.8,shadow?.y??.8,shadow?.z??.8).clampScalar(.42,1).multiplyScalar(part===0 ? .44 : .62).addScalar(part===0 ? .56 : .38);
        const ambient=u._AmbientColor?.value || key;
        const power=u._OverrideMainLightColor?.value ? (u._MainLightIntensity?.value ?? 1) : 1;
        const gain=(direct,fill)=>Math.min(1.18,Math.max(0,direct*power*.81+fill*.19));
        mat.color.setRGB(gain(key.x,ambient.x),gain(key.y,ambient.y),gain(key.z,ambient.z)).multiply(base);
      };
    }
    for(const [key,i] of Object.entries(rig.solver.av.bones))if(rig.nodes[i])source.set(key,rig.nodes[i]);
    sourceRoot.traverse(n=>{if(n.isMesh)n.layers.disableAll()});
    // The head atlas is shared by hair, mouth and eyes. Split by the
    // mesh role so the last mesh cannot overwrite the other light bindings.
    const variants=new Map();
    function materialFor(mat,node){
      const name=node.name+" "+mat.name;
      const part=/hair/i.test(name)?1:/face|eye|mouth|brow|head/i.test(name)?0:/skin/i.test(name)?3:2;
      if(!variants.has(mat))variants.set(mat,new Map());
      const parts=variants.get(mat);
      if(!parts.has(part)){
        const variant=parts.size?mat.clone():mat;
        bindLight(variant,part);
        parts.set(part,variant);
      }
      return parts.get(part);
    }
    model.traverse(n=>{
      if(!n.isMesh)target.set(n.userData.originalName || n.name.replace(/__\d+$/, ""),n);
      if(n.isMesh){
        n.frustumCulled=false;
        n.material=Array.isArray(n.material)?n.material.map(mat=>materialFor(mat,n)):materialFor(n.material,n);
        if(n.morphTargetInfluences){
          let a=n;while(a&&a.userData.elichika_node==null)a=a.parent;
          if(a)morphs.set(a.userData.elichika_node,n.morphTargetInfluences);
        }
      }
    });
    const channels=['mouth-a','mouth-i','mouth-u','mouth-e','mouth-o','mouth-closed','eyes-closed',
      'eyes-smile','eyes-wink-left','eyes-wink-right'].map(id=>
      (controls?.find(c=>c.id===id)?.targets||[]).map(t=>[morphs.get(t.node),t.index]));
    sourceRoot.add(model);
    sourceRoot.updateWorldMatrix(true, true);
    const rootQ = new T.Quaternion(), invRoot = new T.Quaternion();
    sourceRoot.getWorldQuaternion(rootQ);
    invRoot.copy(rootQ).invert();
    const pairs = [];
    for (const [human, name] of Object.entries(sourceNames)) {
      const from = source.get(human), to = target.get(name);
      if (!from || !to) continue;
      const sourceInverse = from.getWorldQuaternion(new T.Quaternion()).premultiply(invRoot).invert();
      const targetRest = to.getWorldQuaternion(new T.Quaternion()).premultiply(invRoot);
      pairs.push({human, from, to, sourceInverse, targetRest});
    }
    pairs.sort((a, b) => jointDepth(a.to) - jointDepth(b.to));
    // Match segment directions in root space before applying the animated
    // world rotation delta. The source rests in A-pose, the target in T-pose.
    const byName = new Map(pairs.map(pair => [pair.human, pair]));
    function segment(start, end, key) {
      return end[key].getWorldPosition(new T.Vector3())
        .sub(start[key].getWorldPosition(new T.Vector3())).applyQuaternion(invRoot);
    }
    let legRatio = 1;
    for (const side of ["Left", "Right"]) {
      for (const chain of [["Shoulder", "UpperArm", "LowerArm", "Hand"], ["UpperLeg", "LowerLeg", "Foot", "Toes"]]) {
        for (let i = 1; i < chain.length; i++) {
          const start = byName.get(side + chain[i - 1]), end = byName.get(side + chain[i]);
          if (!start || !end) continue;
          const correction = new T.Quaternion().setFromUnitVectors(
            segment(start, end, "to").normalize(), segment(start, end, "from").normalize());
          start.targetRest.premultiply(correction);
          if (chain[i] === "Toes") end.targetRest.premultiply(correction);
          // World-space rotations bypass inheritance, including at the wrist.
          if (chain[i] === "Hand") {
            for (const pair of pairs) {
              if (pair === end || (pair.human.startsWith(side) && /Proximal|Intermediate|Distal/.test(pair.human))) {
                pair.targetRest.premultiply(correction);
              }
            }
          }
        }
      }
      const thigh = byName.get(side + "UpperLeg"), ankle = byName.get(side + "Foot");
      if (thigh && ankle) legRatio = segment(thigh, ankle, "to").length() / segment(thigh, ankle, "from").length();
    }
    const hips = pairs.find((pair) => pair.human === "Hips");
    if (!hips || pairs.length < 19) throw new Error("The selected Hasunosora costume is missing compatible humanoid joints.");
    
    

    const rootTransform = new T.Matrix4();
    const inverseParent = new T.Matrix4();
    const sourceRest = sourceRoot.worldToLocal(hips.from.getWorldPosition(new T.Vector3()));
    // The solver removes the Model translation for playback, but the
    // original bind pose still needs it when computing the guest hip delta.
    if(bindOffset)sourceRest.add(bindOffset);
    const targetRest = sourceRoot.worldToLocal(hips.to.getWorldPosition(new T.Vector3()));
    const localHip = new T.Vector3();
    const heightRatio = T.MathUtils.clamp(legRatio, .75, 1.25);
    

    const fingers=window.HasunosoraRig.fingerMotion(T,byName,true);
    const rotatePose=window.HasunosoraRig.poseRotations(T,sourceRoot,pairs,fingers);
    const solveLegs=window.HasunosoraRig.lowerBody(T,model,byName,true,true);
    addMemberOutlines(model);
    // Multiple expressions share the same white-line morph. Clear once
    // before blending, otherwise a later zero overwrites the active lid.
    const lids=channels.slice(6);
    function addLid(index,amount){
      if(!amount)return;
      for(const [weights,j] of lids[index])if(weights)weights[j]+=amount;
    }
    function applyLid(slot,weight,blink){
      const key=slot?.key || '';
      if(key.includes('wink') && /-[lr]$/.test(key)){
        addLid(key.endsWith('-l')?2:3,weight);
      }else if(key.includes('-close')){
        addLid(/smile|laugh|happy/.test(key)?1:0,weight);
      }else if(slot?.blink!==false)addLid(0,weight*blink);
    }
    const update = (time,mouth,blink,face,expr) => {
      sourceRoot.updateWorldMatrix(true, false);
      rootTransform.copy(sourceRoot.matrixWorld).invert();
      hips.from.getWorldPosition(localHip).applyMatrix4(rootTransform).sub(sourceRest);
      localHip.y *= heightRatio;
      localHip.add(targetRest).applyMatrix4(sourceRoot.matrixWorld);
      hips.to.parent.updateWorldMatrix(true, false);
      inverseParent.copy(hips.to.parent.matrixWorld).invert();
      hips.to.position.copy(localHip.applyMatrix4(inverseParent));
      rotatePose(time);
      solveLegs(time);
      if(springs){
        const dt=time-lastTime;
        if(!Number.isFinite(dt)||dt<0||dt>.15)springs.reset("seek");
        // Physics refreshes the subtree during capture or reapply.
        // Light mode reuses secondary motion between 30 Hz solves.
        // Body, fingers and leg contacts still follow every sampled pose.
        const hold=dt>0 && dt<.032 && window.mvDisplay.light();
        springs.apply(time,hold ? 0 : dt>=0 && dt<=.15 ? Math.min(dt,1/30) : 1/60,{});
        if(!hold)lastTime=time;
      }
      for(let i=0;i<6;i++)for(const [weights,j] of channels[i])if(weights)weights[j]=mouth[i];
      for(const list of lids)for(const [weights,j] of list)if(weights)weights[j]=0;
      const w=T.MathUtils.clamp(expr.w,0,1);
      applyLid(face?.slot(expr.next),w,blink);
      if(w<1)applyLid(face?.slot(expr.last),1-w,blink);
    };
    // Retain the prop's authored axes. Translate its grip with the new palm.
    const a=new T.Vector3(), b=new T.Vector3();
    // Some avatars omit finger entries from their humanoid table.
    // Resolve both palm anchors once from the same bones as fingerMotion.
    const palms=new Map();
    function middle(root){
      let joint;
      root.traverse(n=>{
        const key=n.userData.originalName||n.name.replace(/__\d+$/,"");
        if(/HandMiddle(?:_0)?1$/i.test(key))joint=n;
      });
      return joint;
    }
    for(const side of ["Left","Right"]){
      const hand=byName.get(side+"Hand");
      if(!hand)continue;
      const from=middle(hand.from),to=middle(hand.to);
      if(from&&to)palms.set(side+"Hand",{from,to});
    }
    // LiveMic includes the donor wrist offset inside the GLB. Center its
    // shaft in the curled hand and keep the head on the authored side.
    const knuckle=target.get("LeftHandMiddle1"),tip=target.get("LeftHandMiddle3");
    const index=target.get("LeftHandIndex1"),pinky=target.get("LeftHandPinky1");
    const axis=new T.Vector3(),across=new T.Vector3(),correction=new T.Quaternion();
    update.place=(name,pos,rotation,label,prop)=>{
      if(label==="LiveMic" && name==="LeftHand" && prop && knuckle && tip && index && pinky){
        axis.set(0,1,0).applyQuaternion(prop.quaternion).applyQuaternion(rotation);
        across.copy(index.getWorldPosition(a)).sub(pinky.getWorldPosition(b)).normalize();
        if(across.dot(axis)<0)across.negate();
        rotation.premultiply(correction.setFromUnitVectors(axis,across));
        pos.copy(knuckle.getWorldPosition(a)).lerp(tip.getWorldPosition(b),.5);
        pos.sub(a.copy(prop.position).applyQuaternion(rotation));
        return;
      }
      const pair=byName.get(name);
      if(!pair)return;
      const finger=palms.get(name);
      pair.to.getWorldPosition(a);
      if(finger && finger!==pair){
        a.lerp(finger.to.getWorldPosition(b),.65);
        pos.lerp(finger.from.getWorldPosition(b),.65);
        a.sub(pos);
        pair.from.getWorldPosition(pos).add(a);
      }else pos.copy(a);
    };
    return update;
}
// LiveMic is attached to the left wrist. Build the curl in the hand's
// bind space because the two exporters use different local finger axes.
export function prepareHands(rig,sub){
  const bones=new Map();
  const model=sub?.model || rig.model;
  model.updateWorldMatrix(true,true);
  model.traverse(n=>{
    const key=(n.userData.originalName||n.name).replace(/__\d+$/,"");
    if(!n.isMesh)bones.set(key.replace(/^.*_LHand/,"LeftHand").replace(/_0([123])$/,"$1"),n);
  });
  const hand=bones.get("LeftHand"),get=(finger,i)=>bones.get("LeftHand"+finger+i);
  if(!hand||!get("Index",1)||!get("Pinky",1))return;
  const vec=n=>n.getWorldPosition(new T.Vector3());
  const across=vec(get("Index",1)).sub(vec(get("Pinky",1))).normalize();
  const forward=vec(get("Middle",1)||get("Index",1)).sub(vec(hand)).normalize();
  const palm=forward.clone().cross(across).normalize();
  const curl=forward.clone().cross(palm).normalize();
  const entries=[];
  for(const finger of ["Index","Middle","Ring","Pinky","Thumb"]){
    const thumb=finger==="Thumb";
    const angles=thumb?[.42,.48,.36]:[finger==="Index"?.91:1.05,1.35,.88];
    for(let i=1;i<=3;i++){
      const n=get(finger,i);
      if(!n)continue;
      const axis=(thumb?across.clone().cross(palm):curl.clone()).normalize()
        .applyQuaternion(n.getWorldQuaternion(new T.Quaternion()).invert());
      const pose=n.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(axis,angles[i-1]));
      entries.push({n,pose,original:n.quaternion.clone()});
    }
  }
  // Include prop overrides in the final pose. Only damp the transition
  // into or out of the grip, leaving the authored finger tracks intact.
  if(sub){
    let previousTime=NaN,wasClosed=false,remaining=0;
    for(const e of entries)e.last=e.original.clone();
    rig.finishGrip=time=>{
      if(time===previousTime && closed===wasClosed)return;
      const dt=time-previousTime;
      if(!(dt>=0&&dt<.25))remaining=0;
      else if(wasClosed!==closed)remaining=.14;
      for(const e of entries){
        const q=e.n.quaternion;
        if(remaining>0){
          const angle=e.last.angleTo(q);
          if(angle>1e-5)q.slerp(e.last,1-Math.min(1,dt/remaining,.39/angle));
        }
        e.last.copy(q);
      }
      remaining=Math.max(0,remaining-(dt>0?dt:0));
      previousTime=time;wasClosed=closed;
    };
  }
  let closed=false;
  rig.release=()=>{
    if(closed)for(const e of entries)e.n.quaternion.copy(e.original);
    closed=false;
  };
  rig.grip=()=>{
    if(closed)return;
    for(const e of entries){
      e.original.copy(e.n.quaternion);
      e.n.quaternion.copy(e.pose);
    }
    closed=true;
  };
}
// Keep a stable shot while the cast moves. Only probe solid scenery at
// intervals, not on every render or on every orbit-camera interaction.
import {shots} from './shots';
export function makeDirector(stage,start,item){
 const plan=shots[item.key];
 const slotIds=item.default.map(s=>s.member-100000);
 let frame=0;
 // The April archive registers fixed MC01 and MC02 cameras. Convert
 // position and Unity YXZ angles to Three space for selected group cuts.
 const april=[[0,1.027,8.125,.782,180.397],[.023,1.147,4.746,3.326,180.131]];
 const presetAim=new T.Vector3();
 let preset=null;
 const cam=stage.camera, ray=new T.Raycaster(), up=new T.Vector3(0,1,0);
 const direction=new T.Vector3(), projected=new T.Vector3();
 let last=-Infinity,next=-Infinity,shot=-1,focus=null,angle=0,wide=false;
 const center=new T.Vector3(),goal=new T.Vector3();
 const aim=new T.Vector3();
 let tracking=null;
 let distance=0,desired=0,blockedSince=null,rescue=false;
 let solids=[],venue,refresh=-Infinity;
 const hits=[];
 // Keep a single sweep across consecutive full-stage cues. No restart in
 // the middle of a formation change, even when the old cue ends on a beat.
 const sweeps=plan?.map((cue,i)=>{
   let first=i,last=i;
   if(cue[1]===0 || cue[1]===4){
     while(first>0 && plan[first-1][1]===cue[1])first--;
     while(last+1<plan.length && plan[last+1][1]===cue[1])last++;
   }
   return [first,plan[first][0],plan[last+1]?.[0]??item.duration*10];
 });
 function blocked(origin,point){
   direction.subVectors(point,origin);
   ray.far=direction.length()-.12;
   ray.near=.01;
   ray.set(origin,direction.normalize());
   for(const mesh of solids){
     if(!mesh.visible || !mesh.layers.test(cam.layers))continue;
     hits.length=0; if(ray.intersectObject(mesh,false,hits).length)return true;
   }
   return false;
 }
 const toward=new T.Vector3(),side=new T.Vector3(),eye=new T.Vector3(),target=new T.Vector3();
 function view(p,d,pan,lift){
   return eye.copy(p).addScaledVector(toward,d).addScaledVector(side,pan*d).addScaledVector(up,lift);
 }
 function clear(m,from,cast){
   const p=m.hips,dx=p.x-from.x,dz=p.z-from.z;
   const len=dx*dx+dz*dz;
   for(const b of cast){
     if(b===m)continue;
     const x=b.hips.x-from.x,z=b.hips.z-from.z;
     const k=(dx*x+dz*z)/len;
     if(k>0 && k<.96 && (x-k*dx)**2+(z-k*dz)**2<.40**2 &&
        b.hips.y+.82>from.y+(p.y+.52-from.y)*k)return false;
   }
   return true;
 }
 function direct(t,broadcast=false){
   const dt=t-last,jump=dt<0 || dt>.4;
   last=t;
   if(jump){next=refresh=-Infinity;shot=-1;blockedSince=null;rescue=false;}
   if(broadcast && t<next && !rescue)return;
   const all=[...stage.members.values()].filter(m=>m.present && m.drawn);
   if(!all.length && !plan)return;
   toward.copy(stage.audience).setY(0).normalize();
   side.crossVectors(up,toward);
   const local=(t-start)*10;
   // Runway enters through a scenic arch. Stay in front of the proscenium
   // until the soloist clears it. Keep both seated singers in the opening
   // shot of COCO before returning to the original camera.
   if((item.key==='616' && local<89) || (item.key==='804' && local<185)){
     const runway=item.key==='616', u=T.MathUtils.smoothstep(local,0,runway?89:185);
     target.copy(toward).multiplyScalar(1.6);
     target.y=runway?1.05:.58+.35*T.MathUtils.smoothstep(local,165,185);
     if(runway)target.addScaledVector(side,-2.3+u*1.1);
     view(target,runway?Math.max(8,4.7/(.31*cam.aspect)):Math.max(4.3-.65*u+1.2*T.MathUtils.smoothstep(local,152,185),1.72/(.31*cam.aspect)),0,runway?1.45:.66);
     cam.up.copy(up);cam.position.copy(eye);cam.lookAt(target);
     stage.controls.target.copy(target);
     cam.fov=36;cam.updateProjectionMatrix();
     shot=-1;focus=tracking=preset=null;wide=false;
     return;
   }
   if(plan){
     while(frame>0 && local<plan[frame][0])frame--;
     while(frame+1<plan.length && local>=plan[frame+1][0])frame++;
   }
   const cue=plan?.[frame],span=sweeps?.[frame],beat=span?span[0]:Math.floor(local/70);
   const kind=cue?cue[1]:(beat%3===1?1:0);
   const pct=span?T.MathUtils.smoothstep(local,span[1],span[2]):0;
   const drift=(beat%2?1:-1)*(pct-.5);
   // Keep the venue in frame when performers leave through the wings.
   if(!broadcast && kind===6){
     target.set(0,1.05,0);
     view(target,Math.max(9,5.25/(.31*cam.aspect)),0,1.1);
     cam.up.copy(up);cam.position.copy(eye);cam.lookAt(target);
     stage.controls.target.copy(target);
     cam.fov=36;cam.updateProjectionMatrix();
     shot=beat;focus=tracking=preset=null;wide=false;
     return;
   }
   if(!all.length)return;
   const close=kind===2;
   const range=close?2.18-.095*pct:3.08-.14*pct;
   const inspect=t>=next || !broadcast && beat!==shot;
   if(inspect){
     next=t+.24;
     if(venue!==stage.venue || t>=refresh){
       venue=stage.venue;refresh=t+2;solids=[];
       venue?.traverseVisible(n=>{
         if(n.isMesh && !n.isSkinnedMesh && !n.material?.transparent && n.material?.visible!==false)solids.push(n);
       });
     }
     if(broadcast){
       cam.updateMatrixWorld();
       const seen=all.some(m=>{
         target.copy(m.hips);target.y+=.5;
         projected.copy(target).project(cam);
         return Math.abs(projected.x)<1.02 && Math.abs(projected.y)<1.1 &&
            Math.abs(projected.z)<1 && !blocked(cam.position,target);
       });
       if(seen){blockedSince=null;rescue=false;return;}
       if(blockedSince===null)blockedSince=t;
       if(t-blockedSince<.55)return;
       rescue=true;
     }
     // Waiting performers can be animated in the wings behind speakers.
     // Include a wide formation when everyone is actually on the floor.
     // A gap between the main formation and a cluster waiting in
     // the wings distinguishes entrances from a continuous wide line.
     const sorted=all.slice().sort((a,b)=>Math.abs(a.hips.dot(side))-Math.abs(b.hips.dot(side)));
     const gap=sorted.findIndex((m,i)=>i>0 && Math.abs(m.hips.dot(side))>4.8 &&
       Math.abs(m.hips.dot(side))-Math.abs(sorted[i-1].hips.dot(side))>2.25);
     const front=gap>0?sorted.slice(0,gap):all;
     const origin=view(new T.Vector3(0,1.3,0),8,0,1.1);
     const visible=front.filter(m=>!blocked(origin,target.copy(m.hips).addScaledVector(up,.45)));
     const cast=visible.length?visible:front;
     const cut=beat!==shot || !!focus && !cast.includes(focus);
     if(cut){tracking=null;wide=beat===shot;focus=null;shot=beat;}
     preset=null;
     if(kind===5 && !broadcast && !wide){
       const pose=april[cast.length<=3?1:0];
       eye.fromArray(pose);
       const rad=Math.PI/180;
       presetAim.set(0,0,-1).applyEuler(new T.Euler(-pose[3]*rad,(180-pose[4])*rad,0,"YXZ"));
       const half=Math.tan(41.78*rad/2);
       if(presetAim.dot(toward)<-.95 && !blocked(eye,target.copy(eye).addScaledVector(presetAim,pose[2]-.5)) &&
          cast.every(m=>Math.abs(m.hips.x-eye.x)+.5<(eye.z-m.hips.z)*cam.aspect*half &&
             (eye.z-m.hips.z)*half>1.14))preset=pose;
       else wide=true;
     }
     const single=!broadcast && (kind===1 || kind===2) && !wide;
     if(single){
       const ranked=focus?null:cast.map(m=>({m,priority:score(m)}));
       const candidates=focus?[focus]:ranked.sort((a,b)=>b.priority-a.priority).map(x=>x.m);
       function score(m){
         const lip=stage.lips.sample(m.source??m.cid,t);
         return (m.cid===slotIds[cue?.[2]-1]?12:0)+(m===focus?20:0)+(lip?.some((x,i)=>i<5 && x>.2)?2:0)
           +m.hips.dot(toward)-Math.abs(m.hips.dot(side))*.25;
       }
       let found=false;
       for(const m of candidates){
         if(focus && focus!==m)continue;
         target.copy(m.hips);target.y+=close ? .36:.16;
         const flank=(beat%2?1:-1)*(close?.18:.235);
         for(const a of focus?[angle]:[flank,0,-flank,-.36,.36]){
           view(target,range,a+drift*.085,.12);
           if(!clear(m,eye,all) || blocked(eye,target) ||
              blocked(eye,projected.copy(target).addScaledVector(up,.23)))continue;
           focus=m;angle=a;found=true;break;
         }
         if(found)break;
       }
       // Once a close shot becomes obstructed, hold the wide shot until
       // the next cut rather than repeatedly jumping between performers.
       if(!found){focus=null;wide=true;}
     }else focus=null;
     if(!focus){
       let lo=Infinity,hi=-Infinity,near=-Infinity,far=Infinity,y=0;
       const pair=kind===3 && !wide?cast.filter(m=>m.cid===slotIds[cue[2]-1] || m.cid===slotIds[cue[3]-1]):[];
       const subjects=pair.length===2?pair:cast;
       for(const m of subjects){
         const x=m.hips.dot(side),z=m.hips.dot(toward);
         lo=Math.min(lo,x);hi=Math.max(hi,x);near=Math.max(near,z);far=Math.min(far,z);y+=m.hips.y;
       }
       const p=side.clone().multiplyScalar((lo+hi)/2).addScaledVector(toward,(near+far)/2);
       p.y=y/subjects.length+(pair.length===2 ? .24:.06);
       const d=(near-far)/2+Math.max(pair.length===2 ? 2.85 : 3.95,((hi-lo)/2+.92)/(.31*Math.max(.5,cam.aspect)));
       goal.copy(p);desired=d;
       if(jump || cut || !distance){center.copy(p);distance=d;}
       // Commit the side of the shot on the cut. Test the whole camera arc
       // instead of snapping the viewpoint to the opposite side every poll.
       const sweep=kind===4?.21:kind===3?.08:.12;
       if(cut)angle=0;
       const stagedPan=item.key==="588" && cue?.[0]===320 ? -.24 :
         item.key==="787" && cue?.[0]===54 ? .23 : 0;
       for(const pan of cut?[stagedPan,0,-.14,.14].filter((v,i,a)=>a.indexOf(v)===i):[angle]){
         let safe=true;
         for(const k of cut?[-.5,0,.5]:[drift]){
           view(center,distance,pan+k*sweep,distance*(kind===4?.24:.14));
           if(blocked(eye,center)){safe=false;break}
         }
         if(!safe){if((!cut || pan===.14) && pair.length===2){wide=true;next=t;}continue}
         view(center,distance,pan,distance*.16);
         if(!blocked(eye,center) && (pair.length!==2 || pair.every(m=>clear(m,eye,all)))){angle=pan;break;}
         if((!cut || pan===.14) && pair.length===2){wide=true;next=t;}
       }
     }
   }
   if(broadcast && !rescue)return;
   if(!focus)tracking=null;
   if(preset){
     eye.fromArray(preset);target.copy(eye).addScaledVector(presetAim,preset[2]);
   }else if(focus){
     target.copy(focus.hips);target.y+=close ? .36 : .16;
     // Lock out small dance bounces. Pan faster than we tilt, and
     // restart on cuts so a new subject never inherits the previous aim.
     if(jump || tracking!==focus){aim.copy(target);tracking=focus;}
     const step=Math.max(0,dt),follow=1-Math.exp(-step*8);
     aim.x+=(target.x-aim.x)*follow;
     aim.z+=(target.z-aim.z)*follow;
     const dy=target.y-aim.y;
     const tilt=Math.sign(dy)*Math.max(0,Math.abs(dy)-.085)*(1-Math.exp(-step*3));
     aim.y+=T.MathUtils.clamp(tilt,-step*.48,step*.48);
     target.copy(aim);
     view(target,range,angle+drift*.085,.12);
   }else{
     const step=Math.max(0,dt),blend=1-Math.exp(-step*3);
     const height=center.y;
     center.lerp(goal,blend);
     center.y=height+T.MathUtils.clamp((goal.y-height)*(1-Math.exp(-step*1.6)),-.28*step,.28*step);
     const delta=desired-distance;
     distance+=T.MathUtils.clamp(delta*blend,-step*distance*.09,step*distance*.18);
     target.copy(center);
     const crane=kind===4;
     // Respect the current horizontal span while a duet separates.
     // Smooth zoom alone may lag behind both dancers during a fast split.
     let fit=0;
     if(all.length===2 && !broadcast){
       const halfWidth=Math.tan(Math.PI/10)*cam.aspect;
       for(const m of all){
         direction.subVectors(m.hips,target);
         fit=Math.max(fit,(Math.abs(direction.dot(side))+.42)/Math.max(.15,halfWidth)+direction.dot(toward));
       }
     }
     const pull=Math.max(fit,distance*(1+(crane ? .065:.025)*(1-pct)));
     view(target,pull,angle+drift*(crane?.21:kind===3?.08:.12),pull*(crane ? .33-.18*pct:.14));
   }
   cam.up.copy(up);cam.position.copy(eye);cam.lookAt(target);
   stage.controls.target.copy(target);
   cam.fov=preset?41.78:36;cam.updateProjectionMatrix();
 }
 return direct;
}
