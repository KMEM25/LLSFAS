"use strict";

const $ = (id) => document.getElementById(id);
const audio = $("soundtrack");
const previewAudio = $("preview-audio");
const previewVolume = $("preview-volume");
const previewMute = $("preview-mute");
try {
  const saved = JSON.parse(localStorage.getItem("mv-preview-sound"));
  if (saved?.volume > 0 && saved.volume <= 1) previewVolume.value = saved.volume;
  previewAudio.muted = saved?.muted === true;
} catch {}
previewAudio.volume = Number(previewVolume.value);
function syncPreviewSound() {
  previewVolume.value = previewAudio.muted ? 0 : previewAudio.volume;
  previewVolume.setAttribute("aria-label", tr("미리듣기 음량"));
  previewMute.textContent = previewAudio.muted ? "🔇" : previewAudio.volume < .5 ? "🔉" : "🔊";
  previewMute.title = tr(previewAudio.muted ? "음소거 해제" : "음소거");
  previewMute.setAttribute("aria-label", tr("음소거"));
  previewMute.setAttribute("aria-pressed", String(previewAudio.muted));
  try {
    localStorage.setItem("mv-preview-sound", JSON.stringify({volume: previewAudio.volume, muted: previewAudio.muted}));
  } catch {}
}
previewVolume.addEventListener("input", () => {
  const level = Number(previewVolume.value);
  previewAudio.muted = level === 0;
  if (level > 0) previewAudio.volume = level;
  syncPreviewSound();
});
previewMute.addEventListener("click", () => {
  previewAudio.muted = !previewAudio.muted;
  syncPreviewSound();
});
syncPreviewSound();
const songKinds = { group: "그룹곡", unit: "유닛곡", solo: "솔로곡" };
const rinaId = 209;
const songFilters = { groups: new Set(), kinds: new Set(), singers: new Set(), titleOrder: false, reverse:false };
const clock = window.MVStudioPlaybackClock.create();
const storageKey = "sifas-mv-lineup-v2";
let catalog, members, costumes, song, previewSong, scene, project;
let previewPlayback, previewSuspended = false;
let memberGroupFilter = 0;
let draft = [];
let picker = null;
let loadedKey;
let songRequest;
let preparation;
let warmup;
let warmTarget;
let warmPercent = 0;
const warmedProjects = new Map();
const warmedSongs = new Set();
const warmedFiles = new Set();
let busy = false;
let playing = false;
let animation = 0;
let playhead = 0;
let orbit = false;
let cameraHelpShown = false;
let cameraHelpTimer;
let visibleSongs = [];
try { cameraHelpShown = localStorage.getItem("sifas-camera-help") === "shown"; } catch {}

function feedback(message, error = false) {
  const status = $($("watch").hidden ? "feedback" : "watch-status");
  status.textContent = tr(message);
  status.classList.toggle("error", error);
}

// Immutable, hash-addressed bundles use the browser disk cache. Only a
// small working set of decoded images and one project stay in JS memory.
const bundleIndex = "76c7504e6de1ec210f6336f968913a89.bin";
let packs, lastSongPack;
const pendingPacks = new Map(), imagePacks = new Map();
function unpack(file) {
  if (!pendingPacks.has(file)) {
    const task = fetch(dataUrl("/api/packs/" + file), {cache:"force-cache"})
      .then(response => {
        if (response.status !== 200 || !response.body) throw Error("Bundle unavailable");
        return new Response(response.body.pipeThrough(new DecompressionStream("gzip"))).json();
      }).finally(() => pendingPacks.delete(file));
    pendingPacks.set(file,task);
  }
  return pendingPacks.get(file);
}
async function packedData(path, signal) {
  if (!staticLibrary || !window.DecompressionStream) return;
  if (path === "/api/catalog") {
    const bundle = await unpack(bundleIndex);
    packs = bundle.idx;
    return JSON.parse(JSON.stringify(bundle.catalog),resolveAsset);
  }
  const match = path.match(/^[/]api[/](song|project)[/](\d+)(?:[.]json)?$/);
  if (!match || !packs?.songs[match[2]]) return;
  const file = packs.songs[match[2]];
  const pack = lastSongPack?.file === file ? lastSongPack : await unpack(file);
  if (signal?.aborted) throw signal.reason;
  pack.file = file;
  lastSongPack = pack;
  return JSON.parse(match[1] === "song" ? JSON.stringify(pack.info) : pack.project, resolveAsset);
}
const fesSongs = new Map(fesCatalog.songs.map(v=>[v.id,v]));
// A library entry points at the latest performance. Each size keeps its own
// playback, warm-up and storage identity, including any costume changes.
const versionsBySong = new Map();
const versionDrafts = new Map();
function registerVersions(main, others) {
  const options = [main,...others].sort((a,b)=>a.slots-b.slots);
  for (const entry of options) versionsBySong.set(entry.id,options);
}
function mergePerformances() {
  for (const main of fesCatalog.songs) {
    const options = fesCatalog.versions.filter(v=>v.key.startsWith(main.key+"-")).map(v=>{
      const slots=v.default.length;
      const date=v.date.slice(4,12).replace(/(....)(..)(..)/,"$1.$2.$3");
      const item={...main, changes:undefined,...v, slots, center:Array(slots).fill(false),
        artist:main.artist.split(" · ")[0]+" · "+date,
        singers:v.default.map(s=>s.member),
        songCostumes:Object.fromEntries(v.default.map(s=>[s.member,s.costume]))};
      fesSongs.set(item.id,item);
      return item;
    });
    if(options.length) registerVersions(main,options);
  }
  const native=new Map(catalog.songs.map(s=>[s.id,s]));
  const hidden=new Set();
  // 9999 only has the lowest stage of the regular nine-member 10001.
  if(native.has(10001)) hidden.add(9999);
  for(const [latest,older] of [[12096,12060],[12034,12001]]) {
    if(!native.has(latest)||!native.has(older))continue;
    registerVersions(native.get(latest),[native.get(older)]);
    hidden.add(older);
  }
  catalog.songs=catalog.songs.filter(s=>!hidden.has(s.id)).concat(fesCatalog.songs);
}
function libraryTitle(item) {
  const options=versionsBySong.get(item.id);
  return localTitle(options?.[0]||item);
}
function castLabel(item) {
  const options=versionsBySong.get(item.id);
  return item.slots && tr("멤버 {n}인",{n:options?options.map(v=>v.slots).join(" / "):item.slots});
}
// A cover owns its library identity and saved unit. Only stage and dance
// data are shared with the original, so the SIFAS renderer still handles it.
const localCovers = new Map();
function addLocalCovers() {
  for (const track of window.localCovers || []) {
    const base = catalog.songs.find(s => s.id === track.sourceId) || versionsBySong.get(track.sourceId)?.find(s=>s.id===track.sourceId);
    if (!base || (track.slots ?? base.slots) !== track.singers.length || catalog.songs.some(s => s.id === track.id)) continue;
    const lineup = track.singers.map(member => ({member,costume:members.get(member)?.costumes[0]?.id}));
    if (!lineup.every(slot => costumes.has(slot.costume))) continue;
    const item = {...base,...track,default:lineup,
      url:dataUrl(coverMedia[track.url]),preview:dataUrl(coverMedia[track.preview]),
      cover:dataUrl(coverMedia[track.cover]),
      songCostumes:Object.fromEntries(lineup.map(s => [s.member,s.costume]))};
    localCovers.set(item.id,item);
    catalog.songs.push(item);
  }
}
function renderCastSize() {
  const box=$("cast-size"), options=versionsBySong.get(song.id);
  box.hidden=!options;
  box.replaceChildren();
  if(!options)return;
  const label=document.createElement("strong");
  label.textContent=({ko:"편성 인원",ja:"編成人数",en:"Performers"})[language];
  box.setAttribute("aria-label",label.textContent);
  box.append(label);
  for(const entry of options) {
    const button=document.createElement("button");
    button.type="button";
    button.dataset.count=entry.slots;
    button.textContent=entry.slots+({ko:"인",ja:"人",en:""})[language];
    button.setAttribute("aria-pressed",String(entry.id===song.id));
    button.onclick=()=>switchPerformance(entry);
    box.append(button);
  }
}
async function switchPerformance(entry) {
  if(busy||entry.id===song.id)return;
  const box=$("cast-size");
  box.setAttribute("aria-busy","true");
  const panel=$("lineup-panel");
  panel.inert=true;
  const request=new AbortController();
  songRequest=request;
  try {
    const next=await api("/api/song/"+entry.id,{signal:request.signal});
    if(request.signal.aborted||panel.hidden)return;
    versionDrafts.set(song.id,selectedLineup());
    clearPlayback();
    song=next;
    updateSongHeading();
    setCover($("song-cover"),song.id);
    $("feedback").textContent="";
    renderLineup(versionDrafts.get(song.id)||storedLineup());
  } catch(error) {
    if(!request.signal.aborted)feedback(error.message,true);
  } finally {
    panel.inert=false;
    box.removeAttribute("aria-busy");
    if(songRequest===request)songRequest=undefined;
    if(!panel.hidden)box.querySelector('[aria-pressed="true"]')?.focus({preventScroll:true});
  }
}
function fesRoot(item) {return dataUrl("/api/fes/"+(item.key==="882"?"v1":"v2"));}
function fesAudio(item) {return fesRoot(item)+"/"+(item.key==="882"?"song":item.key)+".m4a";}
async function api(path, options) {
  const outfit = /^\/api\/actor\/(\d+)\.json$/.exec(path);
  if (outfit) {
    const c = costumes?.get(Number(outfit[1]));
    if (c?.archived) return {
      memberId:c.member, costumeId:c.id,
      hasu:{glb:dataUrl(`/api/hasu/model/${c.id}.glb`),
        avatar:dataUrl(`/api/hasu/avatar/${c.id}.json`),
        face:dataUrl(`/api/hasu/face/${c.id}.json`)}
    };
  }
  if(path.startsWith("/api/song/")){
    const id=Number(path.slice(10));
    const cover=localCovers.get(id);
    if(cover)return {...await api("/api/song/"+cover.sourceId,options),...cover,previousDefault:cover.previousSingers?.map(member=>({member,costume:members.get(member)?.costumes[0]?.id}))};
    const item=fesSongs.get(id);
    if(item)return item;
  }
  try {
    const value = await packedData(path,options?.signal);
    if (value) return value;
  } catch (e) {
    if (options?.signal?.aborted) throw e;
    // Keep the original individual endpoints usable on older browsers.
  }
  const response = await fetch(dataUrl(path), options);
  if (!response.ok && staticLibrary) throw new Error(tr("스쿠스타 데이터를 불러오지 못했습니다.") + " HTTP " + response.status);
  const result = JSON.parse(await response.text(), resolveAsset);
  if (!response.ok) throw new Error((language === "ko" && result.error) || tr("요청을 처리하지 못했습니다."));
  return result;
}

