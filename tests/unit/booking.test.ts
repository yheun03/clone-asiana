import { beforeEach, describe, expect, it, vi } from 'vitest'
import { computed, ref, watch } from 'vue'
import { createPinia, setActivePinia } from 'pinia'
import { useBookingStore } from '../../app/store/booking'

// Nuxt 자동 import를 브라우저 없이 제공해 실제 Pinia 상태 전이를 검사합니다.
vi.stubGlobal('computed', computed)
vi.stubGlobal('ref', ref)
vi.stubGlobal('watch', watch)

function chooseRoundTrip() {
  const booking = useBookingStore()
  booking.departDate = '2027-01-10'
  booking.returnDate = '2027-01-15'
  const [outbound, inbound] = booking.flights
  if (!outbound || !inbound) throw new Error('예제 항공편이 필요합니다.')
  booking.selectFlight('outbound', outbound, 'economy')
  booking.selectFlight('inbound', inbound, 'economy')
  return booking
}

function enterPassengers(booking: ReturnType<typeof useBookingStore>) {
  booking.preparePassengers()
  for (const passenger of booking.passengers) {
    Object.assign(passenger, {
      lastName: 'KIM',
      firstName: 'DEMO',
      birthDate: '1995-01-01',
      gender: 'M',
      nationality: 'KR',
    })
  }
  booking.contact = { email: 'demo@example.com', phone: '01000000000' }
  booking.passengerConsent = true
}

beforeEach(() => setActivePinia(createPinia()))

describe('데모 예약 흐름', () => {
  it('왕복편을 모두 골라야 선택이 완료되고 성인별 운임을 합산한다', () => {
    const booking = useBookingStore()
    booking.adults = 3
    const flight = booking.flights[0]
    if (!flight) throw new Error('예제 항공편이 필요합니다.')
    booking.selectFlight('outbound', flight, 'economy')
    expect(booking.selected).toBe(false)
    booking.selectFlight('inbound', flight, 'business')
    expect(booking.selected).toBe(true)
    expect(booking.total).toBe(2324400)
  })

  it('편도에서는 가는 편만 합산하고 오는 편을 요구하지 않는다', () => {
    const booking = useBookingStore()
    booking.trip = 'oneway'
    const flight = booking.flights[0]
    if (!flight) throw new Error('예제 항공편이 필요합니다.')
    booking.selectFlight('outbound', flight, 'economy')
    expect(booking.selected).toBe(true)
    expect(booking.total).toBe(216800)
  })

  it('인원보다 잔여 좌석이 적은 항공편은 선택할 수 없다', () => {
    const booking = useBookingStore()
    booking.adults = 4
    const flight = booking.flights[2]
    if (!flight) throw new Error('예제 항공편이 필요합니다.')
    booking.selectFlight('outbound', flight, 'economy')
    expect(booking.outbound).toBeNull()
  })

  it('여정이나 인원이 바뀌면 이전 항공편과 탑승객 정보를 초기화한다', () => {
    const booking = chooseRoundTrip()
    enterPassengers(booking)
    booking.destination = 'BKK'
    expect(booking.selected).toBe(false)
    expect(booking.total).toBe(0)
    expect(booking.passengers).toEqual([])
    expect(booking.contact.email).toBe('')
    expect(booking.passengerConsent).toBe(false)
  })

  it('유효한 연락처와 성인 탑승객, 이용 확인 없이는 완료하지 않는다', () => {
    const booking = chooseRoundTrip()
    expect(booking.completeReservation()).toBeNull()
    enterPassengers(booking)
    booking.contact.email = 'invalid'
    expect(booking.passengerComplete).toBe(false)
    booking.contact.email = 'demo@example.com'
    booking.passengers[0]!.birthDate = '2025-01-01'
    expect(booking.passengerComplete).toBe(false)
    expect(booking.reservations).toHaveLength(0)
  })

  it('예약 요약에는 이름과 연락처를 저장하지 않고 취소 시 상태만 변경한다', () => {
    const booking = chooseRoundTrip()
    enterPassengers(booking)
    const reservation = booking.completeReservation()
    expect(reservation?.id).toMatch(/^DEMO-[A-F0-9]{8}$/)
    expect(reservation?.total).toBe(451600)
    expect(reservation).not.toHaveProperty('passengers')
    expect(reservation).not.toHaveProperty('contact')
    if (!reservation) throw new Error('완료된 예약이 필요합니다.')
    booking.cancelReservation(reservation.id)
    expect(booking.reservations[0]?.status).toBe('cancelled')
    expect(booking.reservations[0]?.total).toBe(451600)
  })

  it('예제 도착 시각에 비행시간과 시차, 다음 날 도착을 반영한다', () => {
    const booking = useBookingStore()
    booking.destination = 'LHR'
    expect(booking.flights[0]?.arrival).toBe('14:30')
    booking.destination = 'BKK'
    expect(booking.flights[0]?.arrival).toBe('13:10')
    expect(booking.returnFlights[2]?.arrival).toBe('02:40')
    expect(booking.returnFlights[2]?.dayOffset).toBe(1)
  })

  it('지원하지 않는 노선에는 예제 항공편을 표시하지 않는다', () => {
    const booking = useBookingStore()
    booking.origin = 'GMP'
    booking.destination = 'LHR'
    expect(booking.route).toBeUndefined()
    expect(booking.flights).toEqual([])
  })
})
