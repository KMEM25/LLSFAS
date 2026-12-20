(() => {
  const T=window.THREE;
  const tx=(ko,ja,en)=>({ko,ja,en})[language]||ko;
  const style=document.createElement("style");
  style.textContent=`
  #library .library-deck{grid-template-rows:auto minmax(0,1fr) auto}
  #library .song-shelf{grid-row:1/4}
  #library .search{max-width:none}
  #library .song-preview{align-self:start;margin-top:5px;max-height:calc(100% - 5px)}
  #library #open-closet{grid-area:3/2;justify-self:end;min-width:108px;margin:14px 0 max(14px,env(safe-area-inset-bottom))}
  @media(orientation:landscape) and (max-height:800px){
    #library .song-preview{padding:clamp(6px,1.6dvh,14px) 3%}
    #library .stage-art{width:min(100%,calc((100dvh - 370px)*2.4));margin:10px auto}
  }
  @media(orientation:landscape) and (max-height:620px){
    #library #open-closet{min-width:88px;margin:9px 0 max(6px,env(safe-area-inset-bottom))}
    #library .stage-art{width:min(100%,75dvh,max(115px,calc((100dvh - 266px)*2.38)));margin:4px auto}
    #library #preview-title{line-height:1.15;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
    #library #open-lineup{width:70%}
  }
  @media(orientation:portrait) and (max-width:740px){
    #library .library-deck{grid-template-rows:auto auto minmax(0,1fr) auto}
    #library .song-preview{margin:0 0 10px;max-height:31dvh}
    #library .song-shelf{grid-row:3}
    #library #open-closet{grid-area:4/1;margin:6px 0 max(10px,env(safe-area-inset-bottom))}
  }
  #open-closet {flex:none;display:flex;align-items:center;justify-content:center;gap:6px;color:#384674;font-weight:700;border:1px solid #b7c8e4;box-shadow:0 2px #b2bed4;background:linear-gradient(145deg,#fff 62%,#eaf0ff 62%);border-radius:6px}
  #open-closet svg{width:20px;height:20px}
  html:has(#closet[open]),html:has(#closet[open]) body,#closet::backdrop{background:#e8f2ff;overscroll-behavior:none}
  #closet {--accent:#ed5980;position:fixed;inset:0;margin:0;width:auto;max-width:none;height:auto;max-height:none;border:0;padding:0;background:#e8f2ff radial-gradient(ellipse at 41% 46%,#fff 18%,#e8f2ff 65%,#dddff6);color:#25345f;overflow:hidden}
  #closet[open]{display:grid;grid-template-columns:minmax(0,1fr) clamp(226px,27vw,370px);grid-template-rows:minmax(0,1fr);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}
  #closet.portrait[open]{grid-template-columns:100%;grid-template-rows:minmax(0,1fr) auto}
  #closet-view {position:relative;overflow:hidden;min-height:0;background:radial-gradient(ellipse 23% 3% at 50% 92%,#6a799c33,transparent)}
  #closet-view canvas {width:100%;height:100%;touch-action:none;cursor:grab;display:block}
  #closet-view canvas:active{cursor:grabbing}
  #closet-tools{display:flex;flex-direction:column;align-items:stretch;align-self:center;gap:12px;background:#fffe;border:1px solid #c8d7f1;border-top:5px solid var(--accent);border-radius:16px;box-shadow:0 6px 24px #34447e16;margin:16px 22px 16px 0;padding:20px;max-height:calc(100% - 16px);overflow:auto}
  #closet-tools button,#closet-shot,#closet-close{font-weight:700;color:#2b4065;background:#fff;border:1px solid #b7c8e4;box-shadow:0 2px #b2bed4;border-radius:9px}
  #closet-tools #closet-costume{color:white;background:#e34b79;box-shadow:0 2px #ba3c63;border-color:#dc4572}
  #closet-person {font-size:clamp(18px,2.1vw,27px);line-height:1.2;overflow-wrap:anywhere}
  #closet-name{font-size:15px;display:block;margin-top:6px;overflow-wrap:anywhere}
  #closet-close{position:absolute;top:calc(12px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));z-index:2}
  #closet-shot{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));right:calc(14px + env(safe-area-inset-right));display:flex;align-items:center;gap:6px}
  #closet-shot svg{width:19px;height:19px}
  #closet:not(.portrait) #closet-tools{max-height:calc(100% - 80px);margin-block:68px 12px}
  @media(max-height:620px){
    #closet:not(.portrait) #closet-tools{max-height:calc(100% - 60px);margin-block:54px 6px}
  }
  #closet-note{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:white;border-radius:12px;padding:14px;color:#293650}
  #closet-tip{position:absolute;bottom:5px;left:0;width:100%;text-align:center;font-size:13px;color:#55628b;pointer-events:none}
  #closet.portrait #closet-tools{margin:0 auto 10px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(98%,570px);padding:10px;gap:8px;max-height:40dvh}
  #closet.portrait #closet-label{grid-column:1/-1;text-align:center}
  #closet.portrait #closet-name{display:inline;margin-left:10px}
  @media(max-height:620px),(max-width:600px){
    #closet-tools{margin:6px 8px 6px 0;padding:10px;gap:8px}
    #closet-tools button,#closet-shot,#closet-close,#library #open-closet{font-size:14px;padding:4px 9px;min-height:33px}
    #closet-label{font-size:14px}
    #closet-tip{font-size:11px}
    #open-closet svg{width:17px;height:17px}
    #closet.portrait #closet-tools{max-height:48dvh}
  }`;
  document.head.append(style);
  const open=document.createElement("button");
  open.id="open-closet";open.type="button";
  open.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 3a4 4 0 0 0 8 0l6 4-3 5-2-1v10H7V11l-2 1-3-5z"/></svg><span></span>';
  $("song-preview").after(open);
  const modal=document.createElement("dialog");
  modal.id="closet";modal.setAttribute("aria-labelledby","closet-person");
  modal.innerHTML=`<button id="closet-close"></button>
    <button id="closet-shot" type="button" disabled><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/></svg><span></span></button>
    <div id="closet-view"><span id="closet-note" role="status"></span><span id="closet-tip"></span></div>
    <div id="closet-tools"><div id="closet-label"><strong id="closet-person"></strong><span id="closet-name"></span></div>
    <button id="closet-member"></button><button id="closet-costume"></button>
    <button id="closet-direction"></button><button id="closet-reset"></button></div>`;
  document.body.append(modal);
  const view=$("closet-view"),note=$("closet-note");
  const shot=$("closet-shot");
  shot.onclick=async()=>{
    if(!rig||!renderer||shot.disabled)return;
    const token=version;
    shot.disabled=true;
    try{
      const name=[$("closet-person"),$("closet-name")].map(n=>n.textContent.replace(/[\\/:*?"<>|\x00-\x1f]/g,"_")).join("_");
      const canvas=document.createElement("canvas");
      const source=renderer.domElement;
      const w=canvas.width=source.width,h=canvas.height=source.height;
      const ctx=canvas.getContext("2d");
      // Rebuild only the CSS backdrop and floor shadow, never the dialog controls.
      function ellipse(x,y,rx,ry,stops){
        ctx.save();
        ctx.translate(x,y);ctx.scale(rx,ry);
        const gradient=ctx.createRadialGradient(0,0,0,0,0,1);
        for(const [pos,color] of stops)gradient.addColorStop(pos,color);
        ctx.fillStyle=gradient;
        ctx.fillRect(-x/rx,-y/ry,w/rx,h/ry);
        ctx.restore();
      }
      const box=modal.getBoundingClientRect(),area=view.getBoundingClientRect();
      const sx=w/area.width,sy=h/area.height;
      ellipse((box.left+box.width*.41-area.left)*sx,(box.top+box.height*.46-area.top)*sy,
        Math.SQRT2*.59*box.width*sx,Math.SQRT2*.54*box.height*sy,[[.18,"#fff"],[.65,"#e8f2ff"],[1,"#dddff6"]]);
      ellipse(.5*w,.92*h,.23*w,.03*h,[[0,"#6a799c33"],[1,"#6a799c00"]]);
      renderer.render(world,camera);
      ctx.drawImage(source,0,0);
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
      if(!blob)throw Error("PNG capture failed");
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download=name+"_"+Date.now()+".png";
      modal.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    }catch(error){
      console.warn(error);
      alert(tx("스크린샷을 저장하지 못했습니다.","保存できませんでした。","Could not save screenshot."));
    }finally{if(version===token)shot.disabled=false}
  };
  const buttonName=()=>open.lastElementChild.textContent=tx("의상","衣装","Outfits");
  buttonName();
  new MutationObserver(buttonName).observe($("open-song-filters"),{childList:true,subtree:true});
  let enteredFull=false,slot,renderer,world,camera,controls,rig,version=0,raf=0,unlocked=false;
  function draw(){
    if(renderer && !raf && modal.open)raf=requestAnimationFrame(now=>{
      raf=0;if(!renderer||!modal.open||document.hidden)return;
      rig?.motion?.tick(now);
      renderer.render(world,camera);
      if(rig?.motion)draw();
    });
  }
  document.addEventListener('visibilitychange',draw);
  function reset(){
    if(!controls)return;
    const distance=Math.max(3.55,2.30/camera.aspect);
    controls.target.set(0,0,0);
    camera.position.set(0,0,distance);
    controls.maxDistance=distance*2;
    controls.update();draw();
  }
  function resize(){
    if(!renderer || !view.clientHeight || !view.clientWidth)return;
    renderer.setSize(view.clientWidth,view.clientHeight,false);
    camera.aspect=view.clientWidth/view.clientHeight;
    // Mobile system overlays temporarily resize the canvas. Keep the orbit and target.
    camera.updateProjectionMatrix();
    draw();
  }
  const observer=new ResizeObserver(resize);
  window.addEventListener("orientationchange",()=>{
    if(modal.open)setTimeout(()=>direction(innerHeight>innerWidth),250);
  });
  function clear(model){
    if(!model)return;
    model.motion?.dispose();
    model.root.removeFromParent?.();
    world?.remove(model.root);
    model.materials?.dispose?.();
    const resources=new Set();
    model.root.traverse(o=>{
      if(o.geometry)resources.add(o.geometry);
      if(o.skeleton?.boneTexture)resources.add(o.skeleton.boneTexture);
      for(const m of [].concat(o.material||[])){
        resources.add(m);
        for(const v of Object.values(m))if(v?.isTexture)resources.add(v);
        for(const u of Object.values(m.uniforms||{}))if(u?.value?.isTexture)resources.add(u.value);
      }
    });
    resources.forEach(r=>r.dispose());
  }
  function caption(){
    const m=members.get(slot.member);
    modal.style.setProperty('--accent',m.color||'#ed5980');
    $("closet-person").textContent=localName(m);
    $("closet-name").textContent=localName(costumes.get(slot.costume));
  }
  async function load(){
    const token=++version;
    shot.disabled=true;
    clear(rig);rig=null;draw();caption();
    note.hidden=false;note.textContent=tx("의상을 불러오는 중…","読み込み中…","Loading outfit…");
    let model;
    try{
      const actor=await api("/api/actor/"+slot.costume+".json");
      if(token!==version)return;
      const g=actor.hasu?await HasunosoraRig.load(T,actor.hasu.glb):await new T.GLTFLoader().loadAsync(actor.glb);
      const root=g.scene;
      model={root};
      if(token!==version)return clear(model);
      if(actor.hasu){
        const light=HasunosoraRig.prepareMeshes(T,root,[]);
        light({ambient:[0,0,0,0]});
        light.addOutlines();
      }else{
        attachDetachedFace(root);
        model.materials=SifasMaterial.apply(root,renderer,{parser:g.parser,enabled:true,rimlight:true,liveMember:true,onChange:draw,releaseParserAfterLoad:true});
        await model.materials?.ready;
      }
      if(token!==version)return clear(model);
      frame(root,!!actor.hasu);
      model.motion=await outfitIdle(T,root,actor,slot.member);
      if(token!==version)return clear(model);
      rig=model;world.add(root);note.hidden=true;reset();shot.disabled=false;
    }catch(error){
      clear(model);
      if(token!==version)return;
      console.error(error);
      note.hidden=false;note.textContent=tx("의상을 불러올 수 없습니다.","読み込みに失敗しました","Could not load outfit");
    }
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

  function frame(root,hasu){
    root.updateMatrixWorld(true);
    const bones=new Map();
    root.traverse(o=>{
      if(o.isSkinnedMesh)o.frustumCulled=false;
      bones.set(o.userData.originalName||o.name,o);
    });
    // Rotate the upper arms in world space so skeleton-specific bind axes are preserved.
    if(hasu)for(const [key,arm] of bones){
      if(!/_(L|R)Arm$/.test(key))continue;
      const elbow=bones.get(key.replace(/Arm$/,'ForeArm'));
      if(!elbow||!arm.parent)continue;
      const dir=elbow.getWorldPosition(new T.Vector3()).sub(arm.getWorldPosition(new T.Vector3())).normalize();
      if(Math.abs(dir.x)<.85)continue;
      const q=arm.parent.getWorldQuaternion(new T.Quaternion());
      const tilt=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),-Math.sign(dir.x)*.97);
      arm.quaternion.premultiply(q.clone().invert().multiply(tilt).multiply(q));
      arm.updateMatrix();
    }
    root.updateMatrixWorld(true);
    const box=new T.Box3().setFromObject(root);
    const size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
    const scale=1.76/Math.max(.1,size.y);
    root.scale.multiplyScalar(scale);
    root.position.multiplyScalar(scale).addScaledVector(center,-scale);
    // Native costumes can include hidden geometry below the soles.
    if(!hasu)root.position.y=-.88;
  }
  function choose(kind){
    picker={index:0,kind,preview:slot,choose(item){
      if(kind==='member'&&item.id!==slot.member)slot={member:item.id,costume:item.costumes[0].id};
      if(kind==='costume')slot.costume=item.id;
      $("picker").close();load();
    }};
    $("picker-search").value="";pickerFilters();$("picker").showModal();
  }
  function direction(portrait){
    modal.classList.toggle("portrait",portrait);
    $("closet-direction").textContent=portrait?tx('가로 화면','横画面','Landscape'):tx('세로 화면','縦画面','Portrait');
  }
  const viewport=document.querySelector('meta[name="viewport"]');
  const theme=document.querySelector('meta[name="theme-color"]');
  let previousViewport,previousTheme,opening=false;
  async function enterFull(){
    if(document.fullscreenElement || !document.documentElement.requestFullscreen)return;
    try{
      await document.documentElement.requestFullscreen({navigationUI:"hide"});
      enteredFull=true;
    }catch{} // Keep the fitting room usable when fullscreen is unavailable.
  }
  $("closet-direction").onclick=async()=>{
    const portrait=!modal.classList.contains('portrait');
    direction(portrait);
    if(!screen.orientation?.lock||!matchMedia('(pointer:coarse)').matches)return;
    try{
      await enterFull();
      if(!modal.open)return;
      await screen.orientation.lock(portrait?'portrait':'landscape');
      unlocked=true;
    }catch{}
  };
  $("closet-member").onclick=()=>choose('member');
  $("closet-costume").onclick=()=>choose('costume');
  $("closet-reset").onclick=reset;
  $("closet-close").onclick=()=>modal.close();
  modal.addEventListener("close",()=>{
    ++version;observer.disconnect();cancelAnimationFrame(raf);raf=0;
    controls?.dispose();clear(rig);renderer?.dispose();renderer?.domElement.remove();
    renderer=controls=world=camera=rig=null;
    viewport.content=previousViewport;
    theme.content=previousTheme;
    if(unlocked){screen.orientation.unlock();unlocked=false}
    if(enteredFull && document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{});
    enteredFull=false;
    previewSuspended=false;
    if(currentStep==="library" && previewSong)playSongPreview(previewSong);
  });
  open.onclick=async()=>{
    if(!members?.size||modal.open||opening)return;
    opening=true;
    previewSuspended=true;
    previewAudio.pause();
    previousViewport=viewport.content;
    previousTheme=theme.content;
    viewport.content=previousViewport+", viewport-fit=cover";
    theme.content="#e8f2ff";
    if(matchMedia("(pointer:coarse)").matches)await enterFull();
    opening=false;
    const m=members.get(previewSong?.default?.[0]?.member)||catalog.members[0];
    slot??={member:m.id,costume:m.costumes[0].id};
    shot.lastElementChild.textContent=$("mv-snapshot").textContent;
    $("closet-close").textContent='‹ '+tx("곡 목록","楽曲一覧","Songs");
    $("closet-member").textContent=tx("멤버 선택","メンバー選択","Member");
    $("closet-costume").textContent=tx("의상 선택","衣装選択","Outfit");
    $("closet-reset").textContent=tx("시점 초기화","視点リセット","Reset view");
    $("closet-tip").textContent=tx("드래그로 회전 · 휠 또는 두 손가락으로 확대","ドラッグで回転 · ピンチで拡大","Drag to rotate · Pinch or scroll to zoom");
    direction(innerHeight>innerWidth);
    modal.showModal();
    renderer=new T.WebGLRenderer({antialias:true,alpha:true,stencil:true});
    renderer.domElement.setAttribute("aria-label",tx("의상 3D 미리보기","衣装プレビュー","3D outfit preview"));
    renderer.setPixelRatio(Math.min(2,devicePixelRatio));
    view.prepend(renderer.domElement);
    camera=new T.PerspectiveCamera(34,1,.03,60);
    world=new T.Scene();
    world.add(new T.HemisphereLight(0xffffff,0xfff5fa,1.2));
    controls=new T.OrbitControls(camera,renderer.domElement);
    controls.touches.TWO=T.TOUCH.DOLLY_PAN;
    controls.minDistance=.65;controls.minPolarAngle=.64;controls.maxPolarAngle=Math.PI/2+.06;
    controls.addEventListener('change',draw);
    observer.observe(view);resize();load();
  };
})();
