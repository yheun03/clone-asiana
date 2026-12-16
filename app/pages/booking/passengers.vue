<script setup lang="ts">
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const error = ref('')
const maximumBirthDate = new Date(new Date().setFullYear(new Date().getFullYear() - 12))
  .toISOString()
  .slice(0, 10)
useSeoMeta({ title: '탑승객 정보 | 아시아나항공 데모' })
booking.preparePassengers()

function fillDemo() {
  booking.passengers.forEach((passenger, index) => {
    Object.assign(passenger, {
      lastName: 'KIM',
      firstName: ['DEMO', 'SAMPLE', 'TEST', 'GUEST'][index] ?? 'DEMO',
      birthDate: '1995-01-01',
      gender: 'M',
      nationality: 'KR',
    })
  })
  booking.contact = { email: 'demo@example.com', phone: '01000000000' }
}

async function next() {
  error.value = ''
  if (!booking.passengerComplete) {
    error.value = '필수 정보와 데모 이용 확인을 모두 입력해 주세요.'
    return
  }
  await navigateTo('/booking/payment')
}
</script>

<template>
  <main
    id="main-content"
    class="reservation-page"
  >
    <AppJourneySummary />
    <div class="page-width">
      <AppBookingSteps :current="2" />
      <h1 class="reservation-page__title">탑승객 정보</h1>
      <template v-if="booking.selected">
        <p class="reservation-page__description">
          여권에 기재된 영문 성명을 입력하는 화면입니다. 데모 정보 채우기를 이용해 주세요. 입력한
          개인정보는 서버로 전송하거나 저장하지 않습니다.
        </p>
        <div class="reservation-page__toolbar">
          <p><span class="required-mark">*</span> 필수 입력 항목 / 성인 {{ booking.adults }}명</p>
          <button
            class="app-button app-button--small app-button--outline"
            @click="fillDemo"
          >
            데모 정보 채우기
          </button>
        </div>
        <form
          id="passenger-form"
          @submit.prevent="next"
        >
          <section
            v-for="(passenger, index) in booking.passengers"
            :key="index"
            class="form-section"
          >
            <h2 class="form-section__title">탑승객 {{ index + 1 }} <small>성인</small></h2>
            <div class="passenger-form">
              <label
                >영문 성 <span class="required-mark">*</span
                ><input
                  v-model.trim="passenger.lastName"
                  :aria-label="`탑승객 ${index + 1} 영문 성`"
                  placeholder="예: KIM"
                  autocomplete="off"
                  maxlength="40"
                  pattern="[A-Z -]+"
                  required
                  @input="passenger.lastName = passenger.lastName.toUpperCase()"
                /><small>성(Last name)을 입력해 주세요.</small></label
              >
              <label
                >영문 이름 <span class="required-mark">*</span
                ><input
                  v-model.trim="passenger.firstName"
                  :aria-label="`탑승객 ${index + 1} 영문 이름`"
                  placeholder="예: DEMO"
                  autocomplete="off"
                  maxlength="40"
                  pattern="[A-Z -]+"
                  required
                  @input="passenger.firstName = passenger.firstName.toUpperCase()"
                /><small>이름(First name)을 입력해 주세요.</small></label
              >
              <label
                >생년월일 <span class="required-mark">*</span
                ><input
                  v-model="passenger.birthDate"
                  :aria-label="`탑승객 ${index + 1} 생년월일`"
                  type="date"
                  min="1900-01-01"
                  :max="maximumBirthDate"
                  required
              /></label>
              <label
                >성별 <span class="required-mark">*</span
                ><select
                  v-model="passenger.gender"
                  :aria-label="`탑승객 ${index + 1} 성별`"
                  required
                >
                  <option
                    value=""
                    disabled
                  >
                    선택해 주세요
                  </option>
                  <option value="M">남성</option>
                  <option value="F">여성</option>
                </select></label
              >
              <label
                >국적 <span class="required-mark">*</span
                ><select
                  v-model="passenger.nationality"
                  :aria-label="`탑승객 ${index + 1} 국적`"
                  required
                >
                  <option value="KR">대한민국</option>
                  <option value="JP">일본</option>
                  <option value="US">미국</option>
                  <option value="CN">중국</option>
                  <option value="GB">영국</option>
                </select></label
              >
            </div>
          </section>
          <section class="form-section">
            <h2 class="form-section__title">예약 연락처</h2>
            <p class="form-section__description">
              실제 예약 안내 메일이나 문자는 발송되지 않습니다.
            </p>
            <div class="passenger-form">
              <label
                >이메일 <span class="required-mark">*</span
                ><input
                  v-model.trim="booking.contact.email"
                  aria-label="예약 이메일"
                  type="email"
                  placeholder="demo@example.com"
                  maxlength="100"
                  required
              /></label>
              <label
                >휴대전화 <span class="required-mark">*</span
                ><input
                  v-model.trim="booking.contact.phone"
                  aria-label="예약 휴대전화"
                  type="tel"
                  inputmode="tel"
                  pattern="[0-9+ -]{8,20}"
                  placeholder="01000000000"
                  maxlength="20"
                  required
              /></label>
            </div>
          </section>
          <section class="information-box">
            <h2>탑승객 정보 입력 안내</h2>
            <p>
              이 화면은 성인 예약을 위한 데모입니다. 소아와 유아 예약, 여권 검증, 실제 회원 마일리지
              적립은 제공하지 않습니다.
            </p>
            <label class="form-check"
              ><input
                v-model="booking.passengerConsent"
                type="checkbox"
                required
              />
              입력 정보가 예제임을 확인하고 데모 예약을 진행합니다.</label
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
        <AppBookingTotal
          ><NuxtLink
            class="app-button app-button--outline"
            to="/booking"
            >이전 단계</NuxtLink
          ><button
            class="app-button"
            type="submit"
            form="passenger-form"
          >
            결제 화면으로
          </button></AppBookingTotal
        >
      </template>
      <div
        v-else
        class="empty-state"
      >
        <h2>선택한 항공편이 없습니다.</h2>
        <p>새로고침하거나 직접 접속한 경우 항공편을 먼저 선택해 주세요.</p>
        <NuxtLink
          class="app-button"
          to="/booking"
          >항공편 선택하기</NuxtLink
        >
      </div>
    </div>
  </main>
</template>
