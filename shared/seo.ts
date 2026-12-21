import navigation from '../app/data/navigation.json' with { type: 'json' }
import originals from '../app/data/original-pages.json' with { type: 'json' }

export const siteUrl = 'https://yheun03.github.io/clone-asiana/'
export const siteName = '아시아나항공 홈페이지 아카이브'
export const siteDescription =
  '아시아나항공 한국어 홈페이지의 디자인과 항공권 예약, 공항 안내, 기내 서비스 화면을 보존한 비공식 아카이브입니다. 실제 예약, 결제와 발권은 제공하지 않습니다.'

type Query = Record<string, unknown>

export function getSeoPage(pathname: string, query: Query = {}, base = siteUrl) {
  const root = new URL(base)
  const basePath = root.pathname.replace(/\/$/, '')
  let path = pathname.replace(/\/+$/, '') || '/'
  if (path === basePath) path = '/'
  else if (basePath && path.startsWith(`${basePath}/`)) path = path.slice(basePath.length)
  const entry = navigation.find((item) => item.path === path)
  const original = originals.find((item) => `/guide/${item.slug}` === path)
  const tab = typeof query.tab === 'string' && /^\d+$/.test(query.tab) ? Number(query.tab) : 0
  const selectedTab = original?.tabs[tab]
  const missingTab =
    query.tab !== undefined && (!selectedTab?.available || !/^\d+$/.test(String(query.tab)))
  const missingAirport =
    ['airport', 'lounge'].includes(original?.slug ?? '') &&
    query.airportCd !== undefined &&
    query.airportCd !== 'ICN'
  const indexable =
    (path === '/' || path === '/sitemap' || Boolean(original)) && !missingTab && !missingAirport
  const canonical = new URL(path === '/' ? './' : `${path.replace(/^\/+/, '')}/`, root)
  const label =
    path === '/'
      ? siteName
      : path === '/sitemap'
        ? '사이트 맵'
        : (entry?.title ?? '아시아나항공 데모')
  const pageName = label
  const title =
    path === '/'
      ? '아시아나항공 | 항공권 예약 홈페이지 아카이브'
      : `${pageName} | 아시아나항공 아카이브`
  const description =
    path === '/' || path === '/sitemap'
      ? siteDescription
      : `${pageName}의 보존된 화면과 안내를 확인하세요. 아시아나항공 한국어 홈페이지의 비공식 보존 자료이며 현재 운항 및 서비스 정보와 다를 수 있습니다. 실제 예약과 발권은 제공하지 않습니다.`
  return {
    path,
    title,
    label: pageName,
    description,
    canonical: canonical.href,
    indexable,
    original,
    entry,
    tab,
  }
}

export function getSitemapPages(base = siteUrl) {
  const paths = ['/', '/sitemap', ...originals.map((item) => `/guide/${item.slug}`)]
  const pages = paths.map((path) => getSeoPage(path, {}, base))
  return pages
}

export function escapeXml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}

export function createSitemap(base = siteUrl) {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${getSitemapPages(
    base,
  )
    .map((page) => `  <url><loc>${escapeXml(page.canonical)}</loc></url>`)
    .join('\n')}\n</urlset>\n`
}
