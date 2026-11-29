# PenCake Website (Next.js)

pencake.app 정적 사이트의 소스입니다. Next.js(App Router) **정적 export**로 빌드되어
GitHub Pages로 배포됩니다. 빌드 결과물(`out/`)은 기존 사이트와 URL 구조·메타데이터·
#앵커 id 가 같도록 유지합니다. 페이지 본문은 전 언어가 리디자인되어 레거시 마크업과는 다릅니다.

## 요구 사항

- Node.js 22 (`.nvmrc` 참고 — `nvm use`)

## 명령어

```bash
npm install        # 의존성 설치
npm run dev        # 개발 서버 (http://localhost:3000)
npm run build      # 정적 빌드 → out/
npm run verify     # out/ 점검 — 전 페이지 존재·고정 앵커(scripts/anchors.json)·앱 딥링크·다운로드 링크
node scripts/verify.mjs --update-anchors  # 페이지·언어를 추가한 뒤에만: 앵커 스냅샷 갱신
npm run extract    # 레거시 HTML → content/ JSON 재추출 (초기 이관용, 일반적으로 불필요)
npm run qr         # 모바일 다운로드 페이지의 QR SVG 재생성 (URL 변경 시에만)
```

## 구조

```
app/
  (home)/         리디자인된 영어 페이지 전체(/, /faq/, /privacy/,
                  /guide/markdown/, /download/desktop/, /download/mobile/)와
                  /changelog/desktop/(?lang= 쿼리로 언어 선택 — 전 언어 공용).
                  자체 레이아웃, home.css 를 공용 디자인 시스템으로 사용
                  (Notion CSS 미사용). 페이지별 스타일은 faq/faq.css 처럼
                  라우트 폴더에 둡니다
  (ko)/ko/        리디자인된 한국어 페이지 6종 — (home) 의 영어 페이지와 같은
                  구성(체인지로그는 전 언어 공용이라 제외). 자체 루트 레이아웃이
                  <html lang="ko"> 와 한글 세리프 웹폰트를 얹고, 스타일은
                  (home) 의 css 를 상대 경로로 그대로 재사용합니다
  (ja)/ja/        리디자인된 일본어 페이지 6종 — (ko) 와 같은 구성. 루트
                  레이아웃이 <html lang="ja"> 와 일본어 세리프 웹폰트(Noto
                  Serif JP)를 얹고, home.css 의 :lang(ja) 규칙이 세리프
                  스택과 제목 줄바꿈(<wbr> 구 단위)을 일본어용으로 바꿉니다
  (zh-tw)/zh-tw/  리디자인된 대만 번체 페이지 6종 — (ja) 와 같은 구성.
                  <html lang="zh-TW"> + Noto Serif TC 웹폰트, home.css 의
                  :lang(zh-TW) 규칙이 세리프 스택(대만 자형·가운데 문장부호)과
                  제목 줄바꿈(<wbr> 구 단위)을 바꿉니다
  (zh-cn)/zh-cn/  리디자인된 간체 중국어(중국 본토) 페이지 6종 — (zh-tw) 와 같은
                  구성. <html lang="zh-CN"> + Noto Serif SC 웹폰트, home.css 의
                  :lang(zh-CN) 규칙이 세리프 스택(본토 자형)과 줄바꿈을 바꿉니다.
                  본토에선 Google 이 막히므로 Noto Serif SC 는 Google 대신
                  public/assets/fonts/ 에서 로드(Source Serif Pro 는 전 언어 공통)
  (es)/es/        리디자인된 스페인어 페이지 6종 — 같은 구성, <html lang="es">.
                  라틴 문자라 CJK 줄바꿈 규칙·추가 웹폰트 없이 Source Serif Pro 만
  (pt)/pt/        리디자인된 포르투갈어(브라질) 페이지 6종 — 스페인어와 같은 라틴 문자 구성,
                  <html lang="pt">.
  (fr)/fr/        리디자인된 프랑스어 페이지 6종 — 같은 라틴 문자 구성, <html lang="fr">.
                  ; ! ? % 앞과 « » 안쪽은 좁은 줄바꿈 없는 공백(U+202F — Source Serif Pro 에
                  글리프가 없어 이 공백만 다음 폰트로 그려짐), : 앞은 U+00A0
  (de)/de/        리디자인된 독일어 페이지 6종 — 같은 라틴 문자 구성, <html lang="de">.
  (id)/id/        리디자인된 인도네시아어 페이지 6종 — 같은 라틴 문자 구성, <html lang="id">.
                  (레거시 Notion 렌더 그룹 (i18n)/[lang]/ 은 마지막 언어(id)가
                  리디자인되면서 삭제 — 정적 export 는 페이지를 하나도 만들지 않는
                  동적 라우트를 거부함. SitePage·lib/blocks.js 등 레거시 렌더러는
                  남아 있지만 이제 어떤 라우트도 쓰지 않음)
components/       페이지 본문 컴포넌트와 클라이언트 동작들.
                  리디자인 본문은 언어별로 <이름>En.js / <이름>Ko.js /
                  <이름>Ja.js / <이름>ZhTw.js / <이름>ZhCn.js / <이름>Es.js / <이름>Pt.js / <이름>Fr.js / <이름>De.js / <이름>Id.js 로 나뉩니다
                  (레이아웃은 공유, 카피·자산만 언어별)
  home/HomeEn.js  리디자인 홈 본문(히어로·스크린샷·특징·리뷰·CTA·문서 목차).
                  스크린샷: public/assets/images/appstore/ (앱스토어 원본 828px).
                  리뷰는 실제 App Store 후기 — 국가·날짜·별점만 표기(닉네임 제외).
  download/DownloadMobileEn.js
                  QR 우선 모바일 다운로드 페이지. QR 은 ?qr=1 을 실어
                  lib/stores.js 의 인라인 스크립트가 스캔한 기기를 스토어로
                  넘깁니다. QR 은 언어별 자산이며 재생성은 `npm run qr`
  faq/FaqEn.js    리디자인 영어 FAQ 본문 — 콘텐츠를 JSX 데이터로 보유.
                  섹션·질문 id 는 레거시 Notion 블록 id 를 유지(딥링크 호환),
                  faq/FaqDeepLinks.js 가 #해시 → <details> 열기+스크롤 처리
  pc/             리디자인 페이지 공용 컴포넌트(Kicker·Footer·TopNav).
                  Footer 는 path prop 으로 언어 링크를 페이지별로 생성
  NotionBehaviors.js       (레거시 Notion 페이지용 — 현재 어떤 라우트도 안 씀)
  DownloadHandlers.js      PC 다운로드 링크(data-download) 클릭 처리
  MobileDownloadRedirect.js 홈의 모바일 다운로드 버튼 UA 분기
                           (`[data-download-mobile]` 버튼 — 히어로·CTA 두 곳에
                            있어 위임 처리. 선택자의 `#downloadMobile` 은 레거시
                            홈용으로, 지금은 해당 요소가 없음)
  GoogleAnalytics.js       gtag 로더 (G-ZZNDMTFTKD)
  ChangelogApp.js          PC 버전 업데이트 기록 페이지
