"use strict";
(() => {
  const t=(ko,ja,en)=>({ko,ja,en})[$("language").value]||ko;
  const install=$("install-app"), snapshot=$("mv-snapshot");
  const standalone=()=>navigator.standalone||matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches&&!document.fullscreenElement;
  let installed=standalone(), promptEvent, offered=false;
  function labels(){
    install.disabled=installed;
    install.textContent=installed?t("설치됨","インストール済み","Installed"):t("앱 설치","アプリをインストール","Install app");
    snapshot.textContent=t("스크린샷","スクリーンショット","Screenshot");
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


  snapshot.onclick=async()=>{
    if(!project||busy||snapshot.disabled)return;
    const name=$("title").textContent.replace(/[\\/:*?"<>|]/g,"_");
    const stamp=formatTime(playhead).replace(":","-")+"-"+String(Math.floor(playhead*1000)%1000).padStart(3,"0");
    snapshot.disabled=true;
    try{
      // Read immediately after rendering, before WebGL discards the back buffer.
      const canvas=scene.snapshot();
      const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
      if(!blob)throw Error("PNG capture failed");
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download=name+"_"+stamp+".png";
      document.body.append(link);link.click();link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
    }catch(error){
      console.warn(error);
      alert(t("스크린샷을 저장하지 못했습니다.","保存できませんでした。","Could not save screenshot."));
    }finally{snapshot.disabled=busy||!project}
  };
})();