async function staticPerformance(songId, lineup, signal, priority, onProgress) {
  const cover=localCovers.get(songId);
  if(cover)songId=cover.sourceId;
  const options = {signal, priority};
  onProgress({type: "checking"});
  // The tutorial entry shares the full nine-member song and stage with 10001.
  if (songId === 9999) songId = 10001;
  const [info, project] = await Promise.all([
    api("/api/song/" + songId, options),
    api("/api/project/" + songId + ".json", options),
  ]);
  if(cover?.small) window.arrangeSmall(project,cover,info); else if(cover?.six) await window.arrangeLive103(project,info,options); else if(cover?.id===810003 || cover?.id===810011) window.arrangeLive104(project,cover);
  const steps = lineup.map((slot, index) => ({id: "member", index: index + 1, of: lineup.length, w: 1}));
  onProgress({type: "plan", steps});
  // The editor still owns the small lineup. Only runtime actors expand.
  const repeatedModels = project.coverLineup ? new Map() : null;
  async function assignSlot(slot, index) {
    const actor = project.performers.find(item => item.position === info.positions[index]);
    if (!actor) throw new Error(tr("편성을 불러오지 못했습니다."));
    const umbrellaColor = umbrellaPalette[slot.member] || members.get(slot.member)?.color;
    actor.umbrellaColor = umbrellaColor;
    if (actor.memberId === slot.member && actor.costumeId === slot.costume && slot.board !== false) return;
    const member = members.get(slot.member);
    const costume = costumes.get(slot.costume);
    if (costume.member !== member.id) throw new Error(tr("편성을 불러오지 못했습니다."));
    const base = costume;
    const key = base.id + (slot.board === false && base.boardOff ? "-off" : "");
    const url = "/api/actor/" + key + ".json";
    if (repeatedModels && !repeatedModels.has(key)) repeatedModels.set(key, api(url, options));
    // Each path has its own motion binding, even when the costume is shared.
    const model = repeatedModels ? structuredClone(await repeatedModels.get(key)) : await api(url, options);
    if (model.memberId !== slot.member) throw new Error(tr("편성을 불러오지 못했습니다."));
    if (model.hasu) {
      model.hasu.danceSource = {member: actor.memberId, costume: actor.costumeId};
    } else {
      actor.dance = {glb: actor.glb, clips: actor.rig.clips.filter(c => c.sourceRole !== "facial")};
      model.rig.clips = model.rig.clips.filter(c => c.sourceRole === "facial").concat(actor.dance.clips);
    }
    Object.assign(actor, model);
    if (/^#[0-9a-f]{6}$/i.test(member.color)) {
      actor.themeColor = member.color.slice(1).match(/../g).map(hex => parseInt(hex, 16) / 255);
      actor.themeColor.push(1);
    }
  }
  await Promise.all(lineup.map(async (slot, index) => {
    if (project.coverLineup) {
      await Promise.all(project.coverLineup.map((owner, path) =>
        owner === index ? assignSlot(slot, path) : undefined));
    } else await assignSlot(slot, index);
    onProgress({type: "progress", step: "member", index: index + 1, state: "done"});
  }));
  if(cover)return {...project,name:cover.title,soundtrack:{...project.soundtrack,url:cover.url,offset:0}};
  return project;
}

async function readPerformance(songId, lineup, signal, onProgress, priority = "auto") {
  if (staticLibrary) return staticPerformance(songId, lineup, signal, priority, onProgress);
  const response = await fetch(dataUrl("/api/performance"), {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/x-ndjson" },
    body: JSON.stringify({ song: songId, lineup }), signal, priority,
  });
  if (!response.ok || !response.headers.get("Content-Type")?.includes("application/x-ndjson")) {
    const result = JSON.parse(await response.text(), resolveAsset);
    if (!response.ok) throw new Error((language === "ko" && result.error) || tr("편성을 불러오지 못했습니다."));
    return result;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) throw new Error(tr("MV 준비 중 서버 연결이 끊겼습니다."));
      buffer += decoder.decode(value, { stream: true });
      let newline;
      while ((newline = buffer.indexOf("\n")) !== -1) {
        const event = JSON.parse(buffer.slice(0, newline), resolveAsset);
        buffer = buffer.slice(newline + 1);
        if (event.type === "ready") return event.project;
        if (event.type === "error") throw new Error(language === "ko" ? event.error : tr("3D 무대를 불러오지 못했습니다."));
        onProgress(event);
      }
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}

function cancelWarmup() {
  if (!warmup) return;
  clearTimeout(warmup.timer);
  warmup.controller.abort();
  warmup = undefined;
}

function setWarmProgress(item, percent) {
  warmTarget = item;
  warmPercent = percent;
  const badge = $("background-progress");
  badge.hidden = !item;
  badge.textContent = item ? tr("백그라운드 {n}%", {n: percent}) : "";
  badge.title = item ? localTitle(item) : "";
}

function warmCandidates(item, skipCurrent = false) {
  if (!item) return [];
  const index = Math.max(0, visibleSongs.findIndex(({id}) => id === item.id));
  const next = visibleSongs.slice(index + 1).concat(visibleSongs.slice(0, index));
  return (skipCurrent ? next : [item, ...next]).slice(0, skipCurrent ? 3 : 4);
}

function scheduleWarmup(item, skipCurrent = false) {
  cancelWarmup();
  if (staticLibrary || !item || navigator.connection?.saveData) {
    setWarmProgress(null, 0);
    return;
  }
  const queue = warmCandidates(item, skipCurrent).filter(({id}) => !fesSongs.has(id) && !warmedSongs.has(id));
  if (!queue.length) {
    setWarmProgress(item, 100);
    return;
  }
  warmNext(queue);
}

function warmNext(queue) {
  const [item, ...rest] = queue;
  if (!item) return;
  const controller = new AbortController();
  const pending = { id: item.id, controller, events: [] };
  setWarmProgress(item, 0);
  pending.timer = setTimeout(() => {
    pending.promise = (async () => {
      const info = await api("/api/song/" + item.id, { signal: controller.signal, priority: "low" });
      const lineup = storedLineup(info);
      pending.key = lineupKey(item.id, lineup);
      const next = await readPerformance(item.id, lineup, controller.signal, (event) => {
        if (pending.report) pending.report(event);
        else if (event.type !== "heartbeat") pending.events.push(event);
      }, "low");
      if (controller.signal.aborted) return undefined;
      warmedProjects.set(pending.key, next);
      while (warmedProjects.size > 4) warmedProjects.delete(warmedProjects.keys().next().value);
      return next;
    })().catch(() => undefined);
    pending.promise.then(async (next) => {
      if (next && !pending.report && !controller.signal.aborted) {
        const complete = await warmMedia(next, controller.signal, (percent) => {
          if (warmup === pending) setWarmProgress(item, percent);
        });
        if (complete) warmedSongs.add(item.id);
      }
      if (warmup !== pending || pending.report) return;
      warmup = undefined;
      if (rest.length) warmNext(rest);
      else if (!warmedSongs.has(item.id)) setWarmProgress(null, 0);
    });
  }, 700);
  warmup = pending;
}

async function warmMedia(next, signal, update) {
  const media = new Set(JSON.stringify(next).match(/\/api\/(?:mv-studio\/media\/[a-f0-9]{16,64}\.[a-z0-9]+|hasu\/(?:model|avatar|face)\/\d{10}\.(?:glb|json))/g));
  const urls = [...media].map(dataUrl).filter((url) => !warmedFiles.has(url));
  const options = {signal, priority: "low"};
  let total = 0;
  let loaded = 0;
  try {
    for (let index = 0; index < urls.length; index += 4) {
      const sizes = await Promise.all(urls.slice(index, index + 4).map(async (url) => {
        const response = await fetch(url, {...options, method: "HEAD"});
        if (!response.ok) throw new Error("Media unavailable");
        return Number(response.headers.get("Content-Length")) || 0;
      }));
      total += sizes.reduce((sum, size) => sum + size, 0);
    }
    for (const url of urls) {
      const response = await fetch(url, options);
      if (!response.ok) return false;
      await response.body?.pipeTo(new WritableStream({write(chunk) {
        loaded += chunk.byteLength;
        if (total) update(Math.min(99, Math.floor(100 * loaded / total)));
      }}), {signal});
      warmedFiles.add(url);
    }
    update(100);
    return true;
  } catch {
    return false;
  }
}

