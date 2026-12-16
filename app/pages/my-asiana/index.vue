<script setup lang="ts">
import { useBookingStore } from '~/store/booking'
import member from '~/data/temp/member.json'
import airports from '~/data/temp/booking.json'

const booking = useBookingStore()
const route = useRoute()
const mounted = ref(false)
const filter = ref('confirmed')
const name = ref(member.name)
const savedName = ref(member.name)
const message = ref('')
const tabs = [
  { id: 'overview', label: '마이 아시아나' },
  { id: 'reservations', label: '예약 내역' },
  { id: 'mileage', label: '마일리지' },
  { id: 'profile', label: '회원 정보' },
]
const activeTab = computed(() =>
  tabs.some((item) => item.id === route.query.tab) ? String(route.query.tab) : 'overview',
)
const filteredReservations = computed(() =>
  booking.reservations.filter((item) => filter.value === 'all' || item.status === filter.value),
)
const upcoming = computed(() => booking.reservations.filter((item) => item.status === 'confirmed'))
const city = (code: string) => airports.airports.find((item) => item.code === code)?.city ?? code
const currentTitle = computed(
  () => tabs.find((item) => item.id === activeTab.value)?.label ?? '마이 아시아나',
)
useSeoMeta({ title: () => `${currentTitle.value} | 아시아나항공 데모` })
onMounted(() => {
  mounted.value = true
})

function saveProfile() {
  if (!name.value.trim()) return
  savedName.value = name.value.trim()
  message.value = '현재 화면의 데모 이름을 변경했습니다. 서버에는 저장되지 않습니다.'
}
</script>

