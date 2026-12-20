"use strict";

const interfaceStrings = {
  "데이터 서버 연결을 확인해 주세요.": ["データサーバーへの接続を確認してください。", "Check the data server connection."],
  "스쿠스타 MV 뷰어": ["スクスタ MV ビューアー", "SIFAS MV Viewer"],
  "언어": ["言語", "Language"],
  "곡 목록": ["楽曲一覧", "Song list"],
  "곡 또는 유닛 검색": ["楽曲・ユニットを検索", "Search songs or units"],
  "필터": ["フィルター", "Filters"],
  "유닛 편성": ["ユニット編成", "Lineup"],
  "‹ 곡 목록": ["‹ 楽曲一覧", "‹ Song list"],
  "MV를 준비하는 중…": ["MV を準備中…", "Preparing the MV…"],
  "MV 로딩 진행률": ["MV 読み込みの進捗", "MV loading progress"],
  "재생 위치": ["再生位置", "Playback position"],
  "음소거": ["ミュート", "Mute"],
  "음소거 해제": ["ミュート解除", "Unmute"],
  "미리듣기 음량": ["試聴音量", "Preview volume"],
  "음량": ["音量", "Volume"],
  "재생": ["再生", "Play"],
  "일시정지": ["一時停止", "Pause"],
  "자유 시점": ["自由視点", "Free camera"],
  "게임 시점": ["ゲーム視点", "Game camera"],
  "시점 초기화": ["視点をリセット", "Reset camera"],
  "전체 화면": ["全画面", "Fullscreen"],
  "전체 화면 종료": ["全画面を終了", "Exit fullscreen"],
  "기본 편성": ["デフォルト編成", "Default lineup"],
  "리나 보드": ["璃奈ちゃんボード", "Rina-chan Board"],
  "보드 ON": ["ボード ON", "Board ON"],
  "보드 OFF": ["ボード OFF", "Board OFF"],
  "▶ MV 보기": ["▶ MV を見る", "▶ Watch MV"],
  "선택 항목 검색": ["候補を検索", "Search choices"],
  "곡 필터": ["楽曲フィルター", "Song filters"],
  "닫기": ["閉じる", "Close"],
  "적용": ["適用", "Apply"],
  "초기화": ["リセット", "Reset"],
  "내 의상": ["本人の衣装", "Own costumes"],
  "다른 멤버 의상": ["他のメンバーの衣装", "Other members’ costumes"],
  "자유 시점 조작": ["自由視点の操作", "Free camera controls"],
  "도움말 닫기": ["ヘルプを閉じる", "Close help"],
  "좌클릭 드래그로 각도 조절": ["左ドラッグで角度を調整", "Left-drag to orbit"],
  "우클릭 드래그로 카메라 이동": ["右ドラッグでカメラを移動", "Right-drag to pan"],
  "마우스 휠로 확대·축소": ["ホイールでズーム", "Scroll to zoom"],
  "니지가사키": ["虹ヶ咲", "Nijigasaki"],
  "하스노소라": ["蓮ノ空", "Hasunosora"],
  "니지가사키 학원 스쿨 아이돌 동호회": ["虹ヶ咲学園スクールアイドル同好会", "Nijigasaki High School Idol Club"],
  "그룹": ["グループ", "Group"],
  "곡 유형": ["楽曲タイプ", "Song type"],
  "그룹곡": ["グループ曲", "Group songs"],
  "유닛곡": ["ユニット曲", "Unit songs"],
  "솔로곡": ["ソロ曲", "Solo songs"],
  "정렬": ["並び順", "Sort"],
  "이름순": ["曲名順", "By title"],
  "그룹순": ["グループ順", "By group"],
  "전체 멤버": ["全メンバー", "All members"],
  "가창 멤버": ["歌唱メンバー", "Singers"],
  "의상 소유 멤버": ["衣装のメンバー", "Costume owners"],
  "멤버 선택": ["メンバー選択", "Choose member"],
  "멤버 검색": ["メンバーを検索", "Search members"],
  "의상 검색": ["衣装を検索", "Search costumes"],
  "전체": ["すべて", "All"],
  "슬롯 {n}": ["枠 {n}", "Slot {n}"],
  "센터": ["センター", "Center"],
  "{name}의 의상": ["{name} の衣装", "Costumes for {name}"],
  "멤버 {n}인": ["メンバー {n} 人", "{n} performers"],
  "{n}곡": ["{n} 曲", "{n} songs"],
  "조건에 맞는 곡이 없어요.": ["条件に合う楽曲がありません。", "No songs match these filters."],
  "조건에 맞는 항목이 없어요.": ["条件に合う項目がありません。", "No choices match these filters."],
  "곡 목록을 불러오는 중…": ["楽曲一覧を読み込み中…", "Loading songs…"],
  "미리듣기 준비 중…": ["試聴を準備中…", "Preparing preview…"],
  "미리듣기 재생 중": ["試聴中", "Preview playing"],
  "이 곡의 미리듣기를 불러오지 못했습니다.": ["この曲を試聴できません。", "This song’s preview could not be loaded."],
  "백그라운드 {n}%": ["先読み {n}%", "Preload {n}%"],
  "{time} 경과": ["{time} 経過", "{time} elapsed"],
  "곡 데이터 확인 중": ["楽曲データを確認中", "Checking song data"],
  "안무와 카메라 준비 중": ["振り付けとカメラを準備中", "Preparing choreography and camera"],
  "무대 준비 중": ["ステージを準備中", "Preparing the stage"],
  "무대 효과 준비 중": ["ステージ演出を準備中", "Preparing stage effects"],
  "무대 소품 준비 중": ["小道具を準備中", "Preparing props"],
  "음원 준비 중": ["音源を準備中", "Preparing audio"],
  "MV 구성 확인 중": ["MV の構成を確認中", "Checking the MV"],
  "준비 순서를 기다리는 중": ["準備の順番待ち", "Waiting to prepare"],
  "같은 곡의 다른 무대를 확인하는 중": ["同じ曲の別ステージを確認中", "Checking another stage for this song"],
  "공통 무대와 음원 캐시 확인 중": ["共通ステージと音源のキャッシュを確認中", "Checking cached stage and music"],
  "저장된 편성 확인 중": ["保存された編成を確認中", "Checking the saved lineup"],
  "저장된 무대와 음원을 찾았어요": ["保存されたステージと音源を使用", "Using the saved stage and music"],
  "저장된 편성을 찾았어요": ["保存された編成を使用", "Using the saved lineup"],
  "멤버·의상 준비 중 · {index}/{total}": ["メンバーと衣装を準備中 · {index}/{total}", "Preparing cast and costumes · {index}/{total}"],
  "MV 준비 중": ["MV を準備中", "Preparing the MV"],
  "연결 중": ["接続中", "Connecting"],
  "브라우저에서 3D 장면을 불러오는 중": ["3D シーンを読み込み中", "Loading the 3D scene"],
  "브라우저에서 무대 효과를 준비하는 중": ["ステージ演出を読み込み中", "Loading stage effects"],
  "3D 모델 불러오는 중 · {done}/{total}": ["3D モデル読み込み中 · {done}/{total}", "Loading 3D models · {done}/{total}"],
  "재생할 음원을 확인하는 중": ["再生用の音源を確認中", "Checking audio playback"],
  "재생 준비 완료": ["再生準備完了", "Ready"],
  "재생 버튼을 눌러 MV를 시작해 주세요.": ["再生ボタンで MV を始めてください。", "Press Play to start the MV."],
  "무대를 불러오지 못했습니다.": ["ステージを読み込めませんでした。", "Could not load the stage."],
  "요청을 처리하지 못했습니다.": ["リクエストを処理できませんでした。", "Could not complete the request."],
  "편성을 불러오지 못했습니다.": ["編成を読み込めませんでした。", "Could not load the lineup."],
  "스쿠스타 데이터를 불러오지 못했습니다.": ["スクスタのデータを読み込めませんでした。", "Could not load the SIFAS data."],
  "3D 무대를 불러오지 못했습니다.": ["3D ステージを読み込めませんでした。", "Could not load the 3D stage."],
  "MV 준비 중 서버 연결이 끊겼습니다.": ["MV の準備中に接続が切れました。", "The connection was lost while preparing the MV."],
  "브라우저에서 음원을 불러오지 못했습니다.": ["音源を読み込めませんでした。", "The browser could not load the audio."],
  "멤버와 의상 배치": ["メンバーと衣装の編成", "Cast and costume lineup"],
  "재생할 곡": ["再生する曲", "Songs to play"],
  "3D 뮤직비디오": ["3D ミュージックビデオ", "3D music video"],
  "감상 단계": ["鑑賞ステップ", "Viewing steps"],
  "멤버 그룹": ["メンバーのグループ", "Member group"],
};

