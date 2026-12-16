import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import navigation from '../../app/data/navigation.json'
import assets from '../../app/data/guide-assets.json'
import type { GuidePage } from '../../app/types/guide'

const directory = resolve('app/data/guide')
const pages = readdirSync(directory)
  .filter((file) => file.endsWith('.json'))
  .map((file) => JSON.parse(readFileSync(resolve(directory, file), 'utf8')) as GuidePage)
const paths = new Set(navigation.map((item) => item.path))
const assetMap: Record<string, { path: string; source: string }> = assets

// 메뉴와 본문이 따로 관리되므로 누락된 경로, 잘못된 자산과 표 구조를 검사합니다.
describe('GNB 상세 페이지 연결', () => {
  it('원본의 72개 말단 메뉴와 마일리지 나우 배너를 모두 연결한다', () => {
    expect(navigation).toHaveLength(73)
    expect(paths.size).toBe(73)
    expect(pages).toHaveLength(72)
    expect([...new Set(navigation.map((item) => item.section))]).toEqual([
      '예약',
      '여행 준비',
      '여행',
      '아시아나클럽',
    ])
    for (const item of navigation) {
      if (item.path === '/booking') continue
      const page = pages.find((page) => page.slug === item.slug)
      expect(page, item.title).toBeDefined()
      expect(page?.title).toBe(item.title)
      expect(page?.group).toBe(item.group)
    }
  })
  it.each(pages)('$slug의 탭, 내부 링크와 표가 유효하다', (page) => {
    expect(page.intro.length).toBeGreaterThan(15)
    expect(page.tabs.length).toBeGreaterThan(0)
    expect(new URL(page.source).hostname).toBe('flyasiana.com')
    for (const tab of page.tabs) {
      expect(tab.sections.length).toBeGreaterThan(0)
      for (const section of tab.sections) {
        expect(section.title).toBeTruthy()
        expect(
          section.text ||
            section.items?.length ||
            section.steps?.length ||
            section.table ||
            section.faq?.length,
        ).toBeTruthy()
        if (section.table)
          for (const row of section.table.rows)
            expect(row.length).toBe(section.table.headers.length)
        for (const link of section.links ?? []) {
          if (link.to.startsWith('/guide/'))
            expect(paths.has(link.to), `${page.slug}: ${link.to}`).toBe(true)
        }
        for (const image of section.images ?? [])
          expect(assetMap[image.file], `${page.slug}: ${image.file}`).toBeDefined()
      }
    }
    if (page.hero) expect(assetMap[page.hero]).toBeDefined()
  })
  it('보존 이미지가 모두 로컬 파일로 존재한다', () => {
    for (const asset of Object.values(assetMap)) {
      expect(existsSync(resolve('public', asset.path)), asset.path).toBe(true)
      expect(['flyasiana.com', 'ozimg.flyasiana.com']).toContain(new URL(asset.source).hostname)
    }
  })
})