function lineupKey(id, lineup) {
  return JSON.stringify([id, lineup]);
}

async function loadPerformance(id, lineup, signal, report) {
  if (fesSongs.has(id)) {
    const item=fesSongs.get(id);
    const performers=await Promise.all(lineup.map(async slot=>{
      if(members.get(slot.member).group===4)return slot;
      const suffix=slot.board===false && costumes.get(slot.costume).boardOff ? "-off" : "";
      const model=await api("/api/actor/"+slot.costume+suffix+".json",{signal});
      if(model.memberId!==slot.member)throw Error("Invalid member");
      return {...slot,glb:model.glb,physics:model.rig.physics,controls:model.rig.expressionCatalog?.controls};
    }));
    // Signed source time at viewer zero. Preserve the recorded endpoint.
    const offset=item.introOffset || 0;
    return {item,performers,duration:item.duration-offset,soundtrack:{url:fesAudio(item),offset}};
  }
  const key = lineupKey(id, lineup);
  if (warmedProjects.has(key)) return warmedProjects.get(key);
  const pending = warmup;
  if (pending?.key === key) {
    const cancel = () => pending.controller.abort();
    signal.addEventListener("abort", cancel, { once: true });
    try {
      for (const event of pending.events) report(event);
      pending.events.length = 0;
      pending.report = report;
      const next = await pending.promise;
      if (next) return next;
    } finally {
      signal.removeEventListener("abort", cancel);
      pending.report = undefined;
    }
  }
  cancelWarmup();
  signal.throwIfAborted();
  return readPerformance(id, lineup, signal, report);
}

let soundtrackBlob;
async function loadAudio(url, signal) {
  // The immutable media URL includes its content hash. A complete response can
  // satisfy later plays locally, unlike repeated media-element Range probes.
  if (staticLibrary && url.startsWith(dataOrigin + "/api/mv-studio/media/") &&
      /[/][a-f0-9]{32}[.](wav|ogg|mp3|m4a)$/.test(url)) {
    const download = new AbortController();
    const abort = () => download.abort();
    const timeout = setTimeout(abort, 30000);
    signal.addEventListener("abort", abort, {once:true});
    try {
      if (signal.aborted) throw signal.reason;
      const response = await fetch(url, {signal:download.signal, cache:"force-cache"});
      if (response.status === 200) {
        const blob = await response.blob();
        if (signal.aborted) throw signal.reason;
        if (blob.size) url = soundtrackBlob = URL.createObjectURL(blob);
      }
    } catch (error) {
      if (signal.aborted) throw error;
      // Fall back to native streaming if the complete download stalls.
    } finally {
      clearTimeout(timeout);
      signal.removeEventListener("abort", abort);
    }
  }
  return new Promise((resolve, reject) => {
    const finish = (error) => {
      clearTimeout(timeout);
      audio.removeEventListener("canplay", ready);
      audio.removeEventListener("error", failed);
      signal.removeEventListener("abort", aborted);
      if (error) reject(error);
      else resolve();
    };
    const ready = () => finish();
    const failed = () => finish(new Error(tr("브라우저에서 음원을 불러오지 못했습니다.")));
    const aborted = () => finish(signal.reason);
    const timeout = setTimeout(failed, 30000);
    audio.addEventListener("canplay", ready, { once: true });
    audio.addEventListener("error", failed, { once: true });
    signal.addEventListener("abort", aborted, { once: true });
    audio.src = url;
    if (signal.aborted) aborted();
    else if (audio.readyState >= audio.HAVE_FUTURE_DATA) ready();
  });
}

function loadingProgress() {
  const started = performance.now();
  let percent = 0, base = false, steps = [];
  let currentScope;
  const status = $("stage-status");
  const labels = {
    resolve: "곡 데이터 확인 중", timeline: "안무와 카메라 준비 중", stage: "무대 준비 중",
    effect: "무대 효과 준비 중", props: "무대 소품 준비 중", audio: "음원 준비 중", finish: "MV 구성 확인 중",
  };
  const meter = $("mv-progress");
  const number = $("progress-percent");
  function elapsed() {
    const text = tr("{time} 경과", {time: formatTime((performance.now() - started) / 1000)});
    if ($("loading-elapsed").textContent !== text) $("loading-elapsed").textContent = text;
  }
  function update(value, label) {
    percent = Math.max(percent, Math.min(100, Math.floor(value)));
    meter.value = percent;
    number.textContent = percent + "%";
    if (status.textContent !== tr(label)) status.textContent = tr(label);
  }
  function phaseFraction(event) {
    const fraction = event.total > 0 ? Math.min(1, (event.done || 0) / event.total) : 0;
    const phases = {
      bundle: [.08, .16], tracks: [.25, .24], effects: [.52, .45],
      motion: [.08, .18], textures: [.28, .28], animation: [.58, .39],
    };
    const [from, span] = phases[event.phase] || [.12, .78];
    return from + span * fraction;
  }
  function eventReceived(event) {
    if (event.type === "heartbeat") return;
    if (event.type === "waiting") { update(0, "준비 순서를 기다리는 중"); return; }
    if (event.type === "retry") { update(percent, "같은 곡의 다른 무대를 확인하는 중"); return; }
    const forBase = event.scope === "base";
    base ||= forBase;
    const start = forBase ? 4 : base ? 36 : 4;
    const end = forBase ? 35 : 86;
    if (event.type === "checking") {
      update(start, forBase ? "공통 무대와 음원 캐시 확인 중" : "저장된 편성 확인 중");
      return;
    }
    if (event.type === "cached") {
      update(end, forBase ? "저장된 무대와 음원을 찾았어요" : "저장된 편성을 찾았어요");
      return;
    }
    if (event.type === "plan") {
      currentScope = event.scope;
      steps = event.steps.map((step) => ({ ...step, fraction: 0 }));
      return;
    }
    if (event.type !== "progress" || currentScope !== event.scope) return;
    const step = steps.find((value) => value.id === event.step && value.index === event.index);
    if (!step) return;
    if (["done", "cached", "skipped", "failed"].includes(event.state)) step.fraction = 1;
    else if (event.phase) step.fraction = Math.max(step.fraction, phaseFraction(event));
    const total = steps.reduce((sum, value) => sum + value.w, 0);
    const complete = steps.reduce((sum, value) => sum + value.w * value.fraction, 0);
    const label = step.id === "member"
      ? tr("멤버·의상 준비 중 · {index}/{total}", {index: step.index, total: step.of})
      : labels[step.id] || "MV 준비 중";
    update(start + (end - start) * (total ? complete / total : 0), label);
  }
  update(0, "연결 중");
  elapsed();
  const timer = setInterval(elapsed, 250);
  return { update, eventReceived, stop: () => clearInterval(timer) };
}

// Native lazy loading can eagerly request dozens of offscreen jackets per jump.
function nearbyImages(root, margin) {
  if (!window.IntersectionObserver) return null;
  return new IntersectionObserver((entries, observer) => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting || !target.isConnected || !target.dataset.pendingSrc) continue;
      showImage(target,target.dataset.pendingSrc);
      delete target.dataset.pendingSrc;
      observer.unobserve(target);
    }
  }, {root, rootMargin:margin});
}
const jackets = nearbyImages($("songs").parentElement, "95px 0px");
const pickerIcons = nearbyImages($("picker-items"), "100px 0px");
const artwork = new WeakMap();
// These four cropped originals also occur in older icon bundles.
const fullBodyIcons = new Set([6011102108,6011102205,6018102201,6024105101]);
// Link! Like! member palette. SIFAS uses the member catalog's game colors.
const umbrellaPalette = {
  101021:"#68be8d",101022:"#ba2636",101023:"#e5a1c3",
  101031:"#f8b500",101032:"#5383c3",101033:"#e7609e",
  101041:"#a2d7dd",101042:"#fad764",101043:"#9d8de2",
  101051:"#1ebecd",101052:"#f08a5d",
  109007:"#009e60",109012:"#ff9300",109013:"#cfed7d"
};
const hasuFaces = new Map([
  [101021, "./faces/Kozue.webp"],
  [101022, "./faces/Tsuzuri.webp"],
  [101023, "./faces/Megumi.webp"],
  [101031, "./faces/Kaho.webp"],
  [101032, "./faces/Sayaka.webp"],
  [101033, "./faces/Rurino.webp"],
  [101041, "./faces/Ginko.webp"],
  [101042, "./faces/Kosuzu.webp"],
  [101043, "./faces/Hime.webp"],
  [101051, "./faces/Izumi.webp"],
  [101052, "./faces/Ceras.webp"],
  [109007, "./faces/Sachi.webp?v=2"],
  [109012, "./faces/Maika.webp"],
  [109013, "./faces/Aoi.webp"],
]);
async function showImage(image, src) {
  const token = artwork.get(image);
  const {kind,id} = token;
  if(kind==="costume" && fullBodyIcons.has(id)){
    image.src=dataUrl("/api/hasu/full/"+id+".webp");
    return;
  }
  const direct = kind === "member" ? hasuFaces.get(id) || packs?.members[id] :
    kind === "costume" ? lastSongPack?.defaults[id] : null;
  if (direct) { image.src = direct; return; }
  const file = packs?.[kind === "cover" ? "covers" : "costumes"]?.[id];
  if (!file || kind === "member") { image.src = src; return; }
  try {
    const images = imagePacks.get(file) || await unpack(file);
    imagePacks.delete(file);
    imagePacks.set(file,images);
    if (imagePacks.size > 10) imagePacks.delete(imagePacks.keys().next().value);
    if (artwork.get(image) === token) image.src = images[id] || src;
  } catch {
    if (artwork.get(image) === token) image.src = src;
  }
}
function imageSource(image, src, observer, kind, id) {
  artwork.set(image,{kind,id});
  if (!observer) { showImage(image,src); return; }
  image.dataset.pendingSrc = src;
  observer.observe(image);
}

