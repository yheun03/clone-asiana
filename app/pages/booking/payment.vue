<script setup lang="ts">
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const paymentMethod = ref('card')
const cardCompany = ref('demo')
const installment = ref('0')
const fareConsent = ref(false)
const demoConsent = ref(false)
const submitting = ref(false)
const error = ref('')
const ready = computed(() => booking.selected && booking.passengerComplete)
const taxes = computed(() => (booking.trip === 'round' ? 48000 : 24000) * booking.adults)
useSeoMeta({ title: '결제 | 아시아나항공 데모' })

async function complete() {
  if (submitting.value) return
  error.value = ''
  if (!ready.value || !fareConsent.value || !demoConsent.value) {
    error.value = '예약 정보와 필수 확인 항목을 확인해 주세요.'
    return
  }
  submitting.value = true
  const reservation = booking.completeReservation()
  if (!reservation) {
    submitting.value = false
    error.value = '예약 정보를 다시 확인해 주세요.'
    return
  }
  // 중복 완료를 막고 입력한 개인정보는 메모리에서도 비웁니다.
  booking.passengers = []
  booking.contact = { email: '', phone: '' }
  booking.passengerConsent = false
  await navigateTo(`/booking/complete?id=${reservation.id}`, { replace: true })
}
</script>

<template>
  <main
    id="main-content"
    class="reservation-page"
  >
    <AppJourneySummary />
    <div class="page-width">
      <AppBookingSteps :current="3" />
      <h1 class="reservation-page__title">예약 확인 및 결제</h1>
      <template v-if="ready">
        <p class="reservation-page__description">
          선택하신 여정과 탑승객 정보를 확인해 주세요. 실제 카드번호와 결제 인증 정보는 입력하지
          않습니다.
        </p>
        <div class="payment-layout">
          <div>
            <section class="form-section">
              <h2 class="form-section__title">여정 정보</h2>
              <AppFlightItinerary
                :origin="booking.origin"
                :destination="booking.destination"
                :depart-date="booking.departDate"
                :return-date="booking.trip === 'round' ? booking.returnDate : ''"
                :outbound="booking.outbound"
                :inbound="booking.trip === 'round' ? booking.inbound : null"
              />
            </section>
            <section class="form-section">
              <h2 class="form-section__title">탑승객 확인</h2>
              <ul class="passenger-summary">
                <li
                  v-for="(passenger, index) in booking.passengers"
                  :key="index"
                >
                  <span>성인 {{ index + 1 }}</span
                  ><strong>{{ passenger.lastName }} / {{ passenger.firstName }}</strong
                  ><span>{{ passenger.birthDate }}</span>
                </li>
              </ul>
            </section>
            <form
              id="payment-form"
              @submit.prevent="complete"
            >
              <section class="form-section">
                <h2 class="form-section__title">결제 수단</h2>
                <div class="payment-methods">
                  <label :class="{ 'is-active': paymentMethod === 'card' }"
                    ><input
                      v-model="paymentMethod"
                      type="radio"
                      value="card"
                    />
                    신용카드</label
                  ><label :class="{ 'is-active': paymentMethod === 'easy' }"
                    ><input
                      v-model="paymentMethod"
                      type="radio"
                      value="easy"
                    />
                    간편결제</label
                  >
                </div>
                <div
                  v-if="paymentMethod === 'card'"
                  class="passenger-form"
                >
                  <label
                    >카드 선택<select
                      v-model="cardCompany"
                      aria-label="데모 카드 선택"
                    >
                      <option value="demo">데모 신용카드</option>
                      <option value="sample">샘플 체크카드</option>
                    </select></label
                  ><label
                    >할부 선택<select
                      v-model="installment"
                      aria-label="할부 선택"
                    >
                      <option value="0">일시불</option>
                      <option value="2">2개월 (데모)</option>
                      <option value="3">3개월 (데모)</option>
                    </select></label
                  >
                  <p class="payment-demo-card">
                    DEMO CARD <strong>0000 0000 0000 0000</strong
                    ><small>실제 카드 정보는 수집하지 않습니다.</small>
                  </p>
                </div>
                <div
                  v-else
                  class="information-box"
                >
                  <h3>간편결제 데모</h3>
                  <p>외부 결제창은 열리지 않습니다. 아래 확인 후 데모 예약을 완료할 수 있습니다.</p>
                </div>
              </section>
              <section class="form-section">
                <h2 class="form-section__title">운임 규정 및 데모 이용 확인</h2>
                <details class="fare-rules">
                  <summary>예제 운임 규정 보기</summary>
                  <p>
                    표시된 금액은 화면 구현을 위한 예제입니다. 실제 항공권 계약과 환불 규정은
                    적용되지 않습니다. 데모 예약 취소는 마이 아시아나에서 진행할 수 있습니다.
                  </p>
                </details>
                <label class="form-check"
                  ><input
                    v-model="fareConsent"
                    type="checkbox"
                    required
                  />
                  예제 운임과 여정 정보를 확인했습니다.</label
                ><label class="form-check"
                  ><input
                    v-model="demoConsent"
                    type="checkbox"
                    required
                  />
                  실제 결제와 발권이 없는 데모 예약임을 확인했습니다.</label
                >
              </section>
              <p
                v-if="error"
                class="form-error"
                role="alert"
              >
                {{ error }}
              </p>
            </form>
          </div>
          <aside
            class="fare-summary"
            aria-label="결제 금액 상세"
          >
            <h2>결제 금액 상세</h2>
            <dl>
              <div>
                <dt>항공 운임</dt>
                <dd>{{ Math.max(booking.total - taxes, 0).toLocaleString('ko-KR') }}원</dd>
              </div>
              <div>
                <dt>세금 및 제반 요금</dt>
                <dd>{{ taxes.toLocaleString('ko-KR') }}원</dd>
              </div>
              <div>
                <dt>탑승객</dt>
                <dd>성인 {{ booking.adults }}명</dd>
              </div>
              <div class="fare-summary__total">
                <dt>총 결제금액</dt>
                <dd><small>KRW</small> {{ booking.total.toLocaleString('ko-KR') }}</dd>
              </div>
            </dl>
            <p>금액 구성도 예제입니다.<br />실제 청구 금액은 0원입니다.</p>
          </aside>
        </div>
        <AppBookingTotal
          ><NuxtLink
            class="app-button app-button--outline"
            to="/booking/passengers"
            >이전 단계</NuxtLink
          ><button
            class="app-button"
            form="payment-form"
            type="submit"
            :disabled="!fareConsent || !demoConsent || submitting"
            :aria-busy="submitting"
          >
            {{ submitting ? '처리 중' : '데모 결제 완료' }}
          </button></AppBookingTotal
        >
      </template>
      <div
        v-else
        class="empty-state"
      >
        <h2>탑승객 정보를 먼저 확인해 주세요.</h2>
        <p>항공편과 필수 탑승객 정보를 입력한 후 진행할 수 있습니다.</p>
        <NuxtLink
          class="app-button"
          :to="booking.selected ? '/booking/passengers' : '/booking'"
          >{{ booking.selected ? '탑승객 정보 입력' : '항공편 선택하기' }}</NuxtLink
        >
      </div>
    </div>
  </main>
</template>
