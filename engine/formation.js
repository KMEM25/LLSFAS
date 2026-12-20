(() => {
  const t = (ko, ja, en) => ({ko, ja, en})[language] || ko;
  const dialog = $("team-dialog"), content = $("team-content");
  const slots = $("slots");
  const make = (tag, text) => {
    const el = document.createElement(tag);
    if (text != null) el.textContent = text;
    return el;
  };
  function button(label, action) {
    const b = make("button", label);
    b.type = "button";
    b.onclick = action;
    return b;
  }
  let first = null;
  window.clearSwap = () => {
    first = null;
    slots.querySelectorAll(".picked,.target").forEach(el => el.classList.remove("picked","target"));
  };
  function swap(a,b) {
    if (busy || a === b) return clearSwap();
    [draft[a],draft[b]] = [draft[b],draft[a]];
    renderLineup(draft);
    slots.children[b].querySelector(".handle").focus({preventScroll:true});
  }
  window.formationHandle = (index,title) => {
    const h = button("", () => {
      if (first !== null) return swap(first,index);
      first = index;
      h.parentElement.classList.add("picked");
    });
    h.className = "handle";
    h.textContent = (song.center[index] ? "★ " : "⠿ ") + (index+1);
    h.title = title.textContent;
    h.setAttribute("aria-label", title.textContent+" · "+t("위치 교환","入れ替え","Swap"));
    dragFrom(h,index);
    return h;
  };
  function dragFrom(h,index) {
    let start, target, dragged, ghost, origin;
    function dropGhost(){ghost?.remove();ghost=null;}
    h.ondragstart = () => false;
    h.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      start = [e.clientX,e.clientY];
      dropGhost();
      target=null;
      origin=h.parentElement.getBoundingClientRect();
      dragged = false;
      h.setPointerCapture(e.pointerId);
    };
    h.onpointermove = e => {
      if (!start || !h.hasPointerCapture(e.pointerId)) return;
      if (Math.hypot(e.clientX-start[0],e.clientY-start[1]) < 6 && !dragged) return;
      if (!dragged) {clearSwap(); dragged = true; ghost=h.parentElement.cloneNode(true);
        ghost.querySelectorAll("[id]").forEach(n=>n.removeAttribute("id"));
        ghost.classList.add("drag-copy");
        ghost.inert=true;
        ghost.style.width=origin.width+"px";
        ghost.style.height=origin.height+"px";
        slots.append(ghost);
        h.parentElement.classList.add("picked");
      }
      ghost.style.transform="translate3d("+(origin.left+e.clientX-start[0])+"px,"+(origin.top+e.clientY-start[1])+"px,0)";
      target?.classList.remove("target");
      target = document.elementFromPoint(e.clientX,e.clientY)?.closest("#slots .slot");
      target?.classList.add("target");
    };
    h.onpointerup = () => {
      start = null;dropGhost();
      if (!dragged) return;
      const dest = Array.from(slots.children).indexOf(target);
      if (dest >= 0 && dest !== index) swap(index,dest);
      else renderLineup(draft);
    };
    h.onlostpointercapture=h.onpointercancel=()=>{if(start){start=null;dropGhost();clearSwap();}};
  }
  window.dragMember = dragFrom;
  slots.addEventListener("click",e=>{if (!e.target.closest(".handle")) clearSwap();},true);
  function open(id) {
    clearSwap();
    content.replaceChildren();
    $("team-title").textContent = $(id).textContent;
    if (!dialog.open) dialog.showModal();
  }
  $("team-close").onclick = () => dialog.close();
  $("batch-members").onclick = () => {
    open("batch-members");
    const chosen=[], limit=draft.length, tiles=new Map();
    const bar=make("div"), order=make("p");
    bar.className="member-actions";
    order.setAttribute("aria-live","polite");
    const apply=button(t("적용","決定","Apply"),()=>{
      if(chosen.length!==limit)return;
      renderLineup(chosen.map(member=>draft.find(s=>s.member===member)||{member}));
      dialog.close();
    });
    function update(){
      order.textContent=chosen.length+" / "+limit+"   "+chosen.map(id=>localName(members.get(id))).join(" → ");
      apply.disabled=chosen.length!==limit;
      for(const [id,tile] of tiles){
        const index=chosen.indexOf(id);
        tile.disabled=index<0 && chosen.length===limit;
        tile.setAttribute("aria-pressed",String(index>=0));
        tile.lastChild.textContent=(index<0?"":(index+1)+". ")+localName(members.get(id));
      }
    }
    bar.append(button(t("초기화","クリア","Clear"),()=>{chosen.length=0;update();}),order,apply);
    content.append(bar,make("p",t("선택 순서대로 배치합니다. 다시 누르면 선택이 취소됩니다.","選択順に配置します。再タップで解除します。","Pick in slot order. Tap again to remove.")));
    for(const [key,label] of Object.entries(groupLabels)){
      const group=[...members.values()].filter(m=>m.group===Number(key));
      const grid=make("div");
      grid.className="batch-grid member-grid";
      content.append(button(tr(label)+" · "+t("빈칸 채우기","空きを埋める","Fill empty slots"),()=>{
        for(const m of group)if(chosen.length<limit&&!chosen.includes(m.id))chosen.push(m.id);
        update();
      }),grid);
      for(const m of group){
        const tile=button("",()=>{
          const index=chosen.indexOf(m.id);
          if(index<0)chosen.push(m.id);else chosen.splice(index,1);
          update();
        });
        tile.append(iconImage("member",m),make("span"));
        grid.append(tile);
        tiles.set(m.id,tile);
      }
    }
    update();
    dialog.scrollTop=0;
  };
  $("sets").onclick = () => {
    open("sets");
    // Regional releases sometimes translate a single set differently.
    const aliases = new Map([
      ["taking step one","step! zero to one"],
      ["excited animal","exciting animal"],
      ["present for you!","present for you"],
      ["winter uniform","winter uniform (indoor shoes)"],
      ["summer uniform","summer uniform (indoor shoes)"]
    ]);
    const sets = new Map();
    for (const c of costumes.values()) {
      const name=(c.names?.en || c.name).normalize("NFKC").trim().toLowerCase();
      const key = c.setKey || (c.source || "native")+"|"+(aliases.get(name) || name);
      if (!sets.has(key)) sets.set(key,new Map());
      sets.get(key).set(c.member,c);
    }
    const choices = make("div"), search = make("input");
    choices.className="set-choices";
    choices.setAttribute("role","group");
    choices.setAttribute("aria-label",$("sets").textContent);
    search.type="search";
    search.placeholder=t("의상 이름 검색","衣装名で検索","Search outfits");
    search.setAttribute("aria-label",search.placeholder);
    const observer=nearbyImages(choices,"80px 0px");
    dialog.addEventListener("close",()=>observer?.disconnect(),{once:true});
    const options=[];
    for (const [key,group] of sets) {
      if (group.size < 2 && !group.values().next().value.archived && !group.values().next().value.hair) continue;
      const sample=draft.map(slot=>group.get(slot.member)).find(Boolean);
      if(sample) options.push({key,name:localName(sample),sample,count:group.size});
    }
    options.sort((a,b)=>a.name.localeCompare(b.name,language));
    const base=draft.map(s=>members.get(s.member).costumes[0]);
    const special=draft.map(s=>costumes.get(song.songCostumes?.[s.member])).find(Boolean)
      || costumes.get(song.default[0]?.costume) || base[0];
    options.unshift({key:"song",name:t("곡 전용 의상","楽曲衣装","Song outfits"),sample:special},
      {key:"base",name:t("기본 의상","初期衣装","Default outfits"),sample:base[0]});
    let selected=options[0], active;
    const cards=options.map(option=>{
      const tile=button("",()=>{
        active.setAttribute("aria-pressed","false");
        active=tile;
        selected=option;
        tile.setAttribute("aria-pressed","true");
        update();
      });
      if(option===selected)active=tile;
      tile.setAttribute("aria-pressed",String(option===selected));
      tile.append(iconImage("costume",option.sample,observer),
        make("span",option.name+(option.count?" ("+option.count+")":"")));
      return tile;
    });
    const empty=make("p",t("검색 결과가 없습니다.","該当する衣装がありません。","No outfits found."));
    empty.hidden=true;
    choices.append(...cards,empty);
    search.oninput=()=>{
      const query=search.value.trim().normalize("NFKC").toLowerCase();
      cards.forEach((tile,i)=>tile.hidden=!options[i].name.normalize("NFKC").toLowerCase().includes(query));
      empty.hidden=cards.some(tile=>!tile.hidden);
      choices.scrollTop=0;
    };
    const selectedName=make("strong");
    const grid = make("div"), summary = make("p");
    grid.className = "batch-grid";
    const enabled = draft.map(()=>true);
    const apply = button(t("일괄 적용","一括変更","Apply"),()=>{
      renderLineup(plan);
      dialog.close();
    });
    let plan;
    function update() {
      selectedName.textContent=selected.name;
      const pool = new Map(sets.get(selected.key));
      if (selected.key === "song") {
        for (const slot of song.default) {
          const c = costumes.get(song.songCostumes?.[slot.member] ?? slot.costume);
          if (c && !c.source) pool.set(c.member,c);
        }
      }
      const chosen = draft.map(({member},i)=>{
        if (!enabled[i]) return;
        if (selected.key === "base") return members.get(member).costumes[0];
        if (selected.key === "song" && costumes.get(song.songCostumes?.[member])?.member === member) {
          pool.delete(member);
          return costumes.get(song.songCostumes[member]);
        }
        const own = pool.get(member);
        pool.delete(member);
        return own;
      });
      plan = draft.map((slot,i)=>{
        const next = {...slot};
        if (chosen[i]) {
          next.costume = chosen[i].id;
          if (!canRemoveRinaBoard(chosen[i])) delete next.board;
        }
        return next;
      });
      const count = chosen.filter(Boolean).length;
      apply.disabled = !count;
      summary.textContent = count+" / "+draft.length+" · "+t("선택 해제 또는 미보유 시 기존 의상 유지","対象外の衣装はそのまま","Unchecked or unmatched slots keep their outfits");
      grid.replaceChildren(...plan.map((slot,i)=>{
        const tile = button("",()=>{enabled[i]=!enabled[i];update();});
        const c = costumes.get(slot.costume);
        tile.setAttribute("aria-pressed",String(enabled[i]));
        tile.append(iconImage("costume",c),make("strong",localName(members.get(slot.member))),
          make("small",chosen[i] ? t("변경","変更","Apply") : t("유지","維持","Keep")));
        return tile;
      }));
    }
    const layout=make("div"),list=make("div"),detail=make("div");
    layout.className="set-layout";
    list.append(search,choices);
    detail.append(selectedName,summary,grid,apply);
    layout.append(list,detail);
    content.append(layout);
    dialog.scrollTop=0;
    update();
  };
  const key = "llsfas-teams-v1";
  function teams() {
    open("teams");
    const notice = make("p",t("이 브라우저에 저장됩니다. 인원이 다르면 앞 슬롯부터 적용합니다.","このブラウザに保存。先頭から適用します。","Saved in this browser. Loads matching slots from the start."));
    notice.role = "status";
    content.append(notice);
    let list;
    try {
      list = JSON.parse(localStorage.getItem(key) || "[]");
      if (!Array.isArray(list)) throw Error();
    } catch {notice.textContent = t("저장소 접근 실패","読み込み失敗","Storage unavailable");return;}
    function save(next) {
      try {localStorage.setItem(key,JSON.stringify(next));}
      catch {notice.textContent = t("저장 실패","保存失敗","Could not save");return;}
      teams();
    }
    const input = make("input");
    input.maxLength = 40;
    input.placeholder = t("새 편성 이름","編成名","New unit name");
    const row = make("div");
    row.className = "team-row";
    row.append(input,button(t("현재 편성 저장","新規保存","Save new"),()=>{
      save([...list,{name:input.value.trim() || localTitle(song)+" #"+(list.length+1),slots:selectedLineup()}]);
    }));
    content.append(row);
    list.forEach((unit,i)=>{
      const line = make("div");
      line.className = "team-row";
      const desc = make("div");
      desc.append(make("strong",unit.name+" · "+unit.slots.length));
      for (const slot of unit.slots) if (members.has(slot.member)) desc.append(iconImage("member",members.get(slot.member)));
      const load = button(t("불러오기","読込","Load"),()=>{
        if (!unit.slots.every(s=>members.has(s.member) && costumes.has(s.costume))) {
          notice.textContent=t("누락된 의상 또는 멤버","データ不足","Missing member or outfit"); return;
        }
        renderLineup(draft.map((s,j)=>unit.slots[j] || s));dialog.close();
      });
      line.append(desc,load,button(t("덮어쓰기","上書き","Replace"),()=>{
        if (confirm(unit.name+" · "+t("덮어쓸까요?","上書きしますか？","Replace?"))) {
          unit.slots=selectedLineup();save(list);
        }
      }),button(t("복사","コピー","Copy"),()=>save([...list,{...unit,name:unit.name+" (2)"}])),
      button(t("삭제","削除","Delete"),()=>{
        if (confirm(unit.name+" · "+t("삭제할까요?","削除しますか？","Delete?"))) save(list.filter((_,j)=>i!==j));
      }));
      content.append(line);
    });
  }
  $("teams").onclick = teams;
  const rotate = make("div");
  rotate.id = "rotate-tip";
  $("lineup-panel").prepend(rotate);
  function labels() {
    rotate.textContent = t("휴대폰을 가로로 돌려 주세요. 회전 잠금도 확인해 주세요.","端末の回転ロックを解除し、横向きにしてください。","Unlock rotation and turn your phone sideways.");
    $("teams").textContent = t("편성 저장·불러오기","編成保存・読込","Saved units");
    $("batch-members").textContent = t("일괄 편성","一括編成","Group lineup");
    $("sets").textContent = t("의상 일괄 변경","衣装一括変更","Outfit sets");
    $("swap-tip").textContent = t("번호를 드래그하거나 두 번호를 탭해 멤버와 의상을 함께 교환하세요.  ★ 센터","番号をドラッグ、または2つタップして入れ替え。 ★ センター","Drag a number or tap two numbers to swap members with outfits.  ★ Center");
    $("wide").title = t("가로 전체화면","横画面","Landscape fullscreen");
    $("team-close").ariaLabel = t("닫기","閉じる","Close");
  }
  labels();
  $("language").addEventListener("change",labels);
  async function wide() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      await screen.orientation.lock("landscape");
    } catch { /* Mobile Safari may require manual rotation. */ }
  }
  const installed = () => navigator.standalone ||
    matchMedia("(display-mode: standalone), (display-mode: fullscreen)").matches;
  async function orientApp() {
    if (!installed() || document.hidden) return;
    try { await screen.orientation?.lock?.("landscape"); }
    catch { /* The OS may require manual rotation. */ }
  }
  window.addEventListener("pageshow", orientApp);
  document.addEventListener("visibilitychange", orientApp);
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) orientApp();
  });
  $("wide").onclick = () => document.fullscreenElement ? document.exitFullscreen() : wide();
  $("open-lineup").addEventListener("click",()=>{
    if (installed()) orientApp();
    else if (matchMedia("(pointer:coarse)").matches) wide();
  });
})();
