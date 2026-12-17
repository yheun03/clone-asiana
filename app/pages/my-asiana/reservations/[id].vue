<script setup lang="ts">
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const route = useRoute()
const mounted = ref(false)
const cancelDialog = ref<HTMLDialogElement>()
const heading = ref<HTMLHeadingElement>()
const message = ref('')
const reservation = computed(() => booking.reservations.find((item) => item.id === route.params.id))
useSeoMeta({ title: '예약 상세 | 마이 아시아나 데모' })
onMounted(() => {
  mounted.value = true
})

async function cancel() {
  if (!reservation.value || reservation.value.status !== 'confirmed') return
  booking.cancelReservation(reservation.value.id)
  cancelDialog.value?.close()
  message.value = '데모 예약을 취소했습니다. 실제 항공권 취소나 환불은 발생하지 않았습니다.'
  await nextTick()
  heading.value?.focus()
}

const itineraryText = computed(() => {
  const item = reservation.value
  if (!item) return ''
  return [
    '아시아나 홈페이지 퍼블리싱 데모 - 여정 확인서',
    '실제 항공권, 전자항공권 또는 탑승권이 아닙니다. 실제 탑승에 사용할 수 없습니다.',
    '',
    `데모 예약번호: ${item.id}`,
    `상태: ${item.status === 'confirmed' ? '데모 예약 완료' : '데모 예약 취소'}`,
    `가는 편: ${item.origin} → ${item.destination} / ${item.departDate} / ${item.outbound.flight.id}`,
    ...(item.inbound
      ? [
          `오는 편: ${item.destination} → ${item.origin} / ${item.returnDate} / ${item.inbound.flight.id}`,
        ]
      : []),
    `인원: 성인 ${item.adults}명`,
    `예제 운임: KRW ${item.total.toLocaleString('ko-KR')}`,
    '실제 청구 금액: 0원',
  ].join('\n')
})
const itineraryDownload = computed(
  () => `data:text/plain;charset=utf-8,${encodeURIComponent('\uFEFF' + itineraryText.value)}`,
)
function download() {
  message.value = '데모 여정 확인서 다운로드를 요청했습니다. 실제 탑승에는 사용할 수 없습니다.'
}
</script>

<template>
  <main
    id="main-content"
    class="my-asiana reservation-detail"
  >
    <AppBreadcrumbs
      section="마이아시아나"
      current="예약 상세"
    />
    <div class="reservation-detail__content page-width">
      <header class="reservation-detail__heading">
        <h1
          ref="heading"
          tabindex="-1"
        >
          예약 상세
        </h1>
        <span class="demo-badge">DEMO</span>
      </header>
      <p
        v-if="!mounted || !booking.hydrated"
        class="empty-state"
        role="status"
      >
        예약 내역을 확인하고 있습니다.
      </p>
      <template v-else-if="reservation">
        <p class="reservation-page__description">
          이 탭에서 완료한 데모 예약입니다. 실제 항공권과 결제 정보는 포함되지 않습니다.
        </p>
        <p
          v-if="message"
          class="profile-message"
          role="status"
        >
          {{ message }}
        </p>
        <p
          v-if="booking.storageMessage"
          class="form-error"
          role="alert"
        >
          {{ booking.storageMessage }}
        </p>
        <dl class="reservation-reference">
          <div>
            <dt>데모 예약번호</dt>
            <dd>{{ reservation.id }}</dd>
          </div>
          <div>
            <dt>예약 상태</dt>
            <dd>
              <span
                class="status-badge"
                :class="{ 'is-cancelled': reservation.status === 'cancelled' }"
                >{{
                  reservation.status === 'confirmed' ? '데모 예약 완료' : '데모 예약 취소'
                }}</span
              >
            </dd>
          </div>
          <div>
            <dt>예약 인원</dt>
            <dd>성인 {{ reservation.adults }}명</dd>
          </div>
          <div>
            <dt>예제 총 운임</dt>
            <dd>KRW {{ reservation.total.toLocaleString('ko-KR') }}</dd>
          </div>
        </dl>
        <section class="form-section">
          <h2 class="form-section__title">예약 여정</h2>
          <AppFlightItinerary
            :origin="reservation.origin"
            :destination="reservation.destination"
            :depart-date="reservation.departDate"
            :return-date="reservation.returnDate"
            :outbound="reservation.outbound"
            :inbound="reservation.inbound"
          />
        </section>
        <section class="form-section">
          <h2 class="form-section__title">결제 및 탑승객 안내</h2>
          <div class="information-box">
            <p>
              실제 청구 금액은 <strong>0원</strong>입니다. 카드 승인번호와 실제 항공권 번호는
              생성되지 않습니다.
            </p>
            <p>탑승객 이름과 생년월일, 연락처는 저장하지 않으며 예약 인원만 표시합니다.</p>
            <p>취소 시 이 데모 예약의 상태만 변경됩니다.</p>
          </div>
        </section>
        <div class="page-actions">
          <NuxtLink
            class="app-button app-button--outline"
            to="/my-asiana?tab=reservations"
            >예약 목록</NuxtLink
          ><a
            class="app-button app-button--outline"
            :href="itineraryDownload"
            :download="`${reservation.id}-demo-itinerary.txt`"
            @click="download"
          >
            데모 여정 확인서 저장</a
          ><button
            v-if="reservation.status === 'confirmed'"
            class="app-button"
            @click="cancelDialog?.showModal()"
          >
            데모 예약 취소
          </button>
        </div>
        <dialog
          ref="cancelDialog"
          class="archive-modal"
          aria-labelledby="cancel-title"
        >
          <div class="archive-modal__content">
            <h2 id="cancel-title">데모 예약을 취소하시겠습니까?</h2>
            <p>
              {{ reservation.id }}의 상태가 취소로 변경됩니다. 실제 항공권과 결제에는 영향을 주지
              않습니다.
            </p>
          </div>
          <div class="archive-modal__actions">
            <button
              autofocus
              @click="cancelDialog?.close()"
            >
              유지하기</button
            ><button
              class="archive-modal__confirm"
              @click="cancel"
            >
              취소 확정
            </button>
          </div>
        </dialog>
      </template>
      <div
        v-else
        class="empty-state"
      >
        <h2>예약 내역을 찾을 수 없습니다.</h2>
        <p>이 브라우저 탭에서 생성한 데모 예약만 조회할 수 있습니다.</p>
        <NuxtLink
          class="app-button"
          to="/my-asiana?tab=reservations"
          >예약 목록으로</NuxtLink
        >
      </div>
    </div>
  </main>
</template>
