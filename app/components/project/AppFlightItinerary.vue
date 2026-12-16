<script setup lang="ts">
import type { FlightSelection } from '~/types/booking'
import fixture from '~/data/temp/booking.json'

const props = defineProps<{
  origin: string
  destination: string
  departDate: string
  returnDate?: string
  outbound: FlightSelection | null
  inbound?: FlightSelection | null
}>()
const city = (code: string) => fixture.airports.find((item) => item.code === code)?.city ?? code
const segments = computed(() => [
  {
    label: '가는 편',
    origin: props.origin,
    destination: props.destination,
    date: props.departDate,
    selection: props.outbound,
  },
  ...(props.inbound
    ? [
        {
          label: '오는 편',
          origin: props.destination,
          destination: props.origin,
          date: props.returnDate,
          selection: props.inbound,
        },
      ]
    : []),
])
</script>

<template>
  <div class="flight-itinerary">
    <article
      v-for="segment in segments"
      :key="segment.label"
      class="flight-itinerary__segment"
    >
      <header>
        <strong>{{ segment.label }}</strong><span>{{ segment.date }}</span
        ><span>{{ segment.selection?.cabin === 'business' ? '비즈니스' : '이코노미' }}</span>
      </header>
      <div class="flight-itinerary__route">
        <div>
          <strong>{{ segment.origin }}</strong>
          <p>{{ city(segment.origin) }}</p>
          <b>{{ segment.selection?.flight.departure }}</b>
        </div>
        <div class="flight-itinerary__airline">
          <span>{{ segment.selection?.flight.id }}</span><i /><small
            >{{ segment.selection?.flight.duration }} / 직항</small
          >
        </div>
        <div>
          <strong>{{ segment.destination }}</strong>
          <p>{{ city(segment.destination) }}</p>
          <b
            >{{ segment.selection?.flight.arrival
            }}<small v-if="segment.selection?.flight.dayOffset">
              +{{ segment.selection.flight.dayOffset }}일</small
            ></b
          >
        </div>
      </div>
      <footer>{{ segment.selection?.flight.aircraft }} / 퍼블리싱용 예제 항공편</footer>
    </article>
  </div>
</template>