function setCover(image, id, observer) {
  image.hidden = false;
  image.onerror = () => { image.hidden = true; };
  if (localCovers.has(id)) {
    artwork.delete(image);
    image.src=localCovers.get(id).cover;
    return;
  }
  if (fesSongs.has(id)) { image.referrerPolicy="no-referrer"; image.src=fesSongs.get(id).cover; return; }
  imageSource(image, dataUrl("/api/cover/" + id), observer,"cover",id);
}

function stopSongPreview() {
  previewPlayback = undefined;
  if (previewAudio.hasAttribute("src")) {
    previewAudio.pause();
    previewAudio.removeAttribute("src");
    previewAudio.load();
  }
  $("preview-status").textContent = "";
}

function playSongPreview(item) {
  if (previewSuspended) return;
  const resume = previewPlayback?.id === item.id;
  if (resume && !previewAudio.paused) return;
  const playback = { id: item.id };
  previewPlayback = playback;
  $("preview-status").textContent = tr("미리듣기 준비 중…");
  if (!resume) previewAudio.src = localCovers.get(item.id)?.preview || (fesSongs.has(item.id) ? fesAudio(item) : dataUrl("/api/preview/" + item.id + ".mp3"));
  previewAudio.play().then(() => {
    if (previewPlayback === playback) $("preview-status").textContent = tr("미리듣기 재생 중");
  }).catch((error) => {
    if (previewPlayback !== playback || previewSuspended) return;
    stopSongPreview();
    if (error.name !== "NotAllowedError") $("preview-status").textContent = tr("이 곡의 미리듣기를 불러오지 못했습니다.");
  });
}

function artistLabel(item) {
  if(item.artists?.[language])return item.artists[language];
  return item.kind === "solo" && item.singers?.length === 1 && members.has(item.singers[0])
    ? localName(members.get(item.singers[0])) : tr(item.artist);
}

const shelf = $("songs").parentElement;
let loopPad = 0, settleTimer;
const songIndex = i => (i % visibleSongs.length + visibleSongs.length) % visibleSongs.length;
function pitch() {
  return $("songs").firstElementChild.offsetHeight + 13;
}
function paintShelf(row) {
  const cards = $("songs").children;
  for (let i = Math.max(0, Math.floor(row)-6); i <= Math.min(cards.length-1, Math.ceil(row)+6); i++) {
    const distance = Math.abs(i-row);
    cards[i].style.transform = "translateX(" + Math.max(0, 15-distance*5) + "%) scale(" +
      (1 + .15*Math.max(0,1-distance)) + ")";
  }
}
function centerSong() {
  clearTimeout(settleTimer);
  if (!visibleSongs.length || !shelf.clientHeight) return;
  const row = loopPad + Math.max(0,visibleSongs.indexOf(previewSong));
  shelf.scrollTop = row*pitch();
  paintShelf(row);
}
new ResizeObserver(centerSong).observe(shelf);
shelf.addEventListener("scroll", () => {
  if (!loopPad || !shelf.clientHeight) return;
  const step = pitch();
  let row = shelf.scrollTop/step;
  if (row < 5 || row > loopPad*2 + visibleSongs.length - 6) {
    row = loopPad + songIndex(row-loopPad);
    shelf.scrollTop = Math.round(row*step);
  }
  paintShelf(row);
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    if (!shelf.clientHeight) return;
    const item = visibleSongs[songIndex(Math.round(row)-loopPad)];
    if (item !== previewSong) {
      preview(item);
      playSongPreview(item);
    } else centerSong();
  }, 140);
});

function preview(item) {
  if (item?.id !== previewSong?.id) {
    stopSongPreview();
    scheduleWarmup(item);
  }
  previewSong = item;
  $("song-preview").hidden = !item;
  if (!item) return;
  $("preview-title").textContent = libraryTitle(item);
  $("preview-artist").textContent = [artistLabel(item), tr(songKinds[item.kind]), castLabel(item)]
    .filter(Boolean).join(" · ");
  setCover($("preview-cover"), item.id);
  const stage = $("preview-stage");
  const stageId = stageIds[item.sourceId ?? item.id];
  stage.hidden = !stageId;
  stage.onerror = () => { stage.hidden = true; };
  if (!stage.hidden) stage.src = dataUrl("/api/stage/" + stageId + ".jpg");
  for (const card of $("songs").children) {
    card.setAttribute("aria-pressed", String(Number(card.dataset.song) === item.id));
  }
  centerSong();
}

function matchingSongs(filters) {
  const query = $("search").value.trim().toLocaleLowerCase();
  const { groups, kinds, singers } = filters;
  const songs = catalog.songs.filter((item) => (!groups.size || groups.has(item.group))
    && (!kinds.size || kinds.has(item.kind))
    && (!singers.size || item.singers.some((member) => singers.has(member)))
    && (versionsBySong.get(item.id)||[item]).some(v=>
      [...Object.values(v.titles || {}),v.title,v.artist,artistLabel(v)].join(" ").toLocaleLowerCase().includes(query)));
  return songs;
}
function renderSongs() {
  const songs=matchingSongs(songFilters);
  const {titleOrder,reverse,groups,kinds,singers}=songFilters;
  $("open-song-filters").classList.toggle("active-filter",!!(groups.size||kinds.size||singers.size||titleOrder||reverse));
  const sortTitles = new Intl.Collator(language, { sensitivity: "base", numeric: true });
  // The circular list wraps from Hasunosora to mu's. Keep covers in that gap.
  const groupRank = item => localCovers.has(item.id) ? 4.5 : item.group;
  songs.sort((a, b) => (titleOrder ? 0 : groupRank(a) - groupRank(b))
    || sortTitles.compare(localTitle(a), localTitle(b)) || a.id - b.id);
  if(reverse)songs.reverse();
  jackets?.disconnect();
  visibleSongs = songs;
  loopPad = songs.length > 1 ? 12 : 0;
  const cards = Array.from({length: songs.length + loopPad*2}, (_, row) => {
    const item = songs[songIndex(row-loopPad)];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "song-card";
    if (row >= loopPad && row < loopPad + songs.length) card.dataset.song = item.id;
    else {
      card.tabIndex = -1;
      card.setAttribute("aria-hidden", "true");
    }
    card.dataset.group = item.group;
    if (localCovers.has(item.id)) card.dataset.coverSong = "true";
    const cover = document.createElement("span");
    cover.className = "cover";
    cover.style.setProperty("--cover-accent", card.dataset.coverSong ? "var(--play-pink)" : ["", "#a67cce", "#527dc0", "#9e5879", "#790218"][item.group]);
    const image = new Image();
    image.alt = "";
    image.loading = "lazy";
    setCover(image, item.id, jackets);
    cover.append(image);
    const meta = document.createElement("span");
    meta.className = "song-meta";
    const title = document.createElement("strong");
    title.textContent = libraryTitle(item);
    const artist = document.createElement("span");
    artist.textContent = [artistLabel(item), castLabel(item)].filter(Boolean).join(" · ");
    meta.append(title, artist);
    card.append(cover, meta);
    card.addEventListener("click", () => {
      preview(item);
      playSongPreview(item);
    });
    return card;
  });
  $("songs").replaceChildren(...cards);
  const focused = songs.find((item) => item.id === (previewSong?.id ?? window.localStartSong));
  preview(focused || songs[0]);
  $("library-status").textContent = songs.length ? tr("{n}곡", {n: songs.length}) : tr("조건에 맞는 곡이 없어요.");
}

let currentStep="library";
history.replaceState({mvStep:"library"},"");
function showStep(step) {
  if(step!==currentStep && history.state?.mvStep!==step)history.pushState({mvStep:step},"");
  currentStep=step;
  if (step !== "library") stopSongPreview();
  if (step !== "watch") hideCameraHelp();
  $("preview-controls").hidden = step !== "library";
  $("library").hidden = step !== "library";
  $("song-view").hidden = step === "library";
  $("lineup-panel").hidden = step !== "lineup";
  $("watch").hidden = step !== "watch";
  $("back-lineup").hidden = step !== "watch";
  scene?.setVisible(step === "watch" && !document.hidden);
  syncControls();
}

function clearPlayback(keepScene = false) {
  cancelEnding();
  clearTimeout(lineupTimer);
  if (staticLibrary) setWarmProgress(null,0);
  if (preparation) keepScene = false;
  preparation?.abort();
  preparation = undefined;
  stop();
  setViewportFullscreen(false);
  if (!keepScene) {
    audio.removeAttribute("src");
    if (soundtrackBlob) URL.revokeObjectURL(soundtrackBlob);
    soundtrackBlob = undefined;
    audio.load();
    scene?.dispose();
    scene = undefined;
    project = undefined;
    loadedKey = undefined;
  }
  playhead = 0;
  busy = false;
  updateTime();
}

