import fs from 'node:fs'
import path from 'node:path'
import { parseFragment, serialize, serializeOuter } from 'parse5'

// 보존 폴더는 읽기만 합니다. 실행 결과는 Vue 화면과 로컬 자산에 작성합니다.
const archive = 'reference/archive/2026-12-16'
const navigation = JSON.parse(fs.readFileSync('app/data/navigation.json', 'utf8'))
const initial = JSON.parse(fs.readFileSync(`${archive}/original-pages.json`, 'utf8')).pages
const records = fs
  .readdirSync(`${archive}/page-dom`)
  .map((file) => JSON.parse(fs.readFileSync(`${archive}/page-dom/${file}`, 'utf8')))
const assets = JSON.parse(fs.readFileSync(`${archive}/asset-index.json`, 'utf8'))
const walk = (node) => [node, ...(node.childNodes ?? []).flatMap(walk)]
const attr = (node, key) => node?.attrs?.find((item) => item.name === key)?.value ?? ''
const classes = (node) => attr(node, 'class').split(/\s+/)
const has = (node, name) => classes(node).includes(name)
const direct = (node, name) =>
  (node.childNodes ?? []).filter((child) => child.tagName && has(child, name))
const text = (node) =>
  walk(node)
    .filter((child) => child.nodeName === '#text')
    .map((child) => child.value)
    .join('')
    .trim()
const set = (node, key, value) => {
  node.attrs ??= []
  node.attrs = node.attrs.filter((item) => item.name !== key)
  node.attrs.push({ name: key, value })
}
const remove = (node) => {
  if (node.parentNode)
    node.parentNode.childNodes = node.parentNode.childNodes.filter((child) => child !== node)
}
const removeClass = (node, ...names) =>
  set(
    node,
    'class',
    classes(node)
      .filter((name) => name && !names.includes(name))
      .join(' '),
  )
const quote = (value) => "'" + value.replaceAll('\\', '\\\\').replaceAll("'", "\\'") + "'"
const write = (file, content) => {
  if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== content)
    fs.writeFileSync(file, content)
}
const absolute = (value, base) => {
  try {
    return new URL(value, base).href
  } catch {
    return value
  }
}
const assetMap = {}
fs.mkdirSync('public/assets/original', { recursive: true })
for (const asset of assets) {
  if (/\.css$/i.test(asset.file)) continue
  const file = `assets/original/${path.basename(asset.file)}`
  if (!fs.existsSync(`public/${file}`))
    fs.copyFileSync(`${archive}/${asset.file}`, `public/${file}`)
  assetMap[asset.source] = `/${file}`
}
write('app/data/original-assets.json', JSON.stringify(assetMap, null, 2) + '\n')
const styles = [
  'reset',
  'layout',
  'common',
  'static',
  'flyasiana',
  'cabin',
  'slick',
  'club_asis',
  'jquery.mThumbnailScroller',
]
for (const name of styles) {
  const asset = assets.find((item) => item.source.endsWith(`/css/${name}.css`))
  if (!asset) continue
  let css = fs
    .readFileSync(`${archive}/${asset.file}`, 'utf8')
    .replace(/@charset[^;]+;/g, '')
    .replace(/@import[^;]+;/g, '')
    .replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, (match, _, value) => {
      if (value.startsWith('data:') || value.startsWith('#')) return match
      const url = absolute(value, asset.source)
      return assetMap[url] ? `url('${assetMap[url]}')` : 'none'
    })
  // IE 전용 문법은 현대 Sass 구문과 충돌하므로 파생 스타일에서만 제외합니다.
  css = css
    .replace(/([;{])\s*\*[a-z-]+\s*:[^;}]*;?/gi, '$1')
    .replace(/@media screen\\0\s*\{[\s\S]*?\n\}/g, '')
  write(
    `app/assets/styles/original/_${name.replaceAll('.', '-')}.scss`,
    `// 보존된 ${name}.css의 로컬 자산 경로를 사용하는 파생 스타일\n${css}`,
  )
}

