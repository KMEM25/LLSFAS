(() => {
 // Physical stage positions, independent of the order of formation cards.
 const snow=[0,101031,101021,101033,101032,101041,101043,101022,101042,101023];
 const summer=[0,101031,101021,101033,101032,101043,101041,101022,101042,101023];
 const covers=window.localCovers||[];
 for(const track of covers){
   const ids=track.id===810011?snow:track.id===810003?summer:null;
   if(ids)track.previousSingers=track.singers;
   if(ids)track.singers=(ids===snow?[1,4,7,5,9,6,8,2,3]:[6,9,1,7,3,2,5,4,8]).map(p=>ids[p]);
 }
 // In the original dance the six response singers share both lines.
 // Use the recorded vowel timings, preserving the separate backing voices.
 function splitLines(project){
  const lines=[[31.15,32.46,2,[2,4,7]],[32.46,33.70,3,[3,5,8]],
    [76.05,77.56,2,[2,4]],[77.56,78.35,5,[1,5]]];
  const faces=new Map(project.performers.map(a=>[a.position,a.motion.facial]));
  for(const [start,end,source,targets] of lines){
   const inside=e=>e.kind==='mouth'&&e.start>=start&&e.start<end&&/^[aiueonm][2-9]?$/i.test(e.label);
   const notes=faces.get(source).events.filter(inside);
   for(const [p,face] of faces){
    face.events=face.events.filter(e=>!inside(e));
    if(targets.includes(p))face.events.push(...notes.map(e=>({...e})));
    face.events.sort((a,b)=>a.start-b.start);
   }
  }
 }
 // Keep the native choreography, cuts, offsets and camera paths. Give the
 // taller replacement cast extra headroom in the tight closeups.
 window.prepareCoverEyes=(face,seed)=>{
  // A Shy cue may resolve to a full closed-eye smile on a substitute model.
  // Soften the preset and keep the gaze steady through this short expression.
  face.events=face.events.map((e,i)=>{
    if(e.kind==='eyes' && e.label==='Shy')e={...e,moodScale:.38,holdGaze:true};
    return i===0 && seed!=null ? {...e,blinkSeed:seed} : e;
  });
 };
 window.arrangeLive104=(project,cover)=>{
  project.coverPerformance=true;
  const isSummer=cover.id===810003;
  if(isSummer)splitLines(project);
  for(const actor of project.performers)window.prepareCoverEyes(actor.motion.facial);
  const motion=project.tracks.find(t=>t.label.startsWith('CameraMotion/'));
  for(const clip of motion.events){
   const frame=Math.round(clip.start*60);
   const factor=isSummer?({1228:1.15,1295:1.11,5401:1.28,5618:1.24}[frame]):({1174:1.52,3346:1.24,4681:1.12,6206:1.07}[frame]);
   if(isSummer && (frame===1868||frame===1928)){
    for(const k of clip.values.keyframes){
     k.position[1]+=frame===1868?.3:.14;k.fov*=1.24;
    }
   }
   if(factor)for(const k of clip.values.keyframes){
    // Keep the long final pullback intact after the close-up.
    const amount=frame===6206?Math.max(0,1-k.time/2):1;
    k.fov*=1+(factor-1)*amount;
    if(!isSummer&&frame===3346)k.position[1]+=.055;
    if(!isSummer&&frame===1174)k.position[1]+=.065;
    if(isSummer&&frame===5401)k.position[1]+=.045;
   }
  }
  if(isSummer){
    // Leave the native center hand shots and their camera offsets intact.
    const solos=new Map([[3690,[-.15,.05,3.0,3.8]],[3949,[-.8,-1.08,2.6,4.3]],[2412,[3.1,3.03,2.7,4.9]]]);
    const pickup=t=>solos.has(Math.round(t*60));
    for(const clip of motion.events.filter(e=>pickup(e.start))){
      clip.values={clipIn:0,timeScale:1,keyframes:Array.from({length:15},(_,j)=>{
        const [from,to,z,d]=solos.get(Math.round(clip.start*60)),a=j/14;
        return {time:clip.duration*a,position:[-from+(from-to)*a,1.14,z+d-.22*a],rotation:[0,0,0,1],fov:31};
      })};
    }
    for(const tr of project.tracks){
      if(tr.nativeClass==='LiveDepthOfFieldTrack'||tr.label.startsWith('CameraOffset/'))
        tr.events=tr.events.filter(e=>!pickup(e.start));
    }
  }
 };
})();