let language = "ko";
try { language = localStorage.getItem("sifas-viewer-language") || language; } catch {}
if (!["ko", "ja", "en"].includes(language)) language = "ko";

function tr(text, values = {}) {
  const localized = interfaceStrings[text]?.[language === "ja" ? 0 : language === "en" ? 1 : -1] || text;
  return localized.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);
}

function localTitle(item) {
  const title=item.titles?.[language] || item.title;
  return title?.replace(/\s*[(（]\s*\d+\s*(?:기|期|st|nd|rd|th)\s*(?:NEW\s*)?ver\.?\s*[)）]\s*$/i,"");
}

const hasuCostumeNames = {
  "制服(夏)_上靴": "하복 (실내화)",
  "制服(冬)_上靴": "동복 (실내화)",
  "制服(冬)_ローファー": "동복 (로퍼)",
  "Fes_制服(冬)_ローファー": "Fes 동복 (로퍼)",
  "トレーニングウェア(春夏)": "트레이닝복 (봄·여름)",
  "部屋着(春夏)": "실내복 (봄·여름)",
  "部屋着(秋冬)": "실내복 (가을·겨울)",
  "ライブ衣装11_上着あり": "라이브의상11 (겉옷 착용)",
  "ライブ衣装11_上着なし": "라이브의상11 (겉옷 미착용)",
};
function localName(item) {
  if (item.hair) {
    const suffix = {ko:"헤어",ja:"髪型",en:"Hair"}[language] || "헤어";
    return localName({...item,hair:null}) + " · " + suffix + " " + item.hair;
  }
  if(item.fesTitle) return localTitle(item.fesTitle);
  if (language === "ko" && item.source === "hasu") {
    return hasuCostumeNames[item.name] || item.name.replace(/^ライブ衣装/, "라이브의상");
  }
  return item.names?.[language] || tr(item.name);
}

