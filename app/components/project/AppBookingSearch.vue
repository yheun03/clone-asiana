<script setup lang="ts">
import fixture from '~/data/temp/booking.json'
import { image } from '~/constants/assets'
import { useBookingStore } from '~/store/booking'

const booking = useBookingStore()
const route = useRoute()
const root = ref<HTMLElement>()
const activeTab = ref(0)
const tabs = ['항공권 예약', '예약 조회', '체크인', '출도착 조회']
const dialog = useState<string>('archive-dialog', () => '')
const open = ref('')
const airportSearch = ref('')
const region = ref('전체')
const originSelected = ref(Boolean(booking.departDate || route.path !== '/'))
const destinationSelected = ref(Boolean(booking.departDate || route.path !== '/'))
const nearbyDates = ref(false)
const passengersSelected = ref(Boolean(booking.departDate))
const cabinSelected = ref(Boolean(booking.departDate))
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })
const month = ref(today.slice(0, 7))
const checkInDates = Array.from({ length: 4 }, (_, index) => {
  const date = new Date(`${today}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + index)
  return {
    value: date.toISOString().slice(0, 10),
    label: `${date.toISOString().slice(0, 10).replaceAll('-', '.')} (${['일', '월', '화', '수', '목', '금', '토'][date.getUTCDay()]})`,
  }
})
const choosingReturn = ref(false)
const oneWayDialog = ref<HTMLDialogElement>()
const lookupDialog = ref<HTMLDialogElement>()
let modalOverflow = ''
const error = ref('')
const lookup = reactive({
  number: '',
  date: '',
  lastName: '',
  firstName: '',
  type: 'resNo',
  origin: '',
  destination: '',
})
const checkIn = reactive({ number: '', date: '', lastName: '', firstName: '', type: 'resNo' })
const departure = reactive({ origin: '', destination: '', date: '', flight: '' })
const activeLookup = computed(() => (activeTab.value === 2 ? checkIn : lookup))
const queryDate = computed(() => (activeTab.value === 3 ? departure.date : lookup.date))
const departureQuery = ref('line')
const filteredAirports = computed(() =>
  fixture.airports.filter(
    (airport) =>
      (region.value === '전체' || airport.region === region.value) &&
      `${airport.code} ${airport.city} ${airport.name}`
        .toLowerCase()
        .includes(airportSearch.value.toLowerCase()),
  ),
)
const airportName = (code: string) =>
  fixture.airports.find((airport) => airport.code === code)?.city ?? code
const months = computed(() =>
  Array.from({ length: 2 }, (_, offset) => {
    const [year = 2026, currentMonth = 1] = month.value.split('-').map(Number)
    const date = new Date(Date.UTC(year, currentMonth - 1 + offset, 1))
    const y = date.getUTCFullYear()
    const m = date.getUTCMonth()
    const first = date.getUTCDay()
    const length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
    return {
      title: `${y}.${String(m + 1).padStart(2, '0')}`,
      days: Array.from({ length: 42 }, (_, index) => {
        const day = index - first + 1
        return day < 1 || day > length
          ? null
          : { day, value: `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}` }
      }),
    }
  }),
)
const dateLabel = computed(() =>
  booking.departDate
    ? `${booking.departDate.replaceAll('-', '.')}${booking.trip === 'round' ? ` ~ ${booking.returnDate.replaceAll('-', '.') || '오는 날'}` : ''}`
    : '탑승일',
)

function selectService(index: number) {
  activeTab.value = index
  open.value = ''
  error.value = ''
}
function chooseCabin(value: 'economy' | 'business') {
  cabinSelected.value = true
  booking.cabin = value
  open.value = ''
}

function toggle(name: string) {
  open.value = open.value === name ? '' : name
  airportSearch.value = ''
  region.value = '전체'
}
function chooseAirport(code: string) {
  if (activeTab.value === 0) {
    if (open.value === 'origin') {
      booking.origin = code
      originSelected.value = true
      open.value = 'destination'
    } else {
      booking.destination = code
      destinationSelected.value = true
      open.value = 'dates'
    }
  } else {
    const journey = activeTab.value === 3 ? departure : lookup
    if (open.value === 'origin') {
      journey.origin = code
      open.value = 'destination'
    } else {
      journey.destination = code
      open.value = ''
    }
  }
  airportSearch.value = ''
}
function changeMonth(amount: number) {
  const date = new Date(`${month.value}-01T12:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + amount)
  month.value = date.toISOString().slice(0, 7)
}
function chooseDate(value: string) {
  if (activeTab.value !== 0) {
    if (activeTab.value === 3) departure.date = value
    else lookup.date = value
    open.value = ''
    return
  }
  if (booking.trip === 'oneway' || !choosingReturn.value || value < booking.departDate) {
    booking.departDate = value
    booking.returnDate = ''
    choosingReturn.value = booking.trip === 'round'
  } else {
    booking.returnDate = value
    choosingReturn.value = false
  }
}
function confirmPassengers() {
  passengersSelected.value = true
  open.value = 'cabin'
}
function setTrip(value: 'round' | 'oneway') {
  booking.trip = value
  choosingReturn.value = false
  open.value = ''
}
function swap() {
  ;[booking.origin, booking.destination] = [booking.destination, booking.origin]
  ;[originSelected.value, destinationSelected.value] = [
    destinationSelected.value,
    originSelected.value,
  ]
}
async function continueSearch() {
  if (oneWayDialog.value?.open) closeModal()
  oneWayDialog.value?.close()
  booking.clearSelection()
  open.value = ''
  await navigateTo({ path: '/booking', query: nearbyDates.value ? { nearby: 'true' } : {} })
}
async function search() {
  error.value = ''
  if (!originSelected.value) {
    open.value = 'origin'
    return
  }
  if (!destinationSelected.value) {
    open.value = 'destination'
    return
  }
  if (booking.origin === booking.destination) {
    error.value = '출발지와 도착지를 다르게 선택해 주세요.'
    return
  }
  if (
    !booking.departDate ||
    booking.departDate < today ||
    (booking.trip === 'round' && (!booking.returnDate || booking.returnDate < booking.departDate))
  ) {
    open.value = 'dates'
    return
  }
  if (
    booking.trip === 'oneway' &&
    fixture.airports.find((airport) => airport.code === booking.destination)?.region !== '한국'
  ) {
    showModal(oneWayDialog.value)
    return
  }
  await continueSearch()
}
function coupon() {
  if (
    !originSelected.value ||
    !destinationSelected.value ||
    !booking.departDate ||
    (booking.trip === 'round' && !booking.returnDate)
  )
    dialog.value = '쿠폰 조회'
  else toggle('coupon')
}
function findReservation() {
  if (!activeLookup.value.number.trim()) {
    window.alert(
      activeTab.value === 2 && activeLookup.value.type === 'fltNo'
        ? '항공권번호를 입력해 주세요.'
        : '예약번호를 입력해 주세요.',
    )
    return
  }
  if (activeTab.value === 1 && !lookup.origin) {
    open.value = 'origin'
    return
  }
  if (activeTab.value === 1 && !lookup.destination) {
    open.value = 'destination'
    return
  }
  if (!activeLookup.value.date) {
    window.alert('탑승일을 선택해 주세요.')
    return
  }
  if (!activeLookup.value.lastName.trim() || !activeLookup.value.firstName.trim()) {
    window.alert('탑승객 성명을 입력해 주세요.')
    return
  }
  showModal(lookupDialog.value)
}
function showModal(element?: HTMLDialogElement) {
  modalOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  element?.showModal()
}
function closeModal() {
  document.body.style.overflow = modalOverflow
}
function confirmLookup() {
  closeModal()
  lookupDialog.value?.close()
  const reservation = booking.reservations.find(
    (item) =>
      item.id.toUpperCase() === lookup.number.trim().toUpperCase() &&
      item.departDate === lookup.date &&
      (activeTab.value !== 1 ||
        (item.origin === lookup.origin && item.destination === lookup.destination)),
  )
  if (reservation && activeTab.value === 1) navigateTo(`/my-asiana/reservations/${reservation.id}`)
  else window.alert('입력하신 예약 정보를 확인해 주세요.')
}
function closeOutside(event: PointerEvent) {
  if (event.target instanceof Node && !root.value?.contains(event.target)) open.value = ''
}
onMounted(() => document.addEventListener('pointerdown', closeOutside))
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOutside)
  if (oneWayDialog.value?.open || lookupDialog.value?.open) closeModal()
})
</script>

