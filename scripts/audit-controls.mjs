import fs from 'node:fs'
import path from 'node:path'
import { parseFragment } from 'parse5'

// Read-only inventory. Runtime behavior still requires browser verification.
const walk = (node) => [
  node,
  ...(node.childNodes ?? []).flatMap(walk),
  ...(node.content ? walk(node.content) : []),
]
const attrs = (node) =>
  Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]))
const label = (node) =>
  attrs(node)['aria-label'] ||
  walk(node)
    .filter((item) => item.nodeName === '#text')
    .map((item) => item.value)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim() ||
  attrs(node).value ||
  attrs(node).title ||
  '(이름 없음)'
const files = (directory) =>
  fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? files(path.join(directory, entry.name))
        : entry.name.endsWith('.vue')
          ? [path.join(directory, entry.name)]
          : [],
    )
const result = []
let controls = 0
for (const file of files('app')) {
  const source = fs.readFileSync(file, 'utf8')
  const nodes = walk(parseFragment(source, { sourceCodeLocationInfo: true }))
  const ids = new Set(nodes.map((node) => attrs(node).id).filter(Boolean))
  for (const node of nodes) {
    const a = attrs(node)
    if (
      !['a', 'button', 'nuxtlink', 'area'].includes(node.tagName) &&
      !(node.tagName === 'input' && ['button', 'submit', 'reset', 'image'].includes(a.type))
    )
      continue
    controls++
    if ('disabled' in a || a['aria-disabled'] === 'true') continue
    let parent = node.parentNode
    let form = false
    while (parent) {
      if (
        parent.tagName === 'form' &&
        Object.keys(attrs(parent)).some((key) => key.startsWith('@submit'))
      )
        form = true
      parent = parent.parentNode
    }
    if (form && ['button', 'input'].includes(node.tagName) && !['button', 'reset'].includes(a.type))
      continue
    const events = Object.entries(a).filter(
      ([key]) => key.startsWith('@') || key.startsWith('v-on:'),
    )
    const handler = events.some(([, value]) => value.trim())
    const bound = [':href', 'v-bind:href', ':to', 'v-bind:to', 'to'].some((key) => key in a)
    const href = a.href ?? ''
    let kind = ''
    if (!handler && !bound) {
      if (events.length) kind = 'empty-handler'
      else if (
        ['a', 'area', 'nuxtlink'].includes(node.tagName) &&
        (!href || href === '#' || /^javascript:/i.test(href))
      )
        kind = 'empty-link'
      else if (href.startsWith('#') && !ids.has(href.slice(1)) && a.class !== 'skip-link')
        kind = 'missing-fragment'
      else if (['button', 'input'].includes(node.tagName) && !['submit', 'reset'].includes(a.type))
        kind = 'unbound-button'
    }
    if (kind)
      result.push({
        file,
        line: node.sourceCodeLocation?.startLine,
        kind,
        label: label(node),
        attributes: a,
      })
  }
}
const report = {
  scope: 'app/**/*.vue',
  files: files('app').length,
  controls,
  candidates: result.length,
  items: result,
}
if (process.argv.includes('--json')) console.log(JSON.stringify(report, null, 2))
else {
  for (const item of result) console.log(`${item.file}:${item.line} [${item.kind}] ${item.label}`)
  console.log(
    `${report.files} Vue files, ${controls} control nodes, ${result.length} candidates. Static candidates are not a runtime failure count.`,
  )
}
