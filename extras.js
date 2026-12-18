"use strict";
(() => {
  const t=(ko,ja,en)=>({ko,ja,en})[$("language").value]||ko;
  const install=$("install-app"), download=$("mv-download");
  const standalone=()=>navigator.standalone||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches&&!document.fullscreenElement;
  let installed=standalone(), promptEvent, active, offered=false;
  function labels(){
    install.disabled=installed;
    install.textContent=installed?t("설치됨","インストール済み","Installed"):t("앱 설치","アプリをインストール","Install app");
    download.textContent=active?t("녹화 취소","録画を中止","Cancel recording"):t("MV 다운로드","MV 保存","Download MV");
  }
  $("language").addEventListener("change",labels);
  labels();
  async function requestInstall(){
    const event=promptEvent;
    if(!event){
      alert(t("브라우저 메뉴에서 ‘앱 설치’ 또는 ‘홈 화면에 추가’를 선택하세요. iPhone은 Safari 공유 메뉴를 이용하세요.",
        "ブラウザのメニューからホーム画面に追加してください。iPhone は Safari の共有メニューを使います。",
        "Choose Install app or Add to Home Screen in your browser menu. On iPhone use Safari’s Share menu."));
      return;
    }
    promptEvent=null;
    try { await event.prompt(); await event.userChoice; }
    catch { if(!installed)requestInstall(); }
  }
  install.onclick=requestInstall;
  window.addEventListener("appinstalled",()=>{installed=true;promptEvent=null;offer.remove();labels()});
  const offer=document.createElement("aside");
  offer.style.cssText="position:fixed;bottom:max(14px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:9999;background:white;color:#39233f;padding:14px;border-radius:16px;box-shadow:0 5px 30px #34254344;width:min(94vw,420px);text-align:center";
  function showOffer(){
    if(!promptEvent||installed||offered||currentStep!=="library"||document.querySelector("dialog[open]"))return;
    try{if(localStorage.getItem("mv-install-asked"))return}catch{}
    offered=true;
    const yes=document.createElement("button"), later=document.createElement("button");
    yes.textContent=install.textContent;
    later.textContent=t("나중에","後で","Later");
    later.onclick=()=>{offer.remove();try{localStorage.setItem("mv-install-asked","1")}catch{}};
    yes.onclick=()=>{later.click();requestInstall()};
    offer.append(t("스쿠스타 MV 뷰어를 설치할까요?","アプリをインストールしますか？","Install the MV viewer?"),document.createElement("br"),later,yes);
    document.body.append(offer);
  }
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();promptEvent=e;setTimeout(showOffer,800)});
  new MutationObserver(()=>{if(currentStep!=="library")offer.remove();else showOffer()})
    .observe($("preview-controls"),{attributes:true,attributeFilter:["hidden"]});

  const unsupported=()=>alert(t("이 환경에서는 음원이 포함된 MP4를 저장할 수 없습니다. 최신 PC Chrome에서 다시 시도해 주세요.",
    "音声付き MP4 を保存できません。PC 版 Chrome でお試しください。","MP4 with audio is unavailable. Try the latest desktop Chrome."));
  function end(save){
    const job=active;
    if(!job)return;
    active=null;
    job.save=save;
    if(job.rec.state!=="inactive")job.rec.stop();
    job.tracks.forEach(track=>track.stop());
    job.lock?.release();
    $("timeline").inert=$("play").inert=false;
    labels();
  }
  window.mvExport={finish:()=>end(true),cancel:()=>end(false)};
  download.onclick=async()=>{
    if(active){stop();return}
    if(!project||busy)return;
    const canvas=$("stage").querySelector("canvas");
    const mime=["video/mp4;codecs=avc1.42001f,mp4a.40.2","video/mp4;codecs=avc1.42001f,opus","video/mp4"]
      .find(type=>window.MediaRecorder?.isTypeSupported(type));
    if(!mime||!canvas?.captureStream||!audio.captureStream)return unsupported();
    if(!confirm(t("현재 편성으로 처음부터 실시간 녹화합니다. 곡이 끝날 때까지 이 화면을 유지해 주세요. 화면을 벗어나면 취소됩니다.",
      "現在の編成で最初から録画します。終了まで画面を開いたままにしてください。",
      "Record this lineup from the start in real time. Keep this tab visible until the song ends.")))return;
    stop();
    seek(0);
    const tracks=[];
    try{
      tracks.push(...canvas.captureStream(60).getVideoTracks(),...audio.captureStream().getAudioTracks());
      if(tracks.length!==2)throw Error("Missing media track");
      const rec=new MediaRecorder(new MediaStream(tracks),{mimeType:mime,videoBitsPerSecond:8000000});
      const chunks=[], name=$("title").textContent.replace(/[\\/:*?"<>|]/g,"_");
      const job=active={rec,tracks,save:false};
      rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      rec.onerror=()=>{job.save=false;if(active===job)stop();unsupported()};
      rec.onstop=()=>{
        if(!job.save)return;
        if(!chunks.length)return unsupported();
        const link=document.createElement("a");
        link.href=URL.createObjectURL(new Blob(chunks,{type:"video/mp4"}));
        link.download=name+".mp4";
        document.body.append(link);link.click();link.remove();
        setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      };
      rec.start(1000);
      $("timeline").inert=$("play").inert=true;
      labels();
      navigator.wakeLock?.request("screen").then(lock=>{if(active===job)job.lock=lock;else lock.release()}).catch(()=>{});
      await togglePlayback();
      if(!playing&&active===job)end(false);
    }catch(error){
      console.warn(error);
      end(false);tracks.forEach(track=>track.stop());unsupported();
    }
  };
})();
