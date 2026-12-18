<script setup lang="ts">
import { image } from '~/constants/assets'
import { useBookingStore } from '~/store/booking'
import fixture from '~/data/temp/booking.json'
import type { Flight } from '~/types/booking'

const booking = useBookingStore()
const route = useRoute()
const showSearch = ref(!booking.departDate || route.query.edit === 'true')
const sort = ref('departure')
const hideSoldOut = ref(false)
const detail = ref('')
const legs = computed(() =>
  booking.trip === 'round' ? (['outbound', 'inbound'] as const) : (['outbound'] as const),
)
const sortedFlights = computed(() => {
  const sortList = (flights: Flight[]) =>
    [...flights]
      .filter((flight) => !hideSoldOut.value || flight.seats >= booking.adults)
      .sort((a, b) =>
        sort.value === 'price'
          ? a[booking.cabin] - b[booking.cabin]
          : a.departure.localeCompare(b.departure),
      )
  return { outbound: sortList(booking.flights), inbound: sortList(booking.returnFlights) }
})
const city = (code: string) => fixture.airports.find((item) => item.code === code)?.city ?? code

useSeoMeta({ title: '항공편 선택 | 아시아나항공 데모' })
watch(
  () => route.query,
  () => {
    showSearch.value = route.query.edit === 'true' || !booking.departDate
  },
)
onMounted(() => {
  const origin = route.query.origin
  const destination = route.query.destination
  if (
    (typeof origin === 'string' && /^[A-Z]{3}$/.test(origin)) ||
    (typeof destination === 'string' && /^[A-Z]{3}$/.test(destination))
  ) {
    if (typeof origin === 'string' && /^[A-Z]{3}$/.test(origin)) booking.origin = origin
    if (typeof destination === 'string' && /^[A-Z]{3}$/.test(destination))
      booking.destination = destination
    booking.clearSelection()
    showSearch.value = true
  }
})

function dates(leg: 'outbound' | 'inbound') {
  const selected = leg === 'outbound' ? booking.departDate : booking.returnDate
  if (!selected) return []
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(`${selected}T12:00:00Z`)
    date.setUTCDate(date.getUTCDate() + index - 3)
    const value = date.toISOString().slice(0, 10)
    return {
      value,
      label: date.toLocaleDateString('ko-KR', {
        month: '2-digit',
        day: '2-digit',
        weekday: 'short',
        timeZone: 'UTC',
      }),
    }
  })
}

function changeDate(leg: 'outbound' | 'inbound', value: string) {
  if (leg === 'outbound') {
    booking.departDate = value
    booking.outbound = null
    if (booking.returnDate < value) {
      booking.returnDate = value
      booking.inbound = null
    }
  } else {
    booking.returnDate = value
    booking.inbound = null
  }
}

function select(leg: 'outbound' | 'inbound', flight: Flight, cabin: 'economy' | 'business') {
  booking.selectFlight(leg, flight, cabin)
}

async function next() {
  if (!booking.selected || !booking.departDate || (booking.trip === 'round' && !booking.returnDate))
    return
  booking.preparePassengers()
  await navigateTo('/booking/passengers')
}
</script>

