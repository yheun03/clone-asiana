<script setup lang="ts">
import fixture from '~/data/temp/booking.json'
import assets from '~/data/guide-assets.json'
import { image } from '~/constants/assets'
import { useBookingStore } from '~/store/booking'

const props = defineProps<{ mode: string; slug: string }>()
const emit = defineEmits<{ filter: [value: string] }>()
const booking = useBookingStore()
const base = useRuntimeConfig().app.baseURL
const origin = ref('ICN')
const destination = ref('NRT')
const date = ref(new Date().toISOString().slice(0, 10))
const month = ref(new Date().toISOString().slice(0, 7))
const cabin = ref('economy')
const tier = ref('실버')
const keyword = ref('')
const reference = ref('')
const category = ref('전체')
const country = ref('대한민국')
const duration = ref(3)
const miles = ref(500)
const selectedSeat = ref('')
const submitted = ref(false)
const message = ref('')
const checkedIn = ref(false)
const query = ref({
  origin: '',
  destination: '',
  date: '',
  cabin: '',
  tier: '',
  keyword: '',
  reference: '',
  category: '',
  duration: 3,
})
const routeModes = ['mileage-seats', 'low-fares', 'schedule', 'flight-status', 'baggage', 'routes']
const bookingModes = ['reservation', 'purchase', 'check-in']
const airportModes = ['airport', 'lounge']
const directoryModes = ['destinations', 'diary', 'magic-pass']
const city = (code: string) => fixture.airports.find((item) => item.code === code)?.city ?? code
const results = computed(() =>
  booking.reservations.filter(
    (item) => item.id.toUpperCase() === query.value.reference.toUpperCase(),
  ),
)
const airport = computed(() => fixture.airports.find((item) => item.code === query.value.origin))
const route = computed(() =>
  fixture.routes.find(
    (item) =>
      (item.origin === query.value.origin && item.destination === query.value.destination) ||
      (item.origin === query.value.destination && item.destination === query.value.origin),
  ),
)
const domestic = computed(
  () =>
    ['GMP', 'CJU'].includes(query.value.origin) && ['GMP', 'CJU'].includes(query.value.destination),
)
const monthDays = computed(() => {
  const [year = 2026, selectedMonth = 12] = query.value.date.split('-').map(Number)
  return new Date(Date.UTC(year, selectedMonth, 0)).getUTCDate()
})
const bagPieces = computed(() => (query.value.cabin === 'business' ? 2 : 1))
const bagWeight = computed(() => (query.value.cabin === 'business' ? 32 : 23))
const filteredCities = computed(() =>
  fixture.airports.filter(
    (item) =>
      item.city.includes(keyword.value) ||
      item.code.includes(keyword.value.toUpperCase()) ||
      item.region.includes(keyword.value),
  ),
)
const pictures: Record<string, string> = {
  NRT: 'des_M_NRT_02.jpg',
  BKK: 'des_M_BKK_02.jpg',
  LHR: 'des_M_LHR_01.jpg',
  CAN: 'des_M_CAN_01.jpg',
}
const assetMap: Record<string, { path: string }> = assets
const picture = (code: string) =>
  assetMap[pictures[code] ?? ''] ? `${base}${assetMap[pictures[code] ?? '']!.path}` : undefined
function submit() {
  message.value = ''
  if (routeModes.includes(props.mode) && origin.value === destination.value) {
    submitted.value = false
    message.value = '출발지와 도착지를 다르게 선택해 주세요.'
    return
  }
  query.value = {
    origin: origin.value,
    destination: destination.value,
    date: props.mode === 'mileage-seats' ? month.value : date.value,
    cabin: cabin.value,
    tier: tier.value,
    keyword: keyword.value,
    reference: reference.value.trim(),
    category: category.value,
    duration: duration.value,
  }
  if (props.mode === 'declarations') emit('filter', category.value)
  checkedIn.value = false
  submitted.value = true
  if (['merge', 'claim'].includes(props.mode))
    message.value =
      '데모 입력 내용을 확인했습니다. 신청은 접수되지 않았으며 입력 정보는 저장되지 않습니다.'
}
function startBooking() {
  booking.origin = query.value.origin
  booking.destination = query.value.destination
  booking.departDate = props.mode === 'mileage-seats' ? `${query.value.date}-15` : query.value.date
  booking.trip = 'oneway'
  booking.cabin = query.value.cabin === 'business' ? 'business' : 'economy'
  booking.clearSelection()
  navigateTo('/booking')
}
const activeRecord = ref('')
</script>

