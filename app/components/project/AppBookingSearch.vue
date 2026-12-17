<script setup lang="ts">
import fixture from '~/data/temp/booking.json'
import { image } from '~/constants/assets'
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const activeTab = ref(0)
const tabs = ['항공권 예약', '예약 조회', '체크인', '출도착 조회']
const dialog = useState<string>('archive-dialog', () => '')
const favoriteOpen = ref(false)
const error = ref('')
const dateInput = ref<HTMLInputElement>()
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })

async function search() {
  error.value = ''
  if (booking.origin === booking.destination) {
    error.value = '출발지와 도착지를 다르게 선택해 주세요.'
    return
  }
  if (!booking.departDate || booking.departDate < today) {
    error.value = '오늘 이후의 가는 날을 선택해 주세요.'
    return
  }
  if (
    booking.trip === 'round' &&
    (!booking.returnDate || booking.returnDate < booking.departDate)
  ) {
    error.value = '오는 날은 가는 날 이후로 선택해 주세요.'
    return
  }
  booking.clearSelection()
  await navigateTo('/booking')
}

function selectTab(index: number) {
  if (index === 1) {
    navigateTo('/login')
    return
  }
  activeTab.value = index
}
</script>

<template>
  <div class="booking">
    <div
      class="booking__tabs"
      aria-label="항공 서비스"
    >
      <button
        v-for="(tab, index) in tabs"
        :key="tab"
        :class="{ 'is-active': activeTab === index }"
        :aria-pressed="activeTab === index"
        @click="selectTab(index)"
      >
        {{ tab }}
      </button>
    </div>
    <template v-if="activeTab === 0">
      <div class="booking__options">
        <div
          class="booking__trip"
          aria-label="여정 유형"
        >
          <button
            :class="{ 'is-active': booking.trip === 'round' }"
            :aria-pressed="booking.trip === 'round'"
            @click="booking.trip = 'round'"
          >
            왕복
          </button>
          <button
            :class="{ 'is-active': booking.trip === 'oneway' }"
            :aria-pressed="booking.trip === 'oneway'"
            @click="booking.trip = 'oneway'"
          >
            편도
          </button>
          <button @click="dialog = '다구간 예약은 데모 제공 범위에 포함되지 않습니다.'">
            다구간 ›
          </button>
        </div>
        <button
          class="booking__mileage"
          @click="navigateTo('/login?callType=IBE')"
        >
          마일리지 사용 <span class="booking__switch" />
        </button>
        <button
          class="booking__favorite"
          aria-label="관심노선"
          @click="favoriteOpen = !favoriteOpen"
        >
          <img
            :src="image('ico_star_off.png')"
            alt=""
          />
        </button>
        <section
          v-if="favoriteOpen"
          class="booking__favorite-panel"
          aria-label="관심 노선"
        >
          <h2>관심 노선</h2>
          <p>설정한 관심노선이 없습니다. 마이아시아나에서 관심노선을 설정하실 수 있습니다.</p>
          <div>
            <button
              type="button"
              class="booking__favorite-info"
              @click="
                dialog =
                  '관심노선이란? 마이아시아나에서 자주 이용하는 노선을 설정하고 빠르게 여정을 선택할 수 있습니다.'
              "
            >
              ⓘ 관심노선이란?</button
            ><NuxtLink
              to="/login"
              class="booking__favorite-login"
              >로그인</NuxtLink
            >
          </div>
          <button
            class="booking__favorite-close"
            aria-label="관심 노선 닫기"
            @click="favoriteOpen = false"
          >
            ×
          </button>
        </section>
        <div class="booking__extra">
          <button @click="dialog = '쿠폰 조회'">
            <img
              :src="image('ico_coupon.png')"
              alt=""
            />
            쿠폰 조회
          </button>
        </div>
      </div>
      <form
        class="booking__fields"
        @submit.prevent="search"
      >
        <label class="booking__field">
          <select
            v-model="booking.origin"
            aria-label="출발지"
          >
            <option
              v-for="airport in fixture.airports"
              :key="airport.code"
              :value="airport.code"
            >
              {{ airport.code }} {{ airport.city }}
            </option>
          </select>
          <img
            :src="image('ico_loc.svg')"
            alt=""
          />
        </label>
        <button
          class="booking__swap"
          type="button"
          aria-label="출발지와 도착지 바꾸기"
          @click="[booking.origin, booking.destination] = [booking.destination, booking.origin]"
        >
          <img
            :src="image('ico_change.svg')"
            alt=""
          />
        </button>
        <label class="booking__field">
          <select
            v-model="booking.destination"
            aria-label="도착지"
          >
            <option
              v-for="airport in fixture.airports"
              :key="airport.code"
              :value="airport.code"
            >
              {{ airport.code }} {{ airport.city }}
            </option>
          </select>
          <img
            :src="image('ico_loc.svg')"
            alt=""
          />
        </label>
        <div class="booking__dates">
          <label class="booking__field"
            ><span>가는 날</span
            ><input
              ref="dateInput"
              v-model="booking.departDate"
              aria-label="가는 날"
              type="date"
              :min="today"
              required
          /></label>
          <label
            v-if="booking.trip === 'round'"
            class="booking__field"
            ><span>오는 날</span
            ><input
              v-model="booking.returnDate"
              aria-label="오는 날"
              type="date"
              :min="booking.departDate || today"
              required
          /></label>
        </div>
        <label class="booking__field"
          ><select
            v-model="booking.adults"
            aria-label="탑승객"
          >
            <option
              v-for="count in 4"
              :key="count"
              :value="count"
            >
              성인 {{ count }}명
            </option></select
          ><img
            :src="image('ico_person.svg')"
            alt=""
        /></label>
        <label class="booking__field"
          ><select
            v-model="booking.cabin"
            aria-label="좌석등급"
          >
            <option value="economy">이코노미</option>
            <option value="business">비즈니스</option></select
          ><img
            :src="image('ico_seat.svg')"
            alt=""
        /></label>
        <button
          class="booking__submit"
          type="submit"
        >
          <img
            :src="image('ico_search.png')"
            alt=""
          />
          항공권 조회
        </button>
      </form>
      <p
        v-if="error"
        class="form-error"
        role="alert"
      >
        {{ error }}
      </p>
    </template>
    <div
      v-else
      class="booking__lookup"
    >
      <h2>{{ tabs[activeTab] }}</h2>
      <p>체크인과 실시간 출도착 조회는 실제 항공사 연동이 필요합니다.</p>
      <NuxtLink
        class="app-button"
        to="/my-asiana"
        >데모 예약 내역 보기</NuxtLink
      >
    </div>
  </div>
</template>
