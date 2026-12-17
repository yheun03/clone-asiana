<script setup lang="ts">
import { image } from '~/constants/assets'
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const route = useRoute()
const mounted = ref(false)
onMounted(() => {
  mounted.value = true
})
const reservation = computed(() =>
  booking.reservations.find((item) => item.id === (route.query.id || booking.currentReservationId)),
)
useSeoMeta({ title: '데모 예약 완료 | 아시아나항공' })
</script>

<template>
  <main
    id="main-content"
    class="reservation-page completion-page"
  >
    <div class="page-width">
      <p
        v-if="!mounted || !booking.hydrated"
        class="empty-state"
        role="status"
      >
        예약 내역을 확인하고 있습니다.
      </p>
      <template v-else-if="reservation">
        <header class="completion-page__heading">
          <span aria-hidden="true"
            ><img
              :src="image('https://flyasiana.com/C/pc/image/common/icon_success.png')"
              alt=""
          /></span>
          <h1>데모 예약이 완료되었습니다.</h1>
          <p>
            실제 결제 및 항공권 발권은 이루어지지 않았습니다.<br />이 예약번호와 확인서는 실제
            탑승에 사용할 수 없습니다.
          </p>
        </header>
        <dl class="reservation-reference">
          <div>
            <dt>데모 예약번호</dt>
            <dd>{{ reservation.id }}</dd>
          </div>
          <div>
            <dt>데모 예약 상태</dt>
            <dd>{{ reservation.status === 'confirmed' ? '예약 완료' : '취소됨' }}</dd>
          </div>
          <div>
            <dt>탑승객</dt>
            <dd>성인 {{ reservation.adults }}명</dd>
          </div>
          <div>
            <dt>실제 청구 금액</dt>
            <dd>0원</dd>
          </div>
        </dl>
        <section class="form-section">
          <h2 class="form-section__title">여정 확인</h2>
          <AppFlightItinerary
            :origin="reservation.origin"
            :destination="reservation.destination"
            :depart-date="reservation.departDate"
            :return-date="reservation.returnDate"
            :outbound="reservation.outbound"
            :inbound="reservation.inbound"
          />
        </section>
        <div class="information-box">
          <h2>다음 여행을 준비하세요</h2>
          <p>
            마이 아시아나에서 이 탭의 데모 예약 내역을 확인하거나 취소할 수 있습니다. 탑승객 이름,
            생년월일과 연락처는 저장하지 않습니다.
          </p>
          <p
            v-if="booking.storageMessage"
            class="form-error"
            role="alert"
          >
            {{ booking.storageMessage }}
          </p>
        </div>
        <div class="page-actions">
          <NuxtLink
            class="app-button app-button--outline"
            to="/"
            >메인으로</NuxtLink
          ><NuxtLink
            class="app-button"
            :to="`/my-asiana/reservations/${reservation.id}`"
            >예약 상세 보기</NuxtLink
          ><NuxtLink
            class="app-button app-button--outline"
            to="/my-asiana"
            >마이 아시아나</NuxtLink
          >
        </div>
      </template>
      <div
        v-else
        class="empty-state"
      >
        <h1>예약 내역을 찾을 수 없습니다.</h1>
        <p>이 탭에서 완료한 데모 예약만 확인할 수 있습니다.</p>
        <NuxtLink
          class="app-button"
          to="/booking"
          >새 데모 예약 시작</NuxtLink
        >
      </div>
    </div>
  </main>
</template>
