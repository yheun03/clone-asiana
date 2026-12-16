# Asiana Homepage Archive

아시아나항공 한국어 홈페이지를 재현하는 비공식 퍼블리싱 데모입니다. 실제 항공권 예약, 결제와 회원 인증은 제공하지 않습니다.

## 실행

Node.js 24.19.0과 npm을 기준으로 실행합니다. 이미 이 버전이 설치되어 있다면 별도 Node 업그레이드 없이 실행할 수 있습니다.

```sh
npm ci
npm run dev
```

## 명령

```sh
npm run check
npm run test:unit
npm run typecheck
npm run lint
npm run build
npm run preview
npm run generate
```

`build`는 `.output/server/index.mjs`를 생성하는 SSR 서버 빌드이며 `node .output/server/index.mjs`로 실행합니다. 정적 호스팅은 `generate`의 `.output/public/`을 사용합니다.

## GitHub Pages 배포

```sh
npm run deploy
```

현재 로컬 소스를 `/cloneAsiana/` 경로로 정적 빌드하고 `yheun03/cloneAsiana`의 `gh-pages` 브랜치에 업로드합니다. 최초 배포 시 Pages 소스도 해당 브랜치로 연결합니다. Git 원격 저장소 쓰기 권한과 [GitHub CLI](https://cli.github.com/) 로그인이 필요합니다. 인증이 안 되어 있다면 `gh auth login`을 먼저 실행합니다.

배포 주소: [https://yheun03.github.io/cloneAsiana/](https://yheun03.github.io/cloneAsiana/)

공개 업로드 없이 배포용 빌드만 검사하려면 `npm run generate:pages`를 실행합니다. 빌드 결과는 `.output/public/`이며 `.nojekyll`과 직접 주소 진입용 `404.html`을 포함합니다. GitHub Pages에서 동적 예약 상세 주소를 직접 열면 HTTP 상태는 404일 수 있지만 클라이언트 라우터가 해당 화면을 표시합니다.

## 기술과 구조

Vue 3, Nuxt 4, Nuxt 내부 Vite 빌더, TypeScript strict, SCSS, Pinia를 사용합니다. 저장소 루트를 앱 루트로 유지합니다.

```text
app/
  app.vue                 Nuxt 진입점
  layouts/default.vue     공통 화면 틀
  components/layout/      헤더와 푸터
  components/project/     공통 예약 검색
  components/modal/       미연동 기능 안내
  pages/                  파일 기반 페이지
  assets/styles/          기존 SCSS 변수, 기본, 레이아웃, 화면 스타일
  constants/assets.ts     보존 자산 파일명 조회
  data/temp/              퍼블리싱 예제 JSON
  store/booking.ts        화면 사이의 데모 예약 상태
  types/                  예약 데이터 타입
public/assets/            기존 이미지, 로고와 글꼴
reference/                참고 스타일의 SCSS 사본과 출처
```

`CLAUDE.md`의 개발 규칙을 적용하되 포트폴리오 디자인 시스템은 제외합니다. 기존 BEM 클래스와 아시아나 이미지를 유지합니다. 브라우저에서 직접 확인한 범위는 [확인 기록](docs/reference.md)에 구분했습니다.

## 구현 페이지

- `/`: 기존 메인, 배너 전환, 항공권 검색
- `/booking`: 왕복과 편도 항공편, 운임 비교, 날짜 변경, 인원별 합계
- `/booking/passengers`: 인원별 탑승객 정보, 연락처 검증, 데모 정보 채우기
- `/booking/payment`: 여정 확인, 예제 금액 명세, 결제 수단과 필수 확인
- `/booking/complete`: 데모 예약 완료와 여정 요약
- `/my-asiana`: 회원 요약, 예약 필터, 마일리지, 데모 표시 이름
- `/my-asiana/reservations/[id]`: 예약 상세, 데모 취소, 텍스트 여정 확인서 저장

성인 1~4명과 예제 노선을 지원합니다. 실제 운항편, 운임, 로그인, 마일리지 적립, 카드 결제와 발권은 연동하지 않았습니다. 다구간, 소아와 유아 예약, 실제 체크인, 실시간 출도착과 쿠폰은 제공하지 않습니다. 날짜와 공항 선택은 기본 브라우저 컨트롤을 사용합니다.

완료한 예약 요약은 이 탭의 `sessionStorage`에 보관하므로 새로고침 후에도 조회됩니다. 탭을 닫으면 내역이 사라집니다. 탑승객 이름, 생년월일과 연락처는 메모리에만 두고 완료 후 비웁니다. 완료 전 새로고침하면 검색과 입력을 다시 진행해야 합니다.

GNB의 73개 항목은 모두 로컬 경로로 연결했습니다. `/guide/[slug]`에서 메뉴별 안내와 데모 조회를 제공합니다. 전체 경로와 구현 범위는 [GNB 페이지 기록](docs/gnb-pages.md)을 확인하세요.

## 검증

`npm run check`는 Vitest의 예약 상태 검사, TypeScript 검사, ESLint와 운영 빌드를 실행합니다. 브라우저 흐름과 반응형 확인 기록은 [검증 기록](docs/verification.md)에 있습니다.

## 원본과 권리

[원본 홈페이지](https://flyasiana.com/C/KR/KO/index)의 상표, 로고, 이미지와 콘텐츠 권리는 각 권리자에게 있습니다. 아시아나항공과 공식적인 관계가 없는 개인 프로젝트이며 자산의 별도 이용 권한을 부여하지 않습니다.
