import { describe, expect, it } from 'vitest'
import { sourceRoute } from '../../app/utils/source-route'

describe('보존 주소 연결', () => {
  it('공항 정보의 선택 코드를 로컬 페이지에 전달한다', () => {
    expect(sourceRoute('/C/KR/KO/travel/airport?airportCd=CAN')).toBe(
      '/guide/airport?airportCd=CAN',
    )
  })

  it('CMS 메뉴에 지정된 하위 탭을 유지한다', () => {
    expect(sourceRoute('CM201802220000728300')).toBe('/guide/checked-baggage?tab=1')
  })

  it('로컬 매핑이 없는 원본 문서 주소의 질의와 위치를 유지한다', () => {
    expect(sourceRoute('https://example.com/reference?year=2026#download')).toBe(
      'https://example.com/reference?year=2026#download',
    )
  })
})
