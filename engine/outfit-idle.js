/* Humanoid solver from Hasu Web Reader, src/live/humanoid.ts */
"use strict";var IdleHumanoid=(()=>{var M=Object.defineProperty;var N=Object.getOwnPropertyDescriptor;var P=Object.getOwnPropertyNames;var W=Object.prototype.hasOwnProperty;var k=(e,t)=>{for(var s in t)M(e,s,{get:t[s],enumerable:!0})},D=(e,t,s,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let c of P(t))!W.call(e,c)&&c!==s&&M(e,c,{get:()=>t[c],enumerable:!(o=N(t,c))||o.enumerable});return e};var E=e=>D(M({},"__esModule",{value:!0}),e);var re={};k(re,{HumanoidSolver:()=>B,add:()=>T,cross:()=>v,dot:()=>X,normalize:()=>z,qconj:()=>w,qmul:()=>g,qnorm:()=>x,qrot:()=>Q,qslerp:()=>K,scale:()=>R,sub:()=>$,toGltfQ:()=>J,toGltfT:()=>G});var j=[1,0,1,0],F={SCSch011KahDcAAvatar:[.5,.5,.5,.5],SCSch011KahSkCAvatar:[.5,.5,.5,.5],SCSch012KozDcAAvatar:[.5,.5,.5,.5],SCSch012KozTsBAvatar:[1,0,0,1],SCSch013TsuLlAAvatar:[.5,.5,.5,.5],SCSch013TsuOsAAvatar:[.5,.5,.5,.5],SCSch013TsuTsAAvatar:[1,0,0,1],SCSch013TsuTsBAvatar:[1,0,0,1],SCSch014SayLjAAvatar:[.5,.5,.5,.5],SCSch014SayLlAAvatar:[.5,.5,.5,.5],SCSch014SayTsBAvatar:[1,0,0,1],SCSch014SayYuAAvatar:[.5,.5,.5,.5],SCSch015RurLhAAvatar:[.5,.5,.5,.5],SCSch015RurTsBAvatar:[.5,.5,.5,.5],SCSch015RurYuAAvatar:[.5,.5,.5,.5],SCSch016MegLhAAvatar:[.5,.5,.5,.5],SCSch018GinLkBAvatar:[.5,.5,.5,.5]};var g=(e,t)=>[e[3]*t[0]+e[0]*t[3]+e[1]*t[2]-e[2]*t[1],e[3]*t[1]-e[0]*t[2]+e[1]*t[3]+e[2]*t[0],e[3]*t[2]+e[0]*t[1]-e[1]*t[0]+e[2]*t[3],e[3]*t[3]-e[0]*t[0]-e[1]*t[1]-e[2]*t[2]],w=e=>[-e[0],-e[1],-e[2],e[3]],x=e=>{let t=Math.hypot(e[0],e[1],e[2],e[3])||1;return[e[0]/t,e[1]/t,e[2]/t,e[3]/t]},Q=(e,t)=>{let s=g(g(e,[t[0],t[1],t[2],0]),w(e));return[s[0],s[1],s[2]]};function K(e,t,s){let o=e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3],c=o<0?-1:1;if(o*=c,o>.9995)return x([e[0]+(c*t[0]-e[0])*s,e[1]+(c*t[1]-e[1])*s,e[2]+(c*t[2]-e[2])*s,e[3]+(c*t[3]-e[3])*s]);let u=Math.acos(o),r=Math.sin((1-s)*u)/Math.sin(u),n=c*Math.sin(s*u)/Math.sin(u);return[e[0]*r+t[0]*n,e[1]*r+t[1]*n,e[2]*r+t[2]*n,e[3]*r+t[3]*n]}var G=e=>[-e[0],e[1],e[2]],J=e=>[e[0],-e[1],-e[2],e[3]];function Y(e,t,s){let o=e[0],c=e[1],u=e[2],r=t[0],n=t[1],a=t[2],i=s[0],d=s[1],m=s[2],l=o+n+m;if(l>0){let p=Math.sqrt(l+1)*2;return x([(a-d)/p,(i-u)/p,(c-r)/p,.25*p])}if(o>=n&&o>=m){let p=Math.sqrt(1+o-n-m)*2;return x([.25*p,(r+c)/p,(i+u)/p,(a-d)/p])}if(n>=m){let p=Math.sqrt(1+n-o-m)*2;return x([(r+c)/p,.25*p,(d+a)/p,(i-u)/p])}let b=Math.sqrt(1+m-o-n)*2;return x([(i+u)/b,(d+a)/b,.25*b,(c-r)/b])}var $=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],T=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],R=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],v=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],X=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],z=e=>R(e,1/(Math.hypot(e[0],e[1],e[2])||1)),Z={Hips:{LeftUpperLeg:1/3,RightUpperLeg:1/3,Spine:1/3},Spine:{Spine:.5,Chest:.5},Chest:{Chest:.5,UpperChest:.5},UpperChest:{UpperChest:.25,Neck:.25,LeftShoulder:.25,RightShoulder:.25},Neck:{Neck:.5,Head:.5},Head:{Head:1},...Object.fromEntries(["Left","Right"].flatMap(e=>[[`${e}UpperLeg`,{[`${e}UpperLeg`]:.5,[`${e}LowerLeg`]:.5}],[`${e}LowerLeg`,{[`${e}LowerLeg`]:.5,[`${e}Foot`]:.5}],[`${e}Foot`,{[`${e}Foot`]:1}],[`${e}Toes`,{[`${e}Toes`]:1}],[`${e}Shoulder`,{[`${e}Shoulder`]:.5,[`${e}UpperArm`]:.5}],[`${e}UpperArm`,{[`${e}UpperArm`]:.5,[`${e}LowerArm`]:.5}],[`${e}LowerArm`,{[e==="Left"?`${e}UpperArm`:`${e}LowerArm`]:.5,[`${e}Hand`]:.5}],[`${e}Hand`,{[`${e}Hand`]:1}]]))},ee=new Set([27,35]),te=["Left","Right"].flatMap(e=>[[`${e}UpperArm`,`${e}LowerArm`,0],[`${e}LowerArm`,`${e}Hand`,1],[`${e}UpperLeg`,`${e}LowerLeg`,2],[`${e}LowerLeg`,`${e}Foot`,3]]),B=class{av;driven=[];twist=[];zeroed;hipsAncestors;massBones=[];bodyRef=[0,0,0,1];constructor(t,s=!0){this.av=t;let o=new Map;t.muscles.forEach((r,n)=>{if(!r)return;let[a,i]=r,d=ee.has(n)?1:i;t.nodes[a].axes<0||(o.has(a)||o.set(a,[]),o.get(a).push([n,d]))}),this.driven=[...o.entries()].map(([r,n])=>({node:r,chans:n}));let c=t.twist??(t.avatar?F[t.avatar]:void 0)??j;for(let[r,n,a]of s?te:[]){let i=t.bones[r],d=t.bones[n];if(i===void 0||d===void 0||c[a]>=1||t.nodes[i].axes<0)continue;let m=o.get(i)?.find(([,l])=>l===0)?.[0];m!==void 0&&this.twist.push({b:i,c:d,pass:1-c[a],axis:Q(t.axes[t.nodes[i].axes].post,[1,0,0]),muscle:m})}this.zeroed=new Set([t.hips]);for(let r=t.nodes[t.hips].parent;r>=0;r=t.nodes[r].parent)this.zeroed.add(r);this.hipsAncestors=new Set([...this.zeroed].filter(r=>r!==t.hips));for(let[r,n]of Object.entries(t.bones)){let a=t.mass[r]??0;if(a<=0)continue;let i=Object.entries(Z[r]??{[r]:1}).filter(([m])=>t.bones[m]!==void 0),d=i.reduce((m,[,l])=>m+l,0);this.massBones.push({m:a,ends:i.length?i.map(([m,l])=>[t.bones[m],l/d]):[[n,1]]})}let u=this.solve(new Array(95).fill(0),[0,0,0],[0,0,0,1]).localR[t.hips];this.bodyRef=x(g(t.nodes[t.hips].r,u.map((r,n)=>n<3?-r:r)))}roll(t,s){let o=this.av.axes[t];return(s>=0?s*o.max[0]:-s*o.min[0])*o.sgn[0]}unproject(t,s){let o=this.av.axes[t],c=[0,1,2].map(i=>{let d=s[i]>=0?s[i]*o.max[i]:-s[i]*o.min[i];return Math.tan(.5*d*o.sgn[i])}),[u,r,n]=c,a=x([u,r+u*n,n-u*r,1]);return x(g(g(o.pre,a),w(o.post)))}solve(t,s,o){let c=this.av,u=c.nodes.length,r=c.nodes.map(h=>h.r);for(let{node:h,chans:f}of this.driven){let L=[0,0,0];for(let[A,S]of f)L[S]=t[A];r[h]=this.unproject(c.nodes[h].axes,L)}for(let{b:h,c:f,pass:L,axis:A,muscle:S}of this.twist){let V=.5*L*this.roll(c.nodes[h].axes,t[S]),U=Math.sin(V),I=[A[0]*U,A[1]*U,A[2]*U,Math.cos(V)];r[h]=g(r[h],w(I)),r[f]=g(I,r[f])}let n=new Array(u),a=new Array(u);for(let h=0;h<u;h++){let f=c.nodes[h],L=this.zeroed.has(h),A=L?[0,0,0]:f.t,S=L?[0,0,0,1]:r[h];f.parent<0?(n[h]=A,a[h]=S):(n[h]=T(n[f.parent],Q(a[f.parent],A)),a[h]=g(a[f.parent],S))}let i=0,d=0,m=0,l=0;for(let{m:h,ends:f}of this.massBones){for(let[L,A]of f){let S=n[L],V=h*A;i+=S[0]*V,d+=S[1]*V,m+=S[2]*V}l+=h}let b=[i/l,d/l,m/l],p=c.bones,O=$(R(T(n[p.LeftUpperArm],n[p.RightUpperArm]),.5),R(T(n[p.LeftUpperLeg],n[p.RightUpperLeg]),.5)),C=T($(n[p.RightUpperLeg],n[p.LeftUpperLeg]),$(n[p.RightUpperArm],n[p.LeftUpperArm])),y=z(O),q=z(v(C,y));C=v(y,q);let _=Y(C,y,q),H=x(g(o,g(this.bodyRef,w(_))));return r[c.hips]=H,{localR:r,hipsT:$(s,Q(H,b))}}globalPositions(t){return this.globalTransforms(t).gt}globalTransforms(t){let s=this.av,o=new Array(s.nodes.length),c=new Array(s.nodes.length);for(let u=0;u<s.nodes.length;u++){let r=s.nodes[u],n=r.t,a=t.localR[u];u===s.hips?n=t.hipsT:this.zeroed.has(u)&&(n=[0,0,0],a=[0,0,0,1]),r.parent<0?(o[u]=n,c[u]=a):(o[u]=T(o[r.parent],Q(c[r.parent],n)),c[u]=g(c[r.parent],a))}return{gt:o,gr:c}}};return E(re);})();

