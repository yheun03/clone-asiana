import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import {
  createSitemap,
  getSitemapPages,
  siteDescription,
  siteName,
  siteUrl,
} from '../shared/seo.ts'

const publicFile = (name: string) => fileURLToPath(new URL(`../public/${name}`, import.meta.url))
writeFileSync(publicFile('sitemap.xml'), createSitemap())
writeFileSync(
  publicFile('robots.txt'),
  `# GitHub Pages project path: install this policy at the host root to control crawlers.\nUser-agent: *\nAllow: /clone-asiana/\n\nSitemap: ${siteUrl}sitemap.xml\n`,
)
writeFileSync(
  publicFile('llms.txt'),
  `# ${siteName}\n\n> ${siteDescription}\n\n## 자료 범위\n\n2026년 12월 16일에 보존한 HTML, 이미지와 스타일을 Vue로 재현한 프로젝트입니다. 아시아나항공의 공식 서비스가 아니며, 현재 운항과 요금에 대한 근거로 사용할 수 없습니다.\n\n## 주요 링크\n\n- [홈](${siteUrl}): 홈페이지 보존 화면\n- [사이트 맵](${siteUrl}sitemap/): 프로젝트 설명과 안내 페이지 목록\n- [XML sitemap](${siteUrl}sitemap.xml): 색인 대상 주소\n\n## 보존된 안내\n\n${getSitemapPages()
    .filter((page) => page.original)
    .map((page) => `- [${page.label}](${page.canonical})`)
    .join('\n')}\n`,
)
console.log(
  `SEO 파일 생성 완료: sitemap.xml (${getSitemapPages().length}개 URL), robots.txt, llms.txt`,
)