async function selectSong(item) {
  if (songRequest) songRequest.abort();
  const request = new AbortController();
  songRequest = request;
  $("open-lineup").disabled = true;
  let info;
  try {
    info = await api("/api/song/" + item.id, { signal: request.signal });
  } catch (error) {
    if (!request.signal.aborted) $("library-status").textContent = error.message || tr("편성을 불러오지 못했습니다.");
  } finally {
    if (songRequest === request) {
      songRequest = undefined;
      $("open-lineup").disabled = false;
    }
  }
  if (!info || request.signal.aborted || previewSong?.id !== item.id) return;
  clearPlayback();
  versionDrafts.clear();
  song = info;
  updateSongHeading();
  setCover($("song-cover"), item.id);
  $("feedback").textContent = "";
  renderLineup(storedLineup());
  showStep("lineup");
  queueLineup();
  $("title").focus();
}

function updateSongHeading() {
  if (!song) return;
  renderCastSize();
  $("title").textContent = localTitle(song);
  $("artist").textContent = `${artistLabel(song)} · ${tr("멤버 {n}인", {n: song.default.length})}`;
}

function iconImage(kind, item, observer) {
  const frame = document.createElement("span");
  frame.className = "icon-image";
  if (kind === "costume" && item.source === "hasu") frame.classList.add("hasu-outfit");
  const fallback = document.createElement("span");
  fallback.className = "icon-fallback";
  fallback.setAttribute("aria-hidden", "true");
  fallback.textContent = item.name.split(/\s+/).at(-1)?.slice(0, 2) || "♪";
  const image = new Image();
  image.alt = "";
  image.loading = "lazy";
  image.decoding = "async";
  image.onerror = () => {
    if (kind === "member" && hasuFaces.has(item.id) && !image.dataset.fallback) {
      image.dataset.fallback = "true";
      image.src = packs?.members[item.id] || dataUrl(item.icon || `/api/icon/member/${item.id}?v=2`);
      return;
    }
    if (kind === "costume" && item.member && !image.dataset.fallback) {
      image.dataset.fallback = "true";
      image.src = hasuFaces.get(item.member) || dataUrl(members.get(item.member)?.icon || `/api/icon/member/${item.member}?v=2`);
      return;
    }
    image.hidden = true;
  };
  imageSource(image, dataUrl(item.icon || `/api/icon/${kind}/${item.id}${kind === "member" ? "?v=2" : ""}`), observer,kind,item.id);
  frame.append(fallback, image);
  return frame;
}

function slotButton(kind, item, index) {
  const label = kind === "member" ? "멤버" : "의상";
  const button = document.createElement("button");
  button.type = "button";
  button.className = "slot-icon";
  button.id = `${kind}-${index + 1}`;
  button.setAttribute("aria-label", `슬롯 ${index + 1} ${label} 선택 · ${localName(item)}`);
  button.setAttribute("aria-haspopup", "dialog");
  const name = document.createElement("span");
  name.className = "slot-name";
  name.textContent = localName(item);
  button.append(iconImage(kind, item), name);
  if (kind === "member") window.dragMember(button,index);
  button.addEventListener("click", () => openPicker(index, kind));
  return button;
}

function slotControls(slot, index) {
  const section = document.createElement("section");
  section.className = "slot";
  section.classList.toggle("center-slot", Boolean(song.center[index]));
  const title = document.createElement("h3");
  title.textContent = tr("슬롯 {n}", {n: index + 1}) + (song.center[index] ? " · " + tr("센터") : "");
  const member = members.get(slot.member);
  const costume = costumes.get(slot.costume);
  section.style.setProperty("--member", member.color);
  section.append(window.formationHandle(index, title), slotButton("member", member, index),
                 slotButton("costume", costume, index));
  if (member.id === rinaId) {
    const board = document.createElement("button");
    board.type = "button";
    board.className = "board-toggle";
    board.id = `rina-board-${index + 1}`;
    board.setAttribute("role", "switch");
    board.setAttribute("aria-label", tr("리나 보드"));
    board.disabled = !canRemoveRinaBoard(costume);
    const update = () => {
      const on = slot.board !== false;
      board.textContent = tr(on ? "보드 ON" : "보드 OFF");
      board.setAttribute("aria-checked", String(on));
    };
    board.addEventListener("click", () => {
      if (slot.board === false) delete slot.board;
      else slot.board = false;
      update();
      queueLineup();
    });
    update();
    section.append(board);
  }
  return section;
}

function canRemoveRinaBoard(costume) {
  return costume?.member === rinaId ? costume.boardOff === true : !costume?.source;
}

function renderLineup(lineup) {
  window.clearSwap?.();
  draft = lineup.map(slot => {
    const copy = {...slot};
    if (costumes.get(copy.costume)?.member !== copy.member) {
      const preferred = song.default.find(s => s.member === copy.member)?.costume;
      copy.costume = [song.songCostumes?.[copy.member], preferred, members.get(copy.member).costumes[0].id]
        .find(id => costumes.get(id)?.member === copy.member);
      if (!canRemoveRinaBoard(costumes.get(copy.costume))) delete copy.board;
    }
    return copy;
  });
  $("slots").replaceChildren(...draft.map(slotControls));
  queueLineup();
  syncControls();
}

function selectedLineup() {
  return draft.map((slot) => ({ ...slot }));
}

function checkOption(label, checked, change) {
  const row = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = checked;
  input.addEventListener("change", () => change(input.checked));
  row.append(input, document.createTextNode(label));
  return row;
}

function filterLegend(label) {
  const legend = document.createElement("legend");
  legend.textContent = label;
  return legend;
}

function setChecked(set, value, checked) {
  if (checked) set.add(value);
  else set.delete(value);
}

function renderMemberChecks(container, roster, selection, label, onChange) {
  const heading = document.createElement("h3");
  heading.textContent = tr(label);
  container.replaceChildren(heading);
  for (const [key, groupLabel] of Object.entries(groupLabels)) {
    const group = roster.filter((item) => item.group === Number(key));
    if (!group.length) continue;
    const field = document.createElement("fieldset");
    const controls = document.createElement("div");
    controls.className = "filter-checks";
    const all = checkOption(tr("전체 멤버"), false, (checked) => {
      for (const member of group) setChecked(selection, member.id, checked);
      for (const checkbox of controls.querySelectorAll("input")) checkbox.checked = checked;
      refreshAll();
      onChange();
    });
    const input = all.firstChild;
    function refreshAll() {
      const count = group.filter((member) => selection.has(member.id)).length;
      input.checked = count === group.length;
      input.indeterminate = count > 0 && count < group.length;
    }
    for (const member of group) {
      const tile=checkOption(localName(member), selection.has(member.id), (checked) => {
        setChecked(selection, member.id, checked);
        refreshAll();
        onChange();
      });
      tile.insertBefore(iconImage("member",member),tile.lastChild);
      tile.style.setProperty("--member",member.color);
      controls.append(tile);
    }
    refreshAll();
    field.append(filterLegend(tr(groupLabel)), all, controls);
    container.append(field);
  }
}

let pendingFilters;
function updateFilterCount() {
  $("filter-count").textContent=tr("{n}곡",{n:matchingSongs(pendingFilters).length});
}
function showFilterPage(members) {
  $("filter-overview").hidden=members;
  $("song-filter-members").hidden=!members;
  [...$("filter-pages").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===Number(members))));
  $("filter-overview").parentElement.scrollTop=0;
}
function renderSongFilters() {
  const draft=pendingFilters;
  const pages=$("filter-pages");
  pages.replaceChildren();
  for(const label of [({ko:"정렬 · 필터",ja:"並び替え・絞り込み",en:"Sort & filter"})[language],tr("가창 멤버")]){
    const b=document.createElement("button");
    b.type="button";b.textContent=label;
    b.onclick=()=>showFilterPage(b!==pages.firstChild);
    pages.append(b);
  }
  const fields = [
    ["song-filter-groups", "그룹", Object.entries(groupLabels).map(([key,value])=>[Number(key),value])
      .filter(([key])=>catalog.songs.some(item=>item.group===key)),draft.groups],
    ["song-filter-kinds", "곡 유형", Object.entries(songKinds),draft.kinds],
  ];
  for (const [id,label,choices,selected] of fields) {
    const field=$(id);
    field.replaceChildren(filterLegend(tr(label)));
    const all=checkOption(tr("전체"),!selected.size,()=>{
      selected.clear();
      field.querySelectorAll("input").forEach((input,i)=>input.checked=i===0);
      updateFilterCount();
    });
    field.append(all);
    for(const [key,name] of choices){
      field.append(checkOption(tr(name),selected.has(key),checked=>{
        setChecked(selected,key,checked);
        all.firstChild.checked=!selected.size;
        updateFilterCount();
      }));
    }
  }
  function oneOf(id,title,prop,labels){
    $(id).replaceChildren(filterLegend(title),...labels.map((label,i)=>{
      const control=checkOption(label,draft[prop]===Boolean(i),()=>{
        draft[prop]=Boolean(i);
      });
      control.firstChild.type="radio";
      control.firstChild.name=prop;
      return control;
    }));
  }
  oneOf("song-filter-sort",tr("정렬"),"titleOrder",[tr("그룹순"),tr("이름순")]);
  const [order,up,down]=({ko:["정렬 방향","오름차순","내림차순"],ja:["表示順","昇順","降順"],en:["Order","Ascending","Descending"]})[language];
  oneOf("song-filter-direction",order,"reverse",["↑ "+up,"↓ "+down]);
  renderMemberChecks($("song-filter-members"),catalog.members,draft.singers,"가창 멤버",updateFilterCount);
  updateFilterCount();
}

function sortOutfits(items, displayName) {
  const collator = new Intl.Collator(language, { numeric: true, sensitivity: "accent" });
  items.sort((a, b) => collator.compare(displayName(a), displayName(b)));
}