async function outfitIdle(T,root,actor,id) {
  const H=HasunosoraRig, byId=new Map(), names=new Map(), rest=[];
  root.traverse(n=>{
    if(!n.userData.viewerHelper && Number.isInteger(n.userData.elichika_node))byId.set(n.userData.elichika_node,n);
    names.set(n.userData.originalName||n.name,n);
    rest.push([n,n.position.clone(),n.quaternion.clone(),n.scale.clone(),n.morphTargetInfluences?.slice()]);
  });
  const reset=()=>{
    for(const [n,p,q,s,m] of rest){
      n.position.copy(p);n.quaternion.copy(q);n.scale.copy(s);
      if(m)n.morphTargetInfluences.splice(0,m.length,...m);
      n.updateMatrix();
    }
    root.updateMatrixWorld(true);
  };
  async function get(url){
    const r=await fetch(url.startsWith('/idle/')?dataUrl('/api/idle/v1/'+url.slice(6)):url);
    if(!r.ok)throw Error('Idle asset '+r.status+' '+url);
    return r;
  }
  let start;
  if(actor.hasu){
    const [avatar,face,opening,story]=await Promise.all([actor.hasu.avatar,actor.hasu.face,'/idle/opening.json','/idle/story.json'].map(async u=>(await get(u)).json()));
    const member=id-100000;
    const source=opening[member];
    // Face the viewer while preserving the captured pitch and roll for planted feet.
    const body=new T.Quaternion().fromArray(source?.q||[0,0,0,1]).normalize();
    const facing=new T.Vector3(0,0,1).applyQuaternion(body);
    body.premultiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-Math.atan2(facing.x,facing.z)));
    const pose=source && new IdleHumanoid.HumanoidSolver(avatar).solve(source.m.map(x=>x*.001),[0,.98,0],body.toArray());
    const pairs=new Map(), rotations=[],breath=[];
    for(const [key,i] of Object.entries(avatar.bones)){
      const n=names.get(avatar.nodes[i]?.name);
      if(!n)continue;
      pairs.set(key,{from:n,to:n});
      const suffix=n.name.slice(n.name.indexOf('_')+1);
      const r=pose?IdleHumanoid.toGltfQ(pose.localR[i]):story['m_00_30111@l'][suffix];
      if(!r)continue;
      const q=new T.Quaternion().fromArray(r);
      if(pose&&i===avatar.hips)q.premultiply(n.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(root.getWorldQuaternion(new T.Quaternion())));
      rotations.push([n,q]);
      const samples=story['m_breathing@l'][suffix];
      if(samples){
        const inv=new T.Quaternion().fromArray(samples[0]).invert();
        const delta=samples.map(v=>new T.Quaternion().slerp(inv.clone().multiply(new T.Quaternion().fromArray(v)),.5));
        breath.push([n,delta]);
      }
    }
    const hip=pairs.get('Hips').to;
    start=()=>{
      const springs=H.guestSprings(T,root,hip), cloth=H.lowerBody(T,root,pairs,true,false,false,springs);
      const blink=H.faceRig(root,face,[],id);
      const temp=new T.Quaternion();
      return {step(t){
        for(const [n,q] of rotations)n.quaternion.copy(q);
        const phase=t%story.duration/story.duration;
        for(const [n,delta] of breath){
          const frame=phase*(delta.length-1),i=Math.floor(frame);
          n.quaternion.multiply(temp.copy(delta[i]).slerp(delta[i+1],frame-i));
        }
        cloth(t);blink?.(t);
      }};
    };
  }else{
    const buf=await (await get('/idle/'+id+'.bin')).arrayBuffer();
    const size=new DataView(buf).getUint32(0,true);
    const meta=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,size)));
    const values=new Float32Array(buf,4+size), bones=new Map(actor.rig.bones.map(b=>[b.path,byId.get(b.node)]));
    let offset=0;
    const tracks=meta.tracks.map(([path,kind,len])=>{
      const n=bones.get(path), at=offset;offset+=len;
      if(!n)return null;
      const rot=kind==='rotation',target=rot?n.quaternion:kind==='scale'?n.scale:n.position;
      const width=rot?4:3, temp=target.clone();
      return (i,f)=>{
        const p=at+(len===width?0:i*width);
        target.fromArray(values,p);
        if(len===width)return;
        temp.fromArray(values,p+width);
        if(rot)target.slerp(temp,f);else target.lerp(temp,f);
      };
    }).filter(Boolean);
    if(!tracks.length)throw Error('No matching idle tracks');
    // Idle clips use a common hip height. Align once to each outfit's resting foot plane.
    const pelvis=bones.get('Reference/Move/Hips_Position');
    const point=new T.Vector3();
    const feet=[...bones].filter(([path,n])=>n&&/(Left|Right)(Foot|ToeBase)$/.test(path))
      .map(([,n])=>[n,n.getWorldPosition(point).y]);
    const eyes=actor.rig.expressionCatalog?.controls?.find(c=>c.id==='eyes-closed')?.targets||[];
    const chest=bones.get('Reference/Move/Hips_Position/Hips/Spine/Spine1');
    start=()=>{
      let offsetY;
      const physics=window.MVStudioPhysics.create(root,actor.rig.physics);
      return {dispose:()=>physics?.dispose(),step(t,dt){
        physics?.restorePose();
        const frame=(t%meta.duration)*meta.frames/meta.duration,i=Math.floor(frame);
        for(const sample of tracks)sample(i,frame-i);
        if(pelvis&&feet.length){
          if(offsetY===undefined){
            const shift=Math.max(...feet.map(([n,y])=>y-n.getWorldPosition(point).y));
            const inv=new T.Matrix4().copy(pelvis.parent.matrixWorld).invert();
            offsetY=point.set(0,shift,0).applyMatrix4(inv).sub(new T.Vector3().applyMatrix4(inv)).y;
          }
          pelvis.position.y+=offsetY;
        }
        chest?.rotateX(.005*Math.sin(1.67*t));
        const closed=H.blinkAt(id,t);
        for(const e of eyes){
          const w=byId.get(e.node)?.morphTargetInfluences;
          if(w)w[e.index]=closed;
        }
        physics?.apply(t,dt,{});
      }};
    };
  }
  let motion,time,last;
  return {set(active){
    motion?.dispose?.();reset();motion=active?start():null;time=last=0;
  },tick(now){
    if(!motion)return;
    const dt=last?Math.max(0,Math.min(.05,(now-last)*.001)):0;
    last=now;time+=dt;motion.step(time,dt);
  },dispose(){motion?.dispose?.()}};
}
