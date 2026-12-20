(() => {
  "use strict";

  // The two GLB exporters use different joint names and bind axes.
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

  function joints(root, original) {
    const result = new Map();
    root.traverse((node) => {
      if (node.isBone || (!original && !node.isMesh)) result.set(original ? node.userData.originalName || node.name : node.name, node);
    });
    return result;
  }

  function jointDepth(node) {
    let depth = 0;
    for (; node.parent; node = node.parent) depth++;
    return depth;
  }

  const clothPacks=new Map();
  async function clothData(name) {
    try {
      const hash=/^3d_costume_\d{4}(9007|9012|9013)01$/.test(name)
        ? "cfc1d9a09f9f564eb346d405fecbc7b1" : "d353bf53e3dbee769b05beaa90cb2d63";
      if(!clothPacks.has(hash))clothPacks.set(hash,fetch(dataUrl('/api/mv-studio/media/'+hash+'.bin'),{cache:'force-cache'}).then(async r=>{
        if(!r.ok)throw Error('cloth '+r.status);
        return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
      }).catch(e=>{clothPacks.delete(hash);throw e}));
      const text=(await clothPacks.get(hash))[name];
      return text ? JSON.parse(text) : null;
    } catch(e){console.warn('Using fallback cloth',e);return null}
  }
  // Extra leg contacts only on garments that improved without a regression
  // in the three choreography samples. Other costumes keep Reader colliders.
  const extraContact=new Set([
    1001103101,1001104101,1001104301,1001105201,1002103301,1002104201,
    1002105201,1006103101,2008104305,3001102201,3001103101,3001104101,
    3001104201,3001105101,3019102102,3019102201,3019104101,3021102203,
    3021103107,3025102111,3025102207,3025102310,3025103203,3025104105,
    3025104205,3025104306,3026103301,3026104301,3026105101,3027103309,
    3027104307,3027105103,3027105203,3029105205,3032103101,3032104101,
    3032104301,3032105201
  ]);
  let clothSequence=0;
  function protectCloth(root,sim,costume){
    let phase=clothSequence++;
    if(!sim)return sim;
    const hair=[],legs={},caps=[],panels=[];
    const sachi=costume.endsWith("900701");
    root.traverse(n=>{
      if(sachi && n.isBone && /^Sac.*_SP_.*Skirt.*_0[1-9]$/.test(n.name))
        panels.push([n,n.quaternion.clone(),n.name.endsWith("_01")]);
      if(n.isBone && /hair|ribbon/i.test(n.name))hair.push([n,n.quaternion.clone()]);
      const m=n.name.match(/_([LR](?:UpLeg|Leg|Foot))$/);
      if(m)legs[m[1]]=n;
    });
    if(extraContact.has(Number(costume.slice(11))))for(const side of ['L','R']){
      const hip=legs[side+'UpLeg'],knee=legs[side+'Leg'],foot=legs[side+'Foot'];
      if(!hip||!knee||!foot)continue;
      const a=hip.position.clone(),b=a.clone(),c=a.clone();
      caps.push({a,b,rA:.063,rB:.059,start:hip,end:knee},{a:b,b:c,rA:.059,rB:.038,start:knee,end:foot});
    }
    const hip=legs.LUpLeg, knee=legs.LLeg;
    const point=hip?.position.clone(),base=point?.clone();
    const update=sim.update.bind(sim),reset=sim.reset.bind(sim);
    let initialized=false,pending=0,interval=1/60;
    sim.reset=()=>{pending=0;interval=1/60;initialized=false;reset()};
    sim.update=dt=>{
      pending+=dt;
      // Refresh immediately on seek/reset and when the last sample is old.
      const display=window.mvDisplay;
      const stagger=display?.stagger?.();
      // Do not reschedule the entire cast after a single late tick.
      // Use sustained playback cadence to choose two or three phases.
      if(dt>0 && dt<.1)interval+=(dt-interval)*.125;
      const heavy=stagger && sim.stats?.meshes && sim.stats.particles>=300 && interval<.029;
      phase++;
      if(initialized && heavy && dt>0 && pending<.075 && phase%3)return;
      if(initialized && !heavy && (phase&1) && dt>0 && pending<.042 && stagger)return;
      if(initialized && dt>0 && pending<.032 && window.mvDisplay?.light())return;
      dt=pending;pending=0;
      for(const cap of caps){
        cap.start.getWorldPosition(cap.a);
        cap.end.getWorldPosition(cap.b);
      }
      update(dt,caps);
      // Sachi has legacy spring panels. Allow extra travel only as the
      // thigh swings away from vertical, especially on the first joint.
      if(panels.length && hip && knee){
        let swing=0;
        for(const side of ["L","R"]){
          legs[side+"UpLeg"].getWorldPosition(base);
          legs[side+"Leg"].getWorldPosition(point).sub(base).normalize();
          swing=Math.max(swing,Math.acos(Math.max(-1,Math.min(1,-point.y))));
        }
        const allowance=Math.max(0,swing-.19);
        for(const [node,rest,first] of panels){
          const limit=first ? .17+allowance : .09+.32*allowance;
          const angle=rest.angleTo(node.quaternion);
          if(angle>limit)node.quaternion.slerp(rest,1-limit/angle);
        }
      }
      const minDot=Math.cos(Math.min(Math.PI,dt*24)*.5);
      for(const [node,q] of hair){
        if(initialized && dt>0 && dt<.1 && Math.abs(q.dot(node.quaternion))<minDot){
          q.rotateTowards(node.quaternion,dt*24);
          node.quaternion.copy(q);
        }else q.copy(node.quaternion);
      }
      initialized=true;
    };
    return sim;
  }
  // Sachi's six legacy GLBs retain the highlight index buffer and texture,
  // but omit the second primitive. It shares all vertex and blink attributes.
  function restoreEyeHighlight({json}){
    const material=json.materials?.findIndex(m=>m.name==="SCSch017Sac_EyeHi_MT");
    if(material>=0){
      const hi=json.materials[material],unity=hi.extras?.unity;
      const tex=unity?.textures?._HighlightMainTex;
      const eye=json.meshes.find(m=>m.name==="Eye");
      const base=eye?.primitives[0],indices=base?.indices+1;
      const index=json.accessors?.[indices];
      if(tex && eye?.primitives.length===1 && json.materials[base.material].name==="SCSch017Sac_Eye_MT"
          && index?.type==="SCALAR" && index.count===408){
        hi.pbrMetallicRoughness={baseColorTexture:{index:tex.index},metallicFactor:0};
        hi.alphaMode="BLEND";
        unity.shader="Character/ToonShader_CharacterHighlight";
        unity.textures._MainTexture=tex;
        eye.primitives.push({...base,indices,material});
      }
    }
    return {name:"SachiEyeHighlight"};
  }
  // SIFAS stage only. Use the viewer's SwingBoneGroupJob in Three world
  // coordinates. Hasu has no native group catalog, so derive axes/rest
  // transforms from its SP chains and give mesh skirts virtual hem joints.
  function guestSprings(T,model,hip){
    const rows=[], buffers=[], links=[], indices=new Map();
    const V=()=>new T.Vector3(), Q=()=>new T.Quaternion();
    const pos=V(),scale=V(),q=Q(),turn=Q(),tip=V();
    const hem=Array.from({length:8},()=>({offset:V(),amount:0}));
    function add(node,parent,base,axis,length,limit,offset,panel){
      const parentIndex=indices.get(parent)??-1;
      if(node)indices.set(node,rows.length);
      const local=offset.clone().multiplyScalar(parent.matrixWorld.getMaxScaleOnAxis());
      rows.push({parentIndex,boneIndex:0,colliderIndex:0,colliderDataCount:0,
        siblingIndex:-1,localPosition:local.toArray(),boneAxis:axis.toArray(),
        baseLocalRotation:base.toArray(),boneLength:length,radius:0,
        dragForce:.49,stiffnessForce:length*.31,externalForce:[0,-length*.009,0],
        lowRotationLimit:[-limit,-limit,-limit],highRotationLimit:[limit,limit,limit]});
      buffers.push({position:[],rotation:[],localRotation:[],parentRotation:[],
        currentTipPosition:[],previousTipPosition:[]});
      links.push({node,parent,base,offset,axis,length,panel,limit});
    }
    model.traverse(n=>{
      if(!n.isBone || !/_SP_/i.test(n.name) || /Thigh|Breast|_End|_Pivot|_SP_.*Skirt(?!Ribbon|Rbn)/i.test(n.name))return;
      // Unweighted terminal markers are Object3Ds in glTF. A one-link
      // ribbon or cuff uses this marker as its only length reference.
      const child=n.children.find(c=>(c.isBone || /_End(?:_\d+)?$/i.test(c.name)) && !/pivot/i.test(c.name) && c.position.lengthSq()>1e-7);
      if(!child)return;
      const len=child.position.length()*n.matrixWorld.getMaxScaleOnAxis();
      if(len<.006 || len>.6)return;
      const limit=/FrontHair|HairFront|Hairpin/i.test(n.name)?5:/Hair/i.test(n.name)?12:16;
      add(n,n.parent,n.quaternion.clone(),child.position.clone().normalize(),len,limit,n.position);
    });
    let previous=NaN, springParents;
    return {hem,addPanel(i,out,down,length){
      add(null,hip,Q(),down,length,10,out.clone().multiplyScalar(.12),hem[i]);
    },step(time){
      const dt=time-previous;
      if(dt===0)return;
      const reset=!(dt>0 && dt<.12);
      previous=time;
      // Links sample only their parent transforms before the spring job.
      // Include panel parents added by lowerBody before the first tick.
      if(!springParents){
        const seen=new Set();
        function include(n){
          if(!n||n===model||seen.has(n))return;
          include(n.parent);seen.add(n);
        }
        for(const link of links)include(link.parent);
        springParents=Array.from(seen);
      }
      model.updateWorldMatrix(true,false);
      for(const n of springParents)n.updateWorldMatrix(false,false);
      for(let i=0;i<links.length;i++){
        const l=links[i],b=buffers[i];
        l.parent.matrixWorld.decompose(pos,q,scale);
        q.toArray(b.parentRotation);
        pos.copy(l.offset).applyMatrix4(l.parent.matrixWorld).toArray(b.position);
        if(reset){
          tip.copy(l.axis).applyQuaternion(q.multiply(l.base)).multiplyScalar(l.length).add(pos);
          tip.toArray(b.currentTipPosition);tip.toArray(b.previousTipPosition);
        }
      }
      window.ViewerGamePhysics.reference.stepJob(rows,buffers,[],[],{kind:"group",converted:true,colliders:false});
      for(let i=0;i<links.length;i++){
        const l=links[i],b=buffers[i],parent=rows[i].parentIndex;
        q.fromArray(parent<0?b.parentRotation:buffers[parent].rotation).invert();
        turn.fromArray(b.rotation).premultiply(q).normalize();
        if(l.node){
          // Limit angular velocity as well as excursion. A spring crossing
          // the rest axis must not snap from one hard stop to the other.
          q.copy(l.base).rotateTowards(turn,l.limit*Math.PI/180);
          if(reset)l.node.quaternion.copy(l.base);
          else l.node.quaternion.rotateTowards(q,dt*(l.limit===16?5:4));
        }else{
          l.panel.offset.copy(l.axis).applyQuaternion(turn).sub(l.axis).multiplyScalar(l.length);
        }
      }
    }};
  }


  async function load(T, url) {
    const loader = new T.GLTFLoader();
    loader.register(restoreEyeHighlight);
    loader.register((parser) => {
      const morphs = new Set((parser.json.meshes || []).flatMap((mesh) => mesh.primitives
        .flatMap((primitive) => (primitive.targets || []).flatMap((target) => Object.values(target)))));
      const loadAccessor = parser.loadAccessor.bind(parser);
      parser.loadAccessor = (index) => {
        const accessor = parser.json.accessors[index];
        // The Fes×LIVE exporter uses zero-filled accessors for empty morph targets.
        // r128 interprets those as missing Draco data, so supply their glTF zero values.
        if (morphs.has(index) && accessor.bufferView === undefined && accessor.sparse === undefined &&
            accessor.componentType === 5126 && accessor.type === "VEC3") {
          return Promise.resolve(new T.BufferAttribute(new Float32Array(accessor.count * 3), 3));
        }
        return loadAccessor(index);
      };
      return {name: "HasunosoraEmptyMorphTargets"};
    });
    const g=await loader.loadAsync(url);
    return g;
  }

  const vowels = ["lip_close", "lip_a", "lip_i", "lip_u", "lip_e", "lip_o"];
  const eyeCues = {
    Close: [1, 1, 0], Closish: [.14, .14, 0], Close_Smile: [1, 1, 1],
    Tightly: [1, 1, 0], WinkL: [1, 0, 0], WinkR: [0, 1, 0],
    Open: [0, 0, 0], WideOpen: [0, 0, 0],
  };

  // Reproduce the reader's short close/open blink on the song clock so seeks
  // and pauses show the same pose. Each slot has a different phase.
  function blinkAt(seed, time) {
    const interval = 4;
    const slot = Math.floor(time / interval);
    for (const index of [slot, slot - 1]) {
      let hash = Math.imul(index ^ Math.imul(seed, 0x9e3779b1), 0x85ebca6b);
      hash = Math.imul(hash ^ (hash >>> 16), 0xc2b2ae35);
      const offset = .55 + ((hash ^ (hash >>> 16)) >>> 0) / 4294967296 * 2.9;
      const elapsed = time - index * interval - offset;
      if (elapsed >= 0 && elapsed < .2) {
        // Hold full closure for several frames even on a 30 Hz display.
        const t=Math.min(1,elapsed/.065,(.2-elapsed)/.095);
        return t*t*(3-2*t);
      }
    }
    return 0;
  }

  function vowelIndex(event) {
    const label = String(event.label || "").trim().toLowerCase();
    const named = /^([aiueonm])(?:[2-9])?$/.exec(label);
    if (named) return Math.max(0, vowels.indexOf("lip_" + named[1]));
    if (event.index === 13) return 4;
    return event.index >= 1 && event.index <= 5 ? event.index : -1;
  }

  function faceRig(model, definition, events, seed) {
    // The exported expression IDs are character-specific (including
    // Hime's numbered expressions and Kaho's literal "laught").
    const mouths=definition?.mouth || {}, faces=definition?.face || {};
    const normal=mouths.expression_normal || mouths["expression_normal-02"];
    const neutral=faces.expression_normal || faces["expression_normal-02"];
    const shut={"Face_.Eyelids_Close_L":100,"Face_.Eyelids_Close_R":100,
      "EyeShadow_.Eyelids_Close_L":100,"EyeShadow_.Eyelids_Close_R":100};
    const direct=[{},...["A","I","U","E","O"].map(v=>({["Face_.Mouth_"+v]:100}))];
    const targets = new Map(), managed = new Set();
    model.traverse((mesh) => {
      for (const [name, index] of Object.entries(mesh.morphTargetDictionary || {})) {
        if (!mesh.morphTargetInfluences) continue;
        if (!targets.has(name)) targets.set(name, []);
        targets.get(name).push({mesh, index, side: /_L$/i.test(name) ? 0 : /_R$/i.test(name) ? 1 : 2});
      }
    });
    const compile = (pose) => Object.entries(pose || {}).flatMap(([name, intensity]) =>
      (targets.get(name) || []).map((target) => {
        managed.add(target);
        // Retain a little widening without importing full surprise poses.
        const value = /Eyelids_Open$/i.test(name) ? Math.min(18, intensity * .4) : intensity;
        return [target, value / 100];
      }));
    function style(...keys) {
      const key=keys.map(k=>"expression_"+k).find(k=>mouths[k] || faces[k]);
      const mouth=mouths[key] || normal, face=faces[key] || neutral;
      return {
        mouth:vowels.map((label,i)=>{
          for(const bank of [mouth,normal]){
            const clip=bank?.clips?.[bank.params?.indexOf(label)];
            if(!clip)continue;
            const rows=compile(clip);
            if(rows.length || (!i && !Object.keys(clip).length))return rows;
          }
          // Older heads (Sachi) only have A and Squash. Match the
          // exported vowel poses when the expression JSON is unavailable.
          const fallback=compile(direct[i]);
          if(i && !fallback.length && targets.has("Face_.Mouth_Squash")){
            return compile({"Face_.Mouth_A":[0,100,43,45,68,79][i],
              "Face_.Mouth_Squash":label==="lip_u" || label==="lip_o" ? 30 : 0});
          }
          return fallback;
        }),
        // Stylized closed lids in an open preset conflict with SIFAS eye cues.
        open:compile(Object.fromEntries(Object.entries(face?.open || {}).filter(
          ([name])=>!/Eyelids_Anime/i.test(name)))), blink:compile(face?.blink || neutral?.blink || shut),
      };
    }
    const plain=style("normal","normal-02"), smile=style("smile","adult-samile","laugh-little","laugh","laught"),
      laugh=style("laugh","laugh-01","laught","smile");
    const moods={
      Trouble:style("trouble","trouble-smile","painful"),
      Sad:style("sad","painful"), Angry:style("angry","serious","serious-strong","cool"),
      Shy:style("shy","bitter-smile","bitter-smile-01","smile"),
      WideOpen:style("surprised-little","surprise-little","surprise","notice")
    };
    const sources = events.flatMap((event) => {
      if ((event.kind==="mouth" || event.kind==="eyes") && Object.hasOwn(moods,event.label))
        return [{event,mood:moods[event.label]}];
      if (event.kind === "eyes" && eyeCues[event.label]) return [{event, eye: eyeCues[event.label]}];
      if (event.kind !== "mouth") return [];
      const vowel = vowelIndex(event);
      if (vowel >= 0) return [{event, vowel}];
      if (event.index === 7 || event.index === 8 || /^(Smile|Laugh)$/i.test(event.label))
        return [{event, expression: event.index===8 || /^Laugh$/i.test(event.label) ? 8 : 7}];
      return [];
    }).sort((a, b) => a.event.start - b.event.start);
    // Start at the first cue that could still overlap this second, even
    // when seeking backwards or playing a song with sustained vowels.
    const eyeBeats=sources.filter(s=>s.event.holdGaze || s.eye && Math.max(s.eye[0],s.eye[1])===1 && (s.event.weight??1)>=.45);
    const cueStart=new Map();
    const blend = new Float32Array(vowels.length);
    function draw(rows, strength, poseWeight = 1) {
      if (poseWeight <= 0) return;
      for (const [{mesh, index, side}, value] of rows) {
        mesh.morphTargetInfluences[index] += value * poseWeight * strength[side];
      }
    }
    return (time) => {
      blend.fill(0);
      let left = 0, right = 0, smileWeight = 0, laughWeight = 0;
      let mood=plain,moodWeight=0;
      const second=Math.floor(time);
      if(!cueStart.has(second)){
        let start=0;
        while(start<sources.length){
          const e=sources[start].event;
          if(!(e.start+e.duration<second))break;
          start++;
        }
        cueStart.set(second,start);
      }
      for(let k=cueStart.get(second);k<sources.length;k++){
        const source=sources[k];
        const event = source.event;
        if (event.start > time) break;
        if (time > event.start + event.duration) continue;
        const weight = window.ViewerMotionTimeline.weight(event, time);
        if(source.mood){
          const amount=weight*(event.moodScale ?? (event.label==='WideOpen' ? .45 : 1));
          if(amount>moodWeight){mood=source.mood;moodWeight=amount;}
        } else if (source.eye) {
          const [l, r, smileEye] = source.eye;
          // Separate the cue strength from its easing envelope. Weak accents
          // should not pin the lid halfway or inhibit a natural blink.
          const gain=event.weight ?? 1;
          if (gain<.45) continue;
          const t=Math.min(1,Math.max(0,(weight/gain-.15)/.54));
          const closure=t*t*(3-2*t);
          left = Math.max(left, l * closure);
          right = Math.max(right, r * closure);
          laughWeight = Math.max(laughWeight, smileEye * weight);
        } else if (source.expression) {
          if (source.expression === 7) smileWeight = Math.max(smileWeight, weight);
          else laughWeight = Math.max(laughWeight, weight);
        } else {
          blend[source.vowel] += weight;
        }
      }
      // Do not start a procedural blink next to an authored blink or wink.
      const auto=blinkAt(seed,time);
      const blink=auto && !eyeBeats.some(({event:e})=>time>=e.start-.45 && time<=e.start+e.duration+.45) ? auto : 0;
      left = Math.max(left, blink);
      right = Math.max(right, blink);
      const both = Math.min(left, right);
      const closed = [left, right, both], opened = [1 - left, 1 - right, 1 - both];
      const total = blend.reduce((sum, value) => sum + value, 0);
      blend[0] += Math.max(0, 1 - total);
      const combined = Math.max(1, smileWeight + laughWeight + moodWeight);
      for (const target of managed) target.mesh.morphTargetInfluences[target.index] = 0;
      for (const [look, amount] of [[plain, Math.max(0, 1 - smileWeight - laughWeight - moodWeight)],
        [mood,moodWeight/combined],
        [smile, smileWeight / combined], [laugh, laughWeight / combined]]) {
        draw(look.open, opened, amount);
        draw(look.blink, closed, amount);
        for (const [index, track] of look.mouth.entries()) {
          draw(track, [1, 1, 1], amount * blend[index] / Math.max(1, total));
        }
      }
    };
  }

  function prepareMeshes(T, model, originals) {
    // The native slot keeps receiving live cues and restores its own defaults
    // between cues. Share those uniforms so both models follow the same hold.
    const native = originals.flatMap(node => [].concat(node.material))
      .map(material => material?.uniforms)
      .find(uniforms => uniforms?.uAmbientColor && uniforms.uTintColor && uniforms.uMainTex);
    const oldMaterials = new Set();
    const shaded = new Map();
    const ambient = {value: new T.Vector4(0, 0, 0, 0)};
    const tint = {value: new T.Vector4(1, 1, 1, 0)};
    // SIFAS applies member lighting once, in gamma space, before bloom.
    function setColor(uniform, value, fallbackAlpha) {
      if (!value) {
        uniform.value.set(1, 1, 1, fallbackAlpha);
        return;
      }
      uniform.value.fromArray(value);
    }
    // Reuse AS/Member's skinned vertex, gamma-space colour, ambient,
    // tint and rim passes. The Fes exporter has no AS per-vertex mask
    // or rim map, so supply a conservative mask for skin and clothing.
    const as=window.SifasMaterial;
    const outlines=[];
    function memberMaterial(node,source) {
      const skin=/face|eye|brow|skin|mouth/i.test(node.name+" "+source.name);
      const uniforms={
        uAmbientColor:native?.uAmbientColor || ambient, uTintColor:native?.uTintColor || tint,
        uRimlightDirection:native?.uRimlightDirection || {value:new T.Vector4()},
        uRimlightColor:native?.uRimlightColor || {value:new T.Vector4()},
        uRimglightIntensity:native?.uRimglightIntensity || {value:0},
        uRimglightPower:native?.uRimglightPower || {value:2},
        uMainTex:{value:source.map},uMainTexMipmapBias:{value:0},
        uResolutionRatio:native?.uResolutionRatio || {value:1},
        uOutlineScale:{value:1},uOutlineEdited:{value:0},uOutlineQuantized:{value:1},
        uMask:{value:skin ? .24 : .52}
      };
      source.map.encoding=T.LinearEncoding;
      source.map.needsUpdate=true;
      const params={uniforms,skinning:!!node.isSkinnedMesh,morphTargets:!!node.morphTargetInfluences,
        stencilWrite:true,stencilRef:1,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp};
      let fragmentShader="uniform float uMask;\n"+as.fragmentShader
        .replace("texture2D(uRimlightTex, vSifasUv).r","uMask")
        .replace("rgb += rim * uRimlightColor.rgb;", "rgb += min(rim, .28) * uRimlightColor.rgb;");
      // The white stage wash in Bokutachi wa Hitotsu no Hikari
      // pushes pale Fes skin into bloom. Roll off only bright skin before post.
      if (skin && typeof song !== "undefined" && song?.id === 10089) {
        fragmentShader=fragmentShader.replace("gl_FragColor =", `
          float wash = smoothstep(.62, 1.02, dot(rgb, vec3(.299,.587,.114)));
          rgb *= mix(1.0, .90, wash);
          gl_FragColor =`);
      }
      const main=new T.ShaderMaterial({...params,name:source.name,side:source.side,
        transparent:source.transparent,depthWrite:source.depthWrite,stencilWrite:!source.transparent,
        defines:{SIFAS_RIMLIGHT:1},vertexShader:as.vertexShader,fragmentShader});
      if(source.transparent){
        uniforms.uOpacity={value:source.opacity};
        main.fragmentShader="uniform float uOpacity;\n"+fragmentShader.replace("vec4(rgb, mainSample.a)", "vec4(rgb, mainSample.a*uOpacity)");
      }
      main.userData.sifas={version:1,shader:"AS/Member",pipeline:"gamma"};
      main.userData.mvStageMemberDepthRim=uniforms.uRimglightIntensity;
      return main;
    }
    function outline(node){
      const main=node.material;
      if(!main.userData?.sifas || main.transparent || !node.isSkinnedMesh)return;
      const geometry=node.geometry;
      const count=geometry.attributes.position.count;
      const mask=new Uint8Array(count*4).fill(255);
      const width=/skin|face/i.test(node.name) ? 105 : 148;
      for(let i=0;i<mask.length;i+=4){mask[i]=width;mask[i+1]=0;}
      geometry.setAttribute("_sifas_color",new T.Uint8BufferAttribute(mask,4,true));
      geometry.userData.mvStageCameraDepth={kind:"member",queue:2000};
      if(/eye|brow|mouth/i.test(node.name))return;
      const line=new T.ShaderMaterial({uniforms:main.uniforms,side:T.BackSide,
        vertexShader:as.outlineVertexShader,fragmentShader:as.outlineFragmentShader,
        skinning:true,morphTargets:main.morphTargets});
      line.defaultAttributeValues._sifas_outline_width=[-1];
      line.userData.viewerHelper=true;
      const helper=new T.SkinnedMesh(geometry,line);
      helper.userData.viewerHelper=helper.userData.sifasOutline=true;
      helper.name="SIFAS outline";
      helper.frustumCulled=false;
      helper.renderOrder=node.renderOrder+.01;
      helper.bindMode=node.bindMode;
      helper.bind(node.skeleton,node.bindMatrix);
      helper.morphTargetInfluences=node.morphTargetInfluences;
      helper.morphTargetDictionary=node.morphTargetDictionary;
      node.add(helper);
    }
    model.traverse((node) => {
      if (node.userData.active === false || /^(EyeLens|EyeShadow)(?:_|$)/.test(node.name)) node.visible = false;
      if (node.isSkinnedMesh) node.frustumCulled = false;
      if (!node.isMesh) return;
      node.castShadow = true;
      node.receiveShadow = true;
      const cache = shaded;
      const adjust = (source) => {
        if (!node.visible) return source;
        if (!cache.has(source)) {
          const config = {name: source.name, map: source.map, color: source.color, side: source.side,
            skinning: !!node.isSkinnedMesh, morphTargets: !!node.morphTargetInfluences,

            alphaTest: source.alphaTest, transparent: source.transparent, opacity: source.opacity,
            depthWrite: source.depthWrite, vertexColors: source.vertexColors};
          if(source.map && T.MathUtils.isPowerOfTwo(source.map.image?.width) && T.MathUtils.isPowerOfTwo(source.map.image?.height)){
            source.map.generateMipmaps=true;
            source.map.minFilter=T.LinearMipmapLinearFilter;
            source.map.magFilter=T.LinearFilter;
            source.map.anisotropy=4;
            source.map.needsUpdate=true;
          }
          const material = source.map && !source.alphaTest
            ? memberMaterial(node,source) : new T.MeshBasicMaterial(config);
          if (/EyeHi|Highlight/i.test(source.name)) {
            material.transparent = true;
            material.blending = T.AdditiveBlending;
            if(material.uniforms?.uOpacity)material.uniforms.uOpacity.value*=.75;
            else material.opacity *= .75;
            material.depthWrite = false;
          }

          oldMaterials.add(source);
          cache.set(source, material);
        }
        return cache.get(source);
      };
      node.material = Array.isArray(node.material) ? node.material.map(adjust) : adjust(node.material);
      if(!Array.isArray(node.material))outlines.push(node);
    });
    model.traverse((node) => {
      if (node.isMesh) for (const material of [].concat(node.material)) oldMaterials.delete(material);
    });
    for (const source of oldMaterials) source.dispose();
    const setLighting = (lighting) => {
      if (native) return;
      setColor(ambient, lighting?.ambient, 0);
      if (lighting?.tint) setColor(tint, lighting.tint, 0);
      else tint.value.set(1, 1, 1, 0);
    };
    // Build helpers after the cloth and face bindings so they share the
    // solved geometry and do not get independent animation tracks.
    setLighting.addOutlines=()=>outlines.forEach(outline);
    return setLighting;
  }

  // Work in the pelvis bind frame so turning and jumping do not pull the hem.
  // Fit the front of the garment once in pelvis space. For each depth
  // the tangent from the hip to the thigh capsule gives the first contact.
  function skirtFit(T, model, pelvis, center, down, front) {
    model.updateWorldMatrix(true,true);
    const inv=pelvis.matrixWorld.clone().invert(), bind=new T.Matrix4();
    const p=new T.Vector3(), side=down.clone().cross(front).normalize();
    const bands=Array.from({length:12},()=>[]);
    model.traverse(mesh=>{
      if(!mesh.isSkinnedMesh)return;
      const skirt=/skirt/i.test(mesh.name);
      const mask=mesh.skeleton.bones.map(b=>/skirt/i.test(b.name));
      if(!skirt&&!mask.some(Boolean))return;
      const {position,skinIndex,skinWeight}=mesh.geometry.attributes;
      bind.multiplyMatrices(inv,mesh.matrixWorld);
      for(let i=0;i<position.count;i++){
        if(!skirt){
          let weight=0;
          for(let j=0;j<4;j++)if(mask[skinIndex.array[4*i+j]])weight+=skinWeight.array[4*i+j];
          if(weight<.45)continue;
        }
        p.fromBufferAttribute(position,i).applyMatrix4(bind).sub(center);
        const depth=p.dot(down), z=p.dot(front), x=Math.abs(p.dot(side));
        if(depth<.075 || depth>=.375 || x<.032 || x>.125 || z<.045)continue;
        bands[Math.floor((depth-.075)*40)].push(z);
      }
    });
    let gap=Infinity;
    for(let i=0;i<bands.length;i++){
      const band=bands[i];
      if(band.length<3)continue;
      band.sort((a,b)=>a-b);
      const z=band[Math.floor(band.length*.35)], depth=.0875+.025*i;
      const radius=.083-.018*T.MathUtils.smoothstep(depth,.115,.35);
      const tangent=Math.atan2(z,depth)-Math.asin(Math.min(1,radius/Math.hypot(z,depth)));
      gap=Math.min(gap,tangent);
    }
    return Number.isFinite(gap)?T.MathUtils.clamp(gap,.08,.64):.16;
  }

  function lowerBody(T, model, pairs, followHem=false, concert=false, simulated=false, springs=null) {
    const hip=pairs.get("Hips").to, V=()=>new T.Vector3();
    // Legacy Sachi outfits use UTJ chains with incomplete thigh colliders.
    // Keep their hair springs but solve the skirt in pelvis space on both stages.
    const legacy=/^Sac(?:DeA|SuA|DcA|DeB)_Hips$/.test(hip.name);
    const legs=["Left","Right"].map(side=>["UpperLeg","LowerLeg","Foot","Toes"].map(k=>pairs.get(side+k)));
    if(legs.some(l=>!l[0]||!l[1]||!l[2])) return ()=>{};
    const inverse=new T.Matrix4().copy(hip.matrixWorld).invert();
    const gravity=V(), lastGravity=V();
    const point=(bone,v)=>bone.getWorldPosition(v).applyMatrix4(inverse);
    const drivers=legs.map(([top,knee,foot])=>{
      const pivot=point(top.to,V()), rest=point(knee.to,V()).sub(pivot);
      return {pivot,rest,knee,foot,move:V(),shin:V(),ankle:point(foot.to,V()).sub(pivot)};
    });
    const center=drivers[0].pivot.clone().lerp(drivers[1].pivot,.5);
    const down=drivers[0].rest.clone().add(drivers[1].rest).normalize();
    // Map the skirt to eight virtual SwingBone panels. In the game's
    // local frame -X points down the panel and +Z points away from the legs.
    const safe=window.ViewerGamePhysics?.reference.safeCorrect;
    const up=down.clone().negate();
    const left=drivers[0].pivot.clone().sub(center);
    left.addScaledVector(up,-left.dot(up)).normalize();
    const front=left.clone().cross(up).normalize();
    const clearance=skirtFit(T,model,hip,center,down,front);
    const length=drivers[0].rest.length();
    const sectors=Array.from({length:8},(_,i)=>{
      const out=front.clone().multiplyScalar(Math.cos(i*Math.PI/4)).addScaledVector(left,Math.sin(i*Math.PI/4));
      const basis=new T.Matrix4().makeBasis(up,out.clone().cross(up),out);
      const state={hasTrans:true,skirtSafeEnable:true,skirtData:[7,1,1,1,3,2,2,2][i],
        skirtLimitDotMin:-.975,skirtLimitDotMax:0,skirtRotDegMax:30,
        kneeSpaceOffsetFront:.02,kneeSpaceOffsetOther:.04,kneeSpaceOffsetForce:.2,
        parentForward:out.toArray(),parentMatrix:basis.toArray(),pivot:[0,0,0],
        boneAxis:down.toArray(),length};
      springs?.addPanel(i,out,down,length);
      return {state,out,limit:0};
    });
    const knees=drivers.map(()=>[0,0,0]);
    function updateLimits(){
      if(!safe)return;
      drivers.forEach((d,j)=>tmp.copy(d.rest).add(d.move).normalize().negate().toArray(knees[j]));
      for(const panel of sectors){
        const s=panel.state;
        s.childPosition=tmp.copy(down).multiplyScalar(length).toArray();
        s.rotation=[0,0,0,1];
        panel.limit=safe(s,knees[0],knees[1],false,window.ViewerGamePhysicsMath,T)
          ?Math.max(0,tmp.fromArray(s.childPosition).dot(panel.out)):0;
      }
    }
    const panels=[],hair=[];
    const head=pairs.get("Head")?.to;
    const lastQ=new T.Quaternion(),relative=new T.Quaternion(),worldQ=new T.Quaternion();
    const swing=V(),axis=V(),turn=new T.Quaternion();
    let lastTime,lastCloth=-Infinity;
    model.traverse(n=>{
      const name=n.userData.originalName||n.name.replace(/__\d+$/,"");
      const root=/_SP_.*Hair.*_01$/i.test(name)||/Hair[A-Z]1_Dyna$/.test(name);
      if(head && root && !/_SP_.*Hair/i.test(n.parent?.name||"")){
        const local=n.getWorldQuaternion(new T.Quaternion()).invert().multiply(head.getWorldQuaternion(new T.Quaternion()));
        hair.push({n,local,rest:n.quaternion.clone(),gain:/Front|Bangs/i.test(name)?.38:.82});
      }
    });
    function sway(t){
      if(!hair.length || !Number.isFinite(t))return;
      head.getWorldQuaternion(worldQ);
      const dt=t-lastTime;
      if(!(dt>=0 && dt<.15))swing.setScalar(0);
      else if(dt>0){
        relative.copy(worldQ).invert().multiply(lastQ);
        const decay=Math.exp(-dt*11);
        swing.multiplyScalar(decay).addScaledVector(axis.set(relative.x,relative.y,relative.z),relative.w<0?-.78:.78).clampLength(0,.15);
      }
      lastTime=t;lastQ.copy(worldQ);
      const angle=swing.length();
      for(const h of hair){
        axis.copy(swing).normalize().applyQuaternion(h.local);
        h.n.quaternion.copy(h.rest).multiply(turn.setFromAxisAngle(axis,angle*h.gain));
      }
    }
    model.traverse(mesh=>{
      if(!mesh.isSkinnedMesh)return;
      if(simulated && !legacy)return;
      const named=/skirt/i.test(mesh.name+" "+mesh.parent.name);
      const mask=mesh.skeleton.bones.map(b=>/skirt/i.test(b.name) && !(springs && /Ribbon|Rbn/i.test(b.name)));
      if(!named&&!mask.some(Boolean))return;
      const {position,skinIndex,skinWeight}=mesh.geometry.attributes;
      const legMask=mesh.skeleton.bones.map(b=>legs.some(([upper])=>upper.to===b));
      const hipIndex=mesh.skeleton.bones.indexOf(hip);
      if(legacy && hipIndex<0)return;
      const linked=followHem && named && !mask.some(Boolean) && legMask.some(Boolean) && hipIndex>=0;
      // Drive skirt-only meshes in pelvis space. Thigh skinning would
      // apply the leg rotation a second time after the contact solve.
      if(followHem && (named || legacy) && hipIndex>=0){
        const si=skinIndex.clone(), sw=skinWeight.clone();
        for(let i=0;i<position.count;i++){
          // The school coat shares a mesh with the sleeves and torso.
          if(!named && ![0,1,2,3].some(j=>mask[skinIndex.array[4*i+j]] && skinWeight.array[4*i+j]>0))continue;
          si.setXYZW(i,hipIndex,0,0,0);
          sw.setXYZW(i,1,0,0,0);
        }
        mesh.geometry.setAttribute("skinIndex",si);
        mesh.geometry.setAttribute("skinWeight",sw);
      }
      // The coat's authored inverse bind differs from the loaded rest pose.
      const bind=legacy ? mesh.skeleton.boneInverses[hipIndex].clone().multiply(mesh.bindMatrix)
        : inverse.clone().multiply(mesh.matrixWorld);
      const back=bind.clone().invert();
      // UV seams split identical physical vertices. Solve them once and
      // scatter the result without merging UVs, normals or joint weights.
      const verts=[], unique=new Map(), seams=[];
      for(let i=0;i<position.count;i++){
        let w=named?1:0;
        for(let j=0;j<4&&!named;j++)if(mask[skinIndex.array[4*i+j]])w+=skinWeight.array[4*i+j];
        if(w<.001)continue;
        const p=V().fromBufferAttribute(position,i).applyMatrix4(bind);
        const radial=p.clone().sub(center),depth=radial.dot(down);
        if(depth<=(legacy ? -.095 : -.045))continue;
        const key=p.x+","+p.y+","+p.z+","+w;
        if(unique.has(key)){seams.push(unique.get(key),i);continue}
        unique.set(key,i);
        radial.addScaledVector(down,-depth).normalize();
        const ratio=Math.max(0,depth)/drivers[0].rest.length();
        const sector=(Math.atan2(radial.dot(left),radial.dot(front))*4/Math.PI+8)%8;
        const a=Math.floor(sector);
        const room=Math.max(0,radial.dot(p)-radial.dot(center)-.095);
        const side=left.dot(radial);
        const weights=[T.MathUtils.smoothstep(side,-.85,.1),T.MathUtils.smoothstep(-side,-.85,.1)];
        const radius=radial.dot(p)-radial.dot(center);
        const lateral=radial.dot(left), facing=radial.dot(front);
        // Flared skirts already clear part of the leg swing at rest.
        // Store a bounded fraction of the opening angle for each pleat.
        const flare=followHem ? T.MathUtils.smoothstep(depth,.025,.16)*
          T.MathUtils.smoothstep(facing,-.15,.62)*Math.min(.48,Math.atan2(Math.max(0,radius-.138),depth+.16)) : 0;
        verts.push({flare,pivotZ:radial.dot(front)*.076,wrap:T.MathUtils.smoothstep(facing,-.65,.17),i,p,radial,weights,lateral,facing,depth,radius,room,a,b:(a+1)%8,f:sector-a,w,thigh:Math.min(1,ratio),shin:T.MathUtils.clamp(ratio-1,0,1)});
      }
      if(!verts.length)return;
      const attr=position.clone();
      attr.setUsage?.(T.DynamicDrawUsage);
      mesh.geometry.setAttribute("position",attr);
      const fitted=verts.every(v=>v.depth<.16 || v.radius<.245);
      for(const v of verts)v.w*=fitted?T.MathUtils.smoothstep(v.depth,-.045,.065):T.MathUtils.smoothstep(v.depth,0,.14);
      if(springs)for(const v of verts){
        v.fallWeight=v.w*T.MathUtils.smoothstep(v.facing,-.35,.18)*T.MathUtils.smoothstep(v.depth,.04,.23);
        v.springWeight=v.w*v.thigh*v.thigh;
      }
      if(fitted)for(const v of verts){
        v.frontW=T.MathUtils.smoothstep(v.facing,-.8,.35);
        v.backW=T.MathUtils.smoothstep(-v.facing,-.8,.35);
        v.leftW=T.MathUtils.smoothstep(v.lateral,-.8,.35);
        v.rightW=T.MathUtils.smoothstep(-v.lateral,-.8,.35);
      }
      // The rest-pose weights never change while dancing. Store them
      // contiguously, only for the direct hem path, at full precision.
      const pleats=(linked || (followHem && clearance<=.09)) ? new Float64Array(verts.length*8) : null;
      if(pleats)for(let i=0;i<verts.length;i++){
        const {lateral,depth,facing,p,flare}=verts[i],j=i*8;
        const gain=T.MathUtils.smoothstep(depth,-.055,.03);
        pleats[j]=T.MathUtils.smoothstep(lateral,-1,-.47);
        pleats[j+1]=T.MathUtils.smoothstep(-lateral,-1,-.47);
        pleats[j+2]=T.MathUtils.smoothstep(depth,.05,.28)*Math.min(.35,clearance*.58+flare*.65+.06);
        pleats[j+3]=gain*T.MathUtils.smoothstep(facing,-.66,concert ? -.045 : .14);
        pleats[j+4]=p.dot(front)-center.dot(front);
        pleats[j+5]=T.MathUtils.smoothstep(Math.abs(lateral),.1,.9)*Math.max(0,depth)/length;
        pleats[j+6]=lateral*(concert ? .059 : .044)*gain;
        pleats[j+7]=T.MathUtils.smoothstep(depth,-.045,.065)*(1-T.MathUtils.smoothstep(facing,-.4,.32));
      }
      panels.push({attr,verts,back,fitted,linked,pleats,seams:new Uint32Array(seams)});
    });
    const v=V(),delta=V(),offset=V(),tmp=V();
    // The final drape and knee rotations can reintroduce contact. Push
    // overlapping vertices out along the local surface of the moving leg.
    let fold=0;
    function settlePanel(vert){
      const {a,b,f,radial,depth,facing}=vert,h=springs.hem;
      v.addScaledVector(radial,vert.springWeight*(h[a].amount*(1-f)+h[b].amount*f));
      // When the knee folds, the front pleats can overshoot the thigh.
      // Let them drop only as far as the nearest leg surface permits.
      if(depth<.04 || facing<-.35)return;
      const rise=depth-tmp.subVectors(v,center).dot(gravity);
      if(rise<=.033)return;
      let fall=Math.min(.09,(rise-.033)*(.55-.28*fold))*vert.fallWeight;
      for(const cap of capsules){
        tmp.subVectors(v,cap.a);
        tmp.addScaledVector(cap.dir,-T.MathUtils.clamp(tmp.dot(cap.dir)*cap.inv,0,1));
        fall=Math.min(fall,tmp.length()-cap.radius-.005);
        if(fall<=0)return;
      }
      v.addScaledVector(gravity,fall);
    }
    function clearLegs(radial){
      // At a crossed knee, alternating projections can need extra
      // passes. Exit immediately for the overwhelming majority of verts.
      for(let pass=0;pass<(springs?10:5);pass++){
        let moved=false;
        for(const cap of capsules){
          if(v.x<cap.x0||v.x>cap.x1||v.y<cap.y0||v.y>cap.y1||v.z<cap.z0||v.z>cap.z1)continue;
          tmp.subVectors(v,cap.a);
          tmp.addScaledVector(cap.dir,-T.MathUtils.clamp(tmp.dot(cap.dir)*cap.inv,0,1));
          const d2=tmp.lengthSq();
          // Allow for triangles spanning the curved surface between vertices.
          const radius=cap.radius+(springs ? .004 : 0);
          if(d2>=radius*radius-(springs?1e-9:0))continue;
          // At a folded knee the closest direction can point between
          // thigh and shin. Bias deeply embedded points toward the pleat.
          const r=Math.sqrt(d2),normal=tmp.dot(radial);
          const outward=pass>0 ? Math.min(.035,2*(radius-r)) :
            Math.min(radius-r,Math.max(0,.04-normal));
          tmp.addScaledVector(radial,outward);
          v.addScaledVector(radial,outward);
          if(tmp.lengthSq()<1e-10)tmp.copy(radial).multiplyScalar(.00001);
          v.addScaledVector(tmp,Math.max(0,radius/tmp.length()-1));
          moved=true;
        }
        if(!moved)break;
      }
    }
    const toes=legs.map(l=>l[3]||l[2]);
    const lowest=key=>Math.min(toes[0][key].getWorldPosition(tmp).y,toes[1][key].getWorldPosition(tmp).y);
    // Skip cloth uploads on held poses. Compare to the last solved pose,
    // so slow movements accumulate and hair and foot placement still run.
    const lastLegs=drivers.map(()=>({move:V(),shin:V()}));
    let solved=false;
    const toleranceSq=matchMedia("(pointer: coarse)").matches?1e-6:1e-10;
    const capsules=drivers.flatMap(d=>[
      {a:d.pivot,b:V(),node:d.knee.to,dir:V(),radius:.078},
      {a:V(),b:V(),node:d.foot.to,dir:V(),radius:.057}
    ]);
    return (time,stagger=false)=>{
      if(!simulated && !springs)sway(time);
      if(toes[0].from!==toes[0].to){
      // Preserve the source jump, but do not transfer a buried toe to the guest rig.
      const sourceY=lowest("from"), targetY=lowest("to");
      const lift=T.MathUtils.clamp(Math.max(sourceY,0)-targetY,-.085,.085);
      hip.getWorldPosition(v);v.y+=lift;
      hip.position.copy(hip.parent.worldToLocal(v));
      }
      springs?.step(time);
      if(!panels.length)return;
      if(!legacy && window.mvDisplay?.light() && time>=lastCloth && time-lastCloth<.032 && time!==lastCloth)return;
      const elapsed=time-lastCloth;
      hip.updateWorldMatrix(true,false);
      inverse.copy(hip.matrixWorld).invert();
      for(const d of drivers){
        point(d.knee.to,d.move).sub(d.pivot).sub(d.rest);
        point(d.foot.to,d.shin).sub(d.pivot).sub(d.ankle).sub(d.move);
      }
      gravity.set(0,-1,0).transformDirection(inverse);
      // Only reuse a distant hem for one frame of sub-centimetre leg motion.
      // The next solve compares against the last uploaded pose, including after a cut.
      if(stagger && solved && elapsed>0 && elapsed<.059 && gravity.distanceToSquared(lastGravity)<.0004 &&
        drivers.every((d,i)=>d.move.distanceToSquared(lastLegs[i].move)<.000081 &&
          d.shin.distanceToSquared(lastLegs[i].shin)<.000081))return;
      lastCloth=time;
      if(!springs && solved && gravity.distanceToSquared(lastGravity)<1e-6 && drivers.every((d,i)=>d.move.distanceToSquared(lastLegs[i].move)<toleranceSq &&
          d.shin.distanceToSquared(lastLegs[i].shin)<toleranceSq))return;
      drivers.forEach((d,i)=>{lastLegs[i].move.copy(d.move);lastLegs[i].shin.copy(d.shin)});
      lastGravity.copy(gravity);
      solved=true;
      updateLimits();
      for(let j=0;j<capsules.length;j++){
        const cap=capsules[j];
        if(j%2)cap.a.copy(capsules[j-1].b);
        point(cap.node,cap.b);
        cap.dir.subVectors(cap.b,cap.a);
        cap.span=cap.dir.dot(down);
        cap.side=cap.dir.dot(left);
        cap.forward=cap.dir.dot(front)*1.17;
        cap.ease=.074*T.MathUtils.smoothstep(Math.abs(cap.forward),.025,.26);
        const extent=cap.radius+(springs ? .004 : 0);
        cap.x0=Math.min(cap.a.x,cap.b.x)-extent;
        cap.x1=Math.max(cap.a.x,cap.b.x)+extent;
        cap.y0=Math.min(cap.a.y,cap.b.y)-extent;
        cap.y1=Math.max(cap.a.y,cap.b.y)+extent;
        cap.z0=Math.min(cap.a.z,cap.b.z)-extent;
        cap.z1=Math.max(cap.a.z,cap.b.z)+extent;
        cap.inv=1/Math.max(1e-6,cap.dir.lengthSq());
      }
      // A horizontal thigh needs the front panel to turn over the knee.
      // Rotating about the waistband avoids stretching it by a full leg length.
      let bend=0, elevation=0;
      for(let j=0;j<4;j+=2){
        const c=capsules[j];
        // A bow rotates the pelvis while the thighs still point down.
        // Only a thigh actually raised against gravity needs a hem lift.
        const local=Math.atan2(Math.max(0,c.forward/1.17),Math.max(.01,c.span));
        const raised=c.dir.angleTo(gravity);
        elevation=Math.max(elevation,raised);
        // Seated live poses can place a knee above the hip joint.
        const folded=concert ? T.MathUtils.smoothstep(raised,1.12,1.63)*
          T.MathUtils.smoothstep(local,.95,1.4) : 0;
        c.pitch=Math.max(0,local-.02+folded*.125);
        c.bend=Math.min(local,raised);
        bend=Math.max(bend,c.bend);
      }
      // With planted legs, let the free fabric hang below the waistband.
      const drape=(1-T.MathUtils.smoothstep(elevation,.58,1.04))*
        T.MathUtils.smoothstep(gravity.dot(front),.06,.36);

      fold=T.MathUtils.smoothstep(bend,.45,1.25);
      const contact=T.MathUtils.smoothstep(bend-clearance,0,.18);
      const mix=contact*T.MathUtils.smoothstep(bend,.35,.95);
      const doubleBend=T.MathUtils.smoothstep(Math.min(capsules[0].forward,capsules[2].forward),.17,.30);
      // Native SIFAS skirts on Fes rigs pivot higher than Hasu garments.
      const angle=followHem ? Math.max(0,bend*.76-.08-clearance*.52-.07*doubleBend)
        : Math.max(0,Math.min(1.40,(bend-.06)*1.09)-.21*doubleBend);
      // On a one-legged kick keep the opposite side down unless the knee
      // crosses the centre line. The front centre stays clear of either leg.
      const leftLift=capsules[0],rightLift=capsules[2];
      const share=T.MathUtils.smoothstep(Math.max(-leftLift.side,rightLift.side),.03,.19);
      const bias=(1-share)*.65*(T.MathUtils.smoothstep(leftLift.bend,.48,1.15)
        -T.MathUtils.smoothstep(rightLift.bend,.48,1.15));
      // Only check bows and bent knees. High kicks use the wrap above the knee.
      const frontContact=followHem ? T.MathUtils.smoothstep(Math.max(drape,doubleBend),0,.22)
        *(1-T.MathUtils.smoothstep(elevation,.91,1.28)) : 0;
      // A backward pelvic tilt can carry the free hem above a single kick.
      const settle=followHem ? T.MathUtils.smoothstep(-gravity.dot(front),.35,.78)
        *T.MathUtils.smoothstep(elevation,1.05,1.4)*(1-doubleBend) : 0;
      if(frontContact)for(const cap of capsules){
        cap.invSpan=1/Math.max(.08,cap.dir.dot(down));
        cap.frontRadius=cap.radius+.025+.023*T.MathUtils.smoothstep(cap.dir.dot(front),.12,.32)
          +.042*T.MathUtils.smoothstep(elevation,.76,.95);
      }
      const cos=Math.cos(angle),sin=Math.sin(angle);
      const nearL=T.MathUtils.smoothstep(leftLift.bend-clearance,0,.18);
      const nearR=T.MathUtils.smoothstep(rightLift.bend-clearance,0,.18);
      const sideWeightFor=side=>contact-(1-share)*Math.abs(side)*(contact-(side>0?nearL:nearR))*.74;
      if(springs)for(let i=0;i<8;i++){
        const h=springs.hem[i];
        h.amount=T.MathUtils.clamp(h.offset.dot(sectors[i].out)*.38,-.007,.026);
      }
      for(const {attr,verts,back,fitted,linked,pleats,seams} of panels){
        for(let index=0;index<verts.length;index++){
          const {i,p,radial,w,thigh,shin,a,b,f,room,weights,leftW,rightW,frontW,backW,depth}=verts[index];
          // Keep a fitted cross-section around both legs even if a knee
          // traverses the whole panel in a single frame.
          if(pleats){
            v.copy(p);
            const {lateral}=verts[index],j=index*8;
            const theta=Math.max(leftLift.pitch*pleats[j],rightLift.pitch*pleats[j+1]);
            const turn=Math.max(0,theta-pleats[j+2])*pleats[j+3];
            const z=pleats[j+4],dz=z-.058,dy=depth+.074;
            if(turn){
              const s=Math.sin(turn),c=Math.cos(turn);
              v.addScaledVector(down,dy*(c-1)-dz*s).addScaledVector(front,dy*s+dz*(c-1));
            }
            const side=lateral>0?leftLift.side:rightLift.side;
            v.addScaledVector(left,(side*lateral>0?side*pleats[j+5]:0)
              +pleats[j+6]*T.MathUtils.smoothstep(theta,.28,1.1));
            if(drape && pleats[j+7]){
              const sn=gravity.dot(front),cs=gravity.dot(down);
              tmp.copy(p).addScaledVector(front,(depth+.04)*sn+z*(cs-1))
                .addScaledVector(down,(depth+.04)*(cs-1)-z*sn);
              v.lerp(tmp,drape*pleats[j+7]);
            }
            if(springs)settlePanel(verts[index]);
            if(legacy || springs)clearLegs(radial);
            v.applyMatrix4(back);
            attr.setXYZ(i,v.x,v.y,v.z);
            continue;
          }
          if(fitted){
            let fore=0,aft=0,sideL=0,sideR=0;
            for(let leg=0;leg<4;leg+=2){
              const cap=capsules[leg];
              const ratio=Math.min(1,(depth+.082)/Math.max(.17,cap.span));
              const x=cap.side*ratio,z=cap.forward*ratio;
              const ease=cap.ease*(1-.55*thigh);
              if(leg===0)sideL=Math.max(sideL,x+ease);
              else sideR=Math.min(sideR,x-ease);
              fore=Math.max(fore,z);aft=Math.min(aft,z);
            }
            v.copy(p).addScaledVector(front,w*(fore*frontW+aft*backW))
              .addScaledVector(left,w*(sideL*leftW+sideR*rightW));
          }else{
            let total=0, maximum=0;
            offset.setScalar(0);
            for(let j=0;j<2;j++){
              if(!weights[j])continue;
              const d=drivers[j];
              delta.copy(d.move).multiplyScalar(thigh).addScaledVector(d.shin,shin);
              const outward=delta.dot(radial);
              if(outward<=0)continue;
              const blend=weights[j]*T.MathUtils.smoothstep(outward,0,.09);
              const weight=outward*blend;
              total+=weight;
              maximum=Math.max(maximum,blend);
              offset.addScaledVector(delta,weight);
            }
            // Allow the fabric to slide over a raised knee without lifting the entire hem.
            const rise=offset.dot(down);
            if(rise<0)offset.addScaledVector(down,-.55*rise);
            v.copy(p).addScaledVector(offset,total>0?w*.85*maximum/total:0);
          }
          // Enforce the knee clearance only where the existing drape falls short.
          const minimum=(sectors[a].limit*(1-f)+sectors[b].limit*f)*thigh-room;
          const gap=minimum-tmp.subVectors(v,p).dot(radial);
          if(gap>0)v.addScaledVector(radial,w*Math.min(.08,gap));
          // Project the moving panel outside the thigh and shin capsules.
          for(let j=0;j<4;j++){
            const cap=capsules[j];
            if(v.x<cap.x0||v.x>cap.x1||v.y<cap.y0||v.y>cap.y1||v.z<cap.z0||v.z>cap.z1)continue;
            tmp.subVectors(v,cap.a);
            const along=T.MathUtils.clamp(tmp.dot(cap.dir)*cap.inv,0,1);
            tmp.addScaledVector(cap.dir,-along);
            const r2=tmp.lengthSq();
            if(r2>=cap.radius*cap.radius)continue;
            const normal=tmp.dot(radial);
            const reach=Math.sqrt(cap.radius*cap.radius-r2+normal*normal);
            v.addScaledVector(radial,w*Math.min(.075,reach-normal));
          }
          if(mix && verts[index].wrap){
            const dy=Math.min(depth,length+.015)+(followHem ? .055 : .135),dz=tmp.subVectors(p,center).dot(front)-verts[index].pivotZ;
            const relief=followHem ? Math.max(verts[index].flare,clearance*.56)*Math.min(1,angle) : 0;
            // Rotate the edge back toward the knee without lengthening it.
            const c=relief?Math.cos(angle-relief):cos,s=relief?Math.sin(angle-relief):sin;
            tmp.copy(p).addScaledVector(down,dy*(c-1)-dz*s)
              .addScaledVector(front,dy*s+dz*(c-1));
            // Let the distal edge bend back toward the knee while keeping
            // clearance at the hip crease.
            // Keep the upper side seam above the thigh on a deep kneel.
            const crease=.035*(1-T.MathUtils.smoothstep(depth,.04,.17));
            // When both knees fold, keep the free hem closer to the legs.
            const drop=(.37*Math.max(0,depth-.055)-crease)*sin
              +doubleBend*Math.min(.043,Math.max(0,depth-.09)*.36);
            tmp.addScaledVector(down,drop).addScaledVector(front,-drop*.24);
            const sideWeight=1+Math.min(0,bias*verts[index].lateral);
            v.lerp(tmp,Math.min(1,w*1.65)*mix*verts[index].wrap*sideWeight);
          }
          // Preserve the authored skinning when the pelvis tips over planted legs.
          if(drape){
            v.lerp(p,drape);
            // Keep independent skirt panels hanging toward gravity during a bow.
            if(followHem && depth>-.045){
              const tilt=drape*T.MathUtils.smoothstep(depth,-.045,.06);
              const z=tmp.subVectors(p,center).dot(front);
              const s=gravity.dot(front), c=gravity.dot(down);
              v.addScaledVector(front,tilt*((depth+.055)*s+z*(c-1)))
                .addScaledVector(down,tilt*((depth+.055)*(c-1)-z*s));
            }
          }
          // Allow contact on one side without pulling the other pleats up.
          const localLift=sideWeightFor(verts[index].lateral);
          if(localLift<1){
            const rise=tmp.subVectors(v,p).dot(down);
            if(rise<0)v.addScaledVector(down,-rise*(1-localLift));
          }
          // Drape can put the front pleats back inside bent knees.
          // Resolve the remaining contact horizontally, without lifting the hem.
          if(frontContact>0 && verts[index].facing>0 && depth>0){
            const taper=.022*(1-T.MathUtils.smoothstep(depth,.10,.24));
            let push=0;
            for(const cap of capsules){
              tmp.subVectors(v,cap.a);
              const f=T.MathUtils.clamp(tmp.dot(down)*cap.invSpan,0,1);
              tmp.addScaledVector(cap.dir,-f);
              const z=tmp.dot(front);
              const radius=cap.frontRadius+taper;
              const d2=tmp.lengthSq()-z*z;
              if(d2<2*radius*radius){
                const gap=radius-d2/(2*radius)-z;
                push=Math.max(push,gap*(1-T.MathUtils.smoothstep(d2,radius*radius,2*radius*radius)));
              }
            }
            v.addScaledVector(front,Math.min(.215,push)*T.MathUtils.smoothstep(depth,-.01,.055)*frontContact
              *T.MathUtils.smoothstep(verts[index].facing,0,.20));
          }
          if(settle && depth>0 && verts[index].facing>0){
            let fall=Math.min(.085,depth*.36)*settle*w*T.MathUtils.smoothstep(verts[index].facing,0,.52);
            for(const cap of capsules){
              if(!fall)break;
              tmp.subVectors(v,cap.a);
              tmp.addScaledVector(cap.dir,-T.MathUtils.clamp(tmp.dot(cap.dir)*cap.inv,0,1));
              fall=Math.min(fall,Math.max(0,tmp.length()-cap.radius-.01));
            }
            v.addScaledVector(gravity,fall);
          }
          // A bent thigh can pass through the near side of a flared panel.
          // Rotate around the waist, tapering over the adjoining pleats.
          if(followHem && bend>.5 && verts[index].facing>-.62){
            const {facing,lateral}=verts[index];
            const pitch=Math.max(leftLift.pitch*T.MathUtils.smoothstep(lateral,-1,-.35),
              rightLift.pitch*T.MathUtils.smoothstep(-lateral,-1,-.35));
            const arc=Math.max(0,pitch-clearance*.86-.20*T.MathUtils.smoothstep(depth,.14,.39))*T.MathUtils.smoothstep(facing,-.62,.28);
            const dz=tmp.subVectors(p,center).dot(front)-.065;
            const dy=depth+.065;
            const s=Math.sin(arc),c=Math.cos(arc);
            tmp.copy(p).addScaledVector(down,dy*(c-1)-dz*s).addScaledVector(front,dy*s+dz*(c-1));
            v.lerp(tmp,T.MathUtils.smoothstep(depth,-.03,.055)*T.MathUtils.smoothstep(bend,.5,1.1)*
              T.MathUtils.smoothstep(facing,-.62,.03));
          }
          if(springs)settlePanel(verts[index]);
          if(legacy || springs)clearLegs(radial);
          v.applyMatrix4(back);
          attr.setXYZ(i,v.x,v.y,v.z);
        }
        for(let j=0;j<seams.length;j+=2)attr.copyAt(seams[j+1],attr,seams[j]);
        attr.needsUpdate=true;
      }
    };
  }

  // Convert local finger deltas through the two rest palms. This preserves
  // individual spread and curl without adding the animated wrist twice.
  function fingerMotion(T,pairs,stabilize=false) {
    const tracks=[];
    const pos=n=>n.getWorldPosition(new T.Vector3());
    const rot=n=>n.getWorldQuaternion(new T.Quaternion());
    for(const side of ["Left","Right"]){
      const hand=pairs.get(side+"Hand");
      if(!hand)continue;
      function map(root){
        const fingers=new Map();
        root.traverse(n=>{
          const name=n.userData.originalName||n.name.replace(/__\d+$/,"");
          const m=name.match(/Hand(Thumb|Index|Middle|Ring|Pinky|Little)(?:_0)?([123])$/i);
          if(m)fingers.set(m[1].replace("Little","Pinky")+m[2],n);
        });
        return fingers;
      }
      const src=map(hand.from),dst=map(hand.to);
      function palm(nodes,wrist){
        const x=pos(nodes.get("Middle1")).sub(pos(wrist)).normalize();
        const y=pos(nodes.get("Index1")).sub(pos(nodes.get("Pinky1")));
        const z=x.clone().cross(y).normalize();
        y.crossVectors(z,x).normalize();
        return new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
      }
      if(["Index1","Middle1","Pinky1"].some(k=>!src.has(k)||!dst.has(k)))continue;
      const align=palm(dst,hand.to).multiply(palm(src,hand.from).invert());
      for(const [key,from] of src){
        const to=dst.get(key);
        if(!to)continue;
        const basis=rot(to).invert().multiply(align).multiply(rot(from));
        // Keep retargeted finger joints within their local flexion range.
        const rest=to.quaternion.clone();
        const maxAngle=key.startsWith("Thumb")?1.42:[0,1.66,1.95,1.48][+key.slice(-1)];
        tracks.push({from,to,rest,maxAngle,pre:to.quaternion.clone().multiply(basis).multiply(from.quaternion.clone().invert()),post:basis.invert()});
      }
    }
    // Filter only the retargeted Fes fingers, in joint-local coordinates.
    // Keep history separate from the microphone grip applied after the pose.
    const target=new T.Quaternion();
    let last=NaN;
    if(stabilize)for(const t of tracks)t.prev=t.to.quaternion.clone();
    const apply=time=>{
      const dt=time-last;
      const smooth=stabilize && dt>=0 && dt<.25;
      const blend=smooth ? 1-Math.exp(-dt/.025) : 1;
      const limit=Math.min(.39,dt*3.5*Math.PI);
      for(const t of tracks){
        target.copy(t.pre).multiply(t.from.quaternion).multiply(t.post).normalize();
        if(stabilize){
          if(!Number.isFinite(target.w+target.x+target.y+target.z))target.copy(t.prev);
          const bend=t.rest.angleTo(target);
          if(bend>t.maxAngle)target.slerp(t.rest,1-t.maxAngle/bend);
          if(smooth){
            const angle=t.prev.angleTo(target);
            if(angle>1e-6)t.prev.slerp(target,Math.min(blend,limit/angle));
          }else t.prev.copy(target);
          t.to.quaternion.copy(t.prev);
        }else t.to.quaternion.copy(target);
      }
      last=time;
    };
    apply.targets=new Set(tracks.map(t=>t.to));
    return apply;
  }

  // Pairs are sorted parent first. Refresh a chain only up to the nearest
  // ancestor already visited in this pose. Decompose the same world matrices
  // as getWorldQuaternion, including mirrored or non-uniform parent scales.
  function poseRotations(T,root,pairs,fingers) {
    const visited=new Set([root]);
    const steps=[];
    function visit(node){
      if(!node || visited.has(node))return;
      visit(node.parent);
      visited.add(node);
      steps.push(node);
    }
    const work=[];
    for(const pair of pairs){
      if(fingers.targets.has(pair.to))continue;
      visit(pair.from);
      visit(pair.to.parent);
      work.push({...pair,end:steps.length});
    }
    const p=new T.Vector3(),s=new T.Vector3(),q=new T.Quaternion(),parent=new T.Quaternion();
    return time=>{
      let i=0;
      for(const {from,to,sourceInverse,targetRest,end} of work){
        while(i<end)steps[i++].updateWorldMatrix(false,false);
        from.matrixWorld.decompose(p,q,s);
        to.parent.matrixWorld.decompose(p,parent,s);
        to.quaternion.copy(parent.invert().multiply(q.multiply(sourceInverse).multiply(targetRest))).normalize();
      }
      fingers(time);
    };
  }

  function shareSkins(model) {
    // glTF primitives can have distinct Skeleton instances for the same skin.
    // Share the bone texture only when both joints and bind matrices match.
    const skins = [];
    model.traverse(mesh => {
      if (!mesh.isSkinnedMesh) return;
      const s = mesh.skeleton;
      const match = skins.find(other => other.bones.length === s.bones.length &&
        s.bones.every((bone,i) => bone === other.bones[i] && s.boneInverses[i].equals(other.boneInverses[i])));
      if (match) mesh.skeleton = match;
      else skins.push(s);
    });
  }

  // Three r128 copies a temporary Matrix4 to the texture for each joint.
  // These GLB skin transforms are affine, so write the palette directly.
  function preparePalette(model) {
    const seen=new Set();
    model.traverse(mesh=>{
      const skin=mesh.skeleton;
      if(!mesh.isSkinnedMesh || !skin || seen.has(skin))return;
      seen.add(skin);
      const {bones,boneInverses}=skin;
      if(!bones.every((b,i)=>b && boneInverses[i]?.elements[15]===1))return;
      skin.update=function(){
        const out=this.boneMatrices;
        for(let i=0;i<bones.length;i++){
          const a=bones[i].matrixWorld.elements, b=boneInverses[i].elements;
          for(let k=0;k<16;k+=4){
            const j=i*16+k,x=b[k],y=b[k+1],z=b[k+2],w=b[k+3];
            out[j]=a[0]*x+a[4]*y+a[8]*z+a[12]*w;
            out[j+1]=a[1]*x+a[5]*y+a[9]*z+a[13]*w;
            out[j+2]=a[2]*x+a[6]*y+a[10]*z+a[14]*w;
            out[j+3]=w;
          }
        }
        if(this.boneTexture)this.boneTexture.needsUpdate=true;
      };
    });
  }

  // Pure bone branches have no draw calls. Three still updates their world
  // matrices and skinning even when its render-list traversal stops here.
  function hideTransformBranches(root) {
    root.traverse(node=>{
      if(!node.isBone || node.parent?.isBone)return;
      let transformsOnly=true;
      node.traverse(n=>{
        if(!n.isBone && n.type!=="Object3D" && !n.isGroup)transformsOnly=false;
      });
      if(transformsOnly)node.visible=false;
    });
  }

  function create(T, sourceRoot, model, avatar, face, events, slot = 1) {
    const source = joints(sourceRoot, true), target = joints(model, false);
    const names = { ...Object.fromEntries(Object.entries(avatar.bones || {}).map(([humanoid, index]) =>
      [humanoid, avatar.nodes?.[index]?.name])), ...model.userData.humanoidBones };
    const originals = [];
    sourceRoot.traverse((node) => { if (node.isMesh) originals.push(node); });
    shareSkins(model);
    preparePalette(model);
    sourceRoot.add(model);
    sourceRoot.updateWorldMatrix(true, true);
    const rootQ = new T.Quaternion(), invRoot = new T.Quaternion();
    sourceRoot.getWorldQuaternion(rootQ);
    invRoot.copy(rootQ).invert();
    const pairs = [];
    for (const [human, name] of Object.entries(sourceNames)) {
      const from = source.get(name), to = target.get(names[human]);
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
    for (const node of originals) node.layers.disableAll();
    const setLighting = prepareMeshes(T, model, originals);

    const rootTransform = new T.Matrix4();
    const inverseParent = new T.Matrix4();
    const sourceRest = sourceRoot.worldToLocal(hips.from.getWorldPosition(new T.Vector3()));
    const targetRest = sourceRoot.worldToLocal(hips.to.getWorldPosition(new T.Vector3()));
    const localHip = new T.Vector3();
    const heightRatio = T.MathUtils.clamp(legRatio, .75, 1.25);
    const fingers=fingerMotion(T,byName);
    const rotatePose=window.HasunosoraRig.poseRotations(T,sourceRoot,pairs,fingers);
    const springs=guestSprings(T,model,hips.to);
    const solveLegs=lowerBody(T,model,byName,true,false,false,springs);
    const sampleFace = faceRig(model, face, events || [], events?.[0]?.blinkSeed ?? slot);
    setLighting.addOutlines();
    hideTransformBranches(sourceRoot);

    const feet=new Map(pairs.filter(pair=>pair.human.endsWith("Toes")).map(pair=>[pair.from,pair.to]));
    return { setLighting, feet, model, pelvis:hips.to,
      propHand(side){return byName.get(side+'Hand');},
      update(time) {
      sourceRoot.updateWorldMatrix(true, false);
      rootTransform.copy(sourceRoot.matrixWorld).invert();
      hips.from.getWorldPosition(localHip).applyMatrix4(rootTransform).sub(sourceRest);
      localHip.y *= heightRatio;
      localHip.add(targetRest).applyMatrix4(sourceRoot.matrixWorld);
      hips.to.parent.updateWorldMatrix(true, false);
      inverseParent.copy(hips.to.parent.matrixWorld).invert();
      hips.to.position.copy(localHip.applyMatrix4(inverseParent));
      rotatePose();
      solveLegs(time);
      sampleFace?.(time);
    } };
  }

  window.HasunosoraRig = { prepareMeshes, faceRig, blinkAt, hideTransformBranches, guestSprings, preparePalette, create, load, restoreEyeHighlight, clothData, protectCloth, poseRotations, shareSkins, skirtFit, lowerBody, fingerMotion };
})();