<template>
  <div
    ref="root"
    class="booking"
    :aria-busy="!booking.hydrated"
    @keydown.esc="open = ''"
  >
    <div
      class="booking__tabs"
      role="tablist"
      aria-label="항공 서비스"
    >
      <button
        v-for="(tab, index) in tabs"
        :id="`booking-tab-${index}`"
        :key="tab"
        role="tab"
        :class="{ 'is-active': activeTab === index }"
        :aria-selected="activeTab === index"
        aria-controls="booking-panel"
        @click="selectService(index)"
      >
        {{ tab }}
      </button>
    </div>
    <section
      id="booking-panel"
      role="tabpanel"
      :aria-labelledby="`booking-tab-${activeTab}`"
    >
      <template v-if="activeTab === 0">
        <div class="booking__options">
          <div
            class="booking__trip"
            aria-label="여정 유형"
          >
            <button
              :class="{ 'is-active': booking.trip === 'round' }"
              :aria-pressed="booking.trip === 'round'"
              @click="setTrip('round')"
            >
              왕복
            </button>
            <button
              :class="{ 'is-active': booking.trip === 'oneway' }"
              :aria-pressed="booking.trip === 'oneway'"
              @click="setTrip('oneway')"
            >
              편도
            </button>
            <button @click="navigateTo('/login?callType=IBE&return=/booking')">다구간 ›</button>
          </div>
          <button
            class="booking__mileage"
            @click="navigateTo('/login?callType=IBE&return=/booking')"
          >
            마일리지 사용 <span class="booking__switch" />
          </button>
          <button
            class="booking__favorite"
            aria-label="관심노선"
            :aria-expanded="open === 'favorite'"
            @click="toggle('favorite')"
          >
            <img
              :src="image('ico_star_off.png')"
              alt=""
            />
          </button>
          <div class="booking__extra">
            <label
              ><input
                v-model="nearbyDates"
                type="checkbox"
              />
              가까운 날짜 조회</label
            ><button @click="coupon">
              <img
                :src="image('ico_coupon.png')"
                alt=""
              />쿠폰 조회
            </button>
          </div>
        </div>
        <form
          class="booking__fields"
          @submit.prevent="search"
        >
          <button
            type="button"
            class="booking__field"
            :aria-expanded="open === 'origin'"
            aria-label="출발지 선택"
            @click="toggle('origin')"
          >
            <span>{{
              originSelected ? `${airportName(booking.origin)} ${booking.origin}` : '출발지'
            }}</span><img
              :src="image('ico_loc.svg')"
              alt=""
            />
          </button>
          <button
            class="booking__swap"
            type="button"
            aria-label="출발지와 도착지 바꾸기"
            @click="swap"
          >
            <img
              :src="image('ico_change.svg')"
              alt=""
            />
          </button>
          <button
            type="button"
            class="booking__field"
            :aria-expanded="open === 'destination'"
            aria-label="도착지 선택"
            @click="toggle('destination')"
          >
            <span>{{
              destinationSelected
                ? `${airportName(booking.destination)} ${booking.destination}`
                : '도착지'
            }}</span><img
              :src="image('ico_loc.svg')"
              alt=""
            />
          </button>
          <button
            type="button"
            class="booking__field booking__field--date"
            :aria-expanded="open === 'dates'"
            @click="toggle('dates')"
          >
            <span>{{ dateLabel }}</span><img
              :src="image('ico_cal.svg')"
              alt=""
            />
          </button>
          <button
            type="button"
            class="booking__field"
            :aria-expanded="open === 'passengers'"
            @click="toggle('passengers')"
          >
            <span>성인 {{ booking.adults }}명</span
            ><img
              :src="image('ico_person.svg')"
              alt=""
            />
          </button>
          <button
            type="button"
            class="booking__field"
            :aria-expanded="open === 'cabin'"
            @click="toggle('cabin')"
          >
            <span>{{
              cabinSelected ? (booking.cabin === 'business' ? '비즈니스' : '이코노미') : '좌석등급'
            }}</span><img
              :src="image('ico_seat.svg')"
              alt=""
            />
          </button>
          <button
            class="booking__submit"
            type="submit"
          >
            <img
              :src="image('ico_search.png')"
              alt=""
            />항공권 조회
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
      <template v-else-if="activeTab === 1 || activeTab === 2">
        <p class="booking__lookup-description">
          {{
            activeTab === 1
              ? '예약하신 항공권의 여정을 편리하게 확인하실 수 있습니다.'
              : '원하시는 좌석의 탑승권을 미리 발급받고 공항에서 대기시간을 줄이세요.'
          }}
        </p>
        <form
          class="booking__lookup"
          :class="activeTab === 1 ? 'booking__lookup--reservation' : 'booking__lookup--checkin'"
          @submit.prevent="findReservation"
        >
          <select
            v-if="activeTab === 2"
            v-model="activeLookup.type"
            aria-label="조회구분"
          >
            <option value="resNo">예약번호</option>
            <option value="fltNo">항공권번호</option>
          </select>
          <input
            v-model="activeLookup.number"
            aria-label="예약번호 또는 항공권번호"
            :placeholder="
              activeTab === 2
                ? activeLookup.type === 'fltNo'
                  ? '항공권번호'
                  : '6자리 영문/숫자'
                : '예약번호'
            "
            autocomplete="off"
          />
          <button
            v-if="activeTab === 1"
            type="button"
            class="booking__lookup-airport"
            aria-label="예약 조회 출발지"
            @click="toggle('origin')"
          >
            {{ lookup.origin ? airportName(lookup.origin) : '출발지'
            }}<img
              :src="image('ico_loc.svg')"
              alt=""
            />
          </button>
          <button
            v-if="activeTab === 1"
            type="button"
            class="booking__lookup-airport"
            aria-label="예약 조회 도착지"
            @click="toggle('destination')"
          >
            {{ lookup.destination ? airportName(lookup.destination) : '도착지'
            }}<img
              :src="image('ico_loc.svg')"
              alt=""
            />
          </button>
          <select
            v-if="activeTab === 2"
            v-model="activeLookup.date"
            aria-label="체크인 탑승일 선택"
          >
            <option value="">탑승일 선택</option>
            <option
              v-for="date in checkInDates"
              :key="date.value"
              :value="date.value"
            >
              {{ date.label }}
            </option>
          </select>
          <button
            v-else
            type="button"
            class="booking__lookup-airport"
            aria-label="예약 조회 탑승일"
            @click="toggle('dates')"
          >
            {{ activeLookup.date.replaceAll('-', '.') || '탑승일'
            }}<img
              :src="image('ico_cal.svg')"
              alt=""
            />
          </button>
          <input
            v-model="activeLookup.lastName"
            placeholder="탑승객 성"
            aria-label="탑승객 성"
            autocomplete="off"
          />
          <input
            v-model="activeLookup.firstName"
            placeholder="탑승객 이름"
            aria-label="탑승객 이름"
            autocomplete="off"
          />
          <button
            class="booking__submit"
            type="submit"
          >
            예약 조회
          </button>
        </form>
        <p
          v-if="activeTab === 1"
          class="booking__lookup-example booking__lookup-example--reservation"
        >
          <span>예약번호는 6자리 영문/숫자를 입력하세요.</span>
          <span>국내선 한글 예약인 경우, 한글 성과 이름을 입력하세요.</span>
        </p>
        <template v-else>
          <p class="booking__lookup-example booking__lookup-example--checkin">
            <span>한글 예약(국내선) 예시 : 김 아시아나<br />영문 예약 예시 : KIM ASIANA</span>
          </p>
          <p class="booking__lookup-notice">팝업 차단 해제 후 이용해주시기 바랍니다.</p>
        </template>
      </template>
      <template v-else>
        <p class="booking__lookup-description">
          취항지 출도착 스케줄을 상세하게 확인하실 수 있습니다.
        </p>
        <form
          class="booking__lookup booking__lookup--departure"
          :class="{ 'booking__lookup--flight': departureQuery === 'num' }"
          @submit.prevent="dialog = '실시간 운항 정보는 제공되지 않습니다.'"
        >
          <select
            v-model="departureQuery"
            aria-label="출도착 조회구분"
          >
            <option value="line">노선조회</option>
            <option value="num">편명조회</option>
          </select>
          <template v-if="departureQuery === 'line'">
            <button
              type="button"
              class="booking__lookup-airport"
              aria-label="출도착 출발지"
              @click="toggle('origin')"
            >
              {{ departure.origin ? airportName(departure.origin) : '출발지'
              }}<img
                :src="image('ico_loc.svg')"
                alt=""
              />
            </button>
            <button
              type="button"
              class="booking__lookup-airport"
              aria-label="출도착 도착지"
              @click="toggle('destination')"
            >
              {{ departure.destination ? airportName(departure.destination) : '도착지'
              }}<img
                :src="image('ico_loc.svg')"
                alt=""
              />
            </button>
          </template>
          <label
            v-else
            class="booking__flight-number"
            >OZ<input
              v-model="departure.flight"
              placeholder="숫자만 입력"
              aria-label="편명"
              inputmode="numeric"
              maxlength="4"
              @input="departure.flight = departure.flight.replace(/\D/g, '')"
          /></label>
          <button
            type="button"
            class="booking__lookup-airport"
            aria-label="출도착 조회일"
            @click="toggle('dates')"
          >
            {{ departure.date.replaceAll('-', '.') || '탑승일'
            }}<img
              :src="image('ico_cal.svg')"
              alt=""
            />
          </button>
          <button
            class="booking__submit"
            type="submit"
          >
            출도착 조회
          </button>
        </form>
        <p class="booking__lookup-example booking__lookup-example--departure">
          <span>출발지 기준일</span>
        </p>
      </template>
    </section>
    <section
      v-if="open === 'origin' || open === 'destination'"
      class="booking__popover booking__airports"
      aria-label="공항 선택"
    >
      <header>
        <h2>{{ open === 'origin' ? '출발지' : '도착지' }} 선택</h2>
        <button
          type="button"
          class="booking__close"
          aria-label="공항 선택 닫기"
          @click="open = ''"
        >
          ×
        </button>
      </header>
      <input
        v-model="airportSearch"
        class="booking__airport-search"
        placeholder="도시명 또는 공항코드를 입력해 주세요."
        aria-label="공항 검색"
      />
      <div class="booking__regions">
        <button
          v-for="name in ['전체', ...new Set(fixture.airports.map((airport) => airport.region))]"
          :key="name"
          :class="{ 'is-active': region === name }"
          @click="region = name"
        >
          {{ name }}
        </button>
      </div>
      <ul>
        <li
          v-for="airport in filteredAirports"
          :key="airport.code"
        >
          <button @click="chooseAirport(airport.code)">
            {{ airport.city }} <span>{{ airport.code }}</span>
          </button>
        </li>
      </ul>
      <p v-if="!filteredAirports.length">매칭되는 공항이 없습니다.</p>
    </section>
    <section
      v-else-if="open === 'dates'"
      class="booking__popover booking-calendar"
      aria-label="탑승일 선택"
    >
      <header>
        <h2>
          탑승일 선택
          <small>{{
            activeTab !== 0
              ? '탑승일'
              : booking.trip === 'round' && choosingReturn
                ? '오는 날'
                : '가는 날'
          }}</small>
        </h2>
        <button
          class="booking__close"
          aria-label="달력 닫기"
          @click="open = ''"
        >
          ×
        </button>
      </header>
      <div class="booking-calendar__navigation">
        <button
          aria-label="이전 달"
          @click="changeMonth(-1)"
        >
          ‹</button
        ><span>{{ months[0]?.title }} ~ {{ months[1]?.title }}</span
        ><button
          aria-label="다음 달"
          @click="changeMonth(1)"
        >
          ›
        </button>
      </div>
      <div class="booking-calendar__months">
        <section
          v-for="calendar in months"
          :key="calendar.title"
        >
          <h3>{{ calendar.title }}</h3>
          <div class="booking-calendar__week">
            <span
              v-for="day in ['일', '월', '화', '수', '목', '금', '토']"
              :key="day"
              >{{ day }}</span
            >
          </div>
          <div class="booking-calendar__days">
            <template
              v-for="(date, index) in calendar.days"
              :key="index"
              ><button
                v-if="date"
                :disabled="activeTab === 0 && date.value < today"
                :aria-label="date.value"
                :aria-pressed="
                  activeTab === 0
                    ? date.value === booking.departDate || date.value === booking.returnDate
                    : date.value === queryDate
                "
                :class="{
                  'is-selected':
                    activeTab === 0
                      ? date.value === booking.departDate || date.value === booking.returnDate
                      : date.value === queryDate,
                  'is-between':
                    activeTab === 0 &&
                    date.value > booking.departDate &&
                    date.value < booking.returnDate,
                }"
                @click="chooseDate(date.value)"
              >
                {{ date.day }}</button
              ><span v-else
            /></template>
          </div>
        </section>
      </div>
      <footer>
        <span>{{
          activeTab === 0 ? dateLabel : queryDate.replaceAll('-', '.') || '탑승일'
        }}</span><button
          v-if="activeTab === 0"
          class="app-button app-button--small"
          :disabled="!booking.departDate || (booking.trip === 'round' && !booking.returnDate)"
          @click="open = 'passengers'"
        >
          다음(탑승객 선택)
        </button>
      </footer>
    </section>
    <section
      v-else-if="open === 'passengers'"
      class="booking__popover booking__passengers"
      aria-label="탑승객 선택"
    >
      <header>
        <h2>탑승객 선택</h2>
        <button
          class="booking__close"
          aria-label="탑승객 선택 닫기"
          @click="open = ''"
        >
          ×
        </button>
      </header>
      <div>
        <h3>성인 <small>(12세~)</small></h3>
        <div class="booking__counter">
          <button
            :disabled="booking.adults <= 1"
            aria-label="성인 감소"
            @click="booking.adults--"
          >
            −</button
          ><output>{{ booking.adults }}</output
          ><button
            :disabled="booking.adults >= 9"
            aria-label="성인 증가"
            @click="booking.adults++"
          >
            +
          </button>
        </div>
      </div>
      <p>예약인원은 총 9명까지 선택 가능합니다.</p>
      <footer>
        <button
          class="app-button app-button--small"
          @click="confirmPassengers"
        >
          다음(좌석등급 선택)
        </button>
      </footer>
    </section>
    <section
      v-else-if="open === 'cabin'"
      class="booking__popover booking__cabins"
      aria-label="좌석등급 선택"
    >
      <header>
        <h2>좌석등급 선택</h2>
        <button
          class="booking__close"
          aria-label="좌석등급 선택 닫기"
          @click="open = ''"
        >
          ×
        </button>
      </header>
      <button
        v-for="[value, label] in [
          ['economy', '이코노미'],
          ['business', '비즈니스'],
        ] as const"
        :key="value"
        :class="{ 'is-active': booking.cabin === value }"
        @click="chooseCabin(value)"
      >
        {{ label }}
      </button>
    </section>
    <section
      v-else-if="open === 'favorite'"
      class="booking__favorite-panel"
      aria-label="관심 노선"
    >
      <h2>관심 노선</h2>
      <p>설정한 관심노선이 없습니다. 마이아시아나에서 관심노선을 설정하실 수 있습니다.</p>
      <div>
        <button
          class="booking__favorite-info"
          @click="dialog = '관심노선 안내'"
        >
          관심노선이란?</button
        ><NuxtLink
          to="/login?return=/my-asiana"
          class="booking__favorite-login"
          >로그인</NuxtLink
        >
      </div>
      <button
        class="booking__favorite-close"
        aria-label="관심 노선 닫기"
        @click="open = ''"
      >
        ×
      </button>
    </section>
    <section
      v-else-if="open === 'coupon'"
      class="booking__popover"
      aria-label="할인쿠폰 조회"
    >
      <header>
        <h2>할인쿠폰</h2>
        <button
          class="booking__close"
          aria-label="쿠폰 조회 닫기"
          @click="open = ''"
        >
          ×
        </button>
      </header>
      <p>로그인을 하시면 보유 쿠폰을 확인하실 수 있습니다.</p>
      <button
        class="app-button app-button--small"
        @click="dialog = '쿠폰 로그인'"
      >
        쿠폰 다운로드
      </button>
    </section>
    <dialog
      ref="oneWayDialog"
      class="archive-modal booking__oneway"
      aria-labelledby="one-way-title"
      @close="closeModal"
    >
      <div class="archive-modal__content">
        <h2 id="one-way-title">편도로 여행하시는 고객님께<br />안내 드립니다.</h2>
        <p>
          왕복항공권을 소지하지 않으실 경우, 출도착의 규정, 비자 유무 등에 따라 탑승이 거절될 수도
          있으니 유의하여 주시기 바랍니다.
        </p>
      </div>
      <div class="archive-modal__actions">
        <button @click="oneWayDialog?.close()">취소</button
        ><button
          class="archive-modal__confirm"
          @click="continueSearch"
        >
          확인
        </button>
      </div>
      <button
        class="archive-modal__close"
        aria-label="편도 안내 닫기"
        @click="oneWayDialog?.close()"
      />
    </dialog>
    <dialog
      ref="lookupDialog"
      class="archive-modal booking__lookup-warning"
      aria-label="탑승자 정보 조회 안내"
      @close="closeModal"
    >
      <div class="archive-modal__content">
        <p>
          탑승자 본인이 아닐 경우, 탑승자 본인의 동의 없이 탑승자의 예약 정보 및 관련 부가서비스
          정보를 조회, 변경, 취소 할 경우 민사상, 형사상 법적 책임을 질 수 있습니다.
        </p>
      </div>
      <div class="archive-modal__actions">
        <button
          class="archive-modal__confirm"
          @click="confirmLookup"
        >
          동의
        </button>
      </div>
      <button
        class="archive-modal__close"
        aria-label="탑승자 정보 조회 안내 닫기"
        @click="lookupDialog?.close()"
      />
    </dialog>
  </div>
</template>
