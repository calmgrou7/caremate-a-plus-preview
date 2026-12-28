# 곁에노트(GyeotNote) — 옵션 A+ 프리뷰

컨디션·증상·복약·진료 메모를 날짜별로 정리하는 **개인 메모 도구**의 정적 프리뷰입니다.
의료·진단·처방 도구가 아니며, 보험·GA와 무관한 일반 콘텐츠 개발 사업의 데모입니다.

- 라이브: https://calmgrou7.github.io/caremate-a-plus-preview/
- 진입점: `index.html` (단일 HTML, 외부 통신 없음 — CSP `default-src 'none'`, 같은 출처의 정적 자산만 허용)

## 구성

| 경로 | 내용 |
|---|---|
| `index.html` | 앱 본체(화면·스타일·스크립트 인라인). 해시 라우팅(`#home`, `#report` …) |
| `sw.js` | 서비스워커 — 오프라인 캐시. 캐시 이름 `CACHE_VERSION` |
| `manifest.webmanifest` | PWA 매니페스트(이름·아이콘·테마색) |
| `assets/logo-a2-horizontal.svg` | A-2 가로형 로고(라이트) — 사이드바·모바일 헤더·웰컴·리포트 |
| `assets/logo-a2-horizontal-dark.svg` | A-2 가로형 로고(다크 배경용, 현재 미사용) |
| `assets/logo-a2-mark.svg` | A-2 심볼(파비콘 SVG) |
| `assets/favicon-32.png` | 파비콘 32×32 |
| `assets/apple-touch-icon-180.png` | iOS 홈 화면 아이콘 180×180 |
| `assets/icon-192.png`, `assets/icon-512.png` | PWA 아이콘(둥근 타일, 투명 모서리) |
| `assets/icon-512-maskable.png` | maskable 아이콘(풀블리드) |

## 자산을 바꿀 때

1. 로고·아이콘 파일을 교체합니다.
2. `sw.js`의 `CACHE_VERSION`을 올립니다(예: `gyeotnote-a2-v1-20261229` → 다음 버전).
   activate 단계에서 이전 이름의 캐시는 모두 삭제되고, `index.html`의 `<meta name="app-build">`도 같은 값으로 맞춥니다.
3. `index.html`의 `<link rel="icon">`·`<link rel="manifest">`도 새 파일 이름에 맞춥니다.

## 데모 동작 메모

- 이메일 가입/로그인 시연: 인증코드는 항상 `123456` (실제 메일 발송 없음).
- 건강기록은 브라우저 `localStorage`에만 저장되며 서버로 전송하지 않습니다.
  - 기존 기록과의 호환을 위해 저장 키(`caremate-prototype-v1`, `caremate-a-plus-account-sim-v1`, `caremate-a-plus-device-meta-v1`)는 초기 데모부터 그대로 유지합니다.
- JSON 백업 형식은 `gyeotnote-device-backup`, 파일명은 `gyeotnote-backup-YYYY-MM-DD.json`이며, 이전 형식(`caremate-device-backup`) 파일도 계속 불러올 수 있습니다.