const routes = {}
for (const item of navigation) {
  routes[new URL(item.source).pathname] = item.path
}
const collection = []
for (let index = 0; index < 72; index++) {
  const saved = records.filter(
    (record) => record.index === index || record.index === `${index}-tab`,
  )
  const defaultRecord = saved.find((record) => record.index === index)
  const old = initial.find((record) => record.index === index)
  if (!defaultRecord && !old) continue
  const fallback = old?.variants[0]
  const base = defaultRecord ?? {
    ...fallback,
    source: old.entry.source,
    html: `<div id="container" class="container apply">${fallback.html}</div>`,
  }
  const tree = parseFragment(base.html)
  const container = walk(tree).find((node) => attr(node, 'id') === 'container')
  if (!container) continue
  const cms = walk(container).find((node) => has(node, 'cms_tab'))
  const topArea = cms?.parentNode
  const topHolder = topArea && direct(topArea, 'tab_container')[0]
  const topTabs = base.tabs ?? fallback?.tabs ?? []
  const panels = new Map()
  for (const record of [base, ...saved]) {
    const nodes = walk(parseFragment(record.html))
    const head = nodes.find((node) => has(node, 'cms_tab'))
    const holder = head && direct(head.parentNode, 'tab_container')[0]
    const body = holder && direct(holder, 'tab_cate')[0]
    if (!body) continue
    let tabIndex = topTabs.findIndex((tab) => tab.url === record.source)
    if (tabIndex < 0) {
      const list = walk(head).filter((node) => node.tagName === 'li')
      tabIndex = Math.max(
        0,
        list.findIndex((node) => has(node, 'on')),
      )
    }
    panels.set(tabIndex, { html: serialize(body), url: record.url })
  }
  routes[new URL(base.url).pathname] = navigation[index].path
  if (old?.entry.source) routes[new URL(old.entry.source).pathname] = navigation[index].path
  topTabs.forEach((tab, tabIndex) => {
    routes[new URL(tab.url).pathname] =
      navigation[index].path + (tabIndex ? `?tab=${tabIndex}` : '')
  })
  collection.push({ index, base, container, topArea, topHolder, topTabs, panels, saved })
}
write('app/data/source-routes.json', JSON.stringify(routes, null, 2) + '\n')
const report = []
const pageStyles = []
for (const record of collection) {
  const { index, base, container, topTabs, topHolder, panels, saved } = record
  const page = navigation[index]
  const originalClass = attr(container, 'class')
  const inlineStyles = new Set(
    initial.find((item) => item.index === index)?.variants[0]?.inlineStyles ?? [],
  )
  walk(container)
    .filter((node) => node.tagName === 'style')
    .forEach((node) => inlineStyles.add(text(node)))
  if (inlineStyles.size)
    pageStyles.push(
      `.original-page--${page.slug} .original-guide {\n${[...inlineStyles].join('\n')}\n}`,
    )

  const popupNodes = new Map()
  for (const dom of [base, ...saved]) {
    for (const node of walk(parseFragment(dom.html)).filter(
      (node) => has(node, 'layer_wrap') && attr(node, 'id') && !has(node, 'language_area'),
    )) {
      popupNodes.set(attr(node, 'id'), serializeOuter(node))
    }
  }
  // 같은 문서에 있던 레이어는 본문과 분리하여 한 번만 보관합니다.
  for (const node of walk(container).filter((node) => has(node, 'layer_wrap'))) remove(node)
  if (topHolder && topTabs.length > 1) {
    topHolder.childNodes = []
    topTabs.forEach((tab, i) => {
      const html =
        panels.get(i)?.html ??
        '<p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>'
      const node = parseFragment(`<div class="tab_cate on" v-if="activeTab === ${i}">${html}</div>`)
        .childNodes[0]
      node.parentNode = topHolder
      topHolder.childNodes.push(node)
    })
    const cms = walk(container).find((node) => has(node, 'cms_tab'))
    const list = walk(cms).filter((node) => node.tagName === 'li')
    list.forEach((node, i) => {
      removeClass(node, 'on')
      set(node, ':class', `{ on: activeTab === ${i} }`)
      const anchor = walk(node).find((child) => child.tagName === 'a')
      if (anchor) {
        set(anchor, ':aria-selected', `activeTab === ${i}`)
      }
    })
  }
  const tree = parseFragment(serialize(container) + [...popupNodes.values()].join('\n'))
  const state = {}
  let counter = 0
  const key = (name) => {
    const value = `${name}-${counter++}`
    state[value] = 0
    return value
  }
  const activate = (node, id, i) => {
    removeClass(node, 'on', 'blind')
    set(node, ':class', `{ on: selected[${quote(id)}] === ${i} }`)
    set(node, 'v-show', `selected[${quote(id)}] === ${i}`)
  }
  const click = (node, expression) => set(node, '@click.prevent', expression)
  for (const node of [...walk(tree)]) {
    if (!node.tagName) continue
    const handler = attr(node, 'onclick')
    if (
      ['script', 'style', 'iframe', 'object', 'embed', 'meta', 'link'].includes(node.tagName) ||
      (node.tagName === 'input' && ['hidden', 'password'].includes(attr(node, 'type')))
    ) {
      remove(node)
      continue
    }
    node.attrs = node.attrs.filter(
      (item) =>
        !item.name.startsWith('on') &&
        !['action', 'formaction', 'method', 'srcset'].includes(item.name),
    )
    if (node.tagName === 'form') set(node, '@submit.prevent', 'showNotice()')
    if (node.tagName === 'img' && attr(node, 'src')) {
      set(node, ':src', `image(${quote(absolute(attr(node, 'src'), base.url))})`)
      node.attrs = node.attrs.filter((item) => item.name !== 'src')
    }
    const style = attr(node, 'style')
    if (style.includes('url('))
      set(
        node,
        'style',
        style.replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, (_, __, value) => {
          const url = absolute(value, base.url)
          return assetMap[url] ? `url(${assetMap[url]})` : 'none'
        }),
      )
    const pop = handler.match(/openLayerPopup\(['"]([^'"]+)/)
    const move = handler.match(/(?:linkConvert|window\.open|\$\.menu\.move)\(['"]([^'"]+)/)
    const cms = attr(node, 'data-cms-url')
    if (pop) click(node, `popup = ${quote(pop[1])}`)
    else if (move) click(node, `go(${quote(move[1])})`)
    else if (cms) click(node, `go(${quote(cms)})`)
    const href = attr(node, 'href')
    if (href.startsWith('javascript:')) set(node, 'href', '#')
    if (href && !attr(node, '@click.prevent')) {
      if (href.startsWith('javascript:')) {
        set(node, 'href', '#')
        click(node, '')
      } else if (!href.startsWith('#')) {
        const url = absolute(href, base.url)
        if (assetMap[url]) set(node, ':href', `image(${quote(url)})`)
        else if (url.startsWith('https://flyasiana.com/')) {
          set(node, 'href', routes[new URL(url).pathname] ?? '#')
          click(node, `go(${quote(url)})`)
        }
      }
    }
    if (attr(node, ':href')) node.attrs = node.attrs.filter((item) => item.name !== 'href')
    if (node.tagName === 'a' && !attr(node, 'href')) set(node, 'href', '#')
    if (node.tagName === 'button') set(node, 'type', 'button')
    for (const boolean of ['disabled', 'selected', 'checked', 'multiple', 'readonly']) {
      if (node.attrs.some((item) => item.name === boolean)) {
        node.attrs = node.attrs.filter((item) => item.name !== boolean)
        set(node, ':' + boolean, 'true')
      }
    }
    if (node.tagName === 'input') set(node, 'autocomplete', 'off')
    if (has(node, 'layer_wrap')) {
      const id = attr(node, 'id')
      set(node, 'v-if', `popup === ${quote(id)}`)
      set(node, 'style', 'display: block')
      set(node, 'role', 'dialog')
      set(node, 'aria-modal', 'true')
      set(
        node,
        'aria-label',
        text(walk(node).find((child) => ['h3', 'h4'].includes(child.tagName)) ?? node).slice(0, 80),
      )
    }
    if (['dim_layer', 'dim_close', 'layer_close'].some((name) => has(node, name)))
      click(node, "popup = ''")
  }
  const nodes = walk(tree)
  for (const area of nodes.filter(
    (node) => has(node, 'tab_area') && !direct(node, 'cms_tab').length,
  )) {
    const head = direct(area, 'tab_indicator')[0]
    const holder = direct(area, 'tab_container')[0]
    const panels = holder && direct(holder, 'tab_cate')
    const buttons = head && walk(head).filter((node) => node.tagName === 'li')
    if (!panels || !buttons || panels.length < 2 || panels.length !== buttons.length) continue
    const id = key('tab')
    state[id] = Math.max(
      0,
      panels.findIndex((node) => has(node, 'on')),
    )
    panels.forEach((node, i) => activate(node, id, i))
    buttons.forEach((node, i) => {
      removeClass(node, 'on')
      set(node, ':class', `{ on: selected[${quote(id)}] === ${i} }`)
      const button = walk(node).find((child) => child.tagName === 'a')
      if (button) {
        click(button, `selected[${quote(id)}] = ${i}`)
        set(button, ':aria-selected', `selected[${quote(id)}] === ${i}`)
      }
    })
  }
  for (const faq of nodes.filter((node) => has(node, 'faq_wrap'))) {
    const trigger = walk(faq).find((node) => has(node, 'acco_tit'))
    const button = trigger && walk(trigger).find((node) => node.tagName === 'a')
    const content = walk(faq).find((node) => has(node, 'acco_cont'))
    if (!button || !content) continue
    const id = key('faq')
    state[id] = has(faq, 'on') ? 1 : 0
    removeClass(faq, 'on')
    click(button, `selected[${quote(id)}] = selected[${quote(id)}] ? 0 : 1`)
    set(button, ':aria-expanded', `Boolean(selected[${quote(id)}])`)
    set(faq, ':class', `{ on: Boolean(selected[${quote(id)}]) }`)
    set(content, ':style', `{ display: selected[${quote(id)}] ? 'block' : 'none' }`)
    const label = walk(button).find((node) => has(node, 'btn_faq_toggle'))
    if (label)
      label.childNodes = parseFragment(
        `{{ selected[${quote(id)}] ? '내용 접기' : '내용 펼치기' }}`,
      ).childNodes
  }
  for (const wrap of nodes.filter((node) => has(node, 'tab_page_wrap'))) {
    const panels = direct(wrap, 'page_cont')
    if (panels.length < 2) continue
    const id = key('page')
    panels.forEach((node, i) => activate(node, id, i))
    const paging = walk(wrap).find((node) => has(node, 'paging'))
    if (paging) {
      walk(paging)
        .filter((node) => node.tagName === 'a')
        .forEach((node, i) => {
          removeClass(node, 'on')
          set(node, ':class', `{ on: selected[${quote(id)}] === ${i} }`)
          click(node, `selected[${quote(id)}] = ${i}`)
        })
      for (const button of walk(paging).filter((node) => node.tagName === 'button'))
        click(
          button,
          `selected[${quote(id)}] = Math.${has(button, 'btn_prev') ? `max(0, selected[${quote(id)}]! - 1)` : `min(${panels.length - 1}, selected[${quote(id)}]! + 1)`}`,
        )
    }
  }
  for (const slider of nodes.filter((node) => has(node, 'step_slide_wrap'))) {
    const menu = walk(slider).find((node) => has(node, 'step_slide_menu'))
    const buttons = menu && walk(menu).filter((node) => node.tagName === 'a')
    if (!buttons?.length) continue
    const id = key('step')
    buttons.forEach((node, i) => {
      removeClass(node, 'on')
      set(node, ':class', `{ on: selected[${quote(id)}] === ${i} }`)
      click(node, `selected[${quote(id)}] = ${i}`)
    })
    for (const holder of walk(slider).filter(
      (node) => has(node, 'left_inner') || has(node, 'right_inner'),
    ))
      direct(holder, 'step_slide_cont').forEach((node, i) => {
        removeClass(node, 'blind')
        set(node, 'v-show', `selected[${quote(id)}] === ${i}`)
      })
    for (const button of walk(slider).filter((node) => has(node, 'btn_arr')))
      click(
        button,
        `selected[${quote(id)}] = (selected[${quote(id)}]! + ${has(button, 'before') ? buttons.length - 1 : 1}) % ${buttons.length}`,
      )
  }
  for (const view of nodes.filter((node) => has(node, 'airplane_view'))) {
    const floors = walk(view).filter((node) => has(node, 'airplane_floor'))
    if (floors.length < 2) continue
    const id = key('floor')
    floors.forEach((node, i) => activate(node, id, i))
    for (const button of walk(view).filter((node) => has(node, 'btn_toggle_square'))) {
      const i = /2F/.test(text(button)) ? 1 : 0
      removeClass(button, 'on')
      set(button, ':class', `{ on: selected[${quote(id)}] === ${i} }`)
      click(button, `selected[${quote(id)}] = ${i}`)
    }
  }
  for (const slider of nodes.filter((node) => has(node, 'swiper-container'))) {
    const slides = walk(slider).filter(
      (node) => has(node, 'swiper-slide') && !has(node, 'swiper-slide-duplicate'),
    )
    if (slides.length < 2) continue
    const id = key('slide')
    walk(slider)
      .filter((node) => has(node, 'swiper-slide-duplicate'))
      .forEach(remove)
    slides.forEach((node, i) => set(node, 'v-show', `selected[${quote(id)}] === ${i}`))
    for (const button of walk(slider).filter(
      (node) => has(node, 'swiper-button-prev') || has(node, 'swiper-button-next'),
    ))
      click(
        button,
        `selected[${quote(id)}] = (selected[${quote(id)}]! + ${has(button, 'swiper-button-prev') ? slides.length - 1 : 1}) % ${slides.length}`,
      )
  }
  for (const select of nodes.filter(
    (node) => node.tagName === 'select' && attr(node, 'title') === '다른 기종',
  ))
    set(select, '@change', 'changeAircraft($event)')
  // 보존 DOM에 남은 인라인 슬라이더 이동값을 제거합니다.
  for (const node of nodes.filter((node) => has(node, 'swiper-wrapper')))
    node.attrs = node.attrs.filter((item) => item.name !== 'style')
  // CMS 탭의 주소도 실제 로컬 경로로 남겨 새 탭과 정적 배포에서 유지합니다.
  for (const node of nodes.filter((node) => node.tagName === 'a')) {
    const href = attr(node, 'href')
    if (!href || href.startsWith('#') || href.startsWith('javascript:')) continue
    const mapped = routes[new URL(href, base.url).pathname]
    if (mapped) {
      node.tagName = 'NuxtLink'
      node.nodeName = 'NuxtLink'
      node.attrs = node.attrs.filter((item) => item.name !== 'href')
      set(node, 'to', mapped)
    }
  }
  for (const node of walk(tree).filter((node) => node.nodeName === '#comment')) remove(node)
  let html = serialize(tree)
    .replaceAll('{{', '&#123;&#123;')
    // eslint-disable-next-line no-control-regex -- 보존 마크업의 제어 문자만 제거합니다.
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u00a0\u2000-\u200f\ufeff]/g, ' ')
  let setup = "import type { GuidePage } from '~/types/guide'\n"
  if (html.includes('image(')) setup += "import { image } from '~/constants/assets'\n"
  if (html.includes('go(') || html.includes('changeAircraft'))
    setup += "import { sourceRoute } from '~/utils/source-route'\n"
  setup += "defineProps<{ page: GuidePage }>()\nconst popup = ref('')\n"
  if (topTabs.length > 1)
    setup += `const route = useRoute()\nconst activeTab = computed(() => Math.max(0, Math.min(${topTabs.length - 1}, Number(route.query.tab) || 0)))\n`
  if (html.includes('selected['))
    setup += `const selected = ref<Record<string, number>>(${JSON.stringify(state)})\n`
  if (html.includes('go(') || html.includes('changeAircraft'))
    setup +=
      'function go(target: string) { const to = sourceRoute(target); navigateTo(to, { external: /^https?:/.test(to) }) }\n'
  if (html.includes('changeAircraft'))
    setup +=
      "function changeAircraft(event: Event) { const value = (event.target as HTMLSelectElement).value; if (value !== '0') go(value) }\n"
  if (html.includes('showNotice'))
    setup +=
      "function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }\n"
  const source = `<script setup lang="ts">\n${setup}</script>\n\n<template>\n<AppOriginalGuide :page="page" container-class="${originalClass}" :popup="popup" @close="popup = ''">\n${html}\n</AppOriginalGuide>\n</template>\n`
  write(
    `app/components/pages/original/AppOriginal${page.slug
      .split('-')
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join('')}.vue`,
    source,
  )
  report.push({
    slug: page.slug,
    index,
    tabs: topTabs.map((tab, i) => ({ label: tab.label, available: panels.has(i) })),
    source: base.url,
  })
}
write('app/data/original-pages.json', JSON.stringify(report, null, 2) + '\n')
console.log(`Vue pages: ${report.length}, original asset URLs: ${Object.keys(assetMap).length}`)

write(
  'app/assets/styles/original/_page-overrides.scss',
  pageStyles.join('\n').replace(/url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g, (_, __, value) => {
    const url = absolute(value, 'https://flyasiana.com/C/KR/KO/index')
    return assetMap[url] ? `url('${assetMap[url]}')` : 'none'
  }),
)
