import { defineStore } from 'pinia'
import fixture from '~/data/temp/booking.json'
import type { DemoReservation, Flight, FlightSelection, Passenger } from '~/types/booking'

export const useBookingStore = defineStore('booking', () => {
  const origin = ref('ICN')
  const destination = ref('NRT')
  const trip = ref<'round' | 'oneway'>('round')
  const departDate = ref('')
  const returnDate = ref('')
  const adults = ref(1)
  const cabin = ref<'economy' | 'business'>('economy')
  const outbound = ref<FlightSelection | null>(null)
  const inbound = ref<FlightSelection | null>(null)
  const passengers = ref<Passenger[]>([])
  const contact = ref({ email: '', phone: '' })
  const passengerConsent = ref(false)
  const reservations = ref<DemoReservation[]>([])
  const hydrated = ref(false)
  const storageMessage = ref('')
  const currentReservationId = ref('')

  const route = computed(() =>
    fixture.routes.find(
      (item) =>
        (item.origin === origin.value && item.destination === destination.value) ||
        (item.origin === destination.value && item.destination === origin.value),
    ),
  )
  const selected = computed(() =>
    Boolean(outbound.value && (trip.value === 'oneway' || inbound.value)),
  )
  const total = computed(
    () =>
      ((outbound.value?.price ?? 0) + (trip.value === 'round' ? (inbound.value?.price ?? 0) : 0)) *
      adults.value,
  )
  const passengerComplete = computed(() => {
    const cutoff = new Date()
    cutoff.setUTCFullYear(cutoff.getUTCFullYear() - 12)
    const maximum = cutoff.toISOString().slice(0, 10)
    return (
      passengers.value.length === adults.value &&
      passengers.value.every(
        (item) =>
          /^[A-Z]+(?:[ -][A-Z]+)*$/.test(item.lastName) &&
          /^[A-Z]+(?:[ -][A-Z]+)*$/.test(item.firstName) &&
          /^\d{4}-\d{2}-\d{2}$/.test(item.birthDate) &&
          item.birthDate >= '1900-01-01' &&
          item.birthDate <= maximum &&
          ['M', 'F'].includes(item.gender) &&
          ['KR', 'JP', 'US', 'CN', 'GB'].includes(item.nationality),
      ) &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.value.email) &&
      /^[0-9+ -]{8,20}$/.test(contact.value.phone) &&
      passengerConsent.value
    )
  })

  // 실제 운항 스케줄과 운임이 아닌 퍼블리싱용 예제입니다.
  function createFlights(reverse: boolean): Flight[] {
    const currentRoute = route.value
    if (!currentRoute) return []
    const originOffset = fixture.airports.find((item) => item.code === origin.value)?.utcOffset ?? 9
    const destinationOffset =
      fixture.airports.find((item) => item.code === destination.value)?.utcOffset ?? 9
    const timeDifference = (destinationOffset - originOffset) * (reverse ? -60 : 60)
    return fixture.flights.map((item) => {
      const [hour = 0, minute = 0] = item.departure.split(':').map(Number)
      const arrivalMinutes = hour * 60 + minute + currentRoute.durationMinutes + timeDifference
      const localMinutes = ((arrivalMinutes % 1440) + 1440) % 1440
      return {
        id: item.id,
        departure: item.departure,
        arrival: `${String(Math.floor(localMinutes / 60)).padStart(2, '0')}:${String(localMinutes % 60).padStart(2, '0')}`,
        dayOffset: Math.floor(arrivalMinutes / 1440),
        duration: currentRoute.duration,
        aircraft: item.aircraft,
        economy: currentRoute.economy + item.extra,
        business: currentRoute.business + item.extra,
        seats: item.seats,
      }
    })
  }
  const flights = computed(() => createFlights(false))
  const returnFlights = computed(() => createFlights(true))

  function clearSelection() {
    outbound.value = null
    inbound.value = null
    passengers.value = []
    contact.value = { email: '', phone: '' }
    passengerConsent.value = false
  }

  watch([origin, destination, trip, departDate, returnDate, adults, cabin], clearSelection, {
    flush: 'sync',
  })

  function selectFlight(leg: 'outbound' | 'inbound', flight: Flight, fare: 'economy' | 'business') {
    if (flight.seats < adults.value) return
    const selection = { flight, cabin: fare, price: flight[fare] }
    if (leg === 'outbound') outbound.value = selection
    else inbound.value = selection
  }

  function preparePassengers() {
    if (passengers.value.length === adults.value) return
    passengers.value = Array.from({ length: adults.value }, () => ({
      lastName: '',
      firstName: '',
      birthDate: '',
      gender: '',
      nationality: 'KR',
    }))
  }

  function saveReservations() {
    if (!import.meta.client) return
    try {
      // 이름, 생년월일, 연락처와 결제정보는 저장하지 않습니다.
      sessionStorage.setItem('asiana-demo:reservations', JSON.stringify(reservations.value))
    } catch {
      storageMessage.value =
        '브라우저 저장소를 사용할 수 없어 새로고침하면 예약 내역이 사라질 수 있습니다.'
    }
  }

  function completeReservation(): DemoReservation | null {
    if (!selected.value || !passengerComplete.value || !outbound.value) return null
    const reservation: DemoReservation = {
      id: `DEMO-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      origin: origin.value,
      destination: destination.value,
      departDate: departDate.value,
      returnDate: trip.value === 'round' ? returnDate.value : '',
      adults: adults.value,
      outbound: outbound.value,
      inbound: trip.value === 'round' ? inbound.value : null,
      total: total.value,
      status: 'confirmed',
    }
    reservations.value.unshift(reservation)
    currentReservationId.value = reservation.id
    saveReservations()
    return reservation
  }

  function cancelReservation(id: string) {
    const reservation = reservations.value.find((item) => item.id === id)
    if (reservation) reservation.status = 'cancelled'
    saveReservations()
  }

  return {
    origin,
    destination,
    trip,
    departDate,
    returnDate,
    adults,
    cabin,
    outbound,
    inbound,
    passengers,
    contact,
    passengerConsent,
    reservations,
    hydrated,
    storageMessage,
    currentReservationId,
    route,
    flights,
    returnFlights,
    selected,
    total,
    passengerComplete,
    clearSelection,
    selectFlight,
    preparePassengers,
    completeReservation,
    cancelReservation,
  }
})
