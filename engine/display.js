// Count completed scene draws, not animation callbacks or audio ticks.
window.mvDisplay=(()=>{
  const el=id=>document.getElementById(id), dialog=el("display-dialog"), badge=el("fps-meter");
  const mobile=matchMedia("(pointer: coarse)").matches;
  const small=mobile && (navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4);
  const settings={quality:"high",physics:"auto",rate:"auto",meter:false};
  const choices={quality:["auto","low","medium","high"],physics:["auto","light","full"],rate:["auto","60","90","120"]};
  try{
    const saved=JSON.parse(localStorage.getItem("mv-display-v1"));
    for(const [k,list] of Object.entries(choices))if(list.includes(saved?.[k]))settings[k]=saved[k];
    // The FPS overlay is opt-in for the current page session.
  }catch{}
  const names={
    ko:["재생 설정","그래픽 품질","물리 효과","목표 프레임","실시간 FPS 표시","자동","낮음","보통","높음","가볍게","전체","닫기","실제 FPS는 화면 주사율과 기기 성능에 따라 달라집니다."],
    ja:["再生設定","画質","物理演算","目標フレームレート","FPSを表示","自動","低","標準","高","軽量","フル","閉じる","実際のFPSは画面のリフレッシュレートと端末性能によって変わります。"],
    en:["Playback settings","Graphics","Physics","Frame limit","Show live FPS","Auto","Low","Medium","High","Light","Full","Close","Actual FPS depends on the display refresh rate and device performance."]
  };
  let tier=small?1:2,pressure=0,slow=0,fast=0,last=0,count=0,due=0,seen=-1,active=false;
  const level=()=>settings.quality==="auto"?Math.max(0,tier):choices.quality.indexOf(settings.quality)-1;
  const rate=()=>settings.rate==="auto"?60:Number(settings.rate);
  const light=()=>settings.physics==="light" || (settings.physics==="auto" && tier<=0);
  let guestCount=0;
  // A recovered render scale does not imply enough CPU time to simulate
  // nine guest outfits together. Keep their update phases independent of DPR.
  const spread=()=>active && settings.quality==="high" &&
    ((mobile && pressure>0) || (guestCount>=6 && (rate()===60 || !mobile)));
  function labels(){
    const n=names[language];
    for(const b of document.querySelectorAll(".display-button"))b.title=b.ariaLabel=n[0];
    dialog.querySelectorAll("[data-text]").forEach(x=>x.textContent=n[x.dataset.text]);
    for(const [k,list] of Object.entries(choices)){
      const field=el("mv-"+k);
      field.replaceChildren(...list.map(v=>new Option(isNaN(+v)?n[["auto","low","medium","high","light","full"].indexOf(v)+5]:v+" FPS",v)));
      field.value=settings[k];
    }
    el("mv-meter").checked=settings.meter;
    el("mv-state").textContent=n[level()+6]+" · "+n[light()?9:10]+" · "+rate()+" FPS";
  }
  function resize(){
    if(typeof scene!=="undefined" && scene){
      scene.setAdaptivePreview?.(false);
      scene.setAntiAliasing?.(true);
      scene.resize();
    }
  }
  function apply(){
    labels();badge.hidden=!settings.meter;due=0;slow=fast=0;
    resize();
  }
  for(const b of document.querySelectorAll(".display-button"))b.onclick=()=>{
    labels();
    (document.fullscreenElement===el("stage").parentElement?document.fullscreenElement:document.body).append(dialog);
    dialog.showModal();
  };
  dialog.onchange=()=>{
    for(const k in choices)settings[k]=el("mv-"+k).value;
    settings.meter=el("mv-meter").checked;
    try{localStorage.setItem("mv-display-v1",JSON.stringify({quality:settings.quality,physics:settings.physics,rate:settings.rate}))}catch{}
    apply();
  };
  el("language").addEventListener("change",()=>queueMicrotask(labels));
  labels();badge.hidden=!settings.meter;
  return {
    // Keep every strand/panel enabled. Under sustained load spread secondary
    // motion over alternating frames, independently of facial and dance poses.
    stagger:()=>spread() && !light(),
    light,rate,busy:spread,
    ratio(height,concert=false){
      const dpr=Math.min(2,devicePixelRatio||1);
      const i=level();
      // Preserve high shading and AA. Trim only supersampling after sustained
      // missed frames, with a slower recovery to avoid repeated reallocations.
      if(mobile && settings.quality==="high" && pressure){
        const full=Math.min(Math.max(dpr,1.5),1440/Math.max(1,height));
        // Keep concert edges legible when cloth work, rather than fill rate, is slow.
        const scale=concert ? Math.max(.80,1-.10*pressure) : 1-.09*pressure;
        return Math.min(full,Math.max(1,full*scale));
      }
      if(mobile && settings.quality==="auto" && i===1)
        return Math.min(Math.max(1,dpr*.9),900/Math.max(1,height));
      return Math.min([.78*dpr,dpr,Math.max(dpr,mobile?1.5:1.35)][i], [540,900,1440][i]/Math.max(1,height));
    },
    start(value,guests=0){
      guestCount=guests;
      active=value;last=performance.now();count=due=slow=fast=0;if(value)badge.textContent="– FPS";
    },
    accept(now){
      if(now<due-1)return false;
      const step=1000/rate();
      due=due && now-due<step?due+step:now+step;
      return true;
    },
    drawn(){
      if(!active||document.hidden)return;
      const now=performance.now(),stamp=Math.floor(now);
      if(seen===stamp)return;
      seen=stamp;count++;
      const elapsed=now-last;
      if(elapsed<1000)return;
      const fps=count*1000/elapsed;
      if(settings.meter)badge.textContent=Math.round(fps)+" FPS";
      count=0;last=now;
      const adaptive=mobile && settings.quality==="high";
      if(elapsed>2300 || (!adaptive && ![settings.quality,settings.physics,settings.rate].includes("auto")))return;
      const target=Math.min(rate(),60);
      // Adapt graphics and physics without reducing the requested frame rate.
      const limit=tier===0 && !adaptive ? .64 : .91;
      slow=fps<target*limit?slow+1:0;
      fast=fps>target*.95?fast+1:0;
      const floor=0;
      if((slow>=2 && (tier>floor || adaptive && pressure<4))||(fast>=10 && (tier<2 || adaptive && pressure>0))){
        const down=slow>=2;
        tier=Math.max(0,Math.min(2,tier+(down?-1:1)));
        if(adaptive)pressure=Math.max(0,Math.min(4,pressure+(down?1:-1)));
        // Defer size changes until the next pose instead of rendering the
        // current pose twice or resetting the presentation deadline.
        slow=fast=0;
        if(typeof scene!=="undefined" && scene?.requestPlaybackResize){
          labels();
          scene.requestPlaybackResize();
        }else queueMicrotask(apply);
      }
    }
  };
})();