function pickerItems() {
  if (!picker) return;
  const { index, kind } = picker;
  const slot = picker.preview || draft[index];
  const forMember = kind === "member";
  const current = members.get(slot.member);
  const query = $("picker-search").value.trim().toLocaleLowerCase();
  const choices = forMember ? catalog.members : current.costumes;
  const filtered = choices.filter((item) => (!forMember || !memberGroupFilter || item.group === memberGroupFilter)
    && [item.name, localName(item)].join(" ").toLocaleLowerCase().includes(query));
  if (!forMember) sortOutfits(filtered, localName);
  pickerIcons?.disconnect();
  $("picker-items").replaceChildren(...filtered.map((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "picker-item";
    button.dataset.id = item.id;
    button.setAttribute("aria-pressed", String(item.id === slot[kind]));
    button.style.setProperty("--member", forMember ? item.color : current.color);
    const label = document.createElement("span");
    label.textContent = localName(item);
    button.append(iconImage(kind, item, pickerIcons), label);
    button.addEventListener("click", () => {
      if (picker.choose) return picker.choose(item);
      if (forMember && item.id !== slot.member) {
        const preferred = song.default.find((original) => original.member === item.id);
        const suggested = song.songCostumes?.[item.id] ?? preferred?.costume;
        draft[index] = { member: item.id,
          costume: costumes.get(suggested)?.member === item.id ? suggested : item.costumes[0].id };
      } else if (!forMember) {
        draft[index].costume = item.id;
        if (slot.member === rinaId && !canRemoveRinaBoard(item)) delete slot.board;
      }
      $("slots").children[index].replaceWith(slotControls(draft[index], index));
      $("picker").close();
      queueLineup();
    });
    return button;
  }));
  $("picker-status").hidden = filtered.length > 0;
  $("picker-status").textContent = tr("조건에 맞는 항목이 없어요.");
  $("picker-items").scrollTop = 0;
}

function pickerFilters() {
  if (!picker) return;
  const {index, kind} = picker;
  const forMember = kind === "member";
  const member = members.get((picker.preview || draft[index]).member);
  $("picker-slot").textContent = picker.preview ? tr("의상") : tr("슬롯 {n}", {n: index + 1}) + (song.center[index] ? " · " + tr("센터") : "");
  $("picker-title").textContent = forMember ? tr("멤버 선택") : tr("{name}의 의상", {name: localName(member)});
  $("picker-search").placeholder = tr(forMember ? "멤버 검색" : "의상 검색");
  $("picker-groups").hidden = !forMember;
  $("costume-controls").hidden = true;
  if (forMember) {
    const groups = [[0, "전체"], ...Object.entries(groupLabels).map(([key, label]) => [Number(key), label])
      .filter(([key]) => catalog.members.some((item) => item.group === key))];
    $("picker-groups").replaceChildren(...groups.map(([group, label]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = tr(label);
      button.dataset.group = group;
      button.setAttribute("aria-pressed", String(group === memberGroupFilter));
      button.addEventListener("click", () => {
        memberGroupFilter = group;
        for (const filter of $("picker-groups").children) {
          filter.setAttribute("aria-pressed", String(filter === button));
        }
        pickerItems();
      });
      return button;
    }));
  }
  pickerItems();
}

function openPicker(index, kind) {
  picker = {index, kind};
  $("picker-search").value = "";
  pickerFilters();
  $("picker").showModal();
  $("picker-close").focus();
}

function storedLineup(info = song) {
  try {
    const saved = JSON.parse(localStorage.getItem(`${storageKey}:${info.id}`)
      || (info.id === 12086 ? localStorage.getItem("sifas-mv-lineup-v1") : null));
    if (Array.isArray(saved) && saved.length === info.default.length
        && saved.every(({ member, costume }) => members.has(member) && costumes.has(costume)
          && (costumes.get(costume).member === member || (!members.get(member).source && !costumes.get(costume).source)))
        && !saved.every(({ member, costume, board }, index) =>
          board !== false && member === info.previousDefault?.[index]?.member && costume === info.previousDefault?.[index]?.costume)) {
      return saved.map(({member, costume, board}) => ({
        member, costume, ...(member === rinaId && board === false && canRemoveRinaBoard(costumes.get(costume)) ? {board} : {}),
      }));
    }
  } catch { /* The original unit is always available. */ }
  return info.default;
}

function syncControls() {
  $("apply").disabled = busy || !song;
  $("batch-members").disabled = $("sets").disabled = $("teams").disabled = $("reset").disabled = busy || !song;
  for (const button of $("slots").querySelectorAll("button")) {
    const index = Number(button.id.split("-").at(-1)) - 1;
    button.disabled = busy || button.classList.contains("board-toggle") && !canRemoveRinaBoard(costumes.get(draft[index]?.costume));
  }
  for (const id of ["mv-snapshot", "play", "timeline", "camera", "camera-reset", "fullscreen"]) $(id).disabled = busy || !project;
  $("camera-reset").hidden = !orbit;
  $("camera").textContent = tr(orbit ? "자유 시점" : "게임 시점");
  $("play").classList.toggle("is-playing", playing);
  $("play-label").textContent = tr(playing ? "일시정지" : "재생");
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.floor(seconds));
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

function updateTime() {
  $("timeline").value = playhead;
  const label = `${formatTime(playhead)} / ${formatTime(project?.duration || 0)}`;
  if ($("time").textContent !== label) $("time").textContent = label;
}

// Use soundtrack time for the director. It can also drive a future note chart.
const offset = () => project?.soundtrack?.offset || 0;

let ending;
function cancelEnding(){
  if(!ending)return;
  clearTimeout(ending.timer);
  ending.cover.remove();
  ending=undefined;
}

function finishPlayback(){
  if(!playing || !project || currentStep!=="watch" || ending)return;
  stop();
  playhead=project.duration;
  updateTime();
  const cover=document.createElement("div");
  cover.setAttribute("aria-hidden","true");
  cover.style.cssText="position:absolute;inset:0;background:black;z-index:10000;pointer-events:none";
  player.append(cover);
  const ms=matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 700;
  if(ms)cover.animate([{opacity:0},{opacity:1}],{duration:ms,fill:"both"});
  const timer=setTimeout(()=>{
    if(ending?.cover===cover && currentStep==="watch")history.go(-2);
  },ms);
  ending={cover,timer};
}

// The first recorded gesture may precede the start of the audio file.
let leadClock = null;
function inLead() {
  return project?.item?.introOffset < 0 && playhead < -offset();
}

function seek(value) {
  cancelEnding();
  if (!project) return;
  playhead = Math.max(0, Math.min(project.duration, value));
  audio.currentTime = Math.max(0, playhead + offset());
  if (playing && project.item?.introOffset < 0) {
    if (inLead()) {
      audio.pause();
      leadClock = performance.now() - playhead * 1000;
    } else if (leadClock !== null) {
      cancelAnimationFrame(animation);
      playing = false;
      leadClock = null;
      togglePlayback();
    }
  }
  clock.seek(playhead, true);
  scene.seek(playhead, project);
  updateTime();
}

function stop() {
  leadClock = null;
  playing = false;
  mvDisplay.start(false);
  audio.pause();
  cancelAnimationFrame(animation);
  scene?.setPlaying(false);
  syncControls();
}

// The clock extrapolates through stale media readings. Keep the concert's
// shared motion, lip and camera time close to the soundtrack during stalls.
function concertFrameTime(previous, media, timing) {
  if (timing.realign || timing.mode === "free" || !Number.isFinite(media)) return timing.time;
  // After a slow frame the clock can still be holding a past reading.
  // Leave larger discontinuities to the clock's seek/realignment logic.
  const earliest = media - timing.time <= 0.5 ? media - 0.05 : timing.time;
  return Math.max(previous, earliest, Math.min(timing.time, media + 0.05));
}

function tick(now) {
  if (!playing) return;
  if(!mvDisplay.accept(now)){animation=requestAnimationFrame(tick);return;}
  if (leadClock !== null) {
    playhead = Math.min(-offset(), Math.max(playhead, (now-leadClock)/1000));
    scene.playbackFrame(playhead, now);
    updateTime();
    if (inLead()) animation = requestAnimationFrame(tick);
    else {
      leadClock = null;
      playing = false;
      togglePlayback();
    }
    return;
  }
  const media = audio.currentTime - offset();
  const timing = clock.next(now, media, !audio.seeking,
                           audio.readyState < audio.HAVE_FUTURE_DATA);
  if (timing.realign) audio.currentTime = Math.max(0, timing.time + offset());
  const frameTime = fesSongs.has(project.item?.id) && !audio.seeking
    ? concertFrameTime(playhead, media, timing) : timing.time;
  playhead = Math.min(project.duration, frameTime);
  scene.playbackFrame(playhead, now);
  updateTime();
  if (playhead >= project.duration) finishPlayback();
  else animation = requestAnimationFrame(tick);
}

async function togglePlayback() {
  if (busy || !project) return;
  if (playing) {
    stop();
    return;
  }
  if (playhead >= project.duration - 0.07) seek(0);
  const selectedProject = project;
  try {
    if (inLead()) leadClock = performance.now() - playhead * 1000;
    else await audio.play();
    if (busy || selectedProject !== project) return;
    playing = true;
    mvDisplay.start(true, project.performers?.filter(actor=>actor.hasu).length || 0);
    clock.start(playhead, performance.now());
    scene.setPlaying(true);
    syncControls();
    animation = requestAnimationFrame(tick);
  } catch {
    if (selectedProject === project) {
      stop();
      feedback("재생 버튼을 눌러 MV를 시작해 주세요.");
    }
  }
}