content/<lang>/<page>.json  페이지별 메타(title·description·og·twitter·canonical·
                  hreflang). 함께 들어 있는 본문 blocks 는 레거시 이관 흔적으로
                  이제 어떤 페이지도 그리지 않음
lib/
  download.js     ★ PC 앱 버전 상수(MAC_VERSION/WIN_VERSION)와 다운로드 URL
  stores.js       ★ 모바일 스토어 URL·기기 판별·QR 리다이렉트 스크립트
  changelog-data.js ★ PC 버전 업데이트 기록 데이터
  blocks.js       레거시 콘텐츠 블록 빌더 (현재 어떤 라우트도 안 씀)
  metadata.js     추출된 메타 → Next Metadata 매핑
  fonts.js        웹폰트 CSS 주소. Source Serif Pro(전 언어)·Noto Serif SC(간체)는
                  셀프 호스팅, 한글·일본어·번체 세리프는 Google Fonts
  phrases.js      일본어·중국어 카피의 구(句) 경계 표시. 문자열 속 "|" 를
                  phrases() 가 <wbr> 로 바꾸고(home.css :lang(ja)·:lang(zh-TW)·
                  :lang(zh-CN) 의 keep-all 과 짝),
                  plain() 은 aria-label·목차·document.title 용으로 지움
