import { describe, expect, it } from 'vitest'
import { createSitemap, escapeXml, getSeoPage, getSitemapPages, siteUrl } from '../../shared/seo'

describe('검색용 URL과 색인 정책', () => {
  it('홈과 GitHub Pages 기본 경로를 중복 없이 정규화한다', () => {
    expect(getSeoPage('/').canonical).toBe(siteUrl)
    expect(getSeoPage('/clone-asiana/guide/airport/').canonical).toBe(`${siteUrl}guide/airport/`)
  })

  it('같은 정적 HTML을 사용하는 탭과 추적 매개변수는 기본 페이지로 통합한다', () => {
    const page = getSeoPage('/guide/online-check-in', { tab: '1', utm_source: 'test' })
    expect(page.indexable).toBe(true)
    expect(page.canonical).toBe(`${siteUrl}guide/online-check-in/`)
  })

  it.each([
    '/login',
    '/booking',
    '/booking/payment',
    '/my-asiana',
    '/guide/schedule',
    '/missing-page',
  ])('개인 화면과 데모 또는 없는 경로를 색인 대상에서 제외한다: %s', (path) =>
    expect(getSeoPage(path).indexable).toBe(false),
  )

  it('본문이 없는 탭과 공항 검색 결과를 색인하지 않는다', () => {
    expect(getSeoPage('/guide/partner-mileage', { tab: '1' }).indexable).toBe(false)
    expect(getSeoPage('/guide/airport', { airportCd: 'CAN' }).indexable).toBe(false)
    expect(getSeoPage('/guide/airport', { airportCd: 'ICN' }).indexable).toBe(true)
  })

  it('공개 보존 페이지의 절대 canonical URL만 중복 없이 sitemap에 넣는다', () => {
    const pages = getSitemapPages()
    expect(pages).toHaveLength(65)
    expect(new Set(pages.map((page) => page.canonical)).size).toBe(pages.length)
    expect(pages.every((page) => page.indexable && page.canonical.startsWith(siteUrl))).toBe(true)
    expect(createSitemap()).not.toMatch(/<loc>[^<]*(?:booking|my-asiana|login|\?)/)
    expect(createSitemap()).toContain(`<loc>${siteUrl}guide/airport/</loc>`)
  })

  it('XML 특수문자를 이스케이프한다', () => {
    expect(escapeXml('https://example.com/?a=1&b="<>"')).toBe(
      'https://example.com/?a=1&amp;b=&quot;&lt;&gt;&quot;',
    )
  })
})
