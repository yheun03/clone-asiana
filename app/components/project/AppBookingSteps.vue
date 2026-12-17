<script setup lang="ts">
defineProps<{ current: number }>()
const steps = ['여정 선택', '항공편 선택', '탑승객 정보', '결제', '예약 완료']
</script>

<template>
  <ol
    class="booking-steps"
    aria-label="예약 진행 단계"
  >
    <li
      v-for="(step, index) in steps"
      :key="step"
      :class="{ 'is-active': current === index, 'is-complete': current > index }"
      :aria-current="current === index ? 'step' : undefined"
    >
      <span>{{ String(index + 1).padStart(2, '0') }}</span><strong>{{ step }}</strong>
    </li>
  </ol>
</template>