const groupLabels = {1: "μ’s", 2: "Aqours", 3: "니지가사키", 4: "하스노소라"};
const staticText = {
  "brand-label": "스쿠스타 MV 뷰어", "language-label": "언어", "library-title": "곡 목록",
  "search-label": "곡 또는 유닛 검색", "open-song-filters": "필터", "open-lineup": "재생",
  "back-library": "‹ 곡 목록", "back-lineup": "유닛 편성", "volume-label": "음량", "camera-reset": "시점 초기화",
  "lineup-title": "유닛 편성", reset: "기본 편성", apply: "▶ MV 보기", "picker-search-label": "선택 항목 검색",
  "costume-own": "내 의상", "costume-other": "다른 멤버 의상", "costume-filter-open": "필터",
  "song-filters-title": "곡 필터", "song-filters-clear": "초기화", "song-filters-done": "적용",
  "camera-help-title": "자유 시점 조작", "camera-help-orbit": "좌클릭 드래그로 각도 조절",
  "camera-help-pan": "우클릭 드래그로 카메라 이동", "camera-help-zoom": "마우스 휠로 확대·축소",
};

function localizeInterface() {
  document.documentElement.lang = language;
  document.title = tr("스쿠스타 MV 뷰어");
  document.getElementById("language").value = language;
  for (const [id, label] of Object.entries(staticText)) {
    const element = document.getElementById(id);
    if (id === "open-lineup") element.firstChild.nodeValue = tr(label) + " ";
    else element.textContent = tr(label);
  }
  document.getElementById("search").placeholder = tr("곡 또는 유닛 검색");
  for (const [selector, label] of Object.entries({
    "#timeline": "재생 위치", "#mv-progress": "MV 로딩 진행률", "#slots": "멤버와 의상 배치",
    "#songs": "재생할 곡", "#watch": "3D 뮤직비디오", ".player": "3D 뮤직비디오",
    ".breadcrumbs": "감상 단계", "#picker-groups": "멤버 그룹", "#picker-close": "닫기",
    "#song-filters-close": "닫기", "#camera-help-close": "도움말 닫기",
  })) document.querySelector(selector).setAttribute("aria-label", tr(label));
}
