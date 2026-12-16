import { useBookingStore } from '~/store/booking'
import type { DemoReservation, FlightSelection } from '~/types/booking'
import fixture from '~/data/temp/booking.json'

function isSelection(value: unknown): value is FlightSelection {
  if (!value || typeof value !== 'object' || !('flight' in value)) return false
  const flight = value.flight
  return Boolean(
    flight &&
    typeof flight === 'object' &&
    'id' in flight &&
    typeof flight.id === 'string' &&
    flight.id.startsWith('DEMO') &&
    'departure' in flight &&
    typeof flight.departure === 'string' &&
    'arrival' in flight &&
    typeof flight.arrival === 'string' &&
    'duration' in flight &&
    typeof flight.duration === 'string' &&
    'aircraft' in flight &&
    typeof flight.aircraft === 'string' &&
    'economy' in flight &&
    typeof flight.economy === 'number' &&
    Number.isFinite(flight.economy) &&
    'business' in flight &&
    typeof flight.business === 'number' &&
    Number.isFinite(flight.business) &&
    'seats' in flight &&
    typeof flight.seats === 'number' &&
    'cabin' in value &&
    (value.cabin === 'economy' || value.cabin === 'business') &&
    'price' in value &&
    typeof value.price === 'number' &&
    Number.isFinite(value.price) &&
    value.price > 0,
  )
}

function isReservation(value: unknown): value is DemoReservation {
  if (!value || typeof value !== 'object') return false
  return (
    'id' in value &&
    typeof value.id === 'string' &&
    /^DEMO-[A-F0-9]{8}$/.test(value.id) &&
    'createdAt' in value &&
    typeof value.createdAt === 'string' &&
    'origin' in value &&
    fixture.airports.some((item) => item.code === value.origin) &&
    'destination' in value &&
    fixture.airports.some((item) => item.code === value.destination) &&
    'departDate' in value &&
    typeof value.departDate === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value.departDate) &&
    'returnDate' in value &&
    typeof value.returnDate === 'string' &&
    'adults' in value &&
    typeof value.adults === 'number' &&
    Number.isInteger(value.adults) &&
    value.adults >= 1 &&
    value.adults <= 4 &&
    'outbound' in value &&
    isSelection(value.outbound) &&
    'inbound' in value &&
    (value.inbound === null || isSelection(value.inbound)) &&
    'total' in value &&
    typeof value.total === 'number' &&
    Number.isFinite(value.total) &&
    value.total > 0 &&
    'status' in value &&
    (value.status === 'confirmed' || value.status === 'cancelled')
  )
}

export default defineNuxtPlugin((nuxtApp) => {
  const booking = useBookingStore()
  nuxtApp.hook('app:mounted', () => {
    try {
      const stored = sessionStorage.getItem('asiana-demo:reservations')
      if (stored) {
        const parsed: unknown = JSON.parse(stored)
        if (!Array.isArray(parsed) || !parsed.every(isReservation))
          throw new Error('Invalid demo data')
        booking.reservations = parsed
      }
    } catch {
      booking.storageMessage =
        '이 브라우저의 데모 예약 내역을 불러오지 못했습니다. 새 예약은 현재 탭에서 계속 확인할 수 있습니다.'
    } finally {
      booking.hydrated = true
    }
  })
})
