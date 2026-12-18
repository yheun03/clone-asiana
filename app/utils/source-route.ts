import routes from '~/data/source-routes.json'

const preservedRoutes: Record<string, string> = routes

// 보존 문서의 CMS 주소를 현재 Vue 페이지로 연결합니다.
export function sourceRoute(target: string): string {
  if (target.startsWith('CM')) target = `/C/KR/KO/menu/id/${target}`
  const url = new URL(target, 'https://flyasiana.com')
  url.pathname = url.pathname.replace('/cms/contents/menu/', '/menu/id/')
  if (preservedRoutes[url.pathname]) {
    const local = new URL(preservedRoutes[url.pathname]!, 'https://flyasiana.com')
    for (const [key, value] of url.searchParams) {
      if (!local.searchParams.has(key)) local.searchParams.set(key, value)
    }
    return `${local.pathname}${local.search}${url.hash}`
  }
  if (url.pathname.startsWith('/I/') || /login|myasiana/i.test(url.pathname)) return '/login'
  if (url.pathname === '/C/KR/KO/index') return '/'
  return url.href
}
