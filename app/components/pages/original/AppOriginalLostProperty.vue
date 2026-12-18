<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const today = new Date().toISOString().slice(0, 10)
const dates = ref({ start: '', end: '' })
const calendar = ref<'start' | 'end' | ''>('')
const month = ref(today.slice(0, 7))
const calendarOffset = ref(0)
let dateTrigger: HTMLElement | null = null
const months = computed(() =>
  Array.from({ length: 2 }, (_, offset) => {
    const [year = 2026, currentMonth = 1] = month.value.split('-').map(Number)
    const date = new Date(Date.UTC(year, currentMonth - 1 + offset, 1))
    const y = date.getUTCFullYear()
    const m = date.getUTCMonth()
    const first = date.getUTCDay()
    const length = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()
    const days = Array.from({ length: 42 }, (_, index) => {
      const day = index - first + 1
      return day < 1 || day > length
        ? null
        : {
            day,
            value: `${y}-${String(m + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
          }
    })
    return {
      title: `${y}.${String(m + 1).padStart(2, '0')}`,
      weeks: Array.from({ length: 6 }, (_, index) => days.slice(index * 7, index * 7 + 7)),
    }
  }),
)
const monthOptions = computed(() => {
  const [year = 2026, currentMonth = 1] = month.value.split('-').map(Number)
  return Array.from({ length: 121 }, (_, index) => {
    const date = new Date(Date.UTC(year, currentMonth - 1 + index - 60, 1))
    return date.toISOString().slice(0, 7)
  })
})
function openCalendar(field: 'start' | 'end', event: MouseEvent) {
  dateTrigger = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  const fieldBox = dateTrigger?.closest('.relative_calendar')?.getBoundingClientRect()
  const searchBox = dateTrigger?.closest('.search_box')?.getBoundingClientRect()
  calendarOffset.value = fieldBox && searchBox ? searchBox.left - fieldBox.left : 0
  calendar.value = field
  const value = dates.value[field].replaceAll('.', '-')
  month.value = /^\d{4}-\d{2}-\d{2}$/.test(value) ? value.slice(0, 7) : today.slice(0, 7)
}
function closeCalendar() {
  if (!calendar.value) return
  calendar.value = ''
  dateTrigger?.focus()
}
watch(popup, (value) => {
  if (value) calendar.value = ''
})
function moveMonth(offset: number) {
  const date = new Date(`${month.value}-01T12:00:00Z`)
  date.setUTCMonth(date.getUTCMonth() + offset)
  month.value = date.toISOString().slice(0, 7)
}
function canSelect(value: string) {
  return (
    value <= today &&
    (calendar.value !== 'end' ||
      !dates.value.start ||
      value >= dates.value.start.replaceAll('.', '-'))
  )
}
function chooseDate(value: string) {
  if (!calendar.value || !canSelect(value)) return
  dates.value[calendar.value] = value.replaceAll('-', '.')
  if (calendar.value === 'start' && dates.value.end && dates.value.end < dates.value.start)
    dates.value.end = ''
  closeCalendar()
}
function resetDate(field: 'start' | 'end') {
  dates.value[field] = ''
  month.value = today.slice(0, 7)
}
function showNotice() {
  const start = dates.value.start.replaceAll('.', '-')
  const end = dates.value.end.replaceAll('.', '-')
  if (!start || !end) return window.alert('조회 시작일과 종료일을 선택해 주세요.')
  const validDates = [start, end].every((value) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
    const date = new Date(`${value}T12:00:00Z`)
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
  })
  if (!validDates) return window.alert('날짜를 확인해 주세요.')
  if (start > end || end > today) return window.alert('조회 기간을 확인해 주세요.')
  archiveDialog.value = '유실물 조회 안내'
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
    @keydown.esc="closeCalendar"
  >
    <h3>기내 유실물 조회</h3>

    <form
      id="frmSearch"
      @submit.prevent="showNotice()"
    ></form>

    <div class="search_box">
      <div class="inner">
        <dl class="type2">
          <dt>날짜</dt>
          <dd>
            <div class="relative_calendar">
              <div class="calendar_wrap">
                <input
                  id="sCalendar02"
                  v-model="dates.start"
                  name="fromdate"
                  type="text"
                  class="mar_ri0 datepicker calr white"
                  placeholder="시작일 선택"
                  title="시작일"
                  data-dateformat="y.mm.dd D"
                  style="width: 190px"
                  data-type="single_searchOne"
                  autocomplete="off"
                />

                <a
                  class="btn_airport type2 calendar_focus"
                  href="#"
                  :aria-expanded="calendar === 'start'"
                  @click.prevent="openCalendar('start', $event)"
                  ><span class="hidden">시작일 선택 달력보기</span></a
                >
              </div>

              <div
                v-if="calendar === 'start'"
                class="calendar_layer"
                :style="{ left: `${calendarOffset}px` }"
                role="dialog"
                aria-label="시작일 선택"
              >
                <h4 class="hidden">달력</h4>
                <div class="calendar_top">
                  <select
                    v-model="month"
                    class="white"
                    title="시작일 연도 및 월"
                  >
                    <option
                      v-for="value in monthOptions"
                      :key="value"
                      :value="value"
                    >
                      {{ value.replace('-', '.') }}
                    </option>
                  </select>
                </div>
                <div class="compareCalendar">
                  <div class="ui-datepicker-inline ui-datepicker-multi ui-datepicker-multi-2">
                    <div
                      v-for="(item, index) in months"
                      :key="item.title"
                      class="ui-datepicker-group"
                      :class="
                        index === 0 ? 'ui-datepicker-group-first' : 'ui-datepicker-group-last'
                      "
                    >
                      <a
                        v-if="index === 0"
                        href="#"
                        class="ui-datepicker-prev"
                        aria-label="이전 달"
                        @click.prevent="moveMonth(-1)"
                        >이전 달</a
                      >
                      <a
                        v-else
                        href="#"
                        class="ui-datepicker-next"
                        aria-label="다음 달"
                        @click.prevent="moveMonth(1)"
                        >다음 달</a
                      >
                      <div
                        class="ui-datepicker-title"
                        aria-live="polite"
                      >
                        {{ item.title }}
                      </div>
                      <table class="ui-datepicker-calendar">
                        <caption>
                          {{
                            item.title
                          }}
                          시작일 선택
                        </caption>
                        <thead>
                          <tr>
                            <th
                              v-for="day in ['일', '월', '화', '수', '목', '금', '토']"
                              :key="day"
                              scope="col"
                            >
                              {{ day }}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(week, weekIndex) in item.weeks"
                            :key="weekIndex"
                          >
                            <td
                              v-for="(date, dayIndex) in week"
                              :key="dayIndex"
                              :class="{
                                'ui-state-disabled': date && !canSelect(date.value),
                                startDay: date && dates.start === date.value.replaceAll('-', '.'),
                              }"
                            >
                              <a
                                v-if="date"
                                href="#"
                                :aria-label="`${date.value} ${['일', '월', '화', '수', '목', '금', '토'][dayIndex]}요일`"
                                :aria-disabled="!canSelect(date.value)"
                                :tabindex="canSelect(date.value) ? 0 : -1"
                                @click.prevent="chooseDate(date.value)"
                                >{{ date.day }}</a><span v-else>&nbsp;</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <span class="cal_status02">시작일</span>
                <a
                  class="cal_reset"
                  href="#"
                  @click.prevent="resetDate('start')"
                  ><span class="hidden">달력 새로고침</span></a
                >
                <a
                  class="btn_cal_close"
                  href="#"
                  @click.prevent="closeCalendar"
                  ><span class="hidden">닫기</span></a
                >
              </div>
            </div>

            <div class="relative_calendar">
              <div class="calendar_wrap">
                <input
                  id="sCalendar03"
                  v-model="dates.end"
                  name="todate"
                  type="text"
                  class="mar_ri0 datepicker calr white"
                  placeholder="종료일 선택"
                  title="종료일"
                  data-dateformat="y.mm.dd D"
                  style="width: 190px"
                  data-type="single_searchOneLast"
                  autocomplete="off"
                />

                <a
                  class="btn_airport type2 calendar_focus"
                  href="#"
                  :aria-expanded="calendar === 'end'"
                  @click.prevent="openCalendar('end', $event)"
                  ><span class="hidden">종료일 선택 달력보기</span></a
                >
              </div>

              <div
                v-if="calendar === 'end'"
                class="calendar_layer"
                :style="{ left: `${calendarOffset}px` }"
                role="dialog"
                aria-label="종료일 선택"
              >
                <h4 class="hidden">달력</h4>
                <div class="calendar_top">
                  <select
                    v-model="month"
                    class="white"
                    title="종료일 연도 및 월"
                  >
                    <option
                      v-for="value in monthOptions"
                      :key="value"
                      :value="value"
                    >
                      {{ value.replace('-', '.') }}
                    </option>
                  </select>
                </div>
                <div class="compareCalendar">
                  <div class="ui-datepicker-inline ui-datepicker-multi ui-datepicker-multi-2">
                    <div
                      v-for="(item, index) in months"
                      :key="item.title"
                      class="ui-datepicker-group"
                      :class="
                        index === 0 ? 'ui-datepicker-group-first' : 'ui-datepicker-group-last'
                      "
                    >
                      <a
                        v-if="index === 0"
                        href="#"
                        class="ui-datepicker-prev"
                        aria-label="이전 달"
                        @click.prevent="moveMonth(-1)"
                        >이전 달</a
                      >
                      <a
                        v-else
                        href="#"
                        class="ui-datepicker-next"
                        aria-label="다음 달"
                        @click.prevent="moveMonth(1)"
                        >다음 달</a
                      >
                      <div
                        class="ui-datepicker-title"
                        aria-live="polite"
                      >
                        {{ item.title }}
                      </div>
                      <table class="ui-datepicker-calendar">
                        <caption>
                          {{
                            item.title
                          }}
                          종료일 선택
                        </caption>
                        <thead>
                          <tr>
                            <th
                              v-for="day in ['일', '월', '화', '수', '목', '금', '토']"
                              :key="day"
                              scope="col"
                            >
                              {{ day }}
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr
                            v-for="(week, weekIndex) in item.weeks"
                            :key="weekIndex"
                          >
                            <td
                              v-for="(date, dayIndex) in week"
                              :key="dayIndex"
                              :class="{
                                'ui-state-disabled': date && !canSelect(date.value),
                                startDay: date && dates.end === date.value.replaceAll('-', '.'),
                              }"
                            >
                              <a
                                v-if="date"
                                href="#"
                                :aria-label="`${date.value} ${['일', '월', '화', '수', '목', '금', '토'][dayIndex]}요일`"
                                :aria-disabled="!canSelect(date.value)"
                                :tabindex="canSelect(date.value) ? 0 : -1"
                                @click.prevent="chooseDate(date.value)"
                                >{{ date.day }}</a><span v-else>&nbsp;</span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <span class="cal_status02">종료일</span>
                <a
                  class="cal_reset"
                  href="#"
                  @click.prevent="resetDate('end')"
                  ><span class="hidden">달력 새로고침</span></a
                >
                <a
                  class="btn_cal_close"
                  href="#"
                  @click.prevent="closeCalendar"
                  ><span class="hidden">닫기</span></a
                >
              </div>
            </div>
          </dd>
          <dt>물품종류</dt>

          <dd>
            <select
              name="s1"
              title="대분류"
              style="width: 188px"
            >
              <option value="">대분류</option>
            </select>
            <select
              name="sgroup"
              title="소분류"
              style="width: 188px"
            >
              <option value="">소분류</option>
            </select>
          </dd>
        </dl>
        <dl class="type2">
          <dt><label for="item_name">물품명</label></dt>
          <dd>
            <input
              id="item_name"
              name="s4"
              type="text"
              placeholder="물품명 입력"
              style="width: 100%"
              class="white"
              autocomplete="off"
            />
          </dd>
          <dt><label for="item_place">보관장소</label></dt>
          <dd>
            <select
              id="item_place"
              name="s3"
              title="공항선택"
              style="width: 100%"
            >
              <option value="">공항선택</option>
            </select>
          </dd>
        </dl>
        <dl class="type2">
          <dt>편명</dt>
          <dd class="wide">
            <label
              for="ozName"
              class="label_fight_name"
            >
              <span>OZ</span>

              <input
                id="ozName"
                name="s2"
                type="text"
                placeholder="편명 숫자"
                title="편명 숫자"
                style="width: 148px"
                autocomplete="off"
              />
            </label>
            <button
              class="btn_M red _search"
              type="button"
              @click.prevent="showNotice"
            >
              조회하기
            </button>
          </dd>
        </dl>
      </div>
    </div>

    <div class="btn_wrap_riType1 mar_to40">
      <button
        id="btn_Found"
        class="btn_M white btn_popup"
        type="button"
        @click.prevent="popup = 'Found'"
      >
        습득물 이용안내
      </button>
    </div>

    <table class="table_list mar_to20">
      <caption>
        <strong>기내 유실물 조회결과 표</strong>

        <p>번호,물품명,사진정보,습득 항공편,보관장소,등록일로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 157px" />
        <col style="width: 178px" />
        <col style="width: 125px" />
        <col style="width: 183px" />
        <col style="width: auto" />
        <col style="width: 160px" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">번호</th>
          <th scope="col">물품명</th>
          <th scope="col">사진정보</th>
          <th scope="col">습득 항공편</th>
          <th scope="col">보관장소</th>
          <th scope="col">등록일</th>
        </tr>
      </thead>
      <tbody class="_lostList">
        <tr>
          <td colspan="6">검색 결과가 없습니다.</td>
        </tr>
      </tbody>
    </table>
    <div class="paging _lostList"></div>

    <div
      v-if="popup === 'Found'"
      id="Found"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="습득물 이용안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 850px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>습득물 이용안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <h5>이용안내</h5>
            <ol class="list_type2 mar_to20">
              <li>
                당사의 운항편을 이용하시는 과정에서 기내에 두고 내리신 물품은 도착지 공항에서
                발견되는 경우가 대부분이오니, 도착지 공항을 기준으로 확인하시기 바랍니다.
              </li>
              <li>
                공항으로 이동하시는 과정이나 공항 시설을 이용하시는 과정에서 잃어버리신 물품은 해당
                공항의 안내 데스크, 유실물 센터 및 경찰 등 관련 기관에 확인하시는 것이 좋습니다.
              </li>
              <li>
                인적 사항이 기재되어 있는 여권/신분증, 현금과 같은 중요 물품은 공항 경찰대로
                인계하는 것을 원칙으로 하고 있습니다. 또한, 세관 지역 내(출국 수속을 마치신 이후,
                세관 통관을 마치시기 이전)에서 습득된 물품은 습득 시 세관으로 인계하오니 참고하시기
                바랍니다.
              </li>
              <li>
                당사는 습득물에 대하여 일정기간 보관 후 유실물 처리 담당기관으로 이관합니다.
                습득물은 30일간 보관 후 폐기되며, 목베개 및 부패성 물품은 수시 폐기합니다.
              </li>
              <li>
                화재 및 폭발 위험성이 있는 리튬 배터리 함유 물품(보조배터리, 전자담배, 무선고데기
                등)은 습득 즉시 폐기됩니다.
              </li>
              <li>
                신규 습득물은 주말 및 야간 시간대에는 습득 시간과 등재 시간상에 차이가 있을 수
                있사오니 많은 양해를 바랍니다.
              </li>
            </ol>
            <div class="title_wrap_type3">
              <h5>공항 내 습득물 관련 주요 기관</h5>
            </div>
            <ul class="list_type2">
              <li>아시아나항공 인천공항 습득물 보관 센터 : 032-744-2205</li>
              <li>인천공항 유실물 관리소 : 032-741-3110/3114</li>
              <li>인천공항 경찰대 : 032-740-0112</li>
              <li>인천공항 세관 : 032-722-4422 (T1)</li>
              <li>김포공항 국내선/국제선 유실물 관리소 : 02-2660-4097</li>

              <li>제주공항 유실물 관리센터 : 064-797-2521</li>
            </ul>
            <div class="title_wrap_type3">
              <h5>아시아나항공 습득물 보관 센터</h5>
            </div>
            <table class="table_list tb_type2">
              <caption>
                <strong>아시아나항공 습득물 보관 센터 표</strong>

                <p>
                  인천공항,제주공항,김포공항,대구공항,여수공항,광주공항,청주공항로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 150px" />
                <col style="width: auto" />
                <col style="width: 150px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">인천공항</th>
                  <td>032-744-2205</td>
                  <th scope="row">제주공항</th>
                  <td>064-800-6647</td>
                </tr>
                <tr>
                  <th scope="row">김포공항</th>
                  <td>02-2669-1346</td>
                  <th scope="row">대구공항</th>
                  <td>053-720-6800</td>
                </tr>

                <tr>
                  <th scope="row">여수공항</th>
                  <td>061-805-6300</td>
                  <th scope="row">광주공항</th>
                  <td>062-607-6400</td>
                </tr>
                <tr>
                  <th scope="row">청주공항</th>
                  <td>043-213-0500</td>
                  <th scope="row"></th>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
    <div
      v-if="popup === 'Large_PhotoView'"
      id="Large_PhotoView"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="사진정보"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>사진정보</h4>
          <div class="photoview_imgbox"></div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
  </AppOriginalGuide>
</template>
