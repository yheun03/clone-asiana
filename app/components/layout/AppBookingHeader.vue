<script setup lang="ts">
import { image } from '~/constants/assets'

const route = useRoute()
const current = computed(() => {
  if (route.path.endsWith('/complete')) return 4
  if (route.path.endsWith('/payment')) return 3
  if (route.path.endsWith('/passengers')) return 2
  return 1
})
</script>

<template>
  <header class="booking-header">
    <div class="booking-header__inner">
      <NuxtLink
        to="/"
        aria-label="아시아나항공 홈"
        ><img
          :src="image('logo_header.svg')"
          alt="ASIANA AIRLINES"
      /></NuxtLink>
      <AppBookingSteps :current="current" />
      <div class="booking-header__links">
        <NuxtLink :to="{ path: '/login', query: { return: route.fullPath } }">로그인</NuxtLink
        ><NuxtLink to="/login?return=/my-asiana">마이아시아나</NuxtLink>
      </div>
    </div>
  </header>
</template>
