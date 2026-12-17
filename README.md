# LLSFAS MV Viewer

## 정적 데이터 저장소 연결

Cloudflare R2용으로 사전 변환된 데이터가 있으면 config.js의 assetOrigin을 공개 HTTPS 주소로 설정합니다. 버킷 루트의 api/catalog.json, api/song, api/project, api/actor, api/mv-studio/media, api/hasu, api/preview, api/icon, api/cover를 사용합니다. CORS에서 사이트 출처의 GET과 HEAD, Range 헤더를 허용하세요. 비밀 키는 서버나 로컬 업로드 도구에서만 사용합니다.

이 모드는 브라우저에서 편성 슬롯별 안무와 사전 변환된 모델을 연결합니다. 제공되는 곡과 의상은 업로드한 카탈로그에 따라 달라집니다. 스쿠스타 멤버끼리는 브라우저에서 다른 멤버의 의상을 입힐 수 있습니다. 본인의 기본 머리와 머리 장식을 유지하며 조합별 파일을 서버에 저장하지 않습니다. assetOrigin을 빈 문자열로 두면 아래 로컬 API 모드를 사용합니다.

브라우저에서 곡을 선택하고 유닛과 의상을 편성해 3D MV를 재생하는 정적 웹 클라이언트입니다.

## 실행

호환되는 데이터 API가 필요합니다. 기본 주소는 각 사용자의 PC에 있는 `http://127.0.0.1:8787`입니다. 게임 데이터, 변환 서버, 계정 정보는 별도로 관리합니다. 웹사이트만 열면 데이터가 없는 PC에서는 재생할 수 없습니다.

1. 데이터 제공 환경에서 API를 실행합니다. 기존 분리형 Windows 설치본에서는 `Start-data.cmd`를 사용합니다.
2. 이 저장소 루트에서 `python -m http.server 8790 --bind 127.0.0.1`을 실행합니다.
3. 브라우저에서 [뷰어](http://127.0.0.1:8790/)를 엽니다.

## 원격 데이터 서버

정적 호스팅 시 저장소 루트를 게시합니다. 공용 API를 사용하는 경우 config.js의 dataOrigin을 끝에 슬래시가 없는 HTTPS 서버 주소로 설정합니다. 브라우저에 제공하는 파일에는 비밀 키를 넣지 마세요.

서버에서 뷰어 출처의 CORS 요청과 OPTIONS, GET, HEAD, POST, Content-Type, Range를 허용해야 합니다. 미디어는 바이트 범위 요청을 지원해야 합니다.

- GET /api/catalog 및 /api/song/{id}로 곡과 편성 정보를 받습니다.
- POST /api/performance는 song과 lineup을 받아 프로젝트 JSON 또는 진행 상황과 ready 이벤트를 포함한 NDJSON을 반환합니다.
- /api/mv-studio/media/, /api/hasu/, /api/cover/, /api/icon/, /api/preview/에서 재생 리소스를 가져옵니다.

## 사용한 코드

[MV Studio](https://github.com/tagundo/SIFAS-MODDING-HELPING-TOOLS/tree/28282e0d49cf53b082010e9ec194439e0ae1c9d4) 기반 브라우저 렌더러를 사용합니다. Three.js와 fflate의 라이선스는 engine/vendor에 포함됩니다.
