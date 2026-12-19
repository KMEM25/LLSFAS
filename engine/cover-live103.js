(()=>{
const slots=[1,3,4,6,2,5];
(window.localCovers??=[]).push({
 id:810008,sourceId:10008,six:true,slots:6,positions:slots,center:slots.map(i=>i===1),group:4,
 title:'Bokura no LIVE Kimi to no LIFE (Hasunosora)',
 titles:{ko:'우리들의 LIVE 너와의 LIFE (하스노소라)',ja:'僕らのLIVE 君とのLIFE (蓮ノ空)',en:'Bokura no LIVE Kimi to no LIFE (Hasunosora)'},
 artist:'하스노소라 · 103기',artists:{ko:'하스노소라 · 103기',ja:'蓮ノ空 · 103期',en:'Hasunosora · 103'},
 singers:[101031,101032,101033,101022,101021,101023],
 url:'/vocal/10008.wav',preview:'/vocal/preview-10008.mp3',cover:'/vocal/music_230520.png'
});
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x));
window.placeLive103=(root,slot,time)=>{
 root.userData.live103=slot;
 if((slot===202||slot===203)&&time<16.17){
   // Bring the two outstretched hands together, maintaining planted feet.
   root.position.x+=slot===203?-.33:.33;
   root.updateMatrix();
 }
};
function installGrounding(){
 const api=window.HasunosoraRig;
 if(!api||api.create.live103)return;
 const create=api.create;
 api.create=function(T,root,...args){
  const rig=create.call(this,T,root,...args);
  if(!rig?.feet?.size)return rig;
  const update=rig.update,v=new T.Vector3(),hip=rig.pelvis;
  let supports,soleTransforms;
  function sample(mesh,i){
   v.fromBufferAttribute(mesh.geometry.attributes.position,i);
   mesh.boneTransform(i,v);
   return v.applyMatrix4(mesh.matrixWorld);
  }
  function soles(mesh){
   if(!mesh.isSkinnedMesh||!mesh.visible)return;
   const a=mesh.geometry.attributes,mask=mesh.skeleton.bones.map(b=>/Toe|Foot/.test(b.name));
   if(!mask.some(Boolean)||!a.skinIndex)return;
   const extrema=new Map();
   for(let i=0;i<a.position.count;i++){
    const bone=a.skinIndex.getX(i);
    if(!mask[bone])continue;
    const {x,y,z}=sample(mesh,i);
    for(let j=0;j<9;j++){
     const score=y+(j%3-1)*x+((j/3|0)-1)*z,key=bone*9+j;
     if(!(extrema.get(key)?.score<=score))extrema.set(key,{score,i});
    }
   }
   for(const i of new Set([...extrema.values()].map(e=>e.i)))supports.push({mesh,i});
  }
  rig.update=function(t){
   update.call(this,t);
   if(!root.userData.live103)return;

   if(!supports){
    rig.model.updateWorldMatrix(true,true);
    supports=[];rig.model.traverseVisible(soles);
    // Only the skinning influences of the selected sole vertices are
    // needed for floor contact. Update their parent chains just once.
    const used=new Set();
    function add(n){
     if(!n||n===rig.model||used.has(n))return;
     add(n.parent);used.add(n);
    }
    for(const {mesh,i} of supports){
     add(mesh);
     const {skinIndex,skinWeight}=mesh.geometry.attributes;
     for(const get of ["getX","getY","getZ","getW"]){
      if(skinWeight[get](i))add(mesh.skeleton.bones[skinIndex[get](i)]);
     }
    }
    soleTransforms=Array.from(used);
   }else{
    rig.model.updateWorldMatrix(true,false);
    for(const n of soleTransforms)n.updateWorldMatrix(false,false);
   }
   let floor=Infinity,toe=Infinity,ankle=Infinity;
   for(const {mesh,i} of supports)floor=Math.min(floor,sample(mesh,i).y);
   for(const n of rig.feet.keys()){
    toe=Math.min(toe,n.getWorldPosition(v).y);
    ankle=Math.min(ankle,n.parent.getWorldPosition(v).y);
   }
   if(!Number.isFinite(floor+toe+ankle))return;
   // Toe roll alone is not a jump. Gate airborne clearance by the
   // original pelvis, not the guest's proportions or the playback rate.
   const sourceToe=rig.feet.keys().next().value;
   const base=sourceToe.parent.parent.parent.parent;
   const rising=ease((base.getWorldPosition(v).y-.89)/.095);
   const clearance=Math.max(0,Math.min(toe-.052,ankle-.136));
   const lift=clearance*rising*ease(clearance/.05);
   hip.getWorldPosition(v);
   v.y+=T.MathUtils.clamp(.001+lift-floor,-.27,.18);
   hip.position.copy(hip.parent.worldToLocal(v));
   hip.updateWorldMatrix(false,true);

  };
  return rig;
 };
 api.create.live103=true;
}
window.installCoverGrounding=installGrounding;
window.arrangeLive103=async(project,info,opts)=>{
 installGrounding();
 const all=project.performers;
 const events=n=>all.find(a=>a.position===n).motion.facial.events;
 const vowel=e=>e.kind==='mouth'&&/^(A|I|U|E2?|O|N|M)$/.test(e.label);
 const vocals=[...events(1).filter(e=>vowel(e)&&e.start>=28.9),...events(2).filter(e=>vowel(e)&&e.start>=64&&e.start<69.4)].sort((a,b)=>a.start-b.start);
 // Original camera cuts, indexed by their order in the source timeline.
 // Each column follows one singer. Only one singer switches per cut.
 const camera=project.tracks.find(t=>t.label.startsWith('CameraMotion/')).events;
 const paths=[...slots,7,8,9];
 project.coverLineup=[0,1,2,3,4,5,1,4,5];
 const changes=[
   [0,'134689'],[3,'134685'],[10,'134625'],[15,'134629'],
   [18,'134625'],[19,'174625'],[20,'174685'],[28,'134685'],[34,'174685'],
   [38,'174689'],[41,'134689'],[45,'174689'],[54,'134689'],
   [59,'174689'],[62,'174685'],[68,'174689']
 ];
 const cuts=camera.map((_,k)=>changes.findLast(([first])=>first<=k)[1]);
 project.performers=paths.map((p,index)=>{
   const i=project.coverLineup[index];
   const actor=all.find(a=>a.position===p),face=actor.motion.facial;
   const notes=vocals.filter(e=>!i||e.start<85.3||(e.start>=95.25&&e.start<117.7));
   face.events=face.events.filter(e=>!vowel(e)).concat(notes.map(e=>({...e}))).sort((a,b)=>a.start-b.start);
   if(face.events.length)face.events[0]={...face.events[0],blinkSeed:i+1};
   // Alternate paths for the same singer share a single blink clock.
   window.prepareCoverEyes(face,slots[i]);
   actor.live103=100+p;
   return actor;
 });
 // Reframe the empty arrival and cropped passes without moving dancers.
 for(const [frame,x0,x1,z,d,y] of [[781,.65,.96,1.9,5.3,1.05],[1043,1.75,1.65,2,3.1,1.22],[2646,-1.82,-1.56,1.8,5.6,1.03],[2721,2.3,2.52,1.85,3.4,1.12],[3646,-2.75,-2.6,.35,4.08,.99]]){
   const e=camera.find(c=>Math.round(c.start*60)===frame);
   if(!e)continue;
   e.values={clipIn:0,timeScale:1,keyframes:Array.from({length:24},(_,j)=>{
     const u=j/23,a=ease(u);
     return {time:e.duration*u,position:[-x0+(x0-x1)*a,y,z+d-.16*a],rotation:[0,0,0,1],fov:31};
   })};
 }
 for(const track of project.tracks)if(track.label.startsWith('CameraOffset/'))
   track.events=track.events.filter(e=>![781,1043,2646,2721,3646].includes(Math.round(camera.findLast(c=>c.start<=e.start+.001)?.start*60)));
 info.positions=paths;
 for(const track of project.tracks){
  // The native background dimmer crosses the replacement solo on slot 3.
  if(track.nativeClass==='LiveMemberAmbientTrack' && track.binding.endsWith('/Member3')){
    for(const e of track.events)if(e.start>=17.3 && e.start<17.9){
      e.values={...e.values,color:{r:1,g:1,b:1,a:0}};
    }
  }
  if(track.nativeClass!=='LiveMemberCullerTrack')continue;
  const position=Number(track.binding.match(/Member(\d+)$/)?.[1]);
  if(!position)continue;
  track.muted=false;
  track.events=[...track.events];
  for(let k=0;k<cuts.length;k++){
   if(cuts[k].includes(String(position)))continue;
   const start=camera[k].start,end=camera[k+1]?.start??project.duration+1;
   track.events.push({id:'route-'+position+'-'+k,start,duration:end-start,values:{playableClass:'LiveMemberCullerClip'}});
  }
  track.events.sort((a,b)=>a.start-b.start);
 }
};
})();