# 검색 노출과 사이트 맵 설정

## 반영한 내용

- 전역 `noindex,nofollow`를 제거하고, 홈과 보존 안내 63개 및 사이트 맵의 색인을 허용합니다.
- 로그인, 예매 단계, 마이페이지와 서버 조회 데모는 `noindex, follow`를 사용합니다.
- 각 페이지에 한국어 제목, 비공식 보존 자료임을 명시한 설명, 실제 공개 주소의 canonical과 OG URL을 사용합니다.
- 보존된 원본 OG 이미지 1,200 x 1,200, 파비콘과 Twitter summary 카드를 유지합니다. OG 제목과 설명은 현재 페이지에 맞춥니다.
- `WebSite`, `WebPage` 또는 `CollectionPage`, `BreadcrumbList` 구조화 데이터를 생성합니다. 실제 항공사나 발권 서비스로 표시하지 않습니다.
- 공개 페이지 65개를 XML sitemap에 넣습니다. 정적 호스팅에서 같은 HTML을 사용하는 `?tab=`와 검색 매개변수는 기본 canonical로 통합합니다.
- `/sitemap/`에 프로젝트 설명과 실제 안내 링크를 제공하고 푸터에 연결합니다.
- `llms.txt`에 자료 범위와 공개 링크를 제공합니다. 검색엔진의 필수 파일이나 AI 검색 노출을 보장하는 기능은 아닙니다.

공개 주소:

- [홈](https://yheun03.github.io/clone-asiana/)
- [XML sitemap](https://yheun03.github.io/clone-asiana/sitemap.xml)
- [사람이 읽는 사이트 맵](https://yheun03.github.io/clone-asiana/sitemap/)
- [텍스트 안내](https://yheun03.github.io/clone-asiana/llms.txt)

## 빌드와 자동 생성

`npm run seo:generate`로 `public/sitemap.xml`, `public/robots.txt`, `public/llms.txt`를 생성합니다. `dev`, `build`, `generate`와 기존 `npm run deploy`에서도 실행됩니다.

페이지 목록은 보존 페이지 데이터에서 읽습니다. 검색엔진에 잘못된 갱신일을 전달하지 않도록 실제 콘텐츠 변경 시각을 추적하지 않는 `lastmod`와 불필요한 `priority`, `changefreq`는 넣지 않습니다.

## 검색엔진에 등록하기

코드 변경과 배포만으로 검색 결과의 노출 시점이나 순위를 정할 수 없습니다. 검색엔진 계정의 소유권 인증과 sitemap 제출은 별도 단계이며, 이 작업에서 제출 완료로 처리하지 않습니다.

1. [Google Search Console](https://search.google.com/search-console/)에서 URL 접두어 속성 `https://yheun03.github.io/clone-asiana/`를 등록합니다.
2. HTML 태그 인증을 선택하고 발급된 메타 태그의 `content` 값을 `NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION` 환경변수에 지정한 뒤 `npm run deploy`로 배포합니다. 이미 다른 방식으로 인증했다면 생략합니다.
3. 소유권 확인 후 Sitemaps 메뉴에 `https://yheun03.github.io/clone-asiana/sitemap.xml`을 제출합니다. URL 검사에서 홈의 색인 생성도 요청할 수 있습니다.
4. [Bing Webmaster Tools](https://www.bing.com/webmasters/)에서도 같은 sitemap을 제출합니다. 메타 태그를 사용하는 경우 `NUXT_PUBLIC_BING_SITE_VERIFICATION` 값을 지정합니다.
5. [네이버 서치어드바이저](https://searchadvisor.naver.com/) 인증 태그는 `NUXT_PUBLIC_NAVER_SITE_VERIFICATION` 값으로 지정할 수 있습니다. 실제 사이트 등록 가능 범위는 등록 화면에서 확인합니다.

인증 코드는 발급받은 실제 값만 사용합니다. 현재 설정에는 빈 기본값만 있고, 값이 없으면 인증 메타 태그를 출력하지 않습니다.

## GitHub Pages의 robots.txt 위치

프로젝트가 `/clone-asiana/` 아래에 있으므로 이 저장소가 제공하는 `/clone-asiana/robots.txt`는 도메인 전체에 적용되는 robots.txt가 아닙니다. 크롤러가 읽는 위치는 `https://yheun03.github.io/robots.txt`입니다.

이 작업은 다른 저장소나 도메인 루트의 정책을 변경하지 않습니다. 루트 robots.txt를 관리한다면 기존 규칙을 유지한 채 다음 줄을 추가할 수 있습니다.

```text
Sitemap: https://yheun03.github.io/clone-asiana/sitemap.xml
```

루트 파일을 변경하지 않더라도 Search Console과 Bing Webmaster Tools에 sitemap을 직접 제출할 수 있습니다. 개별 페이지의 색인 정책은 HTML robots 메타로 제공합니다.

## GEO와 AEO 적용 범위

검색 및 답변 시스템이 자료의 의미를 파악할 수 있도록 실제 HTML 본문, 명확한 프로젝트 설명, 내부 링크, 구조화 데이터와 sitemap을 제공합니다. 별도의 AI 검색 순위 메타 태그나 보장 문구는 추가하지 않습니다. 항공권 가격, 실시간 운항편, 리뷰나 평가를 만들어 넣지 않습니다.

검색과 AI 기능 모두 기본적인 크롤링 및 색인 요건을 따르며, 적용만으로 노출이 보장되지는 않습니다. [Google AI 검색 안내](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google sitemap 안내](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [Google robots.txt 위치 안내](https://developers.google.com/crawling/docs/robots-txt/create-robots-txt), [Bing sitemap 안내](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/)를 참고했습니다.

## 검증

- 단위 테스트 96개, TypeScript 검사와 ESLint 통과
- GitHub Pages 정적 생성 통과
- 색인 대상 HTML 65개에서 canonical, robots, 설명, OG와 JSON-LD를 검사
- 로그인, 예매, 결제, 마이페이지와 스케줄 데모의 `noindex` 검사
- 실제 `/clone-asiana/` 경로의 정적 브라우저에서 사이트 맵과 공항 안내 이동 및 메타 정보 확인

## 배포 확인

기존 `npm run deploy`로 `gh-pages`에 업로드했습니다. 실제 공개 홈에서 `index, follow`, canonical, 원본 OG 이미지와 JSON-LD를 확인했고, 공개 XML sitemap에서 `<loc>` 65개가 표시되는 것을 브라우저로 확인했습니다. 공개 사이트 맵 페이지와 공항 안내 페이지 사이의 이동도 검증했습니다.

구현 커밋은 `f3924f0`, 푸터 연결은 `cae85f2`입니다. 검색엔진 계정의 소유권 확인이나 sitemap 제출은 완료하지 않았습니다.

보존 원본 SHA-256 1,618개를 다시 대조했고 불일치는 0개입니다. 기존 `CLAUDE.md` 삭제는 이번 커밋에서 제외했습니다.
