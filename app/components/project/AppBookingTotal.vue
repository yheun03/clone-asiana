<script setup lang="ts">
import { useBookingStore } from '~/store/booking'
const booking = useBookingStore()
</script>

<template>
  <div class="booking-total">
    <div class="page-width booking-total__inner">
      <div>
        <span
          >총 결제 예상금액 <small>성인 {{ booking.adults }}명, 세금 포함 / 데모 운임</small></span
        ><strong><small>KRW</small> {{ booking.total.toLocaleString('ko-KR') }}</strong>
      </div>
      <div class="booking-total__actions"><slot /></div>
    </div>
  </div>
</template>
