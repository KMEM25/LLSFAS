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
  #closet-tools button,#closet-shot,#closet-hide,#closet-close{font-weight:700;color:#2b4065;background:#fff;border:1px solid #b7c8e4;box-shadow:0 2px #b2bed4;border-radius:9px}
  #closet-tools #closet-costume{color:white;background:#e34b79;box-shadow:0 2px #ba3c63;border-color:#dc4572}
  #closet-person {font-size:clamp(18px,2.1vw,27px);line-height:1.2;overflow-wrap:anywhere}
  #closet-name{font-size:15px;display:block;margin-top:6px;overflow-wrap:anywhere}
  #closet-close{position:absolute;top:calc(12px + env(safe-area-inset-top));left:calc(14px + env(safe-area-inset-left));z-index:2}
  #closet-actions{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));right:calc(14px + env(safe-area-inset-right));display:flex;align-items:center;gap:6px}
  #closet-shot{display:flex;align-items:center;gap:6px}
  #closet.clean[open]{padding:0;grid-template-columns:100%;grid-template-rows:100%}
  #closet.clean[open] :is(#closet-actions,#closet-close,#closet-tip,#closet-tools){display:none}
  #closet-view:focus{outline:none}
  #closet-shot svg{width:19px;height:19px}
  #closet:not(.portrait) #closet-tools{max-height:calc(100% - 80px);margin-block:68px 12px}
  @media(max-height:620px){
    #closet:not(.portrait) #closet-tools{max-height:calc(100% - 60px);margin-block:54px 6px}
  }
  #closet-scene{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none}
  #closet #closet-scene{grid-area:1/1/2/2}
  #closet-scene ~ #closet-view #closet-tip{background:#ffffffe6;border-radius:12px;padding:2px 8px}
  #closet.portrait #closet-bg{grid-column:1/-1}
  #closet-backgrounds{width:min(930px,96vw);max-width:96vw;height:min(730px,94dvh);max-height:94dvh;padding:12px;border:2px solid #c9d9f5;border-radius:15px;background:#f2f7ff;color:#293958}
  #closet-backgrounds[open]{display:flex;flex-direction:column;gap:8px}
  #closet-backgrounds::backdrop{background:#15234980}
  #closet-backgrounds button{background:white;border:1px solid #b7c8e4;border-radius:8px;color:inherit;font-size:14px;min-height:34px;padding:5px 9px;font-weight:700}
  #closet-backgrounds .bg-row{display:flex;gap:6px;align-items:center}
  #bg-title{margin-right:auto}
  #bg-s,#bg-h{flex:1}
  #bg-close{width:38px}
  #bg-message:empty{display:none}
  #bg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(42%,174px),1fr));grid-auto-rows:max-content;align-content:start;gap:8px;overflow:auto;overscroll-behavior:contain;padding:3px}
  #closet-backgrounds #bg-grid button{height:auto;min-height:max-content;padding:4px 4px 7px;display:flex;flex-direction:column;align-items:center;gap:5px;line-height:1.3;white-space:normal;word-break:keep-all;overflow-wrap:anywhere}
  #bg-grid span{width:100%;aspect-ratio:16/9;background-size:800% 1600%;border-radius:5px;flex:none}
  #closet-backgrounds button[aria-pressed=true]{background:#fff0f5;border-color:#df4874;box-shadow:0 0 0 1px #df4874;color:#a5204a}
  @media(max-height:390px){#closet:not(.portrait) #closet-tools{gap:5px;padding:6px}#closet-backgrounds[open]{gap:5px;padding:7px}}

  #closet-note{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:white;border-radius:12px;padding:14px;color:#293650}
  #closet-tip{position:absolute;bottom:5px;left:0;width:100%;text-align:center;font-size:13px;color:#55628b;pointer-events:none}
  #closet.portrait #closet-tools{margin:0 auto 10px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));width:min(98%,570px);padding:10px;gap:8px;max-height:40dvh}
  #closet.portrait #closet-label{grid-column:1/-1;text-align:center}
  #closet.portrait #closet-name{display:inline;margin-left:10px}
  @media(max-height:620px),(max-width:600px){
    #closet-tools{margin:6px 8px 6px 0;padding:10px;gap:8px}
    #closet-tools button,#closet-shot,#closet-hide,#closet-close,#library #open-closet{font-size:14px;padding:4px 9px;min-height:33px}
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
    <div id="closet-actions"><button type="button" id="closet-hide"></button><button id="closet-shot" type="button" disabled><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/></svg><span></span></button></div>
    <div id="closet-view" tabindex="-1"><span id="closet-note" role="status"></span><span id="closet-tip"></span></div>
    <div id="closet-tools"><div id="closet-label"><strong id="closet-person"></strong><span id="closet-name"></span></div>
    <button id="closet-member"></button><button id="closet-costume"></button><button id="closet-bg"></button>
    <button id="closet-direction"></button><button id="closet-reset"></button></div>`;
  document.body.append(modal);
  const view=$("closet-view"),note=$("closet-note");
  // Order follows the 8-column thumbnail atlas. Load full images only on demand.
  const backdrops=[
    ["s100100200", "오토노키자카 고교 교문(맑은 낮)", "", "Otonokizaka High School Gate (Afternoon)"],
    ["s202100900", "니지가사키 학원 교문(맑은 낮)", "", "Nijigasaki High School Gate (Afternoon)"],
    ["s101100100", "우라노호시 여고 교문(맑은 낮)", "", "Uranohoshi Girls&apos; High School Gate (Afternoon)"],
    ["s200100100", "오토노키자카 고교 옥상(맑은 낮)", "", "Otonokizaka High School Roof (Afternoon)"],
    ["s101100500", "우라노호시 여고 옥상(맑은 낮)", "", "Uranohoshi Girls&apos; High School Roof (Afternoon)"],
    ["s202101200", "니지가사키 학원 레슨실(맑은 낮)", "", "Nijigasaki High School Lesson Room (Afternoon)"],
    ["s303300400", "오다이바 거리(맑은 낮)", "", "Odaiba Streetscape (Afternoon)"],
    ["s100100400", "오토노키자카 고교 부실(맑은 낮)", "", "Otonokizaka High School Clubroom (Afternoon)"],
    ["s301100100", "우라노호시 여고 부실 내부(맑은 낮)", "", "Uranohoshi Girls&apos; High School Clubroom (Afternoon)"],
    ["s202100403", "니지가사키 학원 부실(맑은 낮)", "", "Nijigasaki High School Clubroom (Afternoon)"],
    ["s301500400", "누마즈 상점가", "", "Numazu Shopping Arcade"],
    ["s303300200", "아키하바라역 앞", "", "Akihabara Station Square"],
    ["s100200100", "호무라 외관", "", "Homura Bakery Exterior"],
    ["s103500300", "촬영 스튜디오", "", "Photo studio"],
    ["s103503200", "상점가 · 저녁", "", "Shopping street at dusk"],
    ["s103503101", "꽃밭", "", "Flower meadow"],
    ["s101100301", "밤바다", "", "Sea at night"],
    ["s103503701", "기차역", "", "Train station"],
    ["s103501900", "오로라", "", "Aurora"],
    ["s303504000", "수상 놀이터가 있는 해변(맑은 낮)", "", "Beach with Aqua Course (Afternoon: Sunny)"],
    ["s301400100", "콘서트 홀 내부", "", "Inside Concert Hall"],
    ["s103301101", "해변 · 저녁", "", "Beach at sunset"],
    ["s303300700", "도쿄 거리(맑은 낮)", "", "Tokyo Street (Sunny Afternoon)"],
    ["s103500800", "놀이터", "", "Playground"],
    ["s302101000", "니지가사키 학원 학교 식당 외관(맑은 낮)", "", "Nijigasaki High School Cafeteria Exterior (Afternoon)"],
    ["s103503400", "쇼핑몰 광장", "", "Shopping plaza"],
    ["s303505600", "온천 료칸 실내(맑은 낮)", "", "Ryokan Inn Interior (Afternoon)"],
    ["s103505500", "중화요리점", "", "Chinese restaurant"],
    ["s300100700", "오토노키자카 고교 교실(맑은 낮)", "", "Otonokizaka High School Classroom (Afternoon)"],
    ["s103300801", "상점가 · 아침", "", "Morning arcade"],
    ["s302101500", "니지가사키 학원 부실 건물(맑은 낮)", "", "Nijigasaki High School Clubroom Wing (Afternoon)"],
    ["s102100601", "강당 · 밤", "", "Dark auditorium"],
    ["s303505800", "스포츠 테마파크(실내)", "", "Sports Recreation Park (Inside)"],
    ["s103506200", "장난감 가게", "", "Toy shop"],
    ["s303500600", "시가지", "", "City Area"],
    ["s103506600", "단풍 계곡", "", "Autumn stream"],
    ["s303507001", "억새밭(맑은 밤: 밝음)", "", "Pampas Grass Field (Clear Night: Bright)"],
    ["s101300200", "해안도로", "", "Coastal road"],
    ["s303300900", "분수 광장", "", "Fountain plaza"],
    ["s103501600", "놀이공원", "", "Amusement park"],
    ["s302201201", "침실", "", "Bedroom"],
    ["s103507300", "파티장", "", "Party venue"],
    ["s300300100", "신사", "", "Shrine"],
    ["s100100300", "학교 안뜰", "", "School courtyard"],
    ["s303502500", "주방", "", "Kitchen"],
    ["s303507600", "기계실", "", "Machine room"],
    ["s303507500", "야외 특설 무대", "", "Outdoor stage"],
    ["s303507900", "네온 거리", "", "Neon street"],
    ["s303508201", "벚꽃길", "", "Cherry blossom path"],
    ["s303502000", "강변 잔디밭", "", "Riverside lawn"],
    ["s303508300", "유원지 입구", "", "Theme park entrance"],
    ["s100100500", "교차로", "", "Intersection"],
    ["s303508800", "수국길", "", "Hydrangea path"],
    ["s303508500", "예배당", "", "Chapel"],
    ["s202101302", "공원 · 밤", "", "Park at night"],
    ["s303301700", "강변 야경", "", "River at night"],
    ["s303509100", "트로피컬 리조트 시설", "", "Tropical Resort"],
    ["s303509000", "여름 페스티벌 행사장(맑은 낮)", "", "Music Festival Venue (Afternoon)"],
    ["s303506801", "별이 빛나는 해변", "", "Starry beach"],
    ["s202100410", "니지가사키 학원 부실 · 밤", "", "Nijigasaki club room at night"],
    ["s303502600", "쇼핑몰 통로", "", "Shopping mall"],
    ["s100100602", "학교 복도 · 밤", "", "School corridor at night"],
    ["s101100200", "학교 복도 · 낮", "", "School corridor"],
    ["s300200200", "조리실", "", "Cooking classroom"],
    ["s303510102", "강변 벚꽃길(맑은 밤)", "", "Cherry Blossoms Along the Riverside (Starry Night)"],
    ["s303510109", "직업 체험 테마파크", "", "Job-for-a-Day Theme Park"],
    ["s303510101", "고양이 카페", "", "Cat Café"],
    ["s303505300", "댄스홀", "", "Dance Hall"],
    ["s303511100", "유람선(결혼식장)", "", "Cruise Ship (Wedding)"],
    ["s303511300", "다트코너와 당구대", "", "Darts and Pool Table"],
    ["s303502901", "실내수영장(저녁)", "", "Indoor Pool (Evening)"],
    ["s303510300", "딸기 농원", "", "Strawberry Fields"],
    ["s303510600", "어린이회관(실내, 낮)", "", "Children&apos;s center  (Inside)(Afternoon)"],
    ["s303502800", "야경이 보이는 레스토랑(밤)", "", "Restaurant with Night View (Night)"],
    ["s303511600", "야구장의 마운드", "", "Baseball Field Pitcher&apos;s Mound"],
    ["s303511700", "플라워 가든(맑은 낮)", "", "Flower Garden (Afternoon)"],
    ["s300100400", "오토노키자카 고교 부실 할로윈(맑은 낮)", "", "Otonokizaka High School Clubroom on Halloween (Afternoon)"],
    ["s301500100", "해변(맑은 저녁)", "", "Beach (Clear Night)"],
    ["s302101800", "니지가사키 학원 옥상(밤)", "", "Nijigasaki High School Rooftop (Night)"],
    ["s302300202", "다이버 시티(밤)(축제)", "", "DiverCity(Night)(Festival)"],
    ["s303302100", "아쿠아 시티 실내(축제)", "", "Aqua City Interior(Festival)"],
    ["s202300200", "다이버 시티", "", "DiverCity"],
    ["h002", "정문 앞 · 봄 낮", "学校 正門前 春 昼", "School gate in spring"],
    ["h003", "교실 · 아침", "教室朝", "Morning classroom"],
    ["h005", "체육관 · 낮", "学校 体育館 昼(校庭)", "Gym"],
    ["h007", "교실 앞 복도 · 낮", "学校 廊下(教室前) 昼", "Hallway"],
    ["h009", "본관 입구 · 낮", "学校 校舎入口 昼", "Main entrance"],
    ["h010", "학교 앞길 · 밤", "学校外 道 夜", "School road at night"],
    ["h011", "부실 문 · 저녁", "学校 部室ドア正面 夕", "Club door at dusk"],
    ["h012", "음악당 무대 · 낮", "学校 音楽堂ライブステージ遠景 昼", "Music hall stage"],
    ["h013", "음악당 무대 옆 · 낮", "学校 音楽堂ライブステージ袖 昼", "Backstage"],
    ["h014", "부실 앞 · 저녁", "学校 部室ドア遠景 夕", "Club entrance at dusk"],
    ["h015", "부실 앞 · 낮", "学校 部室ドア遠景 昼", "Club entrance"],
    ["h016", "부실 · 낮", "部室棟 部室 昼", "Club room"],
    ["h034", "기숙사 라운지 · 밤", "寮 ラウンジ 夜", "Dorm lounge at night"],
    ["h050", "시내버스 · 아침", "市内バス車内（朝）", "Morning bus"],
    ["h056", "학생식당 · 낮", "学校 学食 昼", "Cafeteria"],
    ["h058", "옥상 · 낮", "学校 屋上 昼", "Rooftop"],
    ["h061", "공연장 무대 앞", "ライブ会場・ステージ前", "Concert stage"],
    ["h066", "대창고 성당", "大倉庫の中の聖堂のような区画", "Warehouse chapel"],
    ["h073", "레슨실 · 저녁", "学校 レッスンルーム 夕", "Practice room at dusk"],
    ["h075", "학교 뒤 잔디밭 · 저녁", "学校 裏手の芝生 夕", "School lawn at dusk"],
    ["h078", "오미초 시장 · 낮", "近江町市場 昼", "Omicho Market"],
    ["h081", "오미초 시장 · 저녁", "近江町市場 夕", "Omicho Market at dusk"],
    ["h098", "옥상 벤치 · 낮", "学校 屋上(ベンチ想定) 昼", "Rooftop bench"],
    ["h104", "안뜰 · 낮", "学校 中庭 昼", "Courtyard"],
    ["h111", "옥상 벤치 · 저녁", "学校 屋上(ベンチ想定) 夕", "Rooftop bench at dusk"],
    ["h119", "메구미 방 앞", "寮 廊下 ドア前(慈の部屋)", "Megumi’s door"],
    ["h125", "오토무네 별장 근처 바다", "乙宗家別荘近くの海 昼", "Otomune villa beach"],
    ["h147", "옥상 벤치 · 겨울", "学校 屋上(ベンチ想定) 冬 昼", "Winter rooftop bench"],
    ["h181", "기숙사 · 겨울밤", "寮 外観 冬 夜", "Dorm on a winter night"],
    ["h187", "다테마치 상점가", "堅町商店街 昼", "Tatemachi street"],
    ["h192", "기숙사 · 밤", "寮 外観 夜", "Dorm at night"],
    ["h193", "제2음악당 · 낮", "学校 第二音楽堂(八重咲ステージ） 外観 昼", "Second music hall"],
    ["h264", "제2음악당 · 저녁", "学校 第二音楽堂(八重咲ステージ） 外観 夕", "Second music hall at dusk"],
    ["h305", "기숙사 복도 · 밤", "寮 廊下 夜", "Dorm corridor at night"],
    ["h306", "우타쓰야마 공원 · 봄", "卯辰山公園 ベンチ 春 夕", "Utatsuyama Park"],
    ["h333", "바닷가 합숙소", "海辺の合宿所 ホール 夏 夕", "Seaside lodge"],
    ["h362", "봄날의 옥상 · 저녁", "蓮ノ空 校舎 屋上 春 夕", "Spring rooftop at dusk"],
    ["h502", "겨울 안뜰", "学校 中庭 冬 昼", "Winter courtyard"],
    ["h520", "제2음악당 · 밤", "学校 第二音楽堂(八重咲ステージ) 外観 夜", "Second music hall at night"]
  ];
  const bgKey="closet-background", bgMenu=document.createElement("dialog");
  bgMenu.id="closet-backgrounds";
  bgMenu.setAttribute("aria-labelledby","bg-title");
  bgMenu.innerHTML='<div class="bg-row"><strong id="bg-title"></strong><button id="bg-default"></button><button id="bg-close">×</button></div><div class="bg-row"><button id="bg-s"></button><button id="bg-h"></button></div><div id="bg-message" role="status"></div><div id="bg-grid"></div>';
  document.body.append(bgMenu);
  let bgImage=null,bgVersion=0;
  const bgUrl=id=>dataUrl("/api/wardrobe/"+id+".webp");
  async function setBackground(id,restore=false){
    const seq=++bgVersion;
    const msg=$("bg-message");
    let next=null;
    if(id){
      if(!restore)msg.textContent=tx("불러오는 중…","読み込み中…","Loading…");
      next=new Image();
      next.crossOrigin="anonymous";
      next.alt="";next.dataset.key=id;
      next.src=bgUrl(id);
      try{await next.decode()}catch{
        if(seq===bgVersion)msg.textContent=tx("배경을 불러오지 못했습니다. 다시 선택해 주세요.","背景を読み込めませんでした。","Unable to load background. Try again.");
        return;
      }
    }
    if(seq!==bgVersion||!modal.open)return;
    bgImage=next;
    if(next){modal.prepend(scenery);paintScene()}else scenery.remove();
    try{localStorage.setItem(bgKey,id)}catch{}
    if(!restore)bgMenu.close();
  }
  function showBackgrounds(group){
    const grid=$("bg-grid");
    for(const key of ["s","h"])$("bg-"+key).setAttribute("aria-pressed",key===group);
    grid.replaceChildren();
    backdrops.forEach(([id,ko,ja,en],i)=>{
      if(id[0]!==group)return;
      const button=document.createElement("button"),thumb=document.createElement("span");
      button.dataset.key=id;
      button.setAttribute("aria-pressed",bgImage?.dataset.key===id);
      thumb.style.backgroundImage='url("'+bgUrl("preview")+'")';
      thumb.style.backgroundPosition=(i%8*100/7)+"% "+(Math.floor(i/8)*100/15)+"%";
      button.append(thumb,tx(ko,ja||en,en));
      button.onclick=()=>setBackground(id);
      grid.append(button);
    });
    grid.scrollTop=0;
    grid.querySelector('[aria-pressed=true]')?.scrollIntoView({block:"nearest"});
  }
  $("closet-bg").onclick=()=>{
    $("bg-title").textContent=$("closet-bg").textContent;
    $("bg-default").textContent=tx("기본 배경","初期背景","Default");
    $("bg-close").setAttribute("aria-label",tx("닫기","閉じる","Close"));
    $("bg-s").textContent=tx("스쿠스타","スクスタ","SIFAS");
    $("bg-h").textContent=tx("하스노소라","蓮ノ空","Hasunosora");
    $("bg-message").textContent="";
    bgMenu.showModal();
    showBackgrounds(bgImage?.dataset.key[0]||"s");
  };
  $("bg-default").onclick=()=>setBackground("");
  $("bg-close").onclick=()=>bgMenu.close();
  $("bg-s").onclick=()=>showBackgrounds("s");
  $("bg-h").onclick=()=>showBackgrounds("h");
  bgMenu.onclose=()=>{bgVersion++};
  modal.addEventListener("close",()=>{bgVersion++;scenery.remove();scenery.width=0;bgImage=null});

  const hideUI=$("closet-hide");
  function cleanView(enabled){
    modal.classList.toggle("clean",enabled);
    resize();
  }
  hideUI.onclick=()=>{
    cleanView(true);
    view.focus({preventScroll:true});
  };
  let tap=null;
  view.addEventListener("pointerdown",e=>{
    tap=modal.classList.contains("clean")&&e.isPrimary&&e.button===0
      ?{id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp}:null;
  });
  view.addEventListener("pointermove",e=>{
    if(tap&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)>7)tap=null;
  });
  view.addEventListener("pointercancel",()=>{tap=null});
  view.addEventListener("pointerup",e=>{
    if(tap&&tap.id===e.pointerId&&e.timeStamp-tap.time<450)cleanView(false);
    tap=null;
  });
  modal.addEventListener("cancel",e=>{
    if(modal.classList.contains("clean")){e.preventDefault();cleanView(false)}
  });
  view.addEventListener("keydown",e=>{
    if(modal.classList.contains("clean")&&["Enter"," "].includes(e.key)){
      e.preventDefault();cleanView(false);hideUI.focus();
    }
  });
  modal.addEventListener("close",()=>{modal.classList.remove("clean");tap=null});
  const scenery=document.createElement("canvas");
  scenery.id="closet-scene";
  scenery.setAttribute("aria-hidden","true");
  function paintScene(){
    if(!bgImage||!renderer||!modal.open)return;
    const {width:w,height:h}=renderer.domElement;
    if(!w||!h)return;
    if(scenery.width===w&&scenery.height===h&&scenery.dataset.key===bgImage.dataset.key)return;
    scenery.width=w;scenery.height=h;
    scenery.dataset.key=bgImage.dataset.key;
    const ctx=scenery.getContext("2d");
    const iw=bgImage.naturalWidth,ih=bgImage.naturalHeight;
    const scale=(w>=h&&iw>=ih?Math.min:Math.max)(w/iw,h/ih);
    const bw=Math.round(iw*scale),bh=Math.round(ih*scale);
    const x=Math.floor((w-bw)/2),y=Math.floor((h-bh)/2);
    // Extend the outer scenery with a continuous scale at the join. Keep the
    // middle of the original frame untouched, even on ultrawide phones.
    if(x>0||y>0){
      const horizontal=x>0;
      const gap=horizontal?x:y;
      const span=horizontal?bw:bh;
      const ratio=Math.min(1,span*.44/(gap+1));
      const sourceAt=d=>d*(ratio+Math.min(.18,1-ratio)*(1-d/(gap+1)));
      const step=Math.max(1,Math.ceil(gap/32));
      ctx.save();
      if(horizontal)ctx.setTransform(-1,0,0,1,w,0);
      else ctx.setTransform(1,0,0,-1,0,h);
      for(let d=0;d<gap+1;d+=step){
        const end=Math.min(gap+1,d+step);
        const start=sourceAt(d)/scale;
        const size=(sourceAt(end)-sourceAt(d))/scale;
        if(horizontal){
          ctx.drawImage(bgImage,start,0,size,ih,w-x+d,0,end-d,h);
          ctx.drawImage(bgImage,iw-start-size,0,size,ih,w-x-bw-end,0,end-d,h);
        }else{
          ctx.drawImage(bgImage,0,start,iw,size,0,h-y+d,w,end-d);
          ctx.drawImage(bgImage,0,ih-start-size,iw,size,0,h-y-bh-end,w,end-d);
        }
      }
      ctx.restore();
    }
    ctx.drawImage(bgImage,x,y,bw,bh);
  }

  const shot=$("closet-shot");
  shot.onclick=async()=>{
    if(!rig||!renderer||shot.disabled)return;
    const token=version;
    shot.disabled=true;
    let restore=!modal.classList.contains("clean");
    try{
      // Capture the same full viewport as Hide UI, restoring the controls before paint.
      if(restore)cleanView(true);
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
      if(bgImage){
        ctx.drawImage(scenery,0,0,w,h);
      }else ellipse((box.left+box.width*.41-area.left)*sx,(box.top+box.height*.46-area.top)*sy,
        Math.SQRT2*.59*box.width*sx,Math.SQRT2*.54*box.height*sy,[[.18,"#fff"],[.65,"#e8f2ff"],[1,"#dddff6"]]);
      ellipse(.5*w,.92*h,.23*w,.03*h,[[0,"#6a799c33"],[1,"#6a799c00"]]);
      renderer.render(world,camera);
      ctx.drawImage(source,0,0);
      if(restore){cleanView(false);restore=false}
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
    }finally{
      if(restore&&modal.open&&version===token)cleanView(false);
      if(version===token)shot.disabled=false;
    }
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
    paintScene();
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
    hideUI.textContent=tx("UI 숨기기","UI非表示","Hide UI");
    hideUI.title=tx("화면을 탭하면 UI가 다시 표시됩니다","タップで再表示","Tap to show controls again");
    shot.lastElementChild.textContent=$("mv-snapshot").textContent;
    $("closet-close").textContent='‹ '+tx("곡 목록","楽曲一覧","Songs");
    $("closet-member").textContent=tx("멤버 선택","メンバー選択","Member");
    $("closet-costume").textContent=tx("의상 선택","衣装選択","Outfit");
    $("closet-reset").textContent=tx("시점 초기화","視点リセット","Reset view");
    $("closet-tip").textContent=tx("드래그로 회전 · 확대/축소 · UI 복원은 화면 탭","ドラッグで回転 · ピンチで拡大 · タップでUI表示","Drag to rotate · Pinch to zoom · Tap to restore UI");
    direction(innerHeight>innerWidth);
    $("closet-bg").textContent=tx("배경 선택","背景選択","Background");
    modal.showModal();
    try{
      const id=localStorage.getItem(bgKey);
      if(backdrops.some(row=>row[0]===id))setBackground(id,true);
    }catch{}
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
