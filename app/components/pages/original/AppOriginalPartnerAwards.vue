<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(4, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({
  'controls-0': 0,
  'tab-0': 0,
  'tab-1': 0,
  'tab-2': 0,
  'tab-3': 0,
})
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>대한항공/스타얼라이언스/제휴항공사</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col05">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/partner-awards"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>대한항공</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 1"
              to="/guide/partner-awards?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>스타얼라이언스 마일리지 항공권</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 2 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 2"
              to="/guide/partner-awards?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>스타얼라이언스 좌석승급</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 3 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 3"
              to="/guide/partner-awards?tab=3"
              :title="activeTab === 3 ? '선택됨' : undefined"
              ><span>스타얼라이언스 세계일주</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 4 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 4"
              to="/guide/partner-awards?tab=4"
              :title="activeTab === 4 ? '선택됨' : undefined"
              ><span>제휴항공사</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">대한항공 / 스타얼라이언스 / 제휴항공사</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul style="right: initial; left: 10px">
                <li
                  data-tabid="tab_01"
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 0"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 0"
                    >이용안내</a
                  >
                </li>
                <li
                  data-tabid="tab_02"
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >마일리지 항공권 및 좌석승급 공제표</a
                  >
                </li>
                <li
                  data-tabid="tab_03"
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >유효기간 및 환급 안내</a
                  >
                </li>
                <li
                  data-tabid="tab_04"
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >유의사항</a
                  >
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-0'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 0 }"
              >
                <h4 class="hidden">이용안내</h4>
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/editor/image/20261209/dde8e43c-8eb0-40e7-96d9-ef0948ad35a4.jpeg',
                    )
                  "
                />
                <ul class="list_type2 mar_to20">
                  <li>
                    아시아나클럽 회원님께서는 대한항공을 탑승하시는 경우에도 마일리지 항공권을
                    이용하실 수 있습니다.
                  </li>
                </ul>
                <div class="btn_wrap_leriType2">
                  <button
                    class="btn_L red"
                    title="새창 열림"
                    type="button"
                    @click.prevent="go('/I/KR/KO/RedemptionRegistTravel.do')"
                  >
                    대한항공 마일리지 항공권 예약
                  </button>
                </div>
                <h4>마일리지 항공권 이용안내</h4>
                <div class="mileage_info_wrap">
                  <div class="mileage_cont">
                    <p>프레스티지석</p>
                    <div class="color_box business">
                      <p>O</p>
                      <span>class</span>
                    </div>
                  </div>
                  <div class="mileage_cont">
                    <p>일반석</p>
                    <div class="color_box economy">
                      <p>X</p>
                      <span>class</span>
                    </div>
                  </div>
                </div>
                <ul class="list_type2">
                  <li>
                    <b>예약 및 좌석 운영</b> : 마일리지 항공권 및 좌석 승급을 위한 좌석은 일반
                    항공권과 분리되어 운영됩니다. <br />
                    예약 가능한 좌석 수와 예매 오픈 시점은 실제 항공편을 운항하는 항공사(대한항공)의
                    기준을 따르며, 운항사 사정에 따라 좌석이 제한되거나 조기 마감될 수 있습니다.
                  </li>
                  <li>
                    <b>구매 채널</b> : 마일리지 항공권 구매는 아시아나항공 홈페이지 및 모바일
                    앱에서만 가능하며, 예약센터나 여행사를 통한 발권은 불가합니다.
                  </li>
                  <li>
                    <b>발권 및 탑승 조건</b> : 마일리지 항공권은 예약이 확약된 경우에만 발급
                    가능하며, 공항에서의 대기 탑승은 허용되지 않습니다.<br />
                    마일리지 항공권 예약은 운항 항공사측의 예약 가능 시점에 따라 예매 가능합니다.
                  </li>
                  <li>
                    <b>스케줄 변경 안내</b> : 스케줄은 실제 운항 항공사의 사정에 따라 사전 예고 없이
                    취소되거나 변경될 수 있으므로, 탑승 전 반드시 운항 항공사를 통해 스케줄을 다시
                    한번 확인해 주시기 바랍니다.
                  </li>
                  <li>
                    <b>예약 안내</b>
                    <ul>
                      <li class="mar_bo0">대상 노선 : 아시아나항공 및 대한항공 운항 전 노선</li>
                      <li class="mar_bo0">
                        대상 일자 : 탑승일 기준 12월 17일 이후 대한항공 운항편에 대한 항공권 예약 및
                        구매 가능
                      </li>
                      <li class="mar_bo0">
                        예약 가능 항공편 기준 상세 안내 :
                        <ul class="list_type10">
                          <li>
                            <span class="num">①</span>
                            <span>
                              아시아나항공(OZ) 운항편 + 12월 17일 이후 대한항공(KE) 운항편
                              <span class="flex_area">
                                <span>예) </span>
                                <span>
                                  11월 15일 출발 OZ 운항편 + 12월 17일 출발 KE 운항편 예약<br />
                                  12월 20일 출발 KE 운항편 + 12월 30일 출발 OZ 운항편 예약</span
                                ></span
                              ></span
                            >
                          </li>
                          <li>
                            <span class="num">②</span>
                            <span>
                              12월 17일 이후 대한항공(KE) 운항편 편도 및 왕복 여정<br />
                              [편도] 12월 17일 출발 KE 운항편<br />
                              [왕복] 12월 17일 출발 KE 운항편 + 12월 25일 출발 KE 운항편</span
                            >
                          </li>
                          <li>
                            <span class="num"><i class="listicon"></i></span
                            ><span
                              >12월 16일 이전의 KE 운항편에 대한 KE-OZ 마일리지 제휴 항공권 예약 및
                              발권은 불가합니다.<br />
                              예) 11월 15일 출발 KE 운항편 + 12월 16일 출발 KE 운항편</span
                            >
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </li>
                </ul>
                <h4>마일리지 좌석승급 이용안내</h4>
                <ul class="list_type2 mar_to10">
                  <li>
                    <b>예약 및 좌석 운영</b> : 마일리지 좌석승급을 원하시는 경우 승급할 클래스로
                    예약을 하셔야 합니다. 이미 이코노미 클래스 항공권을 구매하고 이코노미 클래스로
                    예약하셨다면 예약센터로 마일리지 좌석승급 예약을 요청하시기 바라며 해당
                    좌석승급은 아시아나항공에서 판매한 항공권에 대해서만 적용 가능합니다.
                  </li>
                  <li>
                    <b>구매 채널</b> : 마일리지 좌석승급은 아시아나항공 예약센터 전화 문의 또는 지점
                    방문 시 구매가 가능합니다.
                  </li>
                  <li><b>마일리지 좌석 승급 이용 절차</b></li>
                </ul>
                <ul class="num-list">
                  <li>
                    <span class="num">01</span>
                    <div class="txt-box">
                      <span class="tit"
                        >마일리지 좌석 승급이 가능한 항공권 구매 (국내 : Y, 국제 : Y/B/M)</span
                      >
                    </div>
                  </li>
                  <li>
                    <span class="num">02</span>
                    <div class="txt-box">
                      <span class="tit"
                        >서비스 센터를 통해 승급 클래스 예약 및 좌석 승급 발급 (Z 클래스)</span
                      >
                    </div>
                  </li>
                </ul>
                <h4>세금 및 수수료 부담</h4>
                <ul class="list_type2 mar_to10">
                  <li>
                    <b>제세공과금 및 수수료</b> : 마일리지 항공권 발급 및 좌석 승급 시 발생하는
                    유류할증료, 국내외 공항 시설 사용료, 관광진흥기금 등의 제세공과금과 제반
                    수수료는 이용하시는 회원님께서 부담하셔야 합니다.
                  </li>
                  <li>
                    <b>환율 변동</b> : 유류할증료와 해외 공항 시설 사용료는 발권일 기준의 환율에
                    따라 변동될 수 있습니다.
                  </li>
                </ul>
                <h4>그 외 서비스 이용 안내</h4>
                <ul class="list_type2 mar_to10">
                  <li>
                    <b>사전 좌석 배정, 휠체어 신청</b> : 아시아나항공 및 대한항공 운항편에 관계없이
                    당사 홈페이지에서 신청 가능합니다.<br />
                    (단, 유료 좌석 운임 및 서비스 제공 규정은 실제 운항하는 항공사의 기준을
                    따릅니다).
                  </li>
                  <li>
                    <b>기내식</b> : 대한항공 운항 구간의 기내식 신청 시, 원활한 서비스를 위해
                    대한항공 홈페이지로 연결되어 진행됩니다.
                  </li>
                  <li>
                    <b>라운지</b> : 실제 항공편을 운항하는 항공사(대한항공)의 라운지 입장 규정을
                    따릅니다.
                  </li>
                  <li>
                    <b>초과수하물, 비동반 소아/청소년, 반려동물</b> : 대한항공 운항편에는 신청이
                    불가하며, 아시아나항공 결합 여정인 경우 아시아나항공 운항 구간에 한하여 신청
                    가능합니다.
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">마일리지 항공권 및 좌석승급 공제표</h4>
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/editor/image/20261209/dde8e43c-8eb0-40e7-96d9-ef0948ad35a4.jpeg',
                    )
                  "
                />
                <h4>마일리지 공제</h4>
                <ul class="list_type2">
                  <li>
                    <b>성수기</b> : 탑승일이 당사가 정한 성수기 기간에 해당하는 경우, 평수기 공제
                    마일리지의 50%가 추가로 공제됩니다.
                  </li>
                  <li>
                    <b>유아 (만 2세 미만)</b> : 국제선의 경우 성인 공제 마일리지의 10% 공제 (좌석
                    미점유 기준)
                  </li>
                  <li>
                    <b>소아 (만 2세 이상)</b> : 성인 공제 마일리지의 75% 공제 (국내선 : 만 2~12세,
                    국제선 : 만 2~11세)
                  </li>
                </ul>
                <div class="tab_area pc_type02 mar_to25">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        data-tabid="tab_01"
                        class="width_50"
                        :class="{ on: selected['tab-1'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 0"
                          :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 0"
                          >마일리지 항공권 공제표</a
                        >
                      </li>
                      <li
                        data-tabid="tab_02"
                        class="width_50"
                        :class="{ on: selected['tab-1'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 1"
                          :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 1"
                          >좌석승급 마일리지 공제표</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['tab-1'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 0 }"
                    >
                      <div class="title_wrap_type3 mar_to0">
                        <div>
                          <h4 class="fl">마일리지 사용 기준표</h4>
                          <div class="info_btn_box">
                            ( 마일리지 성수기
                            <button
                              id="btn_MillTicket"
                              class="btn_popup"
                              type="button"
                              @click.prevent="popup = 'servletMillTicket'"
                            >
                              자세히 보기
                            </button>
                            )
                          </div>
                        </div>
                        <div class="txt_status">(평수기 성인 1명 왕복 기준 / 단위: 마일)</div>
                      </div>
                      <table class="table_list">
                        <caption>
                          <strong>마일리지 항공권 공제표</strong>
                          <p>구간,노선,이코노미,비즈니스로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 250px" />
                          <col style="width: auto" />
                          <col style="width: 180px" />
                          <col style="width: 180px" />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>구간</th>
                            <th>노선</th>
                            <th>이코노미</th>
                            <th>비즈니스</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              rowspan="5"
                              class="bg_gray"
                            >
                              한국 출도착 구간
                            </td>
                            <td class="taL">국내선</td>
                            <td>10,000</td>
                            <td>12,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 일본, 중국/동북아</td>
                            <td>30,000</td>
                            <td>45,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 동남아</td>
                            <td>40,000</td>
                            <td>60,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 서남아</td>
                            <td>50,000</td>
                            <td>75,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 미주, 유럽, 중동, 대양주</td>
                            <td>70,000</td>
                            <td>125,000</td>
                          </tr>
                          <tr>
                            <td
                              rowspan="8"
                              class="bg_gray"
                            >
                              <p>한국 경유하는</p>
                              <p>이원구간</p>
                            </td>
                            <td class="taL">일본 ↔ 중국/동북아</td>
                            <td>45,000</td>
                            <td>60,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">일본, 중국/동북아 ↔ 동남아</td>
                            <td>55,000</td>
                            <td>70,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">일본, 중국/동북아 ↔ 서남아</td>
                            <td>60,000</td>
                            <td>80,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">
                              일본, 중국/동북아 ↔ 미주, 유럽, 중동, 대양주
                            </td>
                            <td>75,000</td>
                            <td>130,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">동남아 ↔ 서남아</td>
                            <td>70,000</td>
                            <td>105,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">동남아 ↔ 미주, 유럽, 중동, 대양주</td>
                            <td>85,000</td>
                            <td>145,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">서남아 ↔ 미주, 중동, 대양주</td>
                            <td>95,000</td>
                            <td>160,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">대양주 ↔ 미주, 유럽, 중동</td>
                            <td>105,000</td>
                            <td>200,000</td>
                          </tr>
                        </tbody>
                      </table>
                      <ul class="mar_to20">
                        <li>
                          * 한국을 경유하는 미주 괌 구간은 마일리지 항공권 및 좌석승급 이용이
                          불가능합니다.
                        </li>
                        <li>
                          * 한국 경유하는 이원구간, 2020년 9월1일부 탑승일 기준으로 24시간이내
                          환승만 허용되며, 경유지에서 24시간 초과하는 도중체류는 이원구간 공제
                          적용이 불가합니다.
                        </li>
                      </ul>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 1 }"
                    >
                      <div class="title_wrap_type3 mar_to0">
                        <div>
                          <h4 class="fl">마일리지 사용 기준표</h4>
                          <div class="info_btn_box">
                            ( 마일리지 성수기
                            <button
                              id="btn_MillTicket"
                              class="btn_popup"
                              type="button"
                              @click.prevent="popup = 'servletMillTicket'"
                            >
                              자세히 보기
                            </button>
                            )
                          </div>
                        </div>
                        <div class="txt_status">(평수기 성인 1명 왕복 기준 / 단위: 마일)</div>
                      </div>
                      <table class="table_list">
                        <caption>
                          <strong>좌석승급 마일리지 공제표</strong>
                          <p>구간,노선,이코노미 → 비즈니스로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 300px" />
                          <col style="width: auto" />
                          <col style="width: 250px" />
                        </colgroup>
                        <thead>
                          <tr>
                            <th>구간</th>
                            <th>노선</th>
                            <th>이코노미 → 비즈니스</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              rowspan="5"
                              class="bg_gray"
                            >
                              한국 출도착 구간
                            </td>
                            <td class="bor_left taL">한국 ↔ 한국</td>
                            <td>3,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 일본, 중국/동북아</td>
                            <td>20,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 동남아</td>
                            <td>25,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 서남아</td>
                            <td>25,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">한국 ↔ 미주, 유럽, 중동, 대양주</td>
                            <td>80,000</td>
                          </tr>
                          <tr>
                            <td
                              rowspan="7"
                              class="bg_gray"
                            >
                              <p>한국 경유하는</p>
                              <p>이원구간</p>
                            </td>
                            <td class="bor_left taL">일본 ↔ 중국/동북아</td>
                            <td>30,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">일본, 중국/동북아 ↔ 동남아, 서남아</td>
                            <td>35,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">
                              일본, 중국/동북아 ↔ 미주, 유럽, 중동, 대양주
                            </td>
                            <td>80,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">동남아 ↔ 서남아</td>
                            <td>40,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">동남아 ↔ 미주, 유럽, 중동, 대양주</td>
                            <td>95,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">서남아 ↔ 미주, 중동, 대양주</td>
                            <td>95,000</td>
                          </tr>
                          <tr>
                            <td class="bor_left taL">대양주 ↔ 미주, 유럽, 중동</td>
                            <td>140,000</td>
                          </tr>
                        </tbody>
                      </table>
                      <ul class="mar_to20">
                        <li>
                          * 한국을 경유하는 미주 ↔ 사이판 구간은 마일리지 항공권 이용 및 차상급
                          좌석승급이 불가능합니다.
                        </li>
                        <li>
                          * 한국 경유하는 이원구간은 탑승일 기준으로 24시간 이내 환승만 허용되며,
                          경유지에서 24시간 초과하는 도중 체류는 이원구간 공제 적용이 불가합니다.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <h4>공제표상의 지역구분</h4>
                <table class="table_list">
                  <caption>
                    <strong>공제표상의 지역구분</strong>
                    <p>지역구분,취항도시로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: 250px" />
                    <col style="width: auto" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>지역구분</th>
                      <th>취항도시</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="bg_gray">국내</td>
                      <td class="bor_left taL">국내 취항도시</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">일본</td>
                      <td class="bor_left taL">일본 내 취항도시</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">중국/동북아</td>
                      <td class="bor_left taL">
                        중국 내 취항도시, 마카오, 블라디보스토크, 울란바타르, 이르쿠츠크, 타이베이,
                        타이중, 홍콩
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">동남아</td>
                      <td class="bor_left taL">
                        괌, 나트랑, 다낭, 덴파사르 발리, 마닐라, 방콕, 세부, 싱가포르, 양곤,
                        자카르타, 치앙마이, 쿠알라룸푸르, 푸껫, 푸꾸옥, 프놈펜, 하노이, 호찌민
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">서남아</td>
                      <td class="bor_left taL">델리, 카트만두</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">미주</td>
                      <td class="bor_left taL">미국/캐나다 내 취항도시</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">유럽/중동아</td>
                      <td class="bor_left taL">
                        두바이, 런던, 로마, 리스본, 마드리드, 모스크바, 밀라노, 바르셀로나,
                        부다페스트, 비엔나, 상트페테르부르크, 암스테르담, 이스탄불, 취리히,
                        텔아비브, 파리, 프라하, 프랑크푸르트
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">대양주</td>
                      <td class="bor_left taL">브리즈번, 시드니, 오클랜드</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">유효기간 및 환급 안내</h4>
                <div class="tab_area pc_type02">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        data-tabid="tab_01"
                        class="width_50"
                        :class="{ on: selected['tab-2'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-2'] === 0"
                          :title="selected['tab-2'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-2'] = 0"
                          >마일리지 항공권 유효기간 및 환급 안내</a
                        >
                      </li>
                      <li
                        data-tabid="tab_02"
                        class="width_50"
                        :class="{ on: selected['tab-2'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-2'] === 1"
                          :title="selected['tab-2'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-2'] = 1"
                          >좌석승급 마일리지 유효기간 및 환급 안내</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['tab-2'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-2'] === 0 }"
                    >
                      <h4 class="mar_to20">마일리지 항공권 취소 및 환불 규정</h4>
                      <ul class="list_type2">
                        <li>
                          <b>유효기간 및 기본 조건</b> : 발권일로부터 1년간 유효하며 연장되지
                          않습니다. 타인 명의 변경, 판매, 교환, 현금 환불은 불가하며 항공권에 명시된
                          본인만 사용해야 합니다.
                        </li>
                        <li>
                          <b class="col_red">통합 이후 환불 규정 안내</b> : 통합일 이후 대한항공을
                          통해 환불을 진행하시는 경우에도, 당사(기존 아시아나항공)에서 발권하신
                          항공권의 환불 수수료 규정이 그대로 유지되어 동일하게 적용됩니다.
                        </li>
                      </ul>
                      <table class="table_list">
                        <caption>
                          <strong>환불 및 예약 변경 표</strong>
                          <p>
                            구분,환급수수료,예약변경(재발행)수수료,예약부도 위약금로 구성된
                            표입니다.
                          </p>
                        </caption>
                        <colgroup>
                          <col width="150px" />
                          <col width="150px" />
                          <col width="200px" />
                          <col width="250px" />
                          <col width="250px" />
                        </colgroup>
                        <thead>
                          <tr>
                            <th
                              scope="row"
                              colspan="2"
                            >
                              <b>구분</b>
                            </th>
                            <th scope="row"><b>국내선</b></th>
                            <th
                              scope="row"
                              colspan="2"
                            >
                              <b>국제선</b>
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              colspan="2"
                              rowspan="2"
                              class="bg_gray"
                            >
                              <span>환급수수료</span>
                            </td>
                            <td rowspan="2"><span>500마일 또는 5,000원</span></td>
                            <td class="bg_gray text_left">
                              <ul class="list_type2">
                                <li>전체 미사용 항공권</li>
                                <li>좌석승급 마일리지</li>
                              </ul>
                            </td>
                            <td class="text_left">
                              <ul class="list_type2">
                                <li>91일 이전 환급시 수수료 면제</li>
                                <li>90일 이내 환급시 USD30 또는 3,000마일</li>
                              </ul>
                            </td>
                          </tr>
                          <tr>
                            <td class="bg_gray bor_left"><span>부분사용 항공권</span></td>
                            <td><span>USD30 또는 3,000마일</span></td>
                          </tr>
                          <tr>
                            <td
                              colspan="2"
                              class="bg_gray"
                            >
                              <span>예약변경(재발행)수수료</span>
                            </td>
                            <td><span>-</span></td>
                            <td colspan="2"><span>USD30 또는 3,000마일</span></td>
                          </tr>
                          <tr>
                            <td
                              rowspan="3"
                              class="bg_gray"
                            >
                              <span>예약부도 위약금</span>
                            </td>
                            <td
                              rowspan="2"
                              class="bg_gray"
                            >
                              <span>No-Show penalty</span>
                            </td>
                            <td rowspan="2"><span>1,500마일 또는 15,000원</span></td>
                            <td class="bg_gray"><span>Y (이코노미석)</span></td>
                            <td><span>USD120 또는 12,000마일</span></td>
                          </tr>
                          <tr>
                            <td class="bg_gray bor_left"><span>C (비즈니스석)</span></td>
                            <td><span>USD300 또는 30,000마일</span></td>
                          </tr>
                          <tr>
                            <td class="bg_gray bor_left"><span>Gate No-Show penalty</span></td>
                            <td><span>1,500마일 또는 15,000원</span></td>
                            <td colspan="2"><span>USD500 또는 50,000마일</span></td>
                          </tr>
                        </tbody>
                      </table>
                      <ul class="mar_to10">
                        <li>
                          * No-show penalty : 항공기 출발시간 이전까지 확약된 항공편의 취소를
                          통보하지 않은 고객
                        </li>
                        <li>* Gate No-show penalty : 출국장 입장 후 자발적 미탑승 고객</li>
                      </ul>
                      <ul class="list_type10 mar_to20">
                        <li>
                          <span class="num">1)</span>
                          <span>
                            마일리지 항공권 발권(차상급 마일리지 좌석승급 포함) 후 사용하지 않고
                            12개월 이내 환급 시 1인당(티켓당) 부과되는 금액이며 발권일로부터 12개월
                            이후 환급 시에는 국내/국제 동일하게 승객 1인당(티켓당) 1만마일 또는
                            USD100의 환급 수수료가 부과됩니다.</span
                          >
                        </li>
                        <li>
                          <span class="num">2)</span>
                          <span>
                            예약 부도 후 마일리지 항공권의 환급 또는 예약변경(재발행) 시에 국내선은
                            예약부도 위약금만 부과되며, 국제선은 환급 및 예약변경(재발행)수수료와
                            별도로 예약부도 위약금이 부과됩니다.</span
                          >
                        </li>
                        <li>
                          <span class="num">3)</span>
                          <span>
                            당일 환불 접수하는 마일리지 항공권 및 구매 후 24시간 이내 환불 접수된
                            국제선 마일리지 항공권(마일리지 좌석승급 제외)은 환급 수수료를 부과하지
                            않습니다.</span
                          >
                        </li>
                        <li>
                          <span class="num">4)</span>
                          <span>
                            국제선의 경우 출발전 단순 날짜/구간/시즌 변경시 재발행 수수료가
                            부과되며, 첫구간 사용후 두번째 구간의 단순 날짜 변경(동일구간,
                            동일시즌)은 수수료 없이 변경 가능합니다.</span
                          >
                        </li>
                        <li>
                          <span class="num">5)</span>
                          <span>
                            마일리지 항공권의 전체 또는 일부에 대해 환불하는 경우, 사용하신
                            마일리지를 제외하고 환급됩니다. <br />
                            (한국 경유 이원구간 여정 중 첫 구간 사용 후 잔여구간 환급 시, 이원구간
                            공제기준 미적용)</span
                          >
                        </li>
                        <li>
                          <span class="num">6)</span>
                          <span>
                            국제선 예약변경(재발행) 시, 변경 시점의 환율과 유류할증료가 적용되어
                            차액이 발생할 수 있습니다.</span
                          >
                        </li>
                      </ul>
                      <ul class="col_brown mar_to10">
                        <li>* 홈페이지에서는 전체 환급만 가능합니다.</li>
                        <li>
                          * 기타 부분 환급은 아시아나항공 지점에 방문하셔서 요청 시 환급 가능합니다.
                        </li>
                        <li>
                          * 유류 할증료 변경으로 인한 기존 발급한 항공권 환불 후 새 항공권으로
                          발급하시는 경우 환급 수수료를 부과합니다.
                        </li>
                        <li>
                          * 온라인에서 환급 시 수수료는 마일리지로만 부과되며 온라인에서 국제선
                          예약변경(재발행)수수료는 USD 30로만 부과됩니다. 처리 후 수수료 변경은
                          불가합니다.
                        </li>
                        <li>
                          * 마일리지 항공권(좌석 승급 및 기타마일리지 공제프로그램&nbsp;포함)을
                          취소하여 환급되는&nbsp;마일리지의 유효기간은 발급 시 사용된 마일리지의
                          유효기간과 동일하게 반영됩니다. 환불 시 유효기간이 경과한
                          마일리지는&nbsp;소멸되어 환급되지 않으며, 유효기간이 남아있는 마일리지만
                          환급됩니다.
                        </li>
                      </ul>
                      <h4>마일리지 항공권 여정변경</h4>
                      <ul class="list_type2">
                        <li>
                          역구간으로의 변경은 불가합니다.<br />
                          예) 인천-나리타-인천 왕복항공권 : 인천-나리타 탑승 후 잔여구간
                          인천-나리타로 사용 불가 <br />
                          예) 인천-나리타 편도항공권 : 나리타-인천으로 역사용 불가(나리타-인천
                          항공권으로 재발행 또는 항공권 환불 후 새로운 항공권으로 발급)
                        </li>
                        <li>
                          동일 대노선 內 구간에 한하여 변경 가능하며, 다른 대노선 內 구간으로 변경
                          시 환급 후 재공제해야 합니다.<br />
                          (대노선은 일본, 중국/동북아, 동남아, 서남아, 미주, 유럽, 대양주로
                          구분되며, 환급 시 환급수수료 부과 및 유효기간이 경과한 마일리지는 소멸되어
                          환급되지 않으며, 유효기간이 남아있는 마일리지만 환급됩니다.)
                        </li>
                      </ul>
                      <div class="flex_area align_center mar_to40">
                        <div>
                          <img
                            style="height: 30px"
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/common/icon_error.png')"
                          />
                        </div>
                        <p class="fsz_22 pad_left10">
                          위 안내 사항을 포함한 모든 마일리지 항공권 및 좌석승급 규정은
                          아시아나항공의 기준이 적용됩니다.
                        </p>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-2'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-2'] === 1 }"
                    >
                      <h4 class="mar_to20">좌석승급 취소 및 환불 규정</h4>
                      <ul class="list_type2">
                        <li>
                          <b>유효기간 및 기본 조건</b> : 마일리지로 좌석승급 완료한 항공권의
                          유효기간은 구입하신 항공권의 규정과 유효기간을 따릅니다.
                        </li>
                        <li>
                          <b class="col_red">통합 이후 환불 규정 안내</b> : 통합일 이후 대한항공을
                          통해 환불을 진행하시는 경우에도, 당사(기존 아시아나항공)에서 발권하신
                          항공권의 환불 수수료 규정이 그대로 유지되어 동일하게 적용됩니다.
                        </li>
                      </ul>
                      <table class="table_list">
                        <caption>
                          <strong>마일리지 환급 및 환급수수료 표</strong>
                          <p>구분,국내선,국제선로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col width="150px" />
                          <col width="150px" />
                          <col width="200px" />
                          <col width="200px" />
                        </colgroup>
                        <thead>
                          <tr>
                            <th
                              scope="row"
                              colspan="2"
                            >
                              구분
                            </th>
                            <th scope="row">국내선</th>
                            <th scope="row">국제선</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              colspan="2"
                              class="bg_gray"
                            >
                              환급수수료
                            </td>
                            <td colspan="2">
                              면제<sup
                                style="font-size: 0.75em; vertical-align: 0.3em; margin-left: 2px"
                                >주1)</sup
                              >
                            </td>
                          </tr>
                          <tr>
                            <td
                              rowspan="2"
                              class="bg_gray"
                            >
                              예약부도 위약금
                            </td>
                            <td class="bg_gray bor_left">No-Show penalty</td>
                            <td rowspan="2">
                              면제<sup
                                style="font-size: 0.75em; vertical-align: 0.3em; margin-left: 2px"
                                >주2)</sup
                              >
                            </td>
                            <td>USD300 또는 30,000마일</td>
                          </tr>
                          <tr>
                            <td class="bg_gray bor_left">Gate No-Show penalty</td>
                            <td>USD500 또는 50,000마일</td>
                          </tr>
                        </tbody>
                      </table>
                      <ul class="list_type10 mar_to20">
                        <li>
                          <span class="num"><sup>주 1)</sup></span>
                          <span>
                            마일리지 좌석승급 항공권 환불시 환불수수료는 유상항공권 규정에 따릅니다.
                            <br />
                            단, 좌석 승급만 환급 시 <br />
                            국제선 : 출발일 기준 90일 이내 - USD30 또는 3,000마일, 발급일로부터
                            12개월 이후 - USD100 또는 1만 마일 환불 수수료 부과됩니다. <br />
                            국내선 : 500마일 또는 5,000원 환불 수수료 부과됩니다.</span
                          >
                        </li>
                        <li>
                          <span class="num"><sup>주 2)</sup></span>
                          <span> 국내선 예약부도 위약금은 유상항공권 규정에 따릅니다.</span>
                        </li>
                      </ul>
                      <ul class="list_type2 mar_to20">
                        <li class="no_bullet">
                          <span class="num">*</span>
                          <span
                            >No-show penalty : 항공기 출발시간 이전까지 확약된 항공편의 취소를
                            통보하지 않은 고객</span
                          >
                        </li>
                        <li class="no_bullet">
                          <span class="num">*</span>
                          <span>Gate No-show penalty : 출국장 입장 후 자발적 미탑승 고객</span>
                        </li>
                        <li class="no_bullet">
                          <span class="num">*</span>
                          <span
                            >마일리지 좌석승급 후 환급은 홈페이지에서 불가하므로 아시아나항공 지점을
                            방문하셔서 요청하여 주시기 바랍니다.</span
                          >
                        </li>
                        <li class="no_bullet">
                          <span class="num">*</span>
                          <span
                            >마일리지 항공권의 전체 또는 일부에 대해 환불하는 경우, 사용하신
                            마일리지를 제외하고 환급됩니다. <br />
                            (한국 경유 이원구간 여정 중 첫 구간 사용 후 잔여구간 환급 시, 이원구간
                            공제기준 미적용)</span
                          >
                        </li>
                        <li class="no_bullet">
                          <span class="num">*</span>
                          <span
                            >마일리지 항공권(좌석 승급 및 기타마일리지 공제프로그램 포함)을 취소하여
                            환급되는 마일리지의 유효기간은 발급 시 사용된 마일리지의 유효기간과
                            동일하게 반영됩니다. 환불 시 유효기간이 경과한 마일리지는 소멸되어
                            환급되지 않으며, 유효기간이 남아있는 마일리지만 환급됩니다.</span
                          >
                        </li>
                      </ul>
                      <h4>마일리지 좌석승급 여정변경</h4>
                      <ul class="list_type2">
                        <li>
                          구입하신 항공권의 규정과 유효기간에 따라 여정 변경이 가능한지 먼저
                          확인합니다.
                        </li>
                        <li>
                          구입하신 항공권의 여정 변경 후 동일한 마일리지 공제기준(동일 구간/ 시즌/
                          클래스) 내에 여정 변경 시 수수료 없이 가능합니다.
                        </li>
                        <li>
                          동일 대노선 內 구간에 한하여 변경 가능하며, 다른 대노선 內 구간으로 변경
                          시 환급 후 재공제해야 합니다.<br />
                          (대노선은 일본, 중국/동북아, 동남아, 서남아, 미주, 유럽, 대양주로
                          구분되며, 환급 시 환급수수료 부과 및 유효기간이 경과한 마일리지는 소멸되어
                          환급되지 않으며, 유효기간이 남아있는 마일리지만 환급됩니다.)
                        </li>
                      </ul>
                      <div class="flex_area align_center mar_to40">
                        <div>
                          <img
                            style="height: 30px"
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/common/icon_error.png')"
                          />
                        </div>
                        <p class="fsz_22 pad_left10">
                          위 안내 사항을 포함한 모든 마일리지 항공권 및 좌석승급 규정은
                          아시아나항공의 기준이 적용됩니다.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">유의사항</h4>
                <div class="tab_area pc_type02">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        data-tabid="tab_01"
                        class="width_50"
                        :class="{ on: selected['tab-3'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-3'] === 0"
                          :title="selected['tab-3'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-3'] = 0"
                          >마일리지 항공권 유의사항</a
                        >
                      </li>
                      <li
                        data-tabid="tab_02"
                        class="width_50"
                        :class="{ on: selected['tab-3'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-3'] === 1"
                          :title="selected['tab-3'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-3'] = 1"
                          >좌석승급 유의사항</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['tab-3'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-3'] === 0 }"
                    >
                      <h4 class="mar_to20">제한사항</h4>
                      <ul class="list_type2">
                        <li>
                          마일리지 항공권 소지 승객의 경우 차액을 내시더라도 차상급 좌석배정
                          서비스가 제공되지 않습니다.
                        </li>
                        <li>
                          마일리지 항공권은 별도로 명시되어 있지 않는 한 기타 증서, 쿠폰, 할인,
                          프로모션 등과 함께 사용될 수 없습니다.
                        </li>
                        <li>
                          회원의 사망 시 해당 회원의 마일리지 및 제반 혜택은 타인(가족포함)에게
                          양도되지 않습니다.
                        </li>
                        <li>
                          당일 탑승 후 적립된 마일리지는 당일 마일리지 항공권(마일리지 좌석승급
                          포함)으로 사용이 불가합니다.
                        </li>
                        <li>
                          국제선 탑승 시 좌석 예약 및 발권은 탑승 전에 완료되어야 하며 탑승당일
                          공항대기 및 공항발권은 불가합니다.
                        </li>
                        <li>
                          지정된 예약 클래스 이외의 좌석으로 예약하시면 항공권 발급(좌석승급 포함)
                          및 탑승이 불가합니다.
                        </li>
                      </ul>
                      <h4>기타</h4>
                      <ul class="list_type2">
                        <li>
                          마일리지 항공권으로 여행하시는 경우에도 지연, 운항 취소, 탑승 거절 시의
                          보상대상에 포함됩니다.
                        </li>
                        <li>
                          마일리지 항공권은 현금으로 환불되지 않으며 판매 및 교환 등을 절대 하실 수
                          없습니다.
                        </li>
                        <li>
                          마일리지 항공권은 항공권에 명시된 고객이 사용하셔야 하며 명의 변경은
                          불가합니다.
                        </li>
                      </ul>
                    </div>
                    <div
                      v-show="selected['tab-3'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-3'] === 1 }"
                    >
                      <h4 class="mar_to20">제한사항</h4>
                      <ul class="list_type2">
                        <li>
                          적립하신 마일리지를 사용하여 소지하신 항공권의 차상급 좌석으로 승급
                          받으실수 있습니다.
                        </li>
                        <li>
                          다음의 예약 클래스(운임)을 적용하여 발권된 항공권에 한하여 마일리지 좌석
                          승급이 가능합니다.
                          <table class="table_list mar_to10">
                            <caption>
                              <strong></strong>
                              <p>노선,예약 클래스로 구성된 표입니다.</p>
                            </caption>
                            <colgroup>
                              <col style="width: 250px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  scope="col"
                                  class="taC"
                                >
                                  노선
                                </th>
                                <th
                                  scope="col"
                                  class="taC"
                                >
                                  예약 클래스
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>국내선</td>
                                <td>Y</td>
                              </tr>
                              <tr>
                                <td>국제선</td>
                                <td>Y/B/M</td>
                              </tr>
                            </tbody>
                          </table>
                          <ul class="list_type8 mar_b10">
                            <li>
                              마일리지 좌석 승급의 경우 해당 항공권의 규정에 따라 적용되며, 좌석
                              승급 가능 클래스는 해당 예약 클래스에 해당하는 운임의 변동에 따라
                              수시로 변동될 수 있습니다.
                            </li>
                          </ul>
                        </li>
                        <li>
                          아래의 조건으로 판매된 항공권은 좌석승급이 불가능합니다.
                          <ol>
                            <li>50% 초과하여 할인율이 표기된 항공권</li>
                            <li>마일리지 항공권, 무료 항공권, 단체 또는 IT 운임 항공권</li>
                            <li>
                              아시아나항공에서 판매된 항공권 중 좌석승급 불가 조건으로 판매된 항공권
                            </li>
                            <li>
                              대한항공에서 판매한 항공권 (아시아나항공에서 판매한 결합 여정은 승급
                              가능)
                            </li>
                          </ol>
                        </li>
                      </ul>
                      <h4>기타</h4>
                      <ul class="list_type2">
                        <li>
                          마일리지 좌석승급한 경우 공항서비스(체크인카운터, 라운지, 무료수하물
                          허용량)는 승급된 좌석 클래스에 준하여 제공됩니다. 단, 탑승 마일리지의 경우
                          구입하신 항공권상의 예약 클래스 기준으로 적립됩니다.
                        </li>
                        <li>
                          마일리지 좌석승급의 유효기간은 구입하신 항공권의 유효기간과 동일합니다.
                        </li>
                        <li>
                          마일리지 좌석승급은 대한항공에서 운항하는 정기편에만 이용하실 수 있습니다.
                        </li>
                        <li>
                          마일리지 항공권이나 마일리지 좌석승급을 위한 예약석은 일반 항공권 예약석과
                          구분되어 운영되며, 탑승일이 성수기인 경우 평수기보다 마일리지가 50% 추가
                          공제됩니다.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
        <div
          v-if="activeTab === 3"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
        <div
          v-if="activeTab === 4"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'servletMillTicket'"
      id="servletMillTicket"
      class="layer_wrap"
      data-url="/club/cms-one-btn/layer"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="마일리지항공권 성수기 기간"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 600px; top: 436.5px"
      >
        <div class="pop_cont">
          <div class="tab_wrap3 mar_b20">
            <h4>마일리지항공권 성수기 기간</h4>
            <ul class="tab_head t2">
              <li :class="{ on: selected['controls-0'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 0"
                  :title="selected['controls-0'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 0"
                  ><span
                    name="servletMillTicket0"
                    data-replace="true"
                    >2026년</span
                  ></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 1"
                  :title="selected['controls-0'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 1"
                  ><span
                    name="servletMillTicket1"
                    data-replace="true"
                    >2027년</span
                  ></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['controls-0'] === 0"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 0 }"
              >
                <div
                  class="inner"
                  name="servletMillTicket2"
                >
                  <h4 class="hidden">2026년</h4>
                  <table class="table_list">
                    <caption>
                      <strong>2026년 성수기기간 표</strong>
                      <p>
                        구분,기간,국제선 (미주지역 출발 시),국제선(미주지역 이외 출발 시),국내선로
                        구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 35%" />
                      <col style="width: auto" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          class="NamoSE_border_show"
                        >
                          구분
                        </th>
                        <th
                          scope="col"
                          class="NamoSE_border_show"
                        >
                          기간
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국제선 <br />
                          (미주지역 출발 시)
                        </th>
                        <td class="taL">
                          2026.2.20~2026.2.21<br />
                          2026.5.14 ~ 2026.5.31<br />
                          2026.6.1~2026.6.27<br />
                          2026.7.31~2026.8.1<br />
                          2026.8.7~2026.8.8<br />
                          2026.9.26~2026.9.27<br />
                          2026.10.3~2026.10.4<br />
                          2026.12.10~2026.12.26
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국제선 <br />
                          (미주지역 이외 출발 시)
                        </th>
                        <td class="taL">
                          2026.1.1 ~ 2026.1.4<br />
                          2026.2.13 ~ 2026.2.22<br />
                          2026.2.27 ~ 2026.3.2<br />
                          2026.5.1 ~ 2026.5.5<br />
                          2026.7.24 ~ 2026.7.31<br />
                          2026.8.1~2026.8.16<br />
                          2026.9.23 ~ 2026.9.27<br />
                          2026.10.2 ~ 2026.10.5<br />
                          2026.10.8 ~ 2026.10.11<br />
                          2026.12.25 ~ 2026.12.27
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국내선
                        </th>
                        <td class="taL">
                          2026.1.1<br />
                          2026.2.14 ~ 2026.2.19 <br />
                          2026.2.23 ~ 2026.3.2<br />
                          2026.4.30 ~ 2026.5.6<br />
                          2026.5.25 ~ 2026.5.26<br />
                          2026.7.26 ~ 2026.8.22<br />
                          2026.9.23 ~ 2026.9.28<br />
                          2026.10.5 ~ 2026.10.6<br />
                          2026.10.8<br />
                          2026.10.12<br />
                          2026.12.24 ~ 2026.12.25<br />
                          2026.12.31
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                v-show="selected['controls-0'] === 1"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 1 }"
              >
                <div
                  class="inner"
                  name="servletMillTicket3"
                >
                  <h4 class="hidden">2027년</h4>
                  <table class="table_list">
                    <caption>
                      <strong>2027년 성수기기간 표</strong>
                      <p>
                        구분,기간,국제선 (미주지역 출발 시),국제선(미주지역 이외 출발 시),국내선로
                        구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 35%" />
                      <col style="width: auto" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          class="NamoSE_border_show"
                        >
                          구분
                        </th>
                        <th
                          scope="col"
                          class="NamoSE_border_show"
                        >
                          기간
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국제선 <br />
                          (미주지역 출발 시)
                        </th>
                        <td class="taL">
                          2027.2.12 ~ 2027.2.13<br />
                          2027.5.7 ~ 2027.5.8<br />
                          2027.5.13 ~ 2027.6.26<br />
                          2027.7.30~ 2027.7.31<br />
                          2027.8.6 ~ 2027.8.7<br />
                          2027.9.17 ~ 2027.9.18<br />
                          2027.12.9 ~ 2027.12.25
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국제선 <br />
                          (미주지역 이외 출발 시)
                        </th>
                        <td class="taL">
                          2027.1.2 ~ 2027.1.11<br />
                          2027.2.5 ~ 2027.2.9<br />
                          2027.4.30 ~ 2027.5.5<br />
                          2027.5.13 ~ 2027.5.16<br />
                          2027.7.24 ~ 2027.8.18<br />
                          2027.9.10 ~ 2027.9.19<br />
                          2027.10.1 ~ 2027.10.4<br />
                          2027.10.8 ~ 2027.10.11
                        </td>
                      </tr>
                      <tr>
                        <th
                          scope="row"
                          class="NamoSE_border_show"
                        >
                          국내선
                        </th>
                        <td class="taL">
                          2027.1.1<br />
                          2027.1.4<br />
                          2027.2.6 ~ 2027.2.10<br />
                          2027.2.25 ~ 2027.3.1<br />
                          2027.5.5<br />
                          2027.5.13 ~ 2027.5.17<br />
                          2027.7.25 ~ 2027.8.19<br />
                          2027.9.11 ~ 2027.9.18<br />
                          2027.9.20<br />
                          2027.10.2 ~ 2027.10.5<br />
                          2027.10.9 ~ 2027.10.12<br />
                          2027.12.25 ~ 2027.12.28
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <ul class="list_type3">
            <li>
              각 구간의 탑승일을 기준으로 성/평수기가 결정되며, 성수기에는 평수기 대비 50% 추가
              공제됩니다.
            </li>
            <li>
              한국을 경유하는 이원구간의 경우 편도별 첫 여정의 탑승일을 기준으로 성/평수기가
              결정되며 탑승클래스가 다를 경우 최상위 클래스 기준으로 공제 됩니다.
            </li>
            <li>
              플래티늄 및 다이아몬드플러스 회원 본인 이용 시 본인의 계좌에서 발급하거나, 해당
              우수회원 계좌에서 양도 발급하는 경우 성수기 추가 공제가 면제됩니다.
              <ul class="mar_to10">
                <li>
                  플래티늄 및 다이아몬드플러스 회원이 타 등급회원으로부터 양도 발급하는 경우 추가
                  공제
                </li>
                <li>
                  타 등급 회원이 플래티늄 및 다이아몬드플러스 회원 마일리지를 합산 발급하는 경우
                  추가 공제
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
  </AppOriginalGuide>
</template>
