<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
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
                  <a
                    href="#"
                    @click.prevent=""
                    >여행 정보</a
                  >
                </li>
                <li class="on">
                  <a
                    title="선택됨"
                    href="#"
                    @click.prevent=""
                    >운항 노선</a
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
              >서울(인천)(ICN)</a
            >
          </div>
        </div>
      </div>

      <div class="inner_container">
        <div class="box_navigqtion_route">
          <h4><span class="col_red">서울(인천)(ICN)</span> 출발 운항 노선입니다.</h4>

          <div class="tab_wrap5">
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
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >광저우(廣州)<span class="letter">CAN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CAN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CAN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CAN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >나고야<span class="letter">NGO</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NGO"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=NGO',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NGO"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >난징(南京)<span class="letter">NKG</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NKG"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=NKG',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NKG"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >다롄(大連)<span class="letter">DLC</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="DLC"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=DLC',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="DLC"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >도쿄(나리타)<span class="letter">NRT</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NRT"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=NRT',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="NRT"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >도쿄(하네다)<span class="letter">HND</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HND"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HND',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HND"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >미야자키<span class="letter">KMI</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KMI"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=KMI',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KMI"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >베이징(北京)<span class="letter">PEK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PEK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=PEK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PEK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >삿포로(치토세)<span class="letter">CTS</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CTS"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CTS',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CTS"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >상하이(上海)/푸동<span class="letter">PVG</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PVG"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=PVG',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PVG"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >선전(深圳)<span class="letter">SZX</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SZX"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SZX',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SZX"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >센다이<span class="letter">SDJ</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SDJ"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SDJ',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SDJ"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >시안(西安)<span class="letter">XIY</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="XIY"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=XIY',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="XIY"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >옌지(延吉)<span class="letter">YNJ</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNJ"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=YNJ',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNJ"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >옌청(塩城)<span class="letter">YNZ</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNZ"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=YNZ',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="YNZ"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >오사카(간사이)<span class="letter">KIX</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KIX"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=KIX',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KIX"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >오키나와<span class="letter">OKA</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="OKA"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=OKA',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="OKA"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >창사(長沙)<span class="letter">CSX</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CSX"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CSX',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CSX"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >창춘(長春)<span class="letter">CGQ</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGQ"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CGQ',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGQ"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >청두(成都)/톈푸<span class="letter">TFU</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TFU"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=TFU',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TFU"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >타이베이<span class="letter">TPE</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TPE"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=TPE',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TPE"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >톈진(天津)<span class="letter">TSN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TSN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=TSN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="TSN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >하얼빈(哈爾濱)<span class="letter">HRB</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HRB"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HRB',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HRB"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >항저우(杭州)<span class="letter">HGH</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HGH"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HGH',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HGH"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >홍콩<span class="letter">HKG</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKG"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HKG',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKG"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >후쿠오카<span class="letter">FUK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FUK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=FUK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FUK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >고베<span class="letter">UKB</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UKB"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=UKB',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UKB"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >마닐라<span class="letter">MNL</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MNL"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=MNL',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MNL"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >방콕<span class="letter">BKK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BKK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=BKK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BKK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >싱가포르<span class="letter">SIN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SIN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SIN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SIN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >자카르타<span class="letter">CGK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CGK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CGK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >클라크필드<span class="letter">CRK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CRK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CRK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CRK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >푸껫<span class="letter">HKT</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKT"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HKT',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HKT"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >프놈펜<span class="letter">KTI</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KTI"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=KTI',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="KTI"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >하노이<span class="letter">HAN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HAN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=HAN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="HAN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >호찌민<span class="letter">SGN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SGN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SGN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SGN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >뉴욕(JFK)<span class="letter">JFK</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="JFK"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=JFK',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="JFK"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >로스앤젤레스<span class="letter">LAX</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LAX"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=LAX',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LAX"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >샌프란시스코<span class="letter">SFO</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SFO"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SFO',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SFO"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >런던(히드로)<span class="letter">LHR</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LHR"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=LHR',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="LHR"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >로마(다빈치)<span class="letter">FCO</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FCO"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=FCO',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FCO"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >밀라노(말펜사)<span class="letter">MXP</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MXP"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=MXP',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="MXP"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >바르셀로나<span class="letter">BCN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BCN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=BCN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="BCN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >이스탄불<span class="letter">IST</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="IST"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=IST',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="IST"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >파리(샤를 드골)<span class="letter">CDG</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CDG"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=CDG',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="CDG"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >프라하<span class="letter">PRG</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PRG"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=PRG',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="PRG"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </li>

                            <li>
                              <div class="route_wrap">
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >프랑크푸르트<span class="letter">FRA</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FRA"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=FRA',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="FRA"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >시드니<span class="letter">SYD</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SYD"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=SYD',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="SYD"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                <a
                                  class="open_route"
                                  href="#"
                                  @click.prevent=""
                                  >울란바타르<span class="letter">UBN</span>
                                </a>
                                <div class="layer_route">
                                  <ul>
                                    <li class="schedule">
                                      <a
                                        id="aSchedule"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UBN"
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        href="/guide/airport"
                                        @click.prevent="
                                          go(
                                            'https://flyasiana.com/C/KR/KO/travel/airport?airportCd=UBN',
                                          )
                                        "
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        id="aReserve"
                                        data-departureairport="ICN"
                                        data-arrivalairport="UBN"
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
                                      >
                                    </li>
                                  </ul>
                                </div>

                                <div class="tooltip_wrap">
                                  <a
                                    class="btn_info"
                                    href="#"
                                    @click.prevent=""
                                    >도움말</a
                                  >
                                  <div
                                    class="layer_tooltip left type2"
                                    style="width: 290px"
                                  >
                                    <div class="inner">
                                      <p class="desc">홍콩(HKG) 경유 노선입니다.</p>
                                    </div>
                                    <a
                                      class="tooltip_close"
                                      href="#"
                                      @click.prevent=""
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >스케줄 조회하기</a
                                      >
                                    </li>
                                    <li class="airport">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >공항정보 보기</a
                                      >
                                    </li>
                                    <li class="reserve">
                                      <a
                                        href="#"
                                        @click.prevent=""
                                        >항공권 예약하기</a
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
                    href="#"
                    @click.prevent=""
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
    <div
      v-if="popup === 'allAirport'"
      id="allAirport"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="공항 선택"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop select_airport"
        style="top: 464.5px"
      >
        <div class="pop_header">
          <h3 class="tit">공항 선택</h3>
        </div>
        <div class="pop_cont">
          <div class="flights_list national">
            <div class="list_nation">
              <ul>
                <li class="active">
                  <a
                    id="cntnnt"
                    data-cntnnt="KR"
                    title="선택됨"
                    href="#"
                    @click.prevent=""
                  >
                    한국
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="NA"
                    href="#"
                    @click.prevent=""
                  >
                    동북아시아
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="EA"
                    href="#"
                    @click.prevent=""
                  >
                    동남아시아
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="US"
                    href="#"
                    @click.prevent=""
                  >
                    미주
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="EU"
                    href="#"
                    @click.prevent=""
                  >
                    유럽
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="AF"
                    href="#"
                    @click.prevent=""
                  >
                    중동/아프리카
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="AU"
                    href="#"
                    @click.prevent=""
                  >
                    대양주
                  </a>
                </li>

                <li>
                  <a
                    id="cntnnt"
                    data-cntnnt="RU"
                    href="#"
                    @click.prevent=""
                  >
                    몽골/중앙아시아
                  </a>
                </li>
              </ul>
            </div>

            <div class="list_airport">
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li class="on">
                    <a
                      data-airportnm="서울(인천)"
                      data-airportcd="ICN"
                      title="선택됨"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">서울(인천)</span>
                      <span class="abbr">ICN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="서울(김포)"
                      data-airportcd="GMP"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">서울(김포)</span>
                      <span class="abbr">GMP</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="제주"
                      data-airportcd="CJU"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">제주</span>
                      <span class="abbr">CJU</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="청주"
                      data-airportcd="CJJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">청주</span>
                      <span class="abbr">CJJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="광주"
                      data-airportcd="KWJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">광주</span>
                      <span class="abbr">KWJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="대구"
                      data-airportcd="TAE"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">대구</span>
                      <span class="abbr">TAE</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="여수"
                      data-airportcd="RSU"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">여수</span>
                      <span class="abbr">RSU</span>
                    </a>
                  </li>
                </ul>

                <h6>미취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="부산"
                      data-airportcd="PUS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">부산</span>
                      <span class="abbr">PUS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="무안"
                      data-airportcd="MWX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">무안</span>
                      <span class="abbr">MWX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="진주/사천"
                      data-airportcd="HIN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">진주/사천</span>
                      <span class="abbr">HIN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="울산"
                      data-airportcd="USN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">울산</span>
                      <span class="abbr">USN</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div class="list_airport">
              <div class="national_listbox">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="광저우(廣州)"
                      data-airportcd="CAN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">광저우(廣州)</span>
                      <span class="abbr">CAN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="나고야"
                      data-airportcd="NGO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">나고야</span>
                      <span class="abbr">NGO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="난징(南京)"
                      data-airportcd="NKG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">난징(南京)</span>
                      <span class="abbr">NKG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="다롄(大連)"
                      data-airportcd="DLC"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">다롄(大連)</span>
                      <span class="abbr">DLC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="도쿄(나리타)"
                      data-airportcd="NRT"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">도쿄(나리타)</span>
                      <span class="abbr">NRT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="도쿄(하네다)"
                      data-airportcd="HND"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">도쿄(하네다)</span>
                      <span class="abbr">HND</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="미야자키"
                      data-airportcd="KMI"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">미야자키</span>
                      <span class="abbr">KMI</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="베이징(北京)"
                      data-airportcd="PEK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">베이징(北京)</span>
                      <span class="abbr">PEK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="삿포로(치토세)"
                      data-airportcd="CTS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">삿포로(치토세)</span>
                      <span class="abbr">CTS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="상하이(上海)/푸동"
                      data-airportcd="PVG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">상하이(上海)/푸동</span>
                      <span class="abbr">PVG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="상하이(上海)"
                      data-airportcd="SHA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">상하이(上海)</span>
                      <span class="abbr">SHA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="선전(深圳)"
                      data-airportcd="SZX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">선전(深圳)</span>
                      <span class="abbr">SZX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="센다이"
                      data-airportcd="SDJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">센다이</span>
                      <span class="abbr">SDJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="시안(西安)"
                      data-airportcd="XIY"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">시안(西安)</span>
                      <span class="abbr">XIY</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="옌지(延吉)"
                      data-airportcd="YNJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">옌지(延吉)</span>
                      <span class="abbr">YNJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="옌청(塩城)"
                      data-airportcd="YNZ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">옌청(塩城)</span>
                      <span class="abbr">YNZ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="오사카(간사이)"
                      data-airportcd="KIX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">오사카(간사이)</span>
                      <span class="abbr">KIX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="오키나와"
                      data-airportcd="OKA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">오키나와</span>
                      <span class="abbr">OKA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="창사(長沙)"
                      data-airportcd="CSX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">창사(長沙)</span>
                      <span class="abbr">CSX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="창춘(長春)"
                      data-airportcd="CGQ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">창춘(長春)</span>
                      <span class="abbr">CGQ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="청두(成都)/톈푸"
                      data-airportcd="TFU"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">청두(成都)/톈푸</span>
                      <span class="abbr">TFU</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="타이베이"
                      data-airportcd="TPE"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">타이베이</span>
                      <span class="abbr">TPE</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="톈진(天津)"
                      data-airportcd="TSN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">톈진(天津)</span>
                      <span class="abbr">TSN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="하얼빈(哈爾濱)"
                      data-airportcd="HRB"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">하얼빈(哈爾濱)</span>
                      <span class="abbr">HRB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="항저우(杭州)"
                      data-airportcd="HGH"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">항저우(杭州)</span>
                      <span class="abbr">HGH</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="홍콩"
                      data-airportcd="HKG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">홍콩</span>
                      <span class="abbr">HKG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="후쿠오카"
                      data-airportcd="FUK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">후쿠오카</span>
                      <span class="abbr">FUK</span>
                    </a>
                  </li>
                </ul>

                <h6>미취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="가오슝"
                      data-airportcd="KHH"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">가오슝</span>
                      <span class="abbr">KHH</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="구마모토"
                      data-airportcd="KMJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">구마모토</span>
                      <span class="abbr">KMJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="선양(瀋陽)"
                      data-airportcd="SHE"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">선양(瀋陽)</span>
                      <span class="abbr">SHE</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="아사히카와"
                      data-airportcd="AKJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">아사히카와</span>
                      <span class="abbr">AKJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="옌타이(煙臺)"
                      data-airportcd="YNT"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">옌타이(煙臺)</span>
                      <span class="abbr">YNT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="웨이하이(威海)"
                      data-airportcd="WEH"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">웨이하이(威海)</span>
                      <span class="abbr">WEH</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="청두(成都)/톈푸"
                      data-airportcd="CTU"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">청두(成都)/톈푸</span>
                      <span class="abbr">CTU</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="충칭(重慶)"
                      data-airportcd="CKG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">충칭(重慶)</span>
                      <span class="abbr">CKG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="칭다오(靑島)"
                      data-airportcd="TAO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">칭다오(靑島)</span>
                      <span class="abbr">TAO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="다카마쓰"
                      data-airportcd="TAK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">다카마쓰</span>
                      <span class="abbr">TAK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="마카우"
                      data-airportcd="MFM"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">마카우</span>
                      <span class="abbr">MFM</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="시즈오카"
                      data-airportcd="FSZ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">시즈오카</span>
                      <span class="abbr">FSZ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="지난(濟南)"
                      data-airportcd="TNA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">지난(濟南)</span>
                      <span class="abbr">TNA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="히로시마"
                      data-airportcd="HIJ"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">히로시마</span>
                      <span class="abbr">HIJ</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div class="list_airport">
              <div class="national_listbox">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="마닐라"
                      data-airportcd="MNL"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">마닐라</span>
                      <span class="abbr">MNL</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="방콕"
                      data-airportcd="BKK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">방콕</span>
                      <span class="abbr">BKK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="싱가포르"
                      data-airportcd="SIN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">싱가포르</span>
                      <span class="abbr">SIN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="자카르타"
                      data-airportcd="CGK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">자카르타</span>
                      <span class="abbr">CGK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="치앙마이"
                      data-airportcd="CNX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">치앙마이</span>
                      <span class="abbr">CNX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="클라크필드"
                      data-airportcd="CRK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">클라크필드</span>
                      <span class="abbr">CRK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="푸껫"
                      data-airportcd="HKT"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">푸껫</span>
                      <span class="abbr">HKT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="프놈펜"
                      data-airportcd="KTI"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">프놈펜</span>
                      <span class="abbr">KTI</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="하노이"
                      data-airportcd="HAN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">하노이</span>
                      <span class="abbr">HAN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="호찌민"
                      data-airportcd="SGN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">호찌민</span>
                      <span class="abbr">SGN</span>
                    </a>
                  </li>
                </ul>

                <h6>미취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="나트랑"
                      data-airportcd="CXR"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">나트랑</span>
                      <span class="abbr">CXR</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="다낭"
                      data-airportcd="DAD"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">다낭</span>
                      <span class="abbr">DAD</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="세부"
                      data-airportcd="CEB"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">세부</span>
                      <span class="abbr">CEB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="푸꾸옥"
                      data-airportcd="PQC"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">푸꾸옥</span>
                      <span class="abbr">PQC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="덴파사르 발리"
                      data-airportcd="DPS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">덴파사르 발리</span>
                      <span class="abbr">DPS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="보라카이"
                      data-airportcd="KLO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">보라카이</span>
                      <span class="abbr">KLO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="씨엠립"
                      data-airportcd="REP"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">씨엠립</span>
                      <span class="abbr">REP</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="양곤"
                      data-airportcd="RGN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">양곤</span>
                      <span class="abbr">RGN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="코타키나발루"
                      data-airportcd="BKI"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">코타키나발루</span>
                      <span class="abbr">BKI</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="콜롬보"
                      data-airportcd="CMB"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">콜롬보</span>
                      <span class="abbr">CMB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="크라비"
                      data-airportcd="KBV"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">크라비</span>
                      <span class="abbr">KBV</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="델리"
                      data-airportcd="DEL"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">델리</span>
                      <span class="abbr">DEL</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div class="list_airport">
              <div class="national_listbox">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="뉴욕(JFK)"
                      data-airportcd="JFK"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">뉴욕(JFK)</span>
                      <span class="abbr">JFK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="로스앤젤레스"
                      data-airportcd="LAX"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">로스앤젤레스</span>
                      <span class="abbr">LAX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="샌프란시스코"
                      data-airportcd="SFO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">샌프란시스코</span>
                      <span class="abbr">SFO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="하와이(호놀룰루)"
                      data-airportcd="HNL"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">하와이(호놀룰루)</span>
                      <span class="abbr">HNL</span>
                    </a>
                  </li>
                </ul>

                <h6>미취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-airportnm="시애틀"
                      data-airportcd="SEA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">시애틀</span>
                      <span class="abbr">SEA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="시카고(오헤어)"
                      data-airportcd="ORD"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">시카고(오헤어)</span>
                      <span class="abbr">ORD</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="괌"
                      data-airportcd="GUM"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">괌</span>
                      <span class="abbr">GUM</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="그린베이"
                      data-airportcd="GRB"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">그린베이</span>
                      <span class="abbr">GRB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="내쉬빌"
                      data-airportcd="BNA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">내쉬빌</span>
                      <span class="abbr">BNA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="뉴올리언스"
                      data-airportcd="MSY"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">뉴올리언스</span>
                      <span class="abbr">MSY</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="뉴욕(뉴어크)"
                      data-airportcd="EWR"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">뉴욕(뉴어크)</span>
                      <span class="abbr">EWR</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="뉴욕(라가디아)"
                      data-airportcd="LGA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">뉴욕(라가디아)</span>
                      <span class="abbr">LGA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="댈러스"
                      data-airportcd="DFW"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">댈러스</span>
                      <span class="abbr">DFW</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="덴버"
                      data-airportcd="DEN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">덴버</span>
                      <span class="abbr">DEN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="디모인"
                      data-airportcd="DSM"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">디모인</span>
                      <span class="abbr">DSM</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="디트로이트"
                      data-airportcd="DTW"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">디트로이트</span>
                      <span class="abbr">DTW</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="라스베이거스"
                      data-airportcd="LAS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">라스베이거스</span>
                      <span class="abbr">LAS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="롤리더럼"
                      data-airportcd="RDU"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">롤리더럼</span>
                      <span class="abbr">RDU</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="루이빌"
                      data-airportcd="SDF"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">루이빌</span>
                      <span class="abbr">SDF</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="리노"
                      data-airportcd="RNO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">리노</span>
                      <span class="abbr">RNO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="매디슨"
                      data-airportcd="MSN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">매디슨</span>
                      <span class="abbr">MSN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="멤피스"
                      data-airportcd="MEM"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">멤피스</span>
                      <span class="abbr">MEM</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="미니애폴리스"
                      data-airportcd="MSP"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">미니애폴리스</span>
                      <span class="abbr">MSP</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="벤쿠버"
                      data-airportcd="YVR"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">벤쿠버</span>
                      <span class="abbr">YVR</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="보스톤"
                      data-airportcd="BOS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">보스톤</span>
                      <span class="abbr">BOS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="새너제이"
                      data-airportcd="SJC"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">새너제이</span>
                      <span class="abbr">SJC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="샌디에이고"
                      data-airportcd="SAN"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">샌디에이고</span>
                      <span class="abbr">SAN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="샬럿"
                      data-airportcd="CLT"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">샬럿</span>
                      <span class="abbr">CLT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="세인트루이스"
                      data-airportcd="STL"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">세인트루이스</span>
                      <span class="abbr">STL</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="솔트레이크시티"
                      data-airportcd="SLC"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">솔트레이크시티</span>
                      <span class="abbr">SLC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="스포칸"
                      data-airportcd="GEG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">스포칸</span>
                      <span class="abbr">GEG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="신시내티"
                      data-airportcd="CVG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">신시내티</span>
                      <span class="abbr">CVG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="애틀란타"
                      data-airportcd="ATL"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">애틀란타</span>
                      <span class="abbr">ATL</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="앵커리지"
                      data-airportcd="ANC"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">앵커리지</span>
                      <span class="abbr">ANC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="오스틴"
                      data-airportcd="AUS"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">오스틴</span>
                      <span class="abbr">AUS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="올랜도"
                      data-airportcd="MCO"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">올랜도</span>
                      <span class="abbr">MCO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="워싱턴(DCA)"
                      data-airportcd="DCA"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">워싱턴(DCA)</span>
                      <span class="abbr">DCA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="워싱턴(IAD)"
                      data-airportcd="IAD"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">워싱턴(IAD)</span>
                      <span class="abbr">IAD</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-airportnm="유진"
                      data-airportcd="EUG"
                      href="#"
                      @click.prevent=""
                    >
                      <span class="cname">유진</span>
                      <span class="abbr">EUG</span>
                    </a>
                  </li>

                  <li></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
