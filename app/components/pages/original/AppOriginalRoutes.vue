<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const origin = ref({ code: 'ICN', name: '서울(인천)' })
const openRoute = ref('')
const tooltipOpen = ref(false)
function chooseOrigin(airport: { code: string; name: string }) {
  origin.value = airport
  openRoute.value = ''
  popup.value = ''
}
function showNotice() {
  window.alert(
    '현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.',
  )
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container full_type02 apply"
    :popup="popup"
    @close="popup = ''"
  >
    <form
      id="frmSearch"
      name="search"
      @submit.prevent="showNotice()"
    ></form>
    <form
      name="frmFlightBooking"
      @submit.prevent="showNotice()"
    ></form>
    <form
      name="frmFlightSchedule"
      @submit.prevent="showNotice()"
    ></form>
    <div class="box_travel_info">
      <div
        class="setting_sail_banner"
        style="background-image: none"
      >
        <div class="inner_container">
          <div class="cabin_title white">
            <h4>취항지 정보</h4>
            <div class="tab_cabin">
              <ul>
                <li>
                  <NuxtLink to="/guide/destinations">여행 정보</NuxtLink>
                </li>
                <li class="on">
                  <NuxtLink
                    title="선택됨"
                    to="/guide/routes"
                    >운항 노선</NuxtLink
                  >
                </li>
              </ul>
            </div>
          </div>
          <div class="title">
            <strong>출발지를 선택해주세요.</strong>
          </div>
          <div class="search_airport">
            <a
              id="btn_allAirport3"
              class="btn_airport02"
              href="#"
              @click.prevent="popup = 'allAirport'"
              >{{ origin.name }}({{ origin.code }})</a
            >
          </div>
        </div>
      </div>

      <div class="inner_container">
        <div class="box_navigqtion_route">
          <p
            v-if="origin.code !== 'ICN'"
            class="original-guide__unavailable"
          >
            선택하신 출발지의 운항 노선 본문은 보존되지 않았습니다.
          </p>
          <h4>
            <span class="col_red">{{ origin.name }}({{ origin.code }})</span> 출발 운항 노선입니다.
          </h4>

          <div
            v-if="origin.code === 'ICN'"
            class="tab_wrap5"
          >
            <div class="tab_head">
              <ul>
                <li class="on">
                  <a
                    title="선택됨"
                    style="height: 46px"
                    href="#"
                    @click.prevent=""
                    >아시아나항공</a
                  >
                </li>
              </ul>
            </div>
            <div class="tab_content">
              <div class="tab_cont on">
                <div class="inner">
                  <h4 class="hidden">아시아나항공</h4>

                  <div class="table_sub_info">
                    <p>
                      * 도착지를 클릭하시면 공항 정보, 스케줄 조회 등의 서비스로 이동하실 수
                      있습니다.
                    </p>

                    <p>
                      * 아시아나항공 운항 노선만 안내되며, 공동운항 노선은 공동운항 제휴항공사 에서
                      확인하실 수 있습니다.
                    </p>
                    <ul class="new_mz_work_area">
                      <li class="asiana">당사 국제선 연결 시 이용 가능</li>
                      <li class="via">경유 노선</li>
                      <li class="one_way">편도 운항 노선</li>
                    </ul>
                  </div>
                  <table class="table_form3 tbl_type2">
                    <caption>
                      아시아나항공 운항노선표
                      <p>
                        동북아시아,동남아시아,미주,유럽,대양주,몽골/중앙아시아로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 364px" />
                      <col style="width: auto" />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th scope="row">동북아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CAN'"
                                  @click.prevent="openRoute = openRoute === 'CAN' ? '' : 'CAN'"
                                  >광저우(廣州)<span class="letter">CAN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CAN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CAN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CAN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CAN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CAN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CAN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'NGO'"
                                  @click.prevent="openRoute = openRoute === 'NGO' ? '' : 'NGO'"
                                  >나고야<span class="letter">NGO</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'NGO' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NGO"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NGO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NGO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NGO"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NGO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'NKG'"
                                  @click.prevent="openRoute = openRoute === 'NKG' ? '' : 'NKG'"
                                  >난징(南京)<span class="letter">NKG</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'NKG' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NKG"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NKG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NKG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NKG"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NKG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'DLC'"
                                  @click.prevent="openRoute = openRoute === 'DLC' ? '' : 'DLC'"
                                  >다롄(大連)<span class="letter">DLC</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'DLC' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="DLC"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'DLC' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'DLC' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="DLC"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'DLC' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'NRT'"
                                  @click.prevent="openRoute = openRoute === 'NRT' ? '' : 'NRT'"
                                  >도쿄(나리타)<span class="letter">NRT</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'NRT' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NRT"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NRT' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NRT' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NRT"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NRT' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HND'"
                                  @click.prevent="openRoute = openRoute === 'HND' ? '' : 'HND'"
                                  >도쿄(하네다)<span class="letter">HND</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HND' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HND"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HND' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HND' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HND"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HND' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'KMI'"
                                  @click.prevent="openRoute = openRoute === 'KMI' ? '' : 'KMI'"
                                  >미야자키<span class="letter">KMI</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'KMI' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KMI"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KMI' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KMI' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KMI"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KMI' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'PEK'"
                                  @click.prevent="openRoute = openRoute === 'PEK' ? '' : 'PEK'"
                                  >베이징(北京)<span class="letter">PEK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'PEK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PEK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'PEK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'PEK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PEK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'PEK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CTS'"
                                  @click.prevent="openRoute = openRoute === 'CTS' ? '' : 'CTS'"
                                  >삿포로(치토세)<span class="letter">CTS</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CTS' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CTS"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CTS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CTS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CTS"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CTS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'PVG'"
                                  @click.prevent="openRoute = openRoute === 'PVG' ? '' : 'PVG'"
                                  >상하이(上海)/푸동<span class="letter">PVG</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'PVG' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PVG"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'PVG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'PVG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PVG"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'PVG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SZX'"
                                  @click.prevent="openRoute = openRoute === 'SZX' ? '' : 'SZX'"
                                  >선전(深圳)<span class="letter">SZX</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SZX' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SZX"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SZX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SZX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SZX"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SZX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SDJ'"
                                  @click.prevent="openRoute = openRoute === 'SDJ' ? '' : 'SDJ'"
                                  >센다이<span class="letter">SDJ</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SDJ' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SDJ"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SDJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SDJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SDJ"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SDJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'XIY'"
                                  @click.prevent="openRoute = openRoute === 'XIY' ? '' : 'XIY'"
                                  >시안(西安)<span class="letter">XIY</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'XIY' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="XIY"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'XIY' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'XIY' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="XIY"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'XIY' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'YNJ'"
                                  @click.prevent="openRoute = openRoute === 'YNJ' ? '' : 'YNJ'"
                                  >옌지(延吉)<span class="letter">YNJ</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'YNJ' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNJ"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'YNJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'YNJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNJ"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'YNJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'YNZ'"
                                  @click.prevent="openRoute = openRoute === 'YNZ' ? '' : 'YNZ'"
                                  >옌청(塩城)<span class="letter">YNZ</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'YNZ' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNZ"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'YNZ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'YNZ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNZ"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'YNZ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'KIX'"
                                  @click.prevent="openRoute = openRoute === 'KIX' ? '' : 'KIX'"
                                  >오사카(간사이)<span class="letter">KIX</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'KIX' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KIX"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KIX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KIX"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'OKA'"
                                  @click.prevent="openRoute = openRoute === 'OKA' ? '' : 'OKA'"
                                  >오키나와<span class="letter">OKA</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'OKA' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="OKA"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'OKA' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'OKA' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="OKA"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'OKA' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CSX'"
                                  @click.prevent="openRoute = openRoute === 'CSX' ? '' : 'CSX'"
                                  >창사(長沙)<span class="letter">CSX</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CSX' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CSX"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CSX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CSX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CSX"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CSX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CGQ'"
                                  @click.prevent="openRoute = openRoute === 'CGQ' ? '' : 'CGQ'"
                                  >창춘(長春)<span class="letter">CGQ</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CGQ' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGQ"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CGQ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CGQ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGQ"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CGQ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'TFU'"
                                  @click.prevent="openRoute = openRoute === 'TFU' ? '' : 'TFU'"
                                  >청두(成都)/톈푸<span class="letter">TFU</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'TFU' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TFU"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TFU' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TFU' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TFU"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TFU' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'TPE'"
                                  @click.prevent="openRoute = openRoute === 'TPE' ? '' : 'TPE'"
                                  >타이베이<span class="letter">TPE</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'TPE' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TPE"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TPE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TPE"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'TSN'"
                                  @click.prevent="openRoute = openRoute === 'TSN' ? '' : 'TSN'"
                                  >톈진(天津)<span class="letter">TSN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'TSN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TSN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TSN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TSN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TSN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TSN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HRB'"
                                  @click.prevent="openRoute = openRoute === 'HRB' ? '' : 'HRB'"
                                  >하얼빈(哈爾濱)<span class="letter">HRB</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HRB' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HRB"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HRB' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HRB' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HRB"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HRB' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HGH'"
                                  @click.prevent="openRoute = openRoute === 'HGH' ? '' : 'HGH'"
                                  >항저우(杭州)<span class="letter">HGH</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HGH' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HGH"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HGH' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HGH' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HGH"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HGH' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HKG'"
                                  @click.prevent="openRoute = openRoute === 'HKG' ? '' : 'HKG'"
                                  >홍콩<span class="letter">HKG</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HKG' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKG"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HKG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HKG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKG"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HKG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'FUK'"
                                  @click.prevent="openRoute = openRoute === 'FUK' ? '' : 'FUK'"
                                  >후쿠오카<span class="letter">FUK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'FUK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FUK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FUK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FUK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'UKB'"
                                  @click.prevent="openRoute = openRoute === 'UKB' ? '' : 'UKB'"
                                  >고베<span class="letter">UKB</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'UKB' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UKB"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'UKB' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'UKB' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UKB"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'UKB' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">동남아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'MNL'"
                                  @click.prevent="openRoute = openRoute === 'MNL' ? '' : 'MNL'"
                                  >마닐라<span class="letter">MNL</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'MNL' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MNL"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MNL' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MNL' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MNL"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MNL' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'BKK'"
                                  @click.prevent="openRoute = openRoute === 'BKK' ? '' : 'BKK'"
                                  >방콕<span class="letter">BKK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'BKK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BKK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BKK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BKK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SIN'"
                                  @click.prevent="openRoute = openRoute === 'SIN' ? '' : 'SIN'"
                                  >싱가포르<span class="letter">SIN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SIN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SIN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SIN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SIN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CGK'"
                                  @click.prevent="openRoute = openRoute === 'CGK' ? '' : 'CGK'"
                                  >자카르타<span class="letter">CGK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CGK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CGK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CGK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CGK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CRK'"
                                  @click.prevent="openRoute = openRoute === 'CRK' ? '' : 'CRK'"
                                  >클라크필드<span class="letter">CRK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CRK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CRK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CRK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CRK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CRK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CRK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HKT'"
                                  @click.prevent="openRoute = openRoute === 'HKT' ? '' : 'HKT'"
                                  >푸껫<span class="letter">HKT</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HKT' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKT"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HKT' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HKT' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKT"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HKT' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'KTI'"
                                  @click.prevent="openRoute = openRoute === 'KTI' ? '' : 'KTI'"
                                  >프놈펜<span class="letter">KTI</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'KTI' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KTI"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KTI' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KTI' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KTI"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KTI' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'HAN'"
                                  @click.prevent="openRoute = openRoute === 'HAN' ? '' : 'HAN'"
                                  >하노이<span class="letter">HAN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'HAN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HAN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HAN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HAN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HAN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HAN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SGN'"
                                  @click.prevent="openRoute = openRoute === 'SGN' ? '' : 'SGN'"
                                  >호찌민<span class="letter">SGN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SGN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SGN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SGN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SGN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SGN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SGN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">미주</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'JFK'"
                                  @click.prevent="openRoute = openRoute === 'JFK' ? '' : 'JFK'"
                                  >뉴욕(JFK)<span class="letter">JFK</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'JFK' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="JFK"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'JFK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'JFK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="JFK"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'JFK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'LAX'"
                                  @click.prevent="openRoute = openRoute === 'LAX' ? '' : 'LAX'"
                                  >로스앤젤레스<span class="letter">LAX</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'LAX' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LAX"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'LAX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'LAX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LAX"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'LAX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SFO'"
                                  @click.prevent="openRoute = openRoute === 'SFO' ? '' : 'SFO'"
                                  >샌프란시스코<span class="letter">SFO</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SFO' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SFO"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SFO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SFO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SFO"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SFO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">유럽</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'LHR'"
                                  @click.prevent="openRoute = openRoute === 'LHR' ? '' : 'LHR'"
                                  >런던(히드로)<span class="letter">LHR</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'LHR' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LHR"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'LHR' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'LHR' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LHR"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'LHR' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'FCO'"
                                  @click.prevent="openRoute = openRoute === 'FCO' ? '' : 'FCO'"
                                  >로마(다빈치)<span class="letter">FCO</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'FCO' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FCO"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FCO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FCO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FCO"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FCO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'MXP'"
                                  @click.prevent="openRoute = openRoute === 'MXP' ? '' : 'MXP'"
                                  >밀라노(말펜사)<span class="letter">MXP</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'MXP' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MXP"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MXP' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MXP' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MXP"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MXP' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'BCN'"
                                  @click.prevent="openRoute = openRoute === 'BCN' ? '' : 'BCN'"
                                  >바르셀로나<span class="letter">BCN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'BCN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BCN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BCN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BCN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BCN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BCN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'IST'"
                                  @click.prevent="openRoute = openRoute === 'IST' ? '' : 'IST'"
                                  >이스탄불<span class="letter">IST</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'IST' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="IST"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'IST' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'IST' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="IST"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'IST' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'CDG'"
                                  @click.prevent="openRoute = openRoute === 'CDG' ? '' : 'CDG'"
                                  >파리(샤를 드골)<span class="letter">CDG</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'CDG' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CDG"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CDG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CDG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CDG"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CDG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'PRG'"
                                  @click.prevent="openRoute = openRoute === 'PRG' ? '' : 'PRG'"
                                  >프라하<span class="letter">PRG</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'PRG' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PRG"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'PRG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'PRG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PRG"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'PRG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'FRA'"
                                  @click.prevent="openRoute = openRoute === 'FRA' ? '' : 'FRA'"
                                  >프랑크푸르트<span class="letter">FRA</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'FRA' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FRA"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FRA' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FRA' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FRA"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FRA' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">대양주</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'SYD'"
                                  @click.prevent="openRoute = openRoute === 'SYD' ? '' : 'SYD'"
                                  >시드니<span class="letter">SYD</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'SYD' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SYD"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SYD' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SYD' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SYD"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SYD' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">몽골/중앙아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div
                                class="route_wrap"
                                @keydown.esc="openRoute = ''"
                              >
                                <a
                                  class="open_route"
                                  href="#"
                                  :aria-expanded="openRoute === 'UBN'"
                                  @click.prevent="openRoute = openRoute === 'UBN' ? '' : 'UBN'"
                                  >울란바타르<span class="letter">UBN</span>
                                </a>
                                <div
                                  class="layer_route"
                                  :style="{ display: openRoute === 'UBN' ? 'block' : 'none' }"
                                >
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UBN"
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'UBN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'UBN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UBN"
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'UBN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tab_cont">
                <div class="inner">
                  <h4 class="hidden">공동운항</h4>

                  <div class="table_sub_info">
                    <ul>
                      <li class="asiana">당사 국제선 연결 시 이용 가능</li>
                      <li class="via">경유 노선</li>
                      <li class="one_way">편도 운항 노선</li>
                    </ul>
                  </div>
                  <table class="table_form3 tbl_type2">
                    <caption>
                      경유 노선
                      <p>
                        한국,동북아시아,동남아시아,미주,유럽,중동/아프리카,대양주,몽골/중앙아시아로
                        구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 364px" />
                      <col style="width: auto" />
                    </colgroup>

                    <tbody>
                      <tr>
                        <th scope="row">한국</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                부산
                                <span class="air_name">대한항공</span>
                                <span class="letter">PUS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'PUS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'PUS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'PUS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                대구
                                <span class="air_name">대한항공</span>
                                <span class="letter">TAE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TAE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TAE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TAE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">동북아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                가오슝
                                <span class="air_name">에바항공</span>
                                <span class="letter">KHH</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KHH' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KHH' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KHH' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                구마모토
                                <span class="air_name">대한항공</span>
                                <span class="letter">KMJ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KMJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KMJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KMJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                나고야
                                <span class="air_name">대한항공</span>
                                <span class="letter">NGO</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NGO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NGO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NGO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                도쿄(나리타)
                                <span class="air_name">대한항공</span>
                                <span class="letter">NRT</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NRT' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NRT' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NRT' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                도쿄(하네다)
                                <span class="air_name">대한항공</span>
                                <span class="letter">HND</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HND' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HND' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HND' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                삿포로(치토세)
                                <span class="air_name">대한항공</span>
                                <span class="letter">CTS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CTS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CTS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CTS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                선양(瀋陽)
                                <span class="air_name">대한항공</span>
                                <span class="letter">SHE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SHE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SHE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SHE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                선전(深圳)
                                <span class="air_name">심천항공</span>
                                <span class="letter">SZX</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SZX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SZX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SZX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                오사카(간사이)
                                <span class="air_name">대한항공</span>
                                <span class="letter">KIX</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KIX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                오사카(간사이)
                                <span class="air_name">에어부산</span>
                                <span class="letter">KIX</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KIX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KIX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                오키나와
                                <span class="air_name">대한항공</span>
                                <span class="letter">OKA</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'OKA' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'OKA' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'OKA' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                칭다오(靑島)
                                <span class="air_name">산동항공</span>
                                <span class="letter">TAO</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TAO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TAO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TAO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                칭다오(靑島)
                                <span class="air_name">대한항공</span>
                                <span class="letter">TAO</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TAO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TAO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TAO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                타이베이
                                <span class="air_name">대한항공</span>
                                <span class="letter">TPE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TPE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                타이베이
                                <span class="air_name">에바항공</span>
                                <span class="letter">TPE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TPE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TPE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                홍콩
                                <span class="air_name">홍콩항공</span>
                                <span class="letter">HKG</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HKG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HKG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HKG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                후쿠오카
                                <span class="air_name">에어부산</span>
                                <span class="letter">FUK</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FUK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                후쿠오카
                                <span class="air_name">대한항공</span>
                                <span class="letter">FUK</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FUK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FUK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                나가사키
                                <span class="air_name">대한항공</span>
                                <span class="letter">NGS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'NGS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'NGS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'NGS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                마카우
                                <span class="air_name">에어마카오</span>
                                <span class="letter">MFM</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MFM' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MFM' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MFM' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                마카우
                                <span class="air_name">대한항공</span>
                                <span class="letter">MFM</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MFM' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MFM' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MFM' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                지난(濟南)
                                <span class="air_name">산동항공</span>
                                <span class="letter">TNA</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TNA' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TNA' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TNA' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                우시
                                <span class="air_name">심천항공</span>
                                <span class="letter">WUX</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'WUX' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'WUX' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'WUX' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                푸저우
                                <span class="air_name">대한항공</span>
                                <span class="letter">FOC</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'FOC' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'FOC' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'FOC' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                우한
                                <span class="air_name">대한항공</span>
                                <span class="letter">WUH</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'WUH' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'WUH' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'WUH' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                허페이
                                <span class="air_name">대한항공</span>
                                <span class="letter">HFE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'HFE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'HFE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'HFE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                쿤밍
                                <span class="air_name">대한항공</span>
                                <span class="letter">KMG</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KMG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KMG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KMG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                샤먼
                                <span class="air_name">대한항공</span>
                                <span class="letter">XMN</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'XMN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'XMN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'XMN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                정저우
                                <span class="air_name">대한항공</span>
                                <span class="letter">CGO</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CGO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CGO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CGO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                가고시마
                                <span class="air_name">대한항공</span>
                                <span class="letter">KOJ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KOJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KOJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KOJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                오카야마
                                <span class="air_name">대한항공</span>
                                <span class="letter">OKJ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'OKJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'OKJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'OKJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                아오모리
                                <span class="air_name">대한항공</span>
                                <span class="letter">AOJ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'AOJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'AOJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'AOJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                고마츠
                                <span class="air_name">대한항공</span>
                                <span class="letter">KMQ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KMQ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KMQ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KMQ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                니가타
                                <span class="air_name">대한항공</span>
                                <span class="letter">KIJ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KIJ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KIJ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KIJ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">동남아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                나트랑
                                <span class="air_name">에어부산</span>
                                <span class="letter">CXR</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CXR' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CXR' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CXR' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                마닐라
                                <span class="air_name">대한항공</span>
                                <span class="letter">MNL</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MNL' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MNL' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MNL' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                방콕
                                <span class="air_name">타이항공</span>
                                <span class="letter">BKK</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BKK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                방콕
                                <span class="air_name">대한항공</span>
                                <span class="letter">BKK</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BKK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BKK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                세부
                                <span class="air_name">대한항공</span>
                                <span class="letter">CEB</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CEB' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CEB' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CEB' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                싱가포르
                                <span class="air_name">싱가포르항공</span>
                                <span class="letter">SIN</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SIN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                싱가포르
                                <span class="air_name">대한항공</span>
                                <span class="letter">SIN</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SIN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SIN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                자카르타
                                <span class="air_name">대한항공</span>
                                <span class="letter">CGK</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CGK' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CGK' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CGK' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                덴파사르 발리
                                <span class="air_name">대한항공</span>
                                <span class="letter">DPS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'DPS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'DPS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'DPS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                쿠알라룸푸르
                                <span class="air_name">대한항공</span>
                                <span class="letter">KUL</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'KUL' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'KUL' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'KUL' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                델리
                                <span class="air_name">에어인디아</span>
                                <span class="letter">DEL</span>

                                <span class="icon asiana"
                                  ><span class="hidden">당사 국제선 연결 시 이용 가능</span></span
                                >

                                <span class="icon via"><span class="hidden">경유 노선</span></span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'DEL' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'DEL' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'DEL' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>

                                <div class="tooltip_wrap">
                                  <a
                                    class="btn_info"
                                    href="#"
                                    :aria-expanded="tooltipOpen"
                                    @click.prevent="tooltipOpen = !tooltipOpen"
                                    >도움말</a
                                  >
                                  <div
                                    class="layer_tooltip left type2"
                                    :style="{ display: tooltipOpen ? 'block' : 'none' }"
                                    style="width: 290px"
                                  >
                                    <div class="inner">
                                      <p class="desc">홍콩(HKG) 경유 노선입니다.</p>
                                    </div>
                                    <a
                                      class="tooltip_close"
                                      href="#"
                                      @click.prevent="tooltipOpen = false"
                                      ><span class="hidden">닫기</span></a
                                    >
                                  </div>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">미주</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                샌프란시스코
                                <span class="air_name">유나이티드항공</span>
                                <span class="letter">SFO</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SFO' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SFO' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SFO' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                벤쿠버
                                <span class="air_name">에어캐나다</span>
                                <span class="letter">YVR</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'YVR' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'YVR' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'YVR' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                토론토
                                <span class="air_name">에어캐나다</span>
                                <span class="letter">YYZ</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'YYZ' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'YYZ' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'YYZ' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">유럽</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                부다페스트
                                <span class="air_name">대한항공</span>
                                <span class="letter">BUD</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BUD' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BUD' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BUD' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                이스탄불
                                <span class="air_name">터키항공</span>
                                <span class="letter">IST</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'IST' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'IST' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'IST' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                파리(샤를 드골)
                                <span class="air_name">대한항공</span>
                                <span class="letter">CDG</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'CDG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'CDG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'CDG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                프라하
                                <span class="air_name">대한항공</span>
                                <span class="letter">PRG</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'PRG' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'PRG' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'PRG' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                리스본
                                <span class="air_name">대한항공</span>
                                <span class="letter">LIS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'LIS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'LIS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'LIS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                마드리드
                                <span class="air_name">대한항공</span>
                                <span class="letter">MAD</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'MAD' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'MAD' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'MAD' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">중동/아프리카</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                도하
                                <span class="air_name">카타르항공</span>
                                <span class="letter">DOH</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'DOH' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'DOH' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'DOH' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                아디스아바바
                                <span class="air_name">에티오피아항공</span>
                                <span class="letter">ADD</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'ADD' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'ADD' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'ADD' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                아부다비
                                <span class="air_name">에티하드</span>
                                <span class="letter">AUH</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'AUH' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'AUH' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'AUH' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">대양주</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                시드니
                                <span class="air_name">대한항공</span>
                                <span class="letter">SYD</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'SYD' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'SYD' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'SYD' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                오클랜드
                                <span class="air_name">에어뉴질랜드</span>
                                <span class="letter">AKL</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'AKL' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'AKL' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'AKL' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                브리즈번
                                <span class="air_name">대한항공</span>
                                <span class="letter">BNE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'BNE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'BNE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'BNE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>

                      <tr>
                        <th scope="row">몽골/중앙아시아</th>
                        <td>
                          <ul class="navigqtion_route_list">
                            <li>
                              <div class="route_wrap">
                                울란바타르
                                <span class="air_name">대한항공</span>
                                <span class="letter">UBN</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'UBN' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'UBN' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'UBN' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                알마티
                                <span class="air_name">에어아스타나</span>
                                <span class="letter">ALA</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'ALA' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'ALA' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'ALA' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                타슈켄트
                                <span class="air_name">우즈베키스탄항공</span>
                                <span class="letter">TAS</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TAS' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TAS' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TAS' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                아스타나
                                <span class="air_name">에어아스타나</span>
                                <span class="letter">TSE</span>

                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/schedule',
                                          query: { origin: origin.code, destination: 'TSE' },
                                        }"
                                        >스케줄 조회하기</NuxtLink
                                      >
                                    </li>
                                    <li class="airport">
                                      <NuxtLink
                                        :to="{
                                          path: '/guide/airport',
                                          query: { airportCd: 'TSE' },
                                        }"
                                        >공항정보 보기</NuxtLink
                                      >
                                    </li>
                                    <li class="reserve">
                                      <NuxtLink
                                        :to="{
                                          path: '/booking',
                                          query: { origin: origin.code, destination: 'TSE' },
                                        }"
                                        >항공권 예약하기</NuxtLink
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>
                          </ul>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <p>* 부산-김포/제주, 울산-김포/제주 노선은 에어부산(BX) 과 공동운항으로 운영됩니다.</p>
            <div class="gray_box">
              <h5>안내사항</h5>
              <ul class="list_type3">
                <li>
                  운항 노선은 불가피하게 변경될 수 있으며, 일정 기간 비운항 되는 노선은 실시간으로
                  반영되지 않으므로 항공권 예약 시 확인해 주십시오.
                </li>
                <li>
                  일부 노선의 경우 홈페이지를 통한 온라인 스케줄 조회 및 예매가 제공되지 않을 수
                  있습니다.
                </li>
                <li>
                  항공사별 공동운항 노선은 공동운항 안내에서 확인하실 수 있습니다.&nbsp;<a
                    title="새창"
                    class="btn_arrow"
                    href="https://flyasiana.com/C/KR/KO/menu/id/CM201802220000728499"
                    target="_blank"
                    rel="noopener"
                    >공동운항 안내</a
                  >
                </li>
                <li>
                  스타얼라이언스 노선은 스타얼라이언스 홈페이지에서 확인하실 수 있습니다.&nbsp;<a
                    href="http://www.staralliance.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창"
                    class="btn_arrow"
                    >스타얼라이언스</a
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <AppOriginalAirportDialog
      :open="popup === 'allAirport'"
      :selected-code="origin.code"
      @close="popup = ''"
      @select="chooseOrigin"
    />
  </AppOriginalGuide>
</template>