let lineupTimer;
function queueLineup() {
  clearTimeout(lineupTimer);
  if (!staticLibrary || !song || busy || $("lineup-panel").hidden || document.hidden ||
      navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType || "")) return;
  const key = lineupKey(song.id,draft);
  if (key === loadedKey || preparation?.key === key) return;
  setWarmProgress(null,0);
  lineupTimer = setTimeout(() => {
    if (busy || document.hidden || $("lineup-panel").hidden || key !== lineupKey(song.id,draft)) return;
    if (picker || $("team-dialog").open || preparation) return queueLineup();
    prepare(selectedLineup(),true);
  }, 450);
}
function enterWatch() {
  busy = true;
  showStep("watch");
  feedback("");
  $("overlay").classList.remove("error");
  $("overlay").hidden = false;
  setWarmProgress(null,0);
}
function savePlayedUnit(lineup) {
  try { localStorage.setItem(storageKey+":"+song.id,JSON.stringify(lineup)); } catch {}
}
async function prepare(lineup, background = false) {
  if (busy || !song) return;
  const key = lineupKey(song.id, lineup);
  clearTimeout(lineupTimer);
  if (preparation?.key === key) {
    if (!background) {
      preparation.playNow = true;
      enterWatch();
    }
    return;
  }
  // Never cancel and redownload the stage mid-transfer for a slot edit.
  // Let the active load populate HTTP cache, then prepare only the final draft.
  if (preparation && !background) {
    preparation.followup = lineup;
    enterWatch();
    return;
  }
  if (scene && project && loadedKey === key) {
    if (background) return;
    savePlayedUnit(lineup);
    setWarmProgress(null,0);
    showStep("watch");
    $("overlay").hidden = true;
    if (matchMedia("(pointer:coarse)").matches) setViewportFullscreen(true);
    scene.resize();
    seek(0);
    $("play").focus();
    togglePlayback();
    return;
  }
  clearPlayback();
  const request = new AbortController();
  preparation = request;
  request.key = key;
  request.playNow = !background;
  if (request.playNow) enterWatch();
  else setWarmProgress(song,1);
  const loading = loadingProgress();
  request.signal.addEventListener("abort", loading.stop, { once: true });
  try {
    const next = await loadPerformance(song.id, lineup, request.signal, loading.eventReceived);
    if (request.signal.aborted) return;
    if (!request.playNow && !request.followup) setWarmProgress(song,10);
    loading.update(87, "브라우저에서 3D 장면을 불러오는 중");
    if (!scene && fesSongs.has(song.id)) {
      const fes = await import("./engine/fes.js?v=46");
      if (request.signal.aborted) return;
      scene = fes.create($("stage"),fesRoot(song),song);
    } else if (!scene) {
      scene = window.MVStudioScene.create($("stage"), {
        onError: (message) => feedback(String(message), true),
        onWarning: (message) => console.warn(message),
      });
    }
    scene.setAdaptivePreview?.(false);
    scene.setAntiAliasing?.(true);
    scene.setVisible(request.playNow && !document.hidden);
    const soundtrack = loadAudio(next.soundtrack.url, request.signal);
    const rendering = scene.load(next, { onProgress({ done, total, phase }) {
      if (request.signal.aborted) return;
      if (!request.playNow && !request.followup && total) setWarmProgress(song, Math.floor(10+85*done/total));
      if (phase === "effects") loading.update(97, "브라우저에서 무대 효과를 준비하는 중");
      else if (total > 0) loading.update(87 + 10 * done / total, tr("3D 모델 불러오는 중 · {done}/{total}", {done, total}));
    } }).then(() => {
      if (!request.signal.aborted) loading.update(98, "재생할 음원을 확인하는 중");
    });
    await Promise.all([rendering, soundtrack]);
    if (request.signal.aborted) return;
    project = next;
    loadedKey = key;
    $("timeline").max = next.duration;
    seek(0);
    scene.setCamera(orbit ? "orbit" : "live");
    loading.update(100, "재생 준비 완료");
    if (!request.playNow) {
      if (key === lineupKey(song.id,draft)) setWarmProgress(song,100);
      return;
    }
    $("overlay").hidden = true;
    if (matchMedia("(pointer:coarse)").matches) setViewportFullscreen(true);
    savePlayedUnit(lineup);
  } catch (error) {
    if (request.signal.aborted) return;
    if (!request.playNow) {
      if (!request.followup) {
        clearPlayback();
        if (key !== lineupKey(song.id,draft)) queueLineup();
      }
      return;
    }
    feedback(error.message || "3D 무대를 불러오지 못했습니다.", true);
    $("overlay").hidden = Boolean(project);
    $("overlay").classList.add("error");
    $("stage-status").textContent = tr("무대를 불러오지 못했습니다.");
  } finally {
    loading.stop();
    if (preparation === request) {
      preparation = undefined;
      busy = false;
      syncControls();
      if (request.followup) prepare(request.followup);
    }
  }
  if (request.playNow && project && !request.signal.aborted) {
    $("play").focus();
    togglePlayback();
    scheduleWarmup(song, true);
  }
}

$("search").addEventListener("input", () => { if (catalog) renderSongs(); });
$("preview-cover").addEventListener("load", (event) => {
  const image = event.currentTarget;
  image.parentElement.style.setProperty("--jacket-width", image.naturalWidth + "px");
});
$("open-song-filters").addEventListener("click", () => {
  if (!catalog) return;
  pendingFilters={...songFilters,groups:new Set(songFilters.groups),kinds:new Set(songFilters.kinds),singers:new Set(songFilters.singers)};
  renderSongFilters();
  showFilterPage(false);
  $("song-filters").showModal();
});
$("song-filters-close").onclick=()=>$("song-filters").close();
$("song-filters-done").onclick=()=>{
  Object.assign(songFilters,pendingFilters);
  $("song-filters").close();
  renderSongs();
};
$("song-filters-clear").onclick=()=>{
  const membersPage=$("filter-overview").hidden;
  pendingFilters={groups:new Set(),kinds:new Set(),singers:new Set(),titleOrder:false,reverse:false};
  renderSongFilters();
  showFilterPage(membersPage);
};
$("language").addEventListener("change", (event) => {
  language = event.target.value;
  syncPreviewSound();
  try { localStorage.setItem("sifas-viewer-language", language); } catch {}
  localizeInterface();
  setWarmProgress(warmTarget, warmPercent);
  syncControls();
  syncFullscreen();
  updateSongHeading();
  if (catalog) renderSongs();
  if (draft.length) renderLineup(draft);
  if (picker) pickerFilters();
});
$("open-lineup").addEventListener("click", () => { if (previewSong) selectSong(previewSong); });
$("picker-search").addEventListener("input", pickerItems);
$("picker-close").addEventListener("click", () => $("picker").close());
$("picker").addEventListener("close", () => {
  if (!picker) return;
  $(`${picker.kind}-${picker.index + 1}`)?.focus();
  picker = null;
});
$("back-library").addEventListener("click",()=>{cancelEnding();history.go(currentStep==="watch"?-2:-1)});
$("back-lineup").addEventListener("click",()=>{cancelEnding();history.back()});
window.addEventListener("popstate",event=>{
  const step=event.state?.mvStep||"library";
  document.querySelectorAll("dialog[open]").forEach(d=>d.close());
  if(document.fullscreenElement===player)document.exitFullscreen().catch(()=>{});
  if(step==="watch" && song && draft.length){
    prepare(selectedLineup());
    return;
  }
  if(step==="lineup" && song){
    clearPlayback(true);
    showStep("lineup");
    queueLineup();
    $("apply").focus();
    return;
  }
  songRequest?.abort();
  clearPlayback();
  showStep("library");
  if (previewSong) playSongPreview(previewSong);
  ($("songs").querySelector(`[data-song="${previewSong?.id ?? song.id}"]`) || $("library-title")).focus();
});

$("unit").addEventListener("submit", (event) => {
  event.preventDefault();
  prepare(selectedLineup());
});
$("reset").addEventListener("click", () => {
  renderLineup(song.default);
});
$("play").addEventListener("click", togglePlayback);
$("timeline").addEventListener("change", () => seek(Number($("timeline").value)));
$("volume").addEventListener("input", () => { audio.volume = Number($("volume").value); });
audio.volume = Number($("volume").value);
audio.addEventListener("ended", finishPlayback);
$("camera").addEventListener("click", () => {
  orbit = !orbit;
  $("camera").setAttribute("aria-pressed", String(orbit));
  scene.setCamera(orbit ? "orbit" : "live");
  syncControls();
  if (!orbit) hideCameraHelp();
  else if (!cameraHelpShown) {
    cameraHelpShown = true;
    try { localStorage.setItem("sifas-camera-help", "shown"); } catch {}
    $("camera-help").hidden = false;
    cameraHelpTimer = setTimeout(hideCameraHelp, 8000);
  }
});
function hideCameraHelp() {
  clearTimeout(cameraHelpTimer);
  $("camera-help").hidden = true;
}
$("camera-help").addEventListener("click", (event) => {
  if (event.target === $("camera-help") || event.target === $("camera-help-close")) hideCameraHelp();
});
$("camera-reset").addEventListener("click", () => { if (scene && orbit) scene.resetOrbit(); });
$("stage").addEventListener("wheel", (event) => {
  if (!orbit || !scene || !project || !event.target.closest("canvas")) return;
  event.preventDefault();
  event.stopPropagation();
  const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 320 : 1);
  const scale = Math.exp(Math.max(-1.25, Math.min(1.25, delta * .002)));
  scene.freeView.setDistance(scene.freeView.state().distance * scale);
}, { capture: true, passive: false });
const player = $("fullscreen").closest(".player");
let fullscreenTap;