<template>
  <section
    class="guide-tools"
    :aria-label="`${slug} 데모 기능`"
  >
    <p class="guide-tools__demo">DEMO <span>예제 데이터로 동작하는 화면입니다.</span></p>
    <form
      v-if="routeModes.includes(mode)"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >출발지<select v-model="origin">
          <option
            v-for="item in fixture.airports"
            :key="item.code"
            :value="item.code"
          >
            {{ item.city }} ({{ item.code }})
          </option>
        </select></label
      >
      <button
        type="button"
        class="guide-tools__swap"
        aria-label="출발지와 도착지 바꾸기"
        @click="[origin, destination] = [destination, origin]"
      >
        <img
          :src="image('ico_change.svg')"
          alt=""
        />
      </button>
      <label
        >도착지<select v-model="destination">
          <option
            v-for="item in fixture.airports"
            :key="item.code"
            :value="item.code"
          >
            {{ item.city }} ({{ item.code }})
          </option>
        </select></label
      >
      <label v-if="mode === 'mileage-seats'"
        >탑승월<input
          v-model="month"
          type="month"
          required
      /></label>
      <label v-else
        >탑승일<input
          v-model="date"
          type="date"
          required
      /></label>
      <label v-if="['low-fares', 'baggage', 'mileage-seats'].includes(mode)"
        >좌석 등급<select v-model="cabin">
          <option value="economy">이코노미</option>
          <option value="business">비즈니스</option>
        </select></label
      >
      <label v-if="mode === 'low-fares'"
        >체류일<input
          v-model="duration"
          type="number"
          min="1"
          max="21"
          required
      /></label>
      <label v-if="mode === 'baggage'"
        >회원 등급<select v-model="tier">
          <option
            v-for="item in [
              '비회원',
              '실버',
              '골드',
              '다이아몬드',
              '다이아몬드 플러스',
              '플래티늄',
            ]"
            :key="item"
          >
            {{ item }}
          </option>
        </select></label
      >
      <button class="guide-page__button guide-page__button--primary">조회</button>
    </form>
    <form
      v-else-if="bookingModes.includes(mode)"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >데모 예약번호<input
          v-model="reference"
          placeholder="DEMO-로 시작하는 예약번호"
          required
      /></label>
      <button class="guide-page__button guide-page__button--primary">
        {{ mode === 'check-in' ? '체크인 대상 조회' : '조회' }}
      </button>
      <NuxtLink to="/my-asiana?tab=reservations">내 데모 예약번호 확인</NuxtLink>
    </form>
    <form
      v-else-if="airportModes.includes(mode)"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >공항 선택<select v-model="origin">
          <option
            v-for="item in fixture.airports"
            :key="item.code"
            :value="item.code"
          >
            {{ item.name }} ({{ item.code }})
          </option>
        </select></label
      ><button class="guide-page__button guide-page__button--primary">조회</button>
    </form>
    <form
      v-else-if="mode === 'lost-property'"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >탑승일<input
          v-model="date"
          type="date"
          required /></label
      ><label
        >물품 종류<select v-model="category">
          <option>전체</option>
          <option>전자기기</option>
          <option>의류</option>
          <option>가방</option>
        </select></label
      ><label
        >물품명<input
          v-model="keyword"
          placeholder="검색어 입력" /></label
      ><button class="guide-page__button guide-page__button--primary">조회</button>
    </form>
    <form
      v-else-if="mode === 'declarations'"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >국가<select v-model="country">
          <option>대한민국</option>
        </select></label
      ><label
        >서식 종류<select v-model="category">
          <option>전체</option>
          <option>입국 신고서</option>
          <option>세관 신고서</option>
          <option>건강상태 질문서</option>
        </select></label
      ><button class="guide-page__button guide-page__button--primary">서식 조회</button>
    </form>
    <form
      v-else-if="['merge', 'claim'].includes(mode)"
      class="guide-tools__form"
      @submit.prevent="submit"
    >
      <label
        >{{ mode === 'claim' ? '탑승 편명' : '확인할 데모 회원번호'
        }}<input
          v-model="reference"
          :placeholder="mode === 'claim' ? 'OZ102' : '000000000'"
          required /></label
      ><label
        >{{ mode === 'claim' ? '탑승일' : '확인 이메일 (예제)'
        }}<input
          v-model="keyword"
          :type="mode === 'claim' ? 'date' : 'email'"
          required /></label
      ><button class="guide-page__button guide-page__button--primary">데모 입력 확인</button>
    </form>
    <div
      v-else-if="mode === 'cash-miles'"
      class="guide-tools__cash"
    >
      <label for="cash-miles"
        >사용할 마일리지 <strong>{{ miles.toLocaleString() }} 마일</strong></label
      ><input
        id="cash-miles"
        v-model.number="miles"
        type="range"
        min="500"
        max="3000"
        step="10"
      />
      <p>예제 운임 100,000원, 예제 환산 1마일 = 10원</p>
      <b>예제 현금 결제액 {{ (100000 - miles * 10).toLocaleString() }}원</b>
      <p>환산 비율과 공제 마일리지는 실제 상품과 다릅니다.</p>
    </div>
    <div
      v-if="mode === 'seat-selection'"
      class="guide-tools__seat-picker"
    >
      <h2>좌석 선택 체험</h2>
      <p>A321 예제 좌석입니다. 실제 항공편의 좌석 배치와 다릅니다.</p>
      <div class="guide-tools__seats">
        <template
          v-for="row in [10, 11, 12, 13]"
          :key="row"
          ><button
            v-for="column in ['A', 'B', 'C', 'D', 'E', 'F']"
            :key="`${row}${column}`"
            :disabled="['10B', '12D'].includes(`${row}${column}`)"
            :aria-pressed="selectedSeat === `${row}${column}`"
            :class="{ 'is-selected': selectedSeat === `${row}${column}` }"
            @click="selectedSeat = `${row}${column}`"
          >
            {{ row }}{{ column }}
          </button></template
        >
      </div>
      <p role="status">
        {{ selectedSeat ? `선택한 예제 좌석: ${selectedSeat}` : '원하는 좌석을 선택해 주세요.' }}
      </p>
    </div>
    <div
      v-if="directoryModes.includes(mode)"
      class="guide-tools__directory"
    >
      <label
        >도시, 지역 검색<input
          v-model="keyword"
          type="search"
          placeholder="도쿄, 일본, NRT"
      /></label>
      <div class="guide-tools__cards">
        <article
          v-for="item in filteredCities.filter((item) => picture(item.code))"
          :key="item.code"
        >
          <img
            :src="picture(item.code)"
            :alt="item.city"
            loading="lazy"
          />
          <div>
            <small>{{ item.region }} / {{ item.code }}</small>
            <h3>{{ item.city }}</h3>
            <p>
              {{
                mode === 'diary'
                  ? '승무원의 여행 노트'
                  : mode === 'magic-pass'
                    ? '탑승권 혜택 확인'
                    : '도시 여행 준비'
              }}
            </p>
            <button
              class="guide-page__button"
              @click="activeRecord = activeRecord === item.code ? '' : item.code"
            >
              {{ activeRecord === item.code ? '접기' : '자세히 보기' }}
            </button>
            <p v-if="activeRecord === item.code">
              {{
                mode === 'magic-pass'
                  ? '탑승권을 보관하고 제휴사별 적용 기간, 제외 상품과 이용 조건을 확인해 주세요. 이 카드는 여행지 탐색용 예제입니다.'
                  : `${item.name}에서 시작하는 여행입니다. 출발 전에 공항 이동 방법, 입국 서류와 현지 시간을 확인하고 여유 있게 일정을 준비하세요.`
              }}
            </p>
          </div>
        </article>
      </div>
      <p v-if="!filteredCities.some((item) => picture(item.code))">
        검색 조건에 맞는 도시가 없습니다.
      </p>
    </div>
    <p
      v-if="message"
      role="status"
      class="guide-tools__message"
    >
      {{ message }}
    </p>
    <div
      v-if="submitted"
      class="guide-tools__results"
      aria-live="polite"
    >
      <template v-if="routeModes.includes(mode)">
        <h2>
          {{ city(query.origin) }} → {{ city(query.destination) }}
          <small>{{ query.date }} / 예제 결과</small>
        </h2>
        <template v-if="mode === 'baggage'"
          ><div class="guide-tools__allowance">
            <strong>{{ domestic ? '20 kg' : `${bagPieces}개, 각 ${bagWeight} kg` }}</strong><span
              >{{ query.cabin === 'business' ? '비즈니스' : '이코노미' }} 기본 예제 허용량</span
            >
          </div>
          <p>
            {{ query.tier }} 등급의 추가 혜택과 공동운항 조건은 포함하지 않은 예제입니다. 실제
            허용량은 발권한 항공권에서 확인해 주세요.
          </p></template
        >
        <template v-else-if="route"
          ><div
            v-if="mode === 'mileage-seats'"
            class="guide-tools__calendar"
          >
            <div
              v-for="day in monthDays"
              :key="day"
            >
              <span>{{ day }}</span><b>{{ day % 3 === 0 ? '대기' : '가능' }}</b>
            </div>
          </div>
          <div
            v-else
            class="guide-page__table-scroll"
          >
            <table>
              <thead>
                <tr>
                  <th>편명</th>
                  <th>출발</th>
                  <th>비행 시간</th>
                  <th>{{ mode === 'low-fares' ? '성인 1명 예제 운임' : '안내' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="flight in fixture.flights"
                  :key="flight.id"
                >
                  <th scope="row">{{ flight.id }}</th>
                  <td>{{ flight.departure }}</td>
                  <td>{{ route.duration }}</td>
                  <td>
                    {{
                      mode === 'low-fares'
                        ? `${(query.cabin === 'business' ? route.business : route.economy).toLocaleString()}원부터`
                        : mode === 'flight-status'
                          ? '예정 (실시간 정보 아님)'
                          : flight.aircraft
                    }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>실제 잔여석, 최저가와 운항 정보가 아닌 화면 확인용 예제입니다.</p>
          <button
            class="guide-page__button"
            @click="startBooking"
          >
            이 여정으로 데모 예약하기
          </button></template
        >
        <p v-else>
          선택한 구간의 데모 운항 데이터가 없습니다. 인천 출발 도쿄, 방콕, 런던, 광저우 또는 김포
          출발 제주를 선택해 주세요.
        </p>
      </template>
      <template v-else-if="bookingModes.includes(mode)"
        ><h2>조회 결과</h2>
        <p v-if="!results.length">
          일치하는 데모 예약이 없습니다. 이 브라우저에서 만든 예약번호를 확인해 주세요.
        </p>
        <article
          v-for="record in results"
          :key="record.id"
          class="guide-tools__reservation"
        >
          <b>{{ record.id }}</b>
          <p>
            {{ city(record.origin) }} → {{ city(record.destination) }} / {{ record.departDate }}
          </p>
          <p>
            {{ record.status === 'cancelled' ? '취소된 예약' : '예약 완료' }} /
            {{ record.total.toLocaleString() }}원
          </p>
          <NuxtLink
            :to="`/my-asiana/reservations/${record.id}`"
            class="guide-page__button"
            >{{
              mode === 'purchase' ? '구매 내역과 확인서 보기' : '예약 상세 보기'
            }}</NuxtLink><template v-if="mode === 'check-in' && record.status !== 'cancelled'"
            ><button
              class="guide-page__button guide-page__button--primary"
              :disabled="checkedIn"
              @click="checkedIn = true"
            >
              {{ checkedIn ? '데모 체크인 완료' : '데모 체크인하기' }}
            </button>
            <p v-if="checkedIn">
              체크인 화면 체험이 완료되었습니다. 실제 탑승권은 발급되지 않습니다.
            </p></template
          >
        </article></template
      >
      <template v-else-if="airportModes.includes(mode)"
        ><h2>{{ airport?.name }} {{ mode === 'lounge' ? '라운지 안내' : '공항 안내' }}</h2>
        <p>
          {{
            query.origin === 'ICN'
              ? '인천공항 터미널, 체크인 카운터와 라운지는 출발일에 따라 달라질 수 있습니다. 항공권의 출발 터미널을 먼저 확인하세요.'
              : '터미널과 카운터 위치는 출발 안내판과 운항 항공사의 공항 안내를 확인해 주세요.'
          }}
        </p>
        <dl>
          <dt>{{ mode === 'lounge' ? '이용 대상' : '준비 서류' }}</dt>
          <dd>
            {{
              mode === 'lounge'
                ? '이용 클래스, 회원 등급과 제휴 조건에 따라 입장 가능 여부가 다릅니다.'
                : '여권 또는 신분증, 항공권과 입국 관련 서류'
            }}
          </dd>
          <dt>{{ mode === 'lounge' ? '주요 시설' : '이용 순서' }}</dt>
          <dd>
            {{
              mode === 'lounge'
                ? '식음료, 휴식 공간, 무선 인터넷 (라운지별 상이)'
                : '체크인, 수하물 위탁, 보안 검색, 탑승구 이동'
            }}
          </dd>
        </dl></template
      >
      <template v-else-if="mode === 'lost-property'"
        ><h2>유실물 조회 결과</h2>
        <p>{{ query.date }} / {{ query.category }} / {{ query.keyword || '전체 물품' }}</p>
        <div class="guide-page__table-scroll">
          <table>
            <thead>
              <tr>
                <th>번호</th>
                <th>물품명</th>
                <th>보관 공항</th>
                <th>발견일</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colspan="4">
                  실제 유실물 데이터는 제공되지 않습니다. 공식 홈페이지에서 조회해 주세요.
                </td>
              </tr>
            </tbody>
          </table>
        </div></template
      >
      <template v-else-if="mode === 'declarations'"
        ><h2>{{ country }} / {{ query.category }}</h2>
        <p>
          아래 안내에서 서식 예시를 확인할 수 있습니다. 원본 견본이며 실제 제출용 서류가 아닙니다.
        </p></template
      >
    </div>
  </section>
</template>