<template>
  <main
    id="main-content"
    class="reservation-page"
  >
    <AppJourneySummary />
    <div class="reservation-page__notice">
      <div class="page-width">
        안내: 실제 운항편과 가격이 아닌 퍼블리싱용 예제입니다. 실제 예약과 결제는 진행되지 않습니다.
      </div>
    </div>
    <div class="page-width">
      <h1 class="reservation-page__title">항공편 선택</h1>
      <p
        v-if="route.query.nearby === 'true'"
        class="reservation-page__description"
      >
        가까운 날짜 조회: 선택하신 탑승일 전후의 날짜를 비교할 수 있습니다.
      </p>
      <div class="reservation-page__toolbar">
        <p>원하시는 항공편과 좌석등급을 선택해 주세요.</p>
        <button
          class="app-button app-button--outline app-button--small"
          @click="showSearch = !showSearch"
        >
          {{ showSearch ? '여정 검색 닫기' : '여정 변경' }}
        </button>
      </div>
      <AppBookingSearch v-if="showSearch" />
      <div
        v-if="!booking.departDate || (booking.trip === 'round' && !booking.returnDate)"
        class="empty-state"
      >
        <h2>여행 일정을 선택해 주세요.</h2>
        <p>위 검색 영역에서 날짜를 선택하면 예제 항공편을 확인할 수 있습니다.</p>
      </div>
      <div
        v-else-if="!booking.route"
        class="empty-state"
      >
        <h2>제공되는 예제 항공편이 없습니다.</h2>
        <p>인천 출발 나리타, 간사이, 방콕, 런던, 광저우 또는 김포와 제주 노선을 선택해 주세요.</p>
        <button
          class="app-button"
          @click="showSearch = true"
        >
          여정 다시 선택
        </button>
      </div>
      <template v-else>
        <div class="flight-options">
          <label
            >정렬
            <select v-model="sort">
              <option value="departure">출발시간순</option>
              <option value="price">요금낮은순</option>
            </select></label
          >
          <label
            ><input
              v-model="hideSoldOut"
              type="checkbox"
            />
            잔여 좌석 부족편 제외</label
          >
          <span>표시 운임은 성인 1명 편도, 세금 포함입니다.</span>
        </div>
        <section
          v-for="leg in legs"
          :key="leg"
          class="flight-section"
          :aria-label="leg === 'outbound' ? '가는 편' : '오는 편'"
        >
          <header class="flight-section__heading">
            <h2>
              <img
                :src="image('ico_airplane_b_02.svg')"
                alt=""
              />
              {{ leg === 'outbound' ? '첫 번째 여정' : '두 번째 여정' }}
            </h2>
            <p>
              <strong>{{ leg === 'outbound' ? booking.origin : booking.destination }}</strong>
              {{ city(leg === 'outbound' ? booking.origin : booking.destination) }} <span>›</span>
              <strong>{{ leg === 'outbound' ? booking.destination : booking.origin }}</strong>
              {{ city(leg === 'outbound' ? booking.destination : booking.origin) }}
            </p>
          </header>
          <div
            class="flight-dates"
            aria-label="탑승일 변경"
          >
            <button
              v-for="date in dates(leg)"
              :key="date.value"
              :class="{
                'is-active':
                  date.value === (leg === 'outbound' ? booking.departDate : booking.returnDate),
              }"
              :aria-pressed="
                date.value === (leg === 'outbound' ? booking.departDate : booking.returnDate)
              "
              :disabled="
                date.value < new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' }) ||
                (leg === 'inbound' && date.value < booking.departDate)
              "
              @click="changeDate(leg, date.value)"
            >
              {{ date.label }}<small>예제 운임</small>
            </button>
          </div>
          <div class="flight-table-wrap">
            <table class="flight-table">
              <caption class="sr-only">
                {{
                  leg === 'outbound' ? '가는 편' : '오는 편'
                }}
                항공편과 좌석등급별 예제 운임
              </caption>
              <thead>
                <tr>
                  <th scope="col">출도착시간 (비행시간)</th>
                  <th scope="col">편명 / 기종</th>
                  <th
                    scope="col"
                    class="flight-table__economy"
                  >
                    이코노미
                  </th>
                  <th
                    scope="col"
                    class="flight-table__business"
                  >
                    비즈니스
                  </th>
                </tr>
              </thead>
              <tbody>
                <template
                  v-for="flight in sortedFlights[leg]"
                  :key="flight.id"
                >
                  <tr :class="{ 'is-selected': booking[leg]?.flight.id === flight.id }">
                    <td>
                      <div class="flight-time">
                        <div>
                          <strong>{{ flight.departure }}</strong><span>{{
                            leg === 'outbound' ? booking.origin : booking.destination
                          }}</span>
                        </div>
                        <div class="flight-time__line">
                          <span>{{ flight.duration }}</span><i /><small>직항</small>
                        </div>
                        <div>
                          <strong
                            >{{ flight.arrival
                            }}<small v-if="flight.dayOffset">
                              +{{ flight.dayOffset }}일</small
                            ></strong
                          ><span>{{
                            leg === 'outbound' ? booking.destination : booking.origin
                          }}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <strong>{{ flight.id }}</strong><small>{{ flight.aircraft }}</small
                      ><button
                        class="text-link"
                        :aria-expanded="detail === leg + flight.id"
                        @click="detail = detail === leg + flight.id ? '' : leg + flight.id"
                      >
                        상세 {{ detail === leg + flight.id ? '닫기' : '보기' }} ⌄
                      </button>
                    </td>
                    <td
                      v-for="fare in ['economy', 'business'] as const"
                      :key="fare"
                      class="flight-table__fare"
                      :class="{
                        'is-selected':
                          booking[leg]?.flight.id === flight.id && booking[leg]?.cabin === fare,
                      }"
                    >
                      <label :class="{ 'is-disabled': flight.seats < booking.adults }"
                        ><input
                          type="radio"
                          :name="leg"
                          :aria-label="`${leg === 'outbound' ? '가는 편' : '오는 편'} ${flight.id} ${fare === 'economy' ? '이코노미' : '비즈니스'}`"
                          :checked="
                            booking[leg]?.flight.id === flight.id && booking[leg]?.cabin === fare
                          "
                          :disabled="flight.seats < booking.adults"
                          @change="select(leg, flight, fare)"
                        /><strong>KRW {{ flight[fare].toLocaleString('ko-KR') }}</strong
                        ><small
                          >{{ flight.seats }}석
                          {{ flight.seats < booking.adults ? '/ 인원 초과' : '' }}</small
                        ></label
                      >
                    </td>
                  </tr>
                  <tr
                    v-if="detail === leg + flight.id"
                    class="flight-table__detail"
                  >
                    <td colspan="4">
                      <p>
                        예제 항공편 {{ flight.id }} / {{ flight.aircraft }} / {{ flight.duration }}
                      </p>
                      <p>
                        위탁 수하물 이코노미 1개, 비즈니스 2개를 표현한 데모입니다. 실제 운송 규정은
                        제공하지 않습니다.
                      </p>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
          </div>
        </section>
        <div class="information-box">
          <h2>유의사항</h2>
          <p>
            모든 운항편, 운임과 잔여 좌석은 예제입니다. 실제 항공편 조회와 항공권 구매는
            아시아나항공 공식 홈페이지를 이용해 주세요.
          </p>
        </div>
      </template>
    </div>
    <AppBookingTotal
      ><button
        class="app-button"
        :disabled="
          !booking.selected ||
          !booking.departDate ||
          (booking.trip === 'round' && !booking.returnDate)
        "
        @click="next"
      >
        탑승객 정보 입력
      </button></AppBookingTotal
    >
  </main>
</template>
