# Asiana Homepage Archive

아시아나항공 한국어 홈페이지를 재현하는 비공식 퍼블리싱 데모입니다. 실제 항공권 예약, 결제와 회원 인증은 제공하지 않습니다.

## 실행

Node.js 26.15.0과 npm을 사용합니다.

```sh
nvm use
npm ci
npm run dev
```

## 명령

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
npm run generate
```

`build`는 `.output/server/index.mjs`를 생성하는 SSR 서버 빌드이며 `node .output/server/index.mjs`로 실행합니다. 정적 호스팅은 `generate`의 `.output/public/`을 사용합니다.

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
reference/                참고 원본 CSS와 출처
```

`CLAUDE.md`의 개발 규칙을 적용하되 포트폴리오 디자인 시스템은 제외합니다. 기존 BEM 클래스와 아시아나 이미지를 유지합니다. 브라우저에서 직접 확인한 범위는 [확인 기록](docs/reference.md)에 구분했습니다.

## 원본과 권리

[원본 홈페이지](https://flyasiana.com/C/KR/KO/index)의 상표, 로고, 이미지와 콘텐츠 권리는 각 권리자에게 있습니다. 아시아나항공과 공식적인 관계가 없는 개인 프로젝트이며 자산의 별도 이용 권한을 부여하지 않습니다.
