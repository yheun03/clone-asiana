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
  const passengerComplete = computed(
    () =>
      passengers.value.length === adults.value &&
      passengers.value.every(
        (item) =>
          /^[A-Z -]+$/.test(item.lastName) &&
          /^[A-Z -]+$/.test(item.firstName) &&
          Boolean(item.birthDate && item.gender && item.nationality),
      ) &&
      Boolean(contact.value.email && contact.value.phone && passengerConsent.value),
  )

  // 실제 운항 스케줄과 운임이 아닌 퍼블리싱용 예제입니다.
  const flights = computed<Flight[]>(() => {
    if (!route.value) return []
    return fixture.flights.map((item, index) => ({
      id: item.id,
      departure: item.departure,
      arrival: ['11:20', '15:40', '20:50'][index] ?? '20:50',
      duration: route.value!.duration,
      aircraft: item.aircraft,
      economy: route.value!.economy + item.extra,
      business: route.value!.business + item.extra,
      seats: item.seats,
    }))
  })

  function clearSelection() {
    outbound.value = null
    inbound.value = null
    passengers.value = []
    passengerConsent.value = false
  }

  function selectFlight(leg: 'outbound' | 'inbound', flight: Flight, fare: 'economy' | 'business') {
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