<template>
  <main
    id="main-content"
    class="my-asiana page-width"
  >
    <nav
      class="breadcrumbs"
      aria-label="현재 위치"
    >
      <NuxtLink to="/">홈</NuxtLink><span>›</span><span>마이 아시아나</span>
    </nav>
    <div class="my-asiana__layout">
      <aside class="my-asiana__sidebar">
        <h2>마이 아시아나</h2>
        <nav aria-label="마이 아시아나 메뉴">
          <NuxtLink
            v-for="tab in tabs"
            :key="tab.id"
            :to="{ path: '/my-asiana', query: { tab: tab.id } }"
            :class="{ 'is-active': activeTab === tab.id }"
            :aria-current="activeTab === tab.id ? 'page' : undefined"
            >{{ tab.label }}<span>›</span></NuxtLink
          >
        </nav>
        <div class="my-asiana__support">
          <strong>아시아나클럽</strong>
          <p>이 화면은 데모 회원 화면입니다.<br />실제 회원 인증은 제공하지 않습니다.</p>
        </div>
      </aside>
      <div class="my-asiana__content">
        <h1>{{ currentTitle }}</h1>
        <p class="my-asiana__intro">
          나의 여행과 아시아나클럽 혜택을 한눈에 확인하세요. <span class="demo-badge">DEMO</span>
        </p>
        <p
          v-if="!mounted || !booking.hydrated"
          class="empty-state"
          role="status"
        >
          데모 회원 정보를 불러오고 있습니다.
        </p>
        <template v-else>
          <p
            v-if="booking.storageMessage"
            class="form-error"
            role="alert"
          >
            {{ booking.storageMessage }}
          </p>
          <template v-if="activeTab === 'overview'">
            <section class="member-panel">
              <div class="member-panel__profile">
                <span class="member-panel__tier">{{ member.tier }}</span>
                <div>
                  <h2>
                    <strong>{{ savedName }}</strong
                    >님, 반갑습니다.
                  </h2>
                  <p>아시아나클럽 {{ member.number }}</p>
                  <NuxtLink :to="{ query: { tab: 'profile' } }">회원 정보 보기 ›</NuxtLink>
                </div>
              </div>
              <div class="member-panel__mileage">
                <span>사용 가능한 예제 마일리지</span
                ><strong>{{ member.mileage.toLocaleString('ko-KR') }} <small>M</small></strong
                ><NuxtLink :to="{ query: { tab: 'mileage' } }">마일리지 내역 보기 ›</NuxtLink>
              </div>
            </section>
            <div class="member-stats">
              <NuxtLink :to="{ query: { tab: 'reservations' } }"
                ><span>예정된 여행</span
                ><strong>{{ upcoming.length }}<small>건</small></strong></NuxtLink
              ><NuxtLink :to="{ query: { tab: 'reservations' } }"
                ><span>전체 데모 예약</span
                ><strong>{{ booking.reservations.length }}<small>건</small></strong></NuxtLink
              ><NuxtLink :to="{ query: { tab: 'mileage' } }"
                ><span>올해 소멸 예정</span><strong>0<small>M</small></strong></NuxtLink
              >
            </div>
            <section class="my-section">
              <div class="section-heading">
                <h2>나의 예약</h2>
                <NuxtLink
                  class="text-link"
                  :to="{ query: { tab: 'reservations' } }"
                  >전체보기 ›</NuxtLink
                >
              </div>
              <div
                v-if="!upcoming.length"
                class="empty-state"
              >
                <h2>예정된 여행이 없습니다.</h2>
                <p>새로운 여행을 계획해 보세요.</p>
                <NuxtLink
                  class="app-button"
                  to="/booking"
                  >항공권 예약하기</NuxtLink
                >
              </div>
              <article
                v-for="reservation in upcoming.slice(0, 2)"
                :key="reservation.id"
                class="reservation-card"
              >
                <header>
                  <span class="status-badge">데모 예약 완료</span><span>{{ reservation.id }}</span>
                </header>
                <div class="reservation-card__route">
                  <p>
                    <strong>{{ reservation.origin }}</strong
                    >{{ city(reservation.origin) }}
                  </p>
                  <span>→</span>
                  <p>
                    <strong>{{ reservation.destination }}</strong
                    >{{ city(reservation.destination) }}
                  </p>
                </div>
                <footer>
                  <p>
                    {{ reservation.departDate
                    }}{{ reservation.returnDate ? ` ~ ${reservation.returnDate}` : '' }} / 성인
                    {{ reservation.adults }}명
                  </p>
                  <NuxtLink
                    class="app-button app-button--small app-button--outline"
                    :to="`/my-asiana/reservations/${reservation.id}`"
                    >예약 상세</NuxtLink
                  >
                </footer>
              </article>
            </section>
            <section class="member-benefits">
              <h2>아시아나클럽과 함께하는 여행</h2>
              <p>
                {{ member.nextTier }} 등급까지 예제
                {{ (member.targetMileage - member.mileage).toLocaleString('ko-KR') }} 마일이
                남았습니다.
              </p>
              <progress
                :value="member.mileage"
                :max="member.targetMileage"
                aria-label="예제 등급 승급 진행률"
              /><small
                >회원 등급과 마일리지는 고정 예제이며 데모 예약으로 실제 적립되지 않습니다.</small
              >
            </section>
          </template>
          <section
            v-else-if="activeTab === 'reservations'"
            class="my-section"
          >
            <div
              class="my-filters"
              aria-label="예약 상태 필터"
            >
              <button
                v-for="option in [
                  { value: 'confirmed', label: '예약 완료' },
                  { value: 'cancelled', label: '취소 내역' },
                  { value: 'all', label: '전체 내역' },
                ]"
                :key="option.value"
                :class="{ 'is-active': filter === option.value }"
                :aria-pressed="filter === option.value"
                @click="filter = option.value"
              >
                {{ option.label }}
              </button>
            </div>
            <p class="my-section__count">
              총 <strong>{{ filteredReservations.length }}</strong>건의 데모 예약
            </p>
            <div
              v-if="!filteredReservations.length"
              class="empty-state"
            >
              <h2>해당 예약 내역이 없습니다.</h2>
              <p>이 브라우저 탭에서 완료한 데모 예약이 표시됩니다.</p>
              <NuxtLink
                class="app-button"
                to="/booking"
                >새로운 여행 예약</NuxtLink
              >
            </div>
            <article
              v-for="reservation in filteredReservations"
              :key="reservation.id"
              class="reservation-card"
            >
              <header>
                <span
                  class="status-badge"
                  :class="{ 'is-cancelled': reservation.status === 'cancelled' }"
                  >{{
                    reservation.status === 'confirmed' ? '데모 예약 완료' : '데모 예약 취소'
                  }}</span
                ><span>{{ reservation.id }}</span>
              </header>
              <div class="reservation-card__route">
                <p>
                  <strong>{{ reservation.origin }}</strong
                  >{{ city(reservation.origin) }}
                </p>
                <span>→</span>
                <p>
                  <strong>{{ reservation.destination }}</strong
                  >{{ city(reservation.destination) }}
                </p>
              </div>
              <footer>
                <p>
                  {{ reservation.departDate
                  }}{{ reservation.returnDate ? ` ~ ${reservation.returnDate}` : '' }} / 성인
                  {{ reservation.adults }}명<br /><strong
                    >예제 운임 KRW {{ reservation.total.toLocaleString('ko-KR') }}</strong
                  >
                </p>
                <NuxtLink
                  class="app-button app-button--small app-button--outline"
                  :to="`/my-asiana/reservations/${reservation.id}`"
                  >예약 상세</NuxtLink
                >
              </footer>
            </article>
          </section>
          <section
            v-else-if="activeTab === 'mileage'"
            class="my-section"
          >
            <div class="mileage-balance">
              <span>사용 가능한 예제 마일리지</span
              ><strong>{{ member.mileage.toLocaleString('ko-KR') }}<small>M</small></strong>
              <p>예제 마일리지이며 실제 회원 계정과 연결되지 않습니다.</p>
            </div>
            <h2 class="form-section__title">마일리지 적립 내역</h2>
            <div class="flight-table-wrap">
              <table class="mileage-table">
                <caption class="sr-only">
                  예제 마일리지 적립 내역
                </caption>
                <thead>
                  <tr>
                    <th scope="col">날짜</th>
                    <th scope="col">내용</th>
                    <th scope="col">마일리지</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="item in member.history"
                    :key="item.date"
                  >
                    <td>{{ item.date }}</td>
                    <td>{{ item.description }}</td>
                    <td class="required-mark">+{{ item.amount.toLocaleString('ko-KR') }} M</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
          <section
            v-else
            class="my-section"
          >
            <h2 class="form-section__title">기본 회원 정보</h2>
            <form @submit.prevent="saveProfile">
              <div class="passenger-form">
                <label
                  >데모 표시 이름<input
                    v-model.trim="name"
                    aria-label="데모 표시 이름"
                    required
                    maxlength="30" /></label
                ><label
                  >예제 회원번호<input
                    :value="member.number"
                    readonly /></label
                ><label
                  >영문 성명<input
                    :value="member.englishName"
                    readonly /></label
                ><label
                  >회원 등급<input
                    :value="member.tier"
                    readonly
                /></label>
              </div>
              <p
                v-if="message"
                class="profile-message"
                role="status"
              >
                {{ message }}
              </p>
              <div class="page-actions">
                <button
                  class="app-button"
                  type="submit"
                >
                  데모 이름 변경
                </button>
              </div>
            </form>
            <div class="information-box">
              <h2>회원 정보 안내</h2>
              <p>
                실제 로그인과 개인정보 수정은 연동되지 않았습니다. 이 화면에는 비밀번호나 여권
                정보를 입력하지 않습니다.
              </p>
            </div>
          </section>
        </template>
      </div>
    </div>
  </main>
</template>
