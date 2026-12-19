(function (global) {
  "use strict";

  const radians = Math.PI / 180;
  const active = (event, time) => event.start <= time && time < event.start + event.duration;

  function sample(curve, time) {
    if (curve.mode === "constant") return curve.keys;
    let left = 0, right = curve.keys.length;
    while (left < right) {
      const middle = Math.floor((left + right) / 2);
      if (curve.keys[middle][0] > time) right = middle;
      else left = middle + 1;
    }
    const index = Math.max(0, left - 1), [start, value] = curve.keys[index];
    const delta = Math.max(0, time - start);
    if (curve.mode === "cubic") {
      return Math.abs(start) > 1e20 ? value[3] : ((value[0] * delta + value[1]) * delta + value[2]) * delta + value[3];
    }
    const next = curve.keys[index + 1];
    return next && next[0] > start ? value + (next[1] - value) * Math.min(1, delta / (next[0] - start)) : value;
  }

  // The prop renderer's own node in the member rig: LiveCoreMember.Initialize
  // merges the ske_ prop skeleton into the member (MergeHierarchy keeps each
  // moved node's authored local TRS), and the member's dance clips animate
  // the merged chp*/Attach_* nodes. Rigid props use the selected rig's exact path.
  function findNode(actor, path, exact) {
    if (!Array.isArray(actor.rig?.bones)) return null;
    const bones = actor.rig.bones.filter((bone) => bone?.path === path ||
      (!exact && typeof bone?.path === "string" && bone.path.endsWith("/" + path)));
    if (bones.length !== 1) return null;
    const { node: nativeId, gltfNode } = bones[0];
    if (!Number.isInteger(nativeId)) return actor.gltfNodes?.get(gltfNode) || null;
    let found = null, ambiguous = false;
    actor.root.traverse((node) => {
      if (node.userData.elichika_node !== nativeId) return;
      if (found) ambiguous = true;
      found = node;
    });
    return exact && ambiguous ? null : found;
  }

  function linkedSkins(root, skinBindings) {
    const skins = new Map();
    let invalid = false;
    root.traverse((mesh) => {
      if (!mesh.isSkinnedMesh) return;
      const skeleton = mesh.skeleton;
      if (mesh.bindMode !== "attached" || !skeleton?.bones.length) { invalid = true; return; }
      mesh.frustumCulled = false;
      if (skins.has(skeleton)) return;
      const paths = skeleton.bones.map((bone) => skinBindings[bone.userData.elichika_node]);
      if (paths.some((path) => typeof path !== "string" || !path)) { invalid = true; return; }
      skins.set(skeleton, { skeleton, paths, original: skeleton.bones });
    });
    return invalid || !skins.size ? null : [...skins.values()];
  }

  function deformation(root, limit) {
    const geometries = new Set(), updates = [];
    root.traverse((node) => {
      if (!node.isMesh) return;
      const geometry = node.geometry, positions = geometry.attributes.position;
      const uv = geometry.attributes._mv_fan_uv;
      if (!positions || !uv || positions.count !== uv.count || uv.itemSize !== 2) return;
      // Fan blades can move beyond the folded mesh's original bounds.
      node.frustumCulled = false;
      if (geometries.has(geometry)) return;
      geometries.add(geometry);
      const original = new Float32Array(positions.count * 3), limits = new Float32Array(positions.count);
      for (let index = 0; index < positions.count; index++) {
        original[index * 3] = positions.getX(index);
        original[index * 3 + 1] = positions.getY(index);
        original[index * 3 + 2] = positions.getZ(index);
        limits[index] = limit - Math.abs(uv.getX(index)) * 512;
      }
      updates.push({ positions, original, limits });
    });
    let previous;
    return updates.length ? (angle) => {
      angle = Math.fround(Math.max(angle, 0));
      if (angle === previous) return;
      previous = angle;
      for (const { positions, original, limits } of updates) {
        for (let index = 0; index < positions.count; index++) {
          const theta = Math.min(limits[index], angle) * radians;
          const sine = Math.sin(theta), cosine = Math.cos(theta), offset = index * 3;
          const x = original[offset], z = original[offset + 2];
          // The exported geometry mirrors Unity's X coordinate.
          positions.setXYZ(index, cosine * x - sine * z, original[offset + 1], sine * x + cosine * z);
        }
        positions.needsUpdate = true;
      }
    } : null;
  }

  function create(root, spec) {
    if (typeof spec?.bone !== "string" || !spec.bone) return null;
    const rigid = spec.kind === "rigid";
    if (rigid && (typeof spec.performer !== "string" || !spec.performer)) return null;
    const skins = rigid && spec.skinBindings ? linkedSkins(root, spec.skinBindings) : [];
    if (!skins) return null;
    let deform = null;
    if (!rigid) {
      if (spec.kind !== "fan" || !Number.isFinite(spec.limit) || !Number.isFinite(spec.defaultAngle) ||
          !Array.isArray(spec.activation) || !spec.curves) return null;
      deform = deformation(root, spec.limit);
      if (!deform) return null;
    }
    let owner = null, motion = null, activation = [], grip = null;
    const autoUpdate = root.matrixAutoUpdate;
    if (autoUpdate) root.updateMatrix();
    const rest = root.matrix.clone();
    root.visible = false;
    function detach(actor = owner) {
      if (!owner || actor !== owner) return;
      for (const { skeleton, original } of skins) skeleton.bones = original;
      if (root.parent) root.parent.remove(root);
      if (grip) {
        root.matrix.copy(rest);
        root.matrixAutoUpdate = autoUpdate;
        root.matrixWorldNeedsUpdate = true;
      }
      owner = null; grip = null;
      root.visible = false;
    }
    return {
      bind(actor) {
        if (owner === actor) return;
        detach();
        const node = actor?.propSockets?.get(spec.bone) || (actor && findNode(actor, spec.bone, rigid));
        if (!node) return;
        const joints = skins.map(({ paths }) => paths.map((path) => findNode(actor, path, true)));
        if (joints.some((bones) => bones.some((bone) => !bone))) return;
        // The attached skin's inverse mesh matrix cancels the hand parenting
        // during skinning. Reuse the authored inverse binds against the actor's
        // actual animated bones, so the hand and prop grip each apply once.
        skins.forEach(({ skeleton }, index) => { skeleton.bones = joints[index]; });
        owner = actor;
        node.add(root);
        // Standalone fan uses the same wrist retarget as grouped hand props.
        const hand = !rigid && actor.hasuRig?.propHand?.(spec.bone.includes('/LeftHand/') ? 'Left' : 'Right');
        if (hand) {
          actor.root.add(root);
          const offset = hand.sourceInverse.clone().multiply(hand.targetRest).invert();
          const wrist = rest.clone(), inv = rest.clone();
          const p = root.position.clone(), q = root.quaternion.clone(), s = root.scale.clone();
          root.matrixAutoUpdate = false;
          grip = () => {
            node.updateWorldMatrix(true, false);
            hand.from.matrixWorld.decompose(p,q,s);
            hand.to.getWorldPosition(p);
            hand.to.getWorldQuaternion(q).multiply(offset);
            wrist.compose(p,q,s).multiply(inv.copy(hand.from.matrixWorld).invert()).multiply(node.matrixWorld);
            root.matrix.copy(actor.root.matrixWorld).invert().multiply(wrist).multiply(rest);
            root.matrixWorldNeedsUpdate = true;
          };
        }
      },
      detach,
      followGrip() { if (root.visible) grip?.(); },
      setTracks(tracks) {
        if (rigid) return;
        motion = tracks.find((track) => track.id === spec.track && !track.muted) || null;
        activation = tracks.filter((track) => spec.activation.includes(track.id) && !track.muted);
      },
      evaluate(time) {
        root.visible = !!owner && (rigid || (activation.length
          ? activation.some((track) => track.events.some((event) => active(event, time))) : !!spec.defaultVisible));
        if (rigid || !root.visible) return;
        const event = motion?.events.find((candidate) => active(candidate, time) && spec.curves[candidate.sourceEvent || candidate.id]);
        if (!event) {
          deform(spec.defaultAngle);
          return;
        }
        const curve = spec.curves[event.sourceEvent || event.id], timing = event.values || {};
        if (curve.mode !== "constant" && (!Array.isArray(curve.keys) || !curve.keys.length)) {
          deform(spec.defaultAngle);
          return;
        }
        const sourceTime = curve.first + (timing.clipIn || 0) + (time - event.start) * (timing.timeScale ?? 1);
        const angle = sample(curve, Math.max(curve.first, Math.min(curve.last, sourceTime)));
        deform(Number.isFinite(angle) ? angle : spec.defaultAngle);
      }
    };
  }

  // The generic stage export flattens every prop renderer into the same origin.
  // Restore its animated socket without parenting meshes across scene records.
  function handGroup(T, root, spec) {
    const meshes=[];
    root.traverse(n=>{if(n.isMesh){meshes.push(n);n.visible=false;}});
    // The Unity trail shader positions a 100m helper plane procedurally.
    // Never draw the raw plane as an opaque stage object.
    for(const mesh of meshes)if(/^trail_u180/.test(mesh.name))mesh.geometry.setDrawRange(0,0);
    const renderers=meshes.filter(mesh=>!/^trail_u180/.test(mesh.name));
    const stage=spec.stageProp;
    let stageRoot,attach;
    const mask=spec.panelMask && new T.TextureLoader().load(spec.panelMask);
    if(mask)mask.flipY=false;
    const parts=spec.parts.map((p,index)=>{
      // GLTFLoader resolves child nodes asynchronously, so traversal order
      // differs from the serialized renderer indices for mixed mesh groups.
      const mesh=renderers[index],pos=mesh.geometry.attributes.position;
      mesh.frustumCulled=false;
      mesh.matrixAutoUpdate=false;
      mesh.material=mesh.material.clone();
      mesh.material.side=T.DoubleSide;
      if(p.color)mesh.material.color.setRGB(...p.color);
      if(mask){
        mesh.material.onBeforeCompile=shader=>{
          shader.uniforms.panelMask={value:mask};
          shader.vertexShader='varying vec2 panelUV;\n'+shader.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\npanelUV=uv;');
          shader.fragmentShader='varying vec2 panelUV; uniform sampler2D panelMask;\n'+shader.fragmentShader.replace(
            '#include <map_fragment>',
            'diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.),smoothstep(.1,.55,texture2D(panelMask,panelUV).r));\n#include <map_fragment>');
        };
      }
      return {p,mesh,pos,base:pos.array.slice(),last:NaN};
    });
    const inv=new T.Matrix4(),relative=new T.Matrix4();
    const point=new T.Vector3(),scale=new T.Vector3(),rot=new T.Quaternion();
    return (records,actors,time)=>{
      root.updateWorldMatrix(true,false);
      inv.copy(root.matrixWorld).invert();
      if(stage){
        if(!stageRoot){
          for(const rec of records){
            stageRoot=rec.root.getObjectByName(stage.name);
            if(stageRoot)break;
          }
          attach=stageRoot?.getObjectByName('Attach_01');
        }
        const span=stage.active.find(([a,b])=>time>=a&&time<b);
        if(stageRoot)stageRoot.visible=!!span;
        if(span&&attach&&stage.curves){
          const [x,y,z,a,b,c]=stage.curves.map(curve=>sample(curve,time-span[0]));
          attach.position.set(-x,y,z);
          attach.rotation.set(a*radians,-b*radians,-c*radians,'ZXY');
          attach.updateMatrix();
        }
      }
      for(const item of parts){
        const {p,mesh,pos,base}=item;
        const actor=records.find(a=>a.group===actors&&a.position===p.slot);
        if(item.actor!==actor){
          item.actor=actor;
          if(mask&&actor?.umbrellaColor)mesh.material.color.set(actor.umbrellaColor).convertSRGBToLinear();
          else if(mask&&actor?.themeColor)mesh.material.color.setRGB(...actor.themeColor.slice(0,3)).convertSRGBToLinear();
          item.socket=actor?.propSockets?.get(p.path) || (actor && findNode(actor,p.path,true));
          item.hand=actor?.hasuRig?.propHand?.(p.path.includes('/LeftHand/')?'Left':'Right');
          if(item.hand)item.offset=item.hand.sourceInverse.clone().multiply(item.hand.targetRest).invert();
        }
        const socket=item.socket;
        mesh.visible=!!socket&&actor.root.visible&&(!p.active?.length||p.active.some(([a,b])=>time>=a&&time<b));
        if(!mesh.visible)continue;
        socket.updateWorldMatrix(true,false);
        if(item.hand){
          // Keep the native grip relative to the final retargeted wrist,
          // including cover choreography and height corrections.
          const {from,to}=item.hand;
          relative.copy(from.matrixWorld).invert().multiply(socket.matrixWorld);
          from.matrixWorld.decompose(point,rot,scale);
          to.getWorldPosition(point);
          to.getWorldQuaternion(rot).multiply(item.offset);
          mesh.matrix.compose(point,rot,scale).multiply(relative).premultiply(inv);
        }else mesh.matrix.multiplyMatrices(inv,socket.matrixWorld);
        mesh.matrixWorldNeedsUpdate=true;
        if(!p.curve)continue;
        const weight=sample(p.curve,time);
        if(weight===item.last)continue;
        item.last=weight;
        if(spec.delta){
          for(let i=0;i<base.length;i++)pos.array[i]=base[i]+weight*spec.delta[i];
        }else if(spec.angles){
          for(let i=0;i<pos.count;i++){
            const theta=Math.min(spec.angles[i],Math.max(0,weight))*radians;
            const c=Math.cos(theta),s=Math.sin(theta),j=3*i;
            pos.setXYZ(i,c*base[j]-s*base[j+2],base[j+1],s*base[j]+c*base[j+2]);
          }
        }
        pos.needsUpdate=true;
      }
    };
  }
  global.MVStudioProps = { create, handGroup };
})(window);
