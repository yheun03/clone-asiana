<script setup lang="ts">
import { image } from '~/constants/assets'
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
const dialog = useState<string>('archive-dialog', () => '')
const tabs = [
  { id: 'overview', label: '마이 아시아나' },
  { id: 'reservations', label: '예약 내역' },
  { id: 'mileage', label: '마일리지' },
  { id: 'profile', label: '회원 정보' },
  { id: 'coupons', label: '쿠폰함' },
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
    class="my-asiana"
  >
    <AppBreadcrumbs
      section="마이아시아나"
      current="마이아시아나"
    />
    <nav
      v-if="activeTab !== 'overview'"
      class="my-asiana__nav"
      aria-label="마이아시아나 메뉴"
    >
      <NuxtLink
        v-for="tab in tabs"
        :key="tab.id"
        :to="{ path: '/my-asiana', query: { tab: tab.id } }"
        :class="{ 'is-active': activeTab === tab.id }"
        :aria-current="activeTab === tab.id ? 'page' : undefined"
        >{{ tab.label }}</NuxtLink
      >
    </nav>
    <div class="my-asiana__layout">
      <div class="my-asiana__content page-width">
        <h1 :class="{ 'sr-only': activeTab === 'overview' }">{{ currentTitle }}</h1>
        <p
          v-if="activeTab !== 'overview'"
          class="my-asiana__intro"
        >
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
            <section
              class="member-overview"
              :style="{
                '--member-background': `url(${image('https://flyasiana.com/C/pc/image/sub/sub_myasiana_main.png')})`,
              }"
            >
              <div class="member-overview__inner">
                <div class="member-overview__profile">
                  <p class="member-overview__name">
                    {{ savedName }}<small>{{ member.englishName }}</small>
                  </p>
                  <p class="member-overview__card">
                    아시아나클럽 {{ member.tier }}<span>{{ member.number }}</span>
                  </p>
                  <NuxtLink :to="{ query: { tab: 'profile' } }">회원 정보 보기 ›</NuxtLink>
                  <h2>나의 여행</h2>
                  <p>예정된 여행 {{ upcoming.length }}건</p>
                </div>
                <div class="member-overview__mileage">
                  <div class="member-overview__ring">
                    <span>사용 가능한 예제 마일리지</span
                    ><strong>{{ member.mileage.toLocaleString('ko-KR') }}</strong
                    ><NuxtLink :to="{ query: { tab: 'mileage' } }">마일리지 상세 ›</NuxtLink>
                  </div>
                  <p>
                    탑승 마일리지 <b>{{ member.mileage.toLocaleString('ko-KR') }} M</b>
                  </p>
                </div>
                <div class="member-overview__benefits">
                  <p>올해 소멸 예정 마일리지<strong>0 M</strong></p>
                  <p>
                    <NuxtLink :to="{ query: { tab: 'coupons' } }"
                      >미사용 할인쿠폰<strong>0 장</strong></NuxtLink
                    >
                  </p>
                  <div>
                    <h2>회원 등급</h2>
                    <span>{{ member.tier }} → {{ member.nextTier }}</span
                    ><progress
                      :value="member.mileage"
                      :max="member.targetMileage"
                      aria-label="예제 회원 등급 진행률"
                    />
                  </div>
                </div>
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
                    <strong>{{ reservation.origin }}</strong>{{ city(reservation.origin) }}
                  </p>
                  <span>→</span>
                  <p>
                    <strong>{{ reservation.destination }}</strong>{{
                      city(reservation.destination)
                    }}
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
                  }}</span><span>{{ reservation.id }}</span>
              </header>
              <div class="reservation-card__route">
                <p>
                  <strong>{{ reservation.origin }}</strong>{{ city(reservation.origin) }}
                </p>
                <span>→</span>
                <p>
                  <strong>{{ reservation.destination }}</strong>{{ city(reservation.destination) }}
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
            v-else-if="activeTab === 'coupons'"
            class="my-section"
          >
            <h2 class="form-section__title">나의 쿠폰</h2>
            <div class="empty-state">
              <h3>보유하신 쿠폰이 없습니다.</h3>
              <p>사용 가능한 할인쿠폰을 확인하세요.</p>
              <button
                class="app-button"
                @click="dialog = '쿠폰 로그인'"
              >
                쿠폰 다운로드
              </button>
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