function inFullscreen() {
  return document.fullscreenElement === player || player.classList.contains("viewport-fullscreen");
}

function syncFullscreen() {
  player.classList.remove("show-fullscreen-controls");
  $("fullscreen").textContent = tr(inFullscreen() ? "전체 화면 종료" : "전체 화면");
}

function setViewportFullscreen(value) {
  player.classList.toggle("viewport-fullscreen", value);
  document.documentElement.classList.toggle("viewport-locked", value);
  syncFullscreen();
  if (value) $("stage").focus({ preventScroll: true });
}
$("fullscreen").addEventListener("click", async () => {
  if (player.classList.contains("viewport-fullscreen")) {
    setViewportFullscreen(false);
    return;
  }
  try {
    if (document.fullscreenElement === document.documentElement) setViewportFullscreen(true);
    else if (document.fullscreenElement) await document.exitFullscreen();
    else await player.requestFullscreen();
  } catch {
    setViewportFullscreen(true);
  }
});
document.addEventListener("fullscreenchange", () => {
  syncFullscreen();
  if (document.fullscreenElement === player) $("stage").focus({preventScroll: true});
});
player.addEventListener("pointermove", (event) => {
  if (!inFullscreen() || event.pointerType !== "mouse") return;
  const nearBottom = player.getBoundingClientRect().bottom - event.clientY < 100;
  player.classList.toggle("show-fullscreen-controls", nearBottom || Boolean(event.target.closest(".controls")));
});
player.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "mouse") player.classList.remove("show-fullscreen-controls");
});
player.addEventListener("pointerdown", (event) => {
  if (!inFullscreen() || event.pointerType === "mouse" || event.target.closest(".controls,#camera-help")) return;
  fullscreenTap = {id: event.pointerId, x: event.clientX, y: event.clientY};
});
player.addEventListener("pointerup", (event) => {
  if (fullscreenTap?.id !== event.pointerId) return;
  const {x, y} = fullscreenTap;
  fullscreenTap = undefined;
  if (event.target.closest(".controls,#camera-help") || Math.hypot(x - event.clientX, y - event.clientY) > 12) return;
  if (document.activeElement?.closest(".controls")) $("stage").focus({preventScroll: true});
  player.classList.toggle("show-fullscreen-controls");
});
player.addEventListener("pointercancel", () => { fullscreenTap = undefined; });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.documentElement.classList.contains("viewport-locked")) {
    setViewportFullscreen(false);
    $("fullscreen").focus({ preventScroll: true });
  }
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) queueLineup();
  if (document.hidden && playing) stop();
  scene?.setVisible(!document.hidden && !$("watch").hidden);
});

// Match song uniforms by their catalog names, not the display locale.
// Keep English labels intact for the existing bulk-set keys and picker search.
const nativeSongIds = new Map([["Bokura no LIVE Kimi to no LIFE", 10008],
  ["Snow Halation", 10011],
  ["Bokura wa Ima no Naka de", 10016],
  ["Mogyutto \"Love\" de Sekkinchu!", 10021],
  ["Yume no Tobira", 10062],
  ["Bokutachi wa Hitotsu no Hikari", 10089],
  ["Kimino Kokorowa Kagayaiterukai?", 11001],
  ["Aozora Jumping Heart", 11002],
  ["Mirai no Bokura wa Shitteru yo", 11007],
  ["Koini Naritai AQUARIUM", 11009],
  ["Mijuku DREAMER", 11025],
  ["Jingle Bells ga Tomaranai", 11030],
  ["Kimi no Hitomi o Meguru Boken", 11054],
  ["MY Mai☆TONIGHT", 11057],
  ["MITAIKEN HORIZON", 11079],
  ["Yume e no Ippo", 12002],
  ["Anata no Risou no Heroine", 12004],
  ["Meccha Going!!", 12006],
  ["Nemureru Mori ni Ikitai na", 12007],
  ["Dokipipo☆Emotion", 12010],
  ["Say Good-Bye Namida", 12021],
  ["Yagate Hitotsu no Monogatari", 12023],
  ["Tanoshii no Tensai", 12025],
  ["Marchen Star", 12026],
  ["Aion no Uta", 12028],
  ["Ketsui no Hikari", 12030],
  ["Aoi Canaria", 12038],
  ["Ye Mingzhu", 12055],
  ["Nijiiro Passions!", 12057],
  ["L! L! L! (Love the Life We Live)　", 12074],
  ["Eien no Isshun", 12097],
  ["Mirai Harmony", 12098],
  ["MIRACLE STAY TUNE!", 12121]]);
function localizeSongOutfits(catalog) {
  const songs = new Map(catalog.songs.map(song => [song.id, song]));
  for (const member of catalog.members) {
    if (![1,2,3].includes(member.group)) continue;
    for (const outfit of member.costumes) {
      const suffix = outfit.name.endsWith(" " + member.name) ? " " + member.name : "";
      const base = outfit.name.slice(0, outfit.name.length - suffix.length);
      const title = songs.get(nativeSongIds.get(base))?.titles?.ko;
      if (title) outfit.names = {...outfit.names, ko:title + suffix};
    }
  }
}

async function start() {
  localizeInterface();
  syncControls();
  $("library-status").textContent = tr("곡 목록을 불러오는 중…");
  try {
    catalog = await api("/api/catalog");
    localizeSongOutfits(catalog);
    // The archived catalog predates the two winter uniform exports.
    for (const [id, suit, name, ja, en, color] of [
      [109012,4001901201,"킨조 마이카","錦上 マイカ","Maika Kinjo","#f283a3"],
      [109013,4001901301,"레이사와 아오이","令沢 葵","Aoi Reisawa","#589cca"]
    ]) {
      if (catalog.members.some(m => m.id === id)) continue;
      catalog.members.push({id, group:4, name, names:{ja,en}, color, source:"hasu",
        icon:hasuFaces.get(id), costumes:[{id:suit, name:"制服(冬)_上靴", source:"hasu",
          names:{ja:"制服(冬)_上靴",en:"Winter uniform (indoor shoes)"},
          icon:dataUrl(`/api/hasu/thumbnail/${suit}.webp`)}]});
    }
    if (!catalog.members.some(m => m.id === 109007)) {
      const outfits = [
        [4001900701,"동복 (실내화)","制服(冬)・上靴","Winter uniform"],
        [4002900701,"하복 (실내화)","制服(夏)・上靴","Summer uniform"],
        [4004900701,"동계 체육복","体操服(冬)","Winter tracksuit"],
        [4007900701,"학교 지정 코트","学院指定コート","School coat"],
        [4008900701,"동복 (완장 없음)","制服(冬)・腕章なし","Winter uniform (no armband)"],
        [5020900701,"가을·겨울 외출복","外出着(秋冬)・コートなし","Autumn/winter casual"]
      ];
      catalog.members.push({id:109007,group:4,name:"오가미 사치",source:"hasu",
        names:{ja:"大賀美 沙知",en:"Sachi Ogami"},color:"#899657",icon:hasuFaces.get(109007),
        costumes:outfits.map(([id,name,ja,en])=>({id,name,names:{ja,en},source:"hasu",
          icon:dataUrl(`/api/hasu/thumbnail/${id}.webp`)}))});
    }
    mergePerformances();
    // Match by series ID because translated names can collide between uniforms.
    for (const member of catalog.members.filter(m => m.group === 4)) {
      const seriesOf = id => Math.floor((id - 3000000000) / 1000000);
      const seen = new Set();
      // Preserve the existing last-entry default when a series has two hairstyles.
      for (const c of [...member.costumes].reverse()) {
        const series = seriesOf(c.id);
        if (seen.has(series)) c.hair = String(c.id%100).padStart(2,"0");
        c.setKey = "hasu|" + series + (c.hair ? "|hair" + c.hair : "");
        seen.add(series);
      }
      for (const [id, owner, ko, ja, en] of (typeof archivedOutfits === "undefined" ? [] : archivedOutfits)) {
        if (owner !== member.id || member.costumes.some(c => c.id === id)) continue;
        const series = seriesOf(id), hair = seen.has(series) ? String(id%100).padStart(2,"0") : "";
        seen.add(series);
        const titleKey = fesCatalog.sets[ja];
        member.costumes.push({id, archived:true, source:"hasu", hair,
          setKey:"hasu|" + series + (hair ? "|hair" + hair : ""),
          name:ko, names:{ja,en}, icon:dataUrl(`/api/hasu/thumbnail/${id}.webp`),
          fesTitle:titleKey && fesSongs.get(3030000 + Number(titleKey))});
      }
    }
    const query = new URLSearchParams(location.search).get("song");
    const match = fesCatalog.songs.find(v=>v.title===query||v.key===query);
    if(match) $("search").value=match.title;
    else if(new URLSearchParams(location.search).get("group")==="4") songFilters.groups.add(4);
    members = new Map(catalog.members.map((member) => [member.id, member]));
    costumes = new Map();
    for (const member of members.values()) {
      for (const costume of member.costumes) {
        costume.member = member.id;
        const key = costume.source==="hasu" && fesCatalog.sets[costume.name];
        if(key) costume.fesTitle=fesSongs.get(3030000+Number(key));
        costumes.set(costume.id, costume);
      }
    }
    addLocalCovers();
    renderSongs();
    if (previewSong) playSongPreview(previewSong);
  } catch (error) {
    $("library-status").textContent = error instanceof TypeError ? tr("데이터 서버 연결을 확인해 주세요.") + " " + dataOrigin : error.message;
  }
}

start();

