<script setup lang="ts">
import { useBookingStore } from '~/store/booking'
import fixture from '~/data/temp/booking.json'
const booking = useBookingStore()
const city = (code: string) => fixture.airports.find((item) => item.code === code)?.city ?? code
defineProps<{ editable?: boolean }>()
</script>

<template>
  <div class="journey-summary">
    <div class="page-width journey-summary__inner">
      <p>
        <strong>{{ booking.origin }}</strong> {{ city(booking.origin) }} <span>→</span>
        <strong>{{ booking.destination }}</strong> {{ city(booking.destination) }}
      </p>
      <p>
        {{ booking.departDate || '가는 날 선택' }}
        <template v-if="booking.trip === 'round'"
          >~ {{ booking.returnDate || '오는 날 선택' }}</template
        >
      </p>
      <p>성인 {{ booking.adults }}명 / {{ booking.trip === 'round' ? '왕복' : '편도' }}</p>
      <NuxtLink
        v-if="editable"
        class="app-button app-button--small app-button--outline"
        to="/booking?edit=true"
        >여정 변경</NuxtLink
      >
    </div>
  </div>
</template>