scripts/          extract.mjs(이관), make-qr.mjs(QR SVG 생성),
                  verify.mjs(out/ 점검 — 전 페이지 존재, anchors.json 에 고정한
                  레거시 블록 id 앵커, 앱이 여는 FAQ 딥링크(APP_DEEP_LINKS),
                  PC 다운로드 링크, 루트 파일), anchors.json(페이지별 앵커 스냅샷)
public/           assets(css/images/fonts)·favicon·robots·sitemap·CNAME·검색엔진 인증 파일
                  assets/fonts/ = 셀프 호스팅 웹폰트(Source Serif Pro·Noto Serif SC).
                  Google Fonts 파일 무수정 복사본 + url() 만 바꾼 CSS + OFL.txt.
                  본토에서 Google 렌더 차단으로 빈 화면이 되는 것을 막음(lib/fonts.js)
```

## 자주 하는 작업

### PC 앱 새 버전 릴리스
1. `lib/download.js` 의 `MAC_VERSION` / `WIN_VERSION` 수정
2. `lib/changelog-data.js` 의 `logs` 배열 맨 앞에 새 항목 추가 (9개 언어)

### 기존 페이지 문구 수정
본문 문구는 언어별 컴포넌트의 JSX 에 있습니다 — 예: 한국어 FAQ 는
`components/faq/FaqKo.js`, 영어 홈은 `components/home/HomeEn.js`. 다국어 패리티: 같은
수정을 10개 언어 컴포넌트에 반영해야 합니다. 섹션·질문을 새로 넣을 때도 해당
컴포넌트에 JSX 로 추가합니다.

제목·설명 등 메타는 `content/<lang>/<page>.json` 의 `meta` 를 고치고, 레포 루트의
레거시 HTML(`<lang>/…/index.html` 의 `<head>`)도 같이 고쳐야 `npm run extract` 가
되돌리지 않습니다.

### 새 페이지 추가
1. `content/<lang>/<새페이지>.json` 생성 — 기존 페이지 JSON을 복사해 `meta`(title,
   description, og, hreflang, canonical)를 수정 (`blocks` 는 쓰이지 않음)
2. 영어는 `app/(home)/<경로>/page.js`, 나머지 언어는 각 언어 그룹의
   `app/(<lang>)/<lang>/<경로>/page.js` 를 기존 라우트 파일 복사로 생성하고,
   본문은 언어별 컴포넌트(`components/<영역>/<이름><Lang>.js`)로 작성
3. `public/sitemap.xml` 에 URL 추가, 관련 페이지 hreflang/언어 스위처 링크 갱신
4. `scripts/verify.mjs` 의 `PAGES`·`REDESIGNED` 에 추가하고 빌드 후
   `node scripts/verify.mjs --update-anchors` 로 앵커 스냅샷 갱신

### 앵커 ID (중요)
FAQ·개인정보처리방침·가이드·PC 다운로드의 섹션·질문 `id`(레거시 Notion 블록 id,
32자리 16진수)는 옛 `/…#id` 링크와 앱 도움말 버튼의 딥링크가 사용합니다.
**절대 변경하지 마세요.** `npm run verify` 가 `scripts/anchors.json` 에 고정된 앵커가
모두 남아 있는지, 앱이 여는 FAQ 앵커(`verify.mjs` 의 `APP_DEEP_LINKS`)가 있는지
검사합니다. 앵커가 사라졌다는 오류를 `--update-anchors` 로 덮지 마세요 — 스냅샷
갱신은 페이지·언어를 추가했을 때만 합니다. 앱의 딥링크 주소가 바뀌면
`APP_DEEP_LINKS` 도 함께 고칩니다(앱 레포 로케일의 `app.faqSyncFilesUrl`).

## 배포

`.github/workflows/deploy.yml` 이 main 푸시 시 빌드 후 GitHub Pages로 배포합니다.
최초 1회 설정: 레포 Settings → Pages → Source 를 **GitHub Actions** 로 변경.
커스텀 도메인은 `public/CNAME`(pencake.app)으로 유지됩니다.
