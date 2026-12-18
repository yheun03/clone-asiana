<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(2, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({
  'controls-0': 0,
  'controls-1': 0,
  'tab-0': 0,
  'tab-1': 0,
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
    <h3>아시아나항공</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col03">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/mileage-tickets"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>마일리지 항공권</span></NuxtLink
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
              to="/guide/mileage-tickets?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>마일리지 좌석승급</span></NuxtLink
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
              to="/guide/mileage-tickets?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>부가서비스</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">마일리지 항공권</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul
                id="mileTab1"
                style="right: initial; left: 10px"
              >
                <li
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
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >마일리지 사용 기준표</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >유효기간 및 환급안내</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >예약 및 발권 시 유의사항</a
                  >
                </li>
                <li
                  data-tabid="mileagenow"
                  class=""
                  :class="{ on: selected['tab-0'] === 4 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 4"
                    :title="selected['tab-0'] === 4 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 4"
                    >마일리지 나우</a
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
                  <ml
                    lang=""
                    mlcd="PCCM201802220000728418_06"
                    desc="2017년 1월 1일 부 카타르항공과는 인천-"
                  >
                    <li>적립하신 마일리지를 사용하여 마일리지 항공권을 이용하실 수 있습니다.</li>
                    <li>
                      마일리지 항공권은 항공편의 출발 시점의 여유 좌석에 이용하는 것을 원칙으로 하나
                      회원님께서 여행일정을 좀 더 쉽게 확정하실 수 있도록 사전에 배정하고 있습니다.
                    </li>
                    <li>
                      마일리지 좌석은 일반 항공권과 구분하여 배정되며 배정되는 좌석수는 과거
                      탑승자료를 분석하여 계절별, 요일별, 항공편 별로 다르게 결정될 수 있습니다.
                    </li>
                  </ml>
                </ul>
                <div class="gray_box info_box mar_to50">
                  <div class="left">
                    <p class="txt2">아시아나 마일리지로 간편한 항공권 예약이 가능합니다!</p>
                  </div>
                  <div class="right">
                    <button
                      class="btn_M red"
                      data-cms-url="CM201806180000734590"
                      type="button"
                      @click.prevent="go('CM201806180000734590')"
                    >
                      마일리지 항공권 예약
                    </button>
                  </div>
                </div>
                <div class="title_wrap_type3">
                  <h4 class="fl">마일리지 항공권 이용안내</h4>
                </div>
                <ul class="list_type2">
                  <li>마일리지 항공권 예약이 가능한 클래스는 아래와 같습니다.</li>
                </ul>
                <div class="mileage_info_wrap">
                  <div class="mileage_cont">
                    <p>비즈니스 스마티움, 비즈니스</p>
                    <div class="color_box business">
                      <p>I</p>
                      <span>class</span>
                    </div>
                  </div>
                  <div class="mileage_cont">
                    <p>이코노미</p>
                    <div class="color_box economy">
                      <p>X</p>
                      <span>class</span>
                    </div>
                  </div>
                </div>
                <ul class="list_type2">
                  <li>
                    마일리지 항공권이나 차상급 마일리지 좌석승급을 위한 예약석은 일반 항공권
                    예약석과 구분되어 운영되며,
                    <b>탑승일이 성수기인 경우 평수기보다 마일리지가 50% 추가 공제됩니다.</b>
                  </li>
                  <li>
                    홈페이지에서 예약 시 마일리지 항공권에 맞는 클래스로 예약하셔야 하며 예약센터를
                    통하여 예약하시는 경우에는 반드시 마일리지 항공권 예약임을 말씀해 주셔야 합니다.
                    그렇지 않을 시 예약이 취소되거나 탑승이 거절될 수 있습니다.
                  </li>
                  <li>
                    마일리지 항공권 발급 및 좌석배정 시 예약번호가 필요하니 예약이 완료되면
                    예약번호(PNR)를 받아두시기 바랍니다.
                  </li>
                  <li>
                    마일리지 좌석승급을 원하시는 경우 승급할 클래스로 예약을 하셔야 합니다. 이미
                    이코노미 클래스 항공권을 구매하고 이코노미 클래스로 예약하셨다면 예약센터로
                    마일리지 좌석승급 예약을 요청하시기 바랍니다.
                  </li>
                  <li>
                    마일리지를 이용한 마일리지 항공권 구매는 아시아나항공을 통해서만 가능하며
                    여행사에서는 제공되지 않습니다.
                  </li>
                </ul>
                <div class="title_wrap_type3">
                  <h4 class="fl">마일리지 항공권 신청 절차</h4>
                </div>
                <div class="icon_row type01">
                  <ul>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">01</span
                        ><span class="icoset_m asianaclub ico_appl_05"></span>
                      </div>
                      <div class="txt_wrap">
                        <p class="fsz_23 mar_to20">여행날짜와 여행목적지 결정</p>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">02</span
                        ><span class="icoset_m asianaclub ico_appl_06"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>공제마일리지와 나의 마일리지 확인</dt>
                          <dd>
                            아시아나항공 홈페이지 또는 아시아나클럽 서비스센터
                            <a
                              id="btn_faxLayer"
                              class="link"
                              href="#"
                              @click.prevent="popup = 'faxLayer'"
                              >[아시아나클럽 서비스 센터]</a
                            >
                            <button
                              class="btn_XS white mar_le10"
                              data-cms-url="CM201802220000728468"
                              type="button"
                              @click.prevent="go('CM201802220000728468')"
                            >
                              마일리지조회
                            </button>
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">03</span
                        ><span class="icoset_m asianaclub ico_appl_07"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>마일리지 항공권 예약하기</dt>
                          <dd>
                            마일리지 항공권 예약은 아시아나항공 예약센터와 온라인(홈페이지, 모바일웹
                            또는 앱)을 통해서만 가능
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">04</span
                        ><span class="icoset_m asianaclub ico_appl_08"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>마일리지 항공권 발급</dt>
                          <dd>예약 시 안내 받은 항공권 구매시한까지 발급</dd>
                        </dl>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">마일리지 사용 기준표</h4>
                <div class="title_wrap_type3">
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
                    <strong>마일리지 사용 기준표</strong>
                    <p>
                      구간,노선,이코노미,비즈니스,비즈니스 스마티움1),한국 출도착 구간,한국 경유하는
                      이원구간로 구성된 표입니다.
                    </p>
                  </caption>
                  <colgroup>
                    <col style="width: 170px" />
                    <col style="width: auto" />
                    <col style="width: 170px" />
                    <col style="width: 170px" />
                    <col style="width: 170px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구간</th>
                      <th scope="col">노선</th>
                      <th scope="col">이코노미</th>
                      <th scope="col">비즈니스</th>
                      <th scope="col">비즈니스 스마티움<sup>1)</sup></th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th
                        scope="row"
                        rowspan="5"
                        class="bg_gray taL"
                      >
                        한국 출도착 구간
                      </th>
                      <td class="taL">국내선</td>
                      <td class="taR">10,000</td>
                      <td class="taR">12,000</td>
                      <td class="taR">-</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        한국 <span class="icon_loop"> <span class="hidden">왕복</span> </span>일본,
                        중국/동북아
                      </td>
                      <td class="taR">30,000</td>
                      <td class="taR">45,000</td>
                      <td class="taR">50,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        한국 <span class="icon_loop"> <span class="hidden">왕복</span> </span>동남아
                      </td>
                      <td class="taR">40,000</td>
                      <td class="taR">60,000</td>
                      <td class="taR">70,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        한국 <span class="icon_loop"> <span class="hidden">왕복</span> </span>서남아
                      </td>
                      <td class="taR">50,000</td>
                      <td class="taR">75,000</td>
                      <td class="taR">90,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        한국 <span class="icon_loop"> <span class="hidden">왕복</span> </span>미주,
                        유럽, 중동, 대양주
                      </td>
                      <td class="taR">70,000</td>
                      <td class="taR">105,000</td>
                      <td class="taR">125,000</td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        rowspan="11"
                        class="bg_gray taL"
                      >
                        한국 경유하는 이원구간
                      </th>
                      <td class="taL">
                        일본
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>중국/동북아
                      </td>
                      <td class="taR">45,000</td>
                      <td class="taR">60,000</td>
                      <td class="taR">70,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        일본, 중국/동북아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>동남아
                      </td>
                      <td class="taR">55,000</td>
                      <td class="taR">70,000</td>
                      <td class="taR">85,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        일본, 중국/동북아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>서남아
                      </td>
                      <td class="taR">60,000</td>
                      <td class="taR">80,000</td>
                      <td class="taR">100,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        일본, 중국/동북아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>미주,
                        대양주
                      </td>
                      <td class="taR">75,000</td>
                      <td class="taR">110,000</td>
                      <td class="taR">135,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        일본, 중국/동북아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>유럽
                      </td>
                      <td class="taR">75,000</td>
                      <td class="taR">110,000</td>
                      <td class="taR">135,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        동남아 <span class="icon_loop"> <span class="hidden">왕복</span> </span>유럽
                      </td>
                      <td class="taR">85,000</td>
                      <td class="taR">125,000</td>
                      <td class="taR">155,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        동남아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>서남아
                      </td>
                      <td class="taR">70,000</td>
                      <td class="taR">105,000</td>
                      <td class="taR">130,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        동남아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>미주,
                        대양주
                      </td>
                      <td class="taR">85,000</td>
                      <td class="taR">125,000</td>
                      <td class="taR">155,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        서남아
                        <span class="icon_loop"> <span class="hidden">왕복</span> </span>미주,
                        대양주
                      </td>
                      <td class="taR">95,000</td>
                      <td class="taR">140,000</td>
                      <td class="taR">175,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        대양주 <span class="icon_loop"> <span class="hidden">왕복</span> </span>미주
                      </td>
                      <td class="taR">105,000</td>
                      <td class="taR">160,000</td>
                      <td class="taR">200,000</td>
                    </tr>
                    <tr>
                      <td class="taL bor_left">
                        대양주 <span class="icon_loop"> <span class="hidden">왕복</span> </span>유럽
                      </td>
                      <td class="taR">105,000</td>
                      <td class="taR">160,000</td>
                      <td class="taR">200,000</td>
                    </tr>
                  </tbody>
                </table>
                <ul class="fsz_16 mar_to20">
                  <li>
                    1) 비즈니스 스마티움 공제기준은 한국 ↔ 미주, 대양주, 유럽 구간에 적용되며, 해당
                    구간이 포함된 여정의 경우 비즈니스 클래스 공제기준에서 이용 구간별 편도 기준 1만
                    마일 추가 공제됩니다.
                  </li>
                  <li>
                    * 한국을 경유하는 미주
                    <span class="icon_loop"> <span class="hidden">왕복</span> </span>사이판 구간은
                    마일리지 항공권 및 좌석승급 이용이 불가능합니다.
                  </li>
                  <li>
                    * 한국 경유하는 이원구간, 2020년 9월1일부 탑승일 기준으로 24시간이내 환승만
                    허용되며, 경유지에서 24시간 초과하는 도중체류는 이원구간 공제 적용이 불가합니다.
                  </li>
                </ul>
                <div class="title_type1">
                  <h5 class="col_brown2">공제표상의 지역구분</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>공제표상의 지역구분 표</strong>
                    <p>지역구분,취항도시로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: 250px" />
                    <col style="width: auto" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">지역구분</th>
                      <th scope="col">취항도시</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>국내</td>
                      <td class="taL">국내 전 노선</td>
                    </tr>
                    <tr>
                      <td>일본</td>
                      <td class="taL">
                        구마모토, 나고야, 도쿄, 미야자키, 삿포로, 센다이, 오사카, 오키나와,
                        후쿠오카, 고베
                      </td>
                    </tr>
                    <tr>
                      <td>중국/동북아</td>
                      <td class="taL">
                        가오슝, 광저우, 구이린, 난징, 다롄, 베이징, 상하이, 선양, 선전, 시안, 옌지,
                        옌청, 옌타이, 울란바타르, 웨이하이, 창사, 창춘, 청두, 충칭, 칭다오,
                        타이베이, 텐진, 하얼빈, 항저우, 홍콩
                      </td>
                    </tr>
                    <tr>
                      <td>동남아</td>
                      <td class="taL">
                        괌, 다낭, 마닐라, 방콕, 사이판, 세부, 싱가포르, 자카르타, 클라크필드,
                        팔라우, 푸꾸옥, 푸껫, 프놈펜, 하노이, 호찌민, 치앙마이
                      </td>
                    </tr>
                    <tr>
                      <td>서남아</td>
                      <td class="taL">델리, 알마티, 타슈켄트</td>
                    </tr>
                    <tr>
                      <td>미주</td>
                      <td class="taL">뉴욕, 로스앤젤레스, 샌프란시스코, 시애틀, 호놀룰루</td>
                    </tr>
                    <tr>
                      <td>유럽</td>
                      <td class="taL">
                        런던, 로마, 밀라노, 바르셀로나, 베네치아, 부다페스트, 이스탄불, 파리,
                        프라하, 프랑크푸르트
                      </td>
                    </tr>
                    <tr>
                      <td>대양주</td>
                      <td class="taL">시드니, 멜버른</td>
                    </tr>
                    <tr>
                      <td>중동</td>
                      <td class="taL">카이로</td>
                    </tr>
                  </tbody>
                </table>
                <h4>유소아 마일리지 공제</h4>
                <ul class="list_type2">
                  <li>
                    국제선의 경우 만 2세 미만 유아는 성인의 10%를 공제합니다. (유아 좌석 미점유)
                  </li>
                  <li>
                    만 2세 이상의 소아의 경우 (국내선 : 만 2~12세, 국제선 : 만 2~11세) 성인의 75%를
                    공제 합니다.
                  </li>
                  <li>
                    국내선 및 국제선을 혼자 여행하는 어린이는 성인과 동일한 마일리지를 공제합니다.
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">유효기간 및 환급안내</h4>
                <ul class="list_type2 mar_to50">
                  <li>
                    마일리지 항공권의 유효기간은 발권일로부터 1년간 유효하며 연장되지 않습니다.
                  </li>
                </ul>
                <h4>환불 및 예약 변경</h4>
                <ul class="list_type2">
                  <li>
                    마일리지 항공권은 현금으로 환불이 되지 않으며 판매 및 교환 등을 절대 하실 수
                    없습니다. 마일리지 항공권은 항공권에 명시된 고객이 사용하셔야 하며 명의
                    변경은<br />
                    불가합니다.
                  </li>
                </ul>
                <table class="table_list">
                  <caption>
                    <strong>환불 및 예약 변경 표</strong>
                    <p>구분,환급수수료,예약변경(재발행)수수료,예약부도 위약금로 구성된 표입니다.</p>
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
                      <td class="bg_gray new_le_line"><span>부분사용 항공권</span></td>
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
                      <td class="bg_gray new_le_line"><span>C (비즈니스석)</span></td>
                      <td><span>USD300 또는 30,000마일</span></td>
                    </tr>
                    <tr>
                      <td class="bg_gray new_le_line"><span>Gate No-Show penalty</span></td>
                      <td><span>1,500마일 또는 15,000원</span></td>
                      <td colspan="2"><span>USD500 또는 50,000마일</span></td>
                    </tr>
                  </tbody>
                </table>
                <ul class="mar_to10">
                  <li>
                    * No-show penalty : 항공기 출발시간 이전까지 확약된 항공편의 취소를 통보하지
                    않은 고객
                  </li>
                  <li>* Gate No-show penalty : 출국장 입장 후 자발적 미탑승 고객</li>
                </ul>
                <ul class="list_type10 mar_to20">
                  <li>
                    <span class="num">1)</span>
                    <span>
                      마일리지 항공권 발권(차상급 마일리지 좌석승급 포함) 후 사용하지 않고 12개월
                      이내 환급 시 1인당(티켓당) 부과되는 금액이며 발권일로부터 12개월 이후 환급
                      시에는 국내/국제 동일하게 승객 1인당(티켓당) 1만마일 또는 USD100의 환급
                      수수료가 부과됩니다.</span
                    >
                  </li>
                  <li>
                    <span class="num">2)</span>
                    <span>
                      예약 부도 후 마일리지 항공권의 환급 또는 예약변경(재발행) 시에 국내선은
                      예약부도 위약금만 부과되며, 국제선은 환급 및 예약변경(재발행)수수료와 별도로
                      예약부도 위약금이 부과됩니다.</span
                    >
                  </li>
                  <li>
                    <span class="num">3)</span>
                    <span>
                      당일 환불 접수하는 마일리지 항공권 및 구매 후 24시간 이내 환불 접수된 국제선
                      마일리지 항공권(마일리지 좌석승급 제외)은 환급 수수료를 부과하지
                      않습니다.</span
                    >
                  </li>
                  <li>
                    <span class="num">4)</span>
                    <span>
                      국제선의 경우 출발전 단순 날짜/구간/시즌 변경시 재발행 수수료가 부과되며,
                      첫구간 사용후 두번째 구간의 단순 날짜 변경(동일구간, 동일시즌)은 수수료 없이
                      변경 가능합니다.</span
                    >
                  </li>
                  <li>
                    <span class="num">5)</span>
                    <span>
                      마일리지 항공권의 전체 또는 일부에 대해 환불하는 경우, 사용하신 마일리지를
                      제외하고 환급됩니다. <br />
                      (한국 경유 이원구간 여정 중 첫 구간 사용 후 잔여구간 환급 시, 이원구간
                      공제기준 미적용)</span
                    >
                  </li>
                  <li>
                    <span class="num">6)</span>
                    <span>
                      국제선 예약변경(재발행) 시, 변경 시점의 환율과 유류할증료가 적용되어 차액이
                      발생할 수 있습니다.</span
                    >
                  </li>
                </ul>
                <ul class="col_brown mar_to10">
                  <li>* 홈페이지에서는 전체 환급만 가능합니다.</li>
                  <li>
                    * 기타 부분 환급은 아시아나항공 지점에 방문하셔서 요청 시 환급 가능합니다.
                  </li>
                  <li>
                    * 유류 할증료 변경으로 인한 기존 발급한 항공권 환불 후 새 항공권으로 발급하시는
                    경우 환급 수수료를 부과합니다.
                  </li>
                  <li>
                    * 온라인에서 환급 시 수수료는 마일리지로만 부과되며 온라인에서 국제선
                    예약변경(재발행)수수료는 USD 30로만 부과됩니다. 처리 후 수수료 변경은
                    불가합니다.
                  </li>
                  <li>
                    * 마일리지 항공권(좌석 승급 및 기타마일리지 공제프로그램&nbsp;포함)을 취소하여
                    환급되는&nbsp;마일리지의 유효기간은 발급 시 사용된 마일리지의 유효기간과
                    동일하게 반영됩니다. 환불 시 유효기간이 경과한 마일리지는&nbsp;소멸되어 환급되지
                    않으며, 유효기간이 남아있는 마일리지만 환급됩니다.
                  </li>
                </ul>
                <h4>마일리지 항공권 여정변경</h4>
                <ul class="list_type2">
                  <li>
                    역구간으로의 변경은 불가합니다.<br />
                    예) 인천-나리타-인천 왕복항공권 : 인천-나리타 탑승 후 잔여구간 인천-나리타로
                    사용 불가 <br />
                    예) 인천-나리타 편도항공권 : 나리타-인천으로 역사용 불가(나리타-인천 항공권으로
                    재발행 또는 항공권 환불 후 새로운 항공권으로 발급)
                  </li>
                  <li>
                    동일 대노선 內 구간에 한하여 변경 가능하며, 다른 대노선 內 구간으로 변경 시 환급
                    후 재공제해야 합니다.<br />
                    (대노선은 일본, 중국/동북아, 동남아, 서남아, 미주, 유럽, 대양주로 구분되며, 환급
                    시 환급수수료 부과 및 유효기간이 경과한 마일리지는 소멸되어 환급되지 않으며,
                    유효기간이 남아있는 마일리지만 환급됩니다.)
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">예약 및 발권 시 유의사항</h4>
                <h4>마일리지 항공권 발급</h4>
                <ul class="list_type2">
                  <li>마일리지 항공권 발급은 아시아나항공 홈페이지/모바일에서 가능합니다.</li>
                  <li>
                    예약 시 마일리지 항공권 발권 시한(Ticket Time Limit)일까지 아시아나항공 홈페이지
                    및 모바일에서 발급받으실 수 있습니다.
                  </li>
                  <li>마일리지 항공권 발권 시한까지 발권하지 않으시면 예약이 취소됩니다.</li>
                  <li>
                    마일리지 항공권이나 차상급 마일리지 좌석승급을 위한 예약석은 일반 항공권
                    예약석과 구분되어 운영되며, 탑승일이 성수기인 경우 평수기보다 마일리지가 50%
                    추가 <br />
                    공제됩니다.
                  </li>
                  <li>
                    온라인 서비스 범위는 제한적일 수 있으며 홈페이지를 통해 상세 내용을 확인하시기
                    바랍니다.
                  </li>
                </ul>
                <h4>세금 및 수수료 부담</h4>
                <ul class="list_type2">
                  <li>
                    마일리지 항공권 발급 시 유류할증료와 국내∙해외 공항 시설 사용료, 관광진흥기금
                    등의 제세공과금, 할증료, 제반 수수료는 이용하시는 회원님께서 지불하셔야 합니다.
                  </li>
                  <li>
                    유류할증료와 해외공항 시설사용료는 발권일의 환율에 따라 변동될 수 있습니다.
                  </li>
                </ul>
                <h4>제한사항</h4>
                <ul class="list_type2">
                  <li>
                    마일리지 항공권 소지 승객의 경우 차액을 내시더라도 차상급 좌석배정 서비스가
                    제공되지 않습니다.
                  </li>
                  <li>
                    마일리지 항공권은 별도로 명시되어 있지 않는 한 기타 증서, 쿠폰, 할인, 프로모션
                    등과 함께 사용될 수 없습니다.
                  </li>
                  <li>
                    회원의 사망 시 해당 회원의 마일리지 및 제반 혜택은 타인(가족포함)에게 양도되지
                    않습니다.
                  </li>
                  <li>
                    당일 탑승 후 적립된 마일리지는 당일 마일리지 항공권(마일리지 좌석승급 포함)으로
                    사용이 불가합니다.
                  </li>
                  <li>
                    국제선 탑승 시 좌석 예약 및 발권은 탑승 전에 완료되어야 하며 탑승당일 공항대기
                    및 공항발권은 불가합니다.
                  </li>
                  <li>
                    지정된 예약 클래스 이외의 좌석으로 예약하시면 항공권 발급(좌석승급 포함) 및
                    탑승이 불가합니다.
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
                    마일리지 항공권은 항공권에 명시된 고객이 사용하셔야 하며 명의 변경은 불가합니다.
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-0'] === 4"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 4 }"
              >
                <h4 class="hidden">마일리지 나우</h4>
                <h4>마일리지 나우</h4>
                <p>
                  할인 혜택이 적용된 마일리지 항공권 노선을 확인하실 수 있습니다. 대상 노선과 기간은
                  정기적으로 업데이트 됩니다.
                </p>
                <h4>이용 방법</h4>
                <p>
                  아시아나항공 홈페이지 또는 모바일 앱에서 마일리지 항공권 조회 시
                  <span
                    class="customBackground fsz_13 fo_bol"
                    style="--custom-color: #f3ae08; padding: 4px 10px !important"
                    >할인</span
                  >
                  표시와 함께 할인된 금액을 확인해 주세요. 대상 노선 구매 시 할인이 자동 적용됩니다.
                </p>
                <h4>구매 기간</h4>
                <p>2026년 10월 28일 ~ 2026년 12월 16일</p>
                <h4>대상 노선 및 출발 기간 안내</h4>
                <div class="tab_area pc_type02">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        data-tabid="tab_01"
                        class="width_14"
                        :class="{ on: selected['tab-1'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 0"
                          :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 0"
                          >일본</a
                        >
                      </li>
                      <li
                        data-tabid="tab_02"
                        class="width_14"
                        :class="{ on: selected['tab-1'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 1"
                          :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 1"
                          >중국/동북아</a
                        >
                      </li>
                      <li
                        data-tabid="tab_03"
                        class="width_14"
                        :class="{ on: selected['tab-1'] === 2 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 2"
                          :title="selected['tab-1'] === 2 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 2"
                          >동남아시아</a
                        >
                      </li>
                      <li
                        data-tabid="tab_06"
                        class="width_14"
                        :class="{ on: selected['tab-1'] === 3 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 3"
                          :title="selected['tab-1'] === 3 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 3"
                          >유럽</a
                        >
                      </li>
                      <li
                        data-tabid="tab_07"
                        class="width_14"
                        :class="{ on: selected['tab-1'] === 4 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-1'] === 4"
                          :title="selected['tab-1'] === 4 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-1'] = 4"
                          >대양주</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container pad_top50">
                    <div
                      v-show="selected['tab-1'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 0 }"
                    >
                      <div class="flex_area">
                        <div class="flex_shrink pad_right50">
                          <img
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/sub/mileageNow01.jpg')"
                          />
                        </div>
                        <div class="width_100">
                          <div>
                            <h5>공제 마일 <span class="fsz_16">(평수기 왕복 기준)</span></h5>
                            <table class="table_list tb_type2">
                              <caption>
                                공제 마일 (평수기 왕복 기준)
                                <p>이코노미,비즈니스로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    이코노미
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>30,000 마일</s> → <span class="col_red">25,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    비즈니스
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>45,000 마일</s> → <span class="col_red">40,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div class="mar_to50">
                            <h5>노선 및 출발 기간</h5>
                            <p
                              class="fsz_16"
                              style="margin-top: 10px; color: rgb(0, 0, 0)"
                            >
                              좌석 등급 : 이코노미, 비즈니스 클래스
                            </p>
                            <table class="table_list">
                              <caption>
                                노선 및 출발 기간
                                <p>
                                  노선,출발기간,인천 ↔ 나고야,인천 ↔ 삿포로(치토세),인천 ↔ 고베,인천
                                  ↔ 오키나와로 구성된 표입니다.
                                </p>
                              </caption>
                              <colgroup>
                                <col />
                                <col style="width: 55%" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    노선
                                  </th>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    출발기간
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 나고야
                                  </th>
                                  <td rowspan="4">10/28 ~ 12/16</td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 삿포로(치토세)
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 고베
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 오키나와
                                  </th>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 1 }"
                    >
                      <div class="flex_area">
                        <div class="flex_shrink pad_right50">
                          <img
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/sub/mileageNow02.jpg')"
                          />
                        </div>
                        <div class="width_100">
                          <div>
                            <h5>공제 마일 <span class="fsz_16">(평수기 왕복 기준)</span></h5>
                            <table class="table_list tb_type2">
                              <caption>
                                공제 마일 (평수기 왕복 기준)
                                <p>이코노미,비즈니스로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    이코노미
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>30,000 마일</s> → <span class="col_red">25,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    비즈니스
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>45,000 마일</s> → <span class="col_red">40,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div class="mar_to50">
                            <h5>노선 및 출발 기간</h5>
                            <p
                              class="fsz_16"
                              style="margin-top: 10px; color: rgb(0, 0, 0)"
                            >
                              좌석 등급 : 이코노미, 비즈니스 클래스
                            </p>
                            <table class="table_list">
                              <caption>
                                노선 및 출발 기간
                                <p>
                                  노선,출발기간,인천 ↔ 베이징,김포 ↔ 베이징,인천 ↔ 톈진,인천 ↔
                                  항저우,인천 ↔ 난징,인천 ↔ 옌청,인천 ↔ 광저우,인천 ↔ 선전,인천 ↔
                                  창사,인천 ↔ 창춘,인천 ↔ 하얼빈,인천 ↔ 옌지,인천 ↔ 다롄,인천 ↔
                                  시안,인천 ↔ 청두,인천 ↔ 홍콩,인천 ↔ 타이베이,인천 ↔ 울란바타르로
                                  구성된 표입니다.
                                </p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    노선
                                  </th>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    출발기간
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 베이징
                                  </th>
                                  <td rowspan="18">10/28 ~ 12/16</td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    김포 ↔ 베이징
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 톈진
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 항저우
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 난징
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 옌청
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 광저우
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 선전
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 창사
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 창춘
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 하얼빈
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 옌지
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 다롄
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 시안
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 청두
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 홍콩
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 타이베이
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 울란바타르
                                  </th>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 2"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 2 }"
                    >
                      <div class="flex_area">
                        <div class="flex_shrink pad_right50">
                          <img
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/sub/mileageNow03.jpg')"
                          />
                        </div>
                        <div class="width_100">
                          <div>
                            <h5>공제 마일 <span class="fsz_16">(평수기 왕복 기준)</span></h5>
                            <table class="table_list tb_type2">
                              <caption>
                                공제 마일 (평수기 왕복 기준)
                                <p>이코노미,비즈니스로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    이코노미
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>40,000 마일</s> → <span class="col_red">33,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    비즈니스
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>60,000 마일</s> → <span class="col_red">53,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div class="mar_to50">
                            <h5>노선 및 출발 기간</h5>
                            <p
                              class="fsz_16"
                              style="margin-top: 10px; color: rgb(0, 0, 0)"
                            >
                              좌석 등급 : 이코노미, 비즈니스 클래스
                            </p>
                            <table class="table_list">
                              <caption>
                                노선 및 출발 기간
                                <p>
                                  노선,출발기간,인천 ↔ 방콕,인천 ↔ 호찌민,인천 ↔ 하노이,인천 ↔
                                  프놈펜(떼쪼),인천 ↔ 푸껫로 구성된 표입니다.
                                </p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    노선
                                  </th>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    출발기간
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 방콕
                                  </th>
                                  <td rowspan="5">10/28 ~ 12/16</td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 호찌민
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 하노이
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 프놈펜(떼쪼)
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 푸껫
                                  </th>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 3"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 3 }"
                    >
                      <div class="flex_area">
                        <div class="flex_shrink pad_right50">
                          <img
                            alt=""
                            :src="image('https://flyasiana.com/C/pc/image/sub/mileageNow05.jpg')"
                          />
                        </div>
                        <div class="width_100">
                          <div>
                            <h5>공제 마일 <span class="fsz_16">(평수기 왕복 기준)</span></h5>
                            <table class="table_list tb_type2">
                              <caption>
                                공제 마일 (평수기 왕복 기준)
                                <p>이코노미로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    이코노미
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>70,000 마일</s> → <span class="col_red">60,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div class="mar_to50">
                            <h5>노선 및 출발 기간</h5>
                            <p
                              class="fsz_16"
                              style="margin-top: 10px; color: rgb(0, 0, 0)"
                            >
                              좌석 등급 : 이코노미 클래스
                            </p>
                            <table class="table_list">
                              <caption>
                                노선 및 출발 기간
                                <p>
                                  노선,출발기간,인천 ↔ 런던(히드로),인천 ↔ 이스탄불,인천 ↔
                                  밀라노(말펜사),인천 ↔ 파리(샤를 드 골)로 구성된 표입니다.
                                </p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    노선
                                  </th>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    출발기간
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 런던(히드로)
                                  </th>
                                  <td rowspan="4">10/28 ~ 12/16</td>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 이스탄불
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 밀라노(말펜사)
                                  </th>
                                </tr>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 파리(샤를 드 골)
                                  </th>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 4"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 4 }"
                    >
                      <div class="flex_area">
                        <div class="flex_shrink pad_right50">
                          <img
                            alt=""
                            :src="
                              image(
                                'https://ozimg.flyasiana.com/editor/image/20260325/7b11282f-dc19-4a6b-8aed-e763a78d001c.jpeg',
                              )
                            "
                          />
                        </div>
                        <div class="width_100">
                          <div>
                            <h5>공제 마일 <span class="fsz_16">(평수기 왕복 기준)</span></h5>
                            <table class="table_list tb_type2">
                              <caption>
                                공제 마일 (평수기 왕복 기준)
                                <p>이코노미로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="fsz_16"
                                  >
                                    이코노미
                                  </th>
                                  <td class="fsz_16">
                                    <p>
                                      <s>70,000 마일</s> → <span class="col_red">60,000 마일</span>
                                    </p>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <div class="mar_to50">
                            <h5>노선 및 출발 기간</h5>
                            <p
                              class="fsz_16"
                              style="margin-top: 10px; color: rgb(0, 0, 0)"
                            >
                              좌석 등급 : 이코노미 클래스
                            </p>
                            <table class="table_list">
                              <caption>
                                노선 및 출발 기간
                                <p>노선,출발기간,인천 ↔ 시드니로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 45%" />
                                <col style="width: 55%" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    노선
                                  </th>
                                  <th
                                    scope="col"
                                    class="fsz_16"
                                  >
                                    출발기간
                                  </th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <th
                                    scope="row"
                                    class="bg_gray"
                                  >
                                    인천 ↔ 시드니
                                  </th>
                                  <td>10/28 ~ 12/16</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="btn_wrap_ceType1">
                  <button
                    class="btn_L red"
                    title="새창 열림"
                    type="button"
                    @click.prevent="go('/I/KR/KO/RedemptionRegistTravel.do')"
                  >
                    마일리지 항공권 예약하기
                  </button>
                </div>
                <div class="gray_box">
                  <h5>유의사항</h5>
                  <ul class="list_type2">
                    <li>수요가 집중되는 항공편은 예약이 조기 마감될 수 있습니다.</li>
                    <li>
                      할인 대상 노선과 구매, 출발 기간이 다양하게 운영되어, 구매 및 예약 변경 시점에
                      따라 할인 적용 여부가 달라질 수 있습니다.
                    </li>
                    <li>
                      업그레이드, 이원구간 및 스타얼라이언스 항공권은 할인 대상에서 제외됩니다.
                    </li>
                    <li>성수기 이용 시에는 추가 50% 공제된 마일리지에서 할인이 적용 됩니다.</li>
                    <li>
                      편도 및 왕복 항공권 모두 할인 혜택이 제공됩니다. 편도 구간 이용 시에는 왕복
                      할인 공제 마일리지의 50%가 적용됩니다.
                    </li>
                    <li>
                      유소아 마일리지 공제 및 할인 기준은 아래와 같습니다.
                      <ul>
                        <li>유아 (만 2세 미만) : 할인된 성인 운임의 10% 공제 (유아 좌석 미점유)</li>
                        <li>소아 (만 2세~11세) : 할인된 성인 운임의 75% 공제</li>
                      </ul>
                    </li>
                  </ul>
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
    <div
      v-if="popup === 'faxLayer'"
      id="faxLayer"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="FAX/우편접수 안내"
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
          <h4>FAX/우편접수 안내</h4>
          <div class="tab_wrap3">
            <ul class="tab_head t4">
              <li :class="{ on: selected['controls-1'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-1'] === 0"
                  :title="selected['controls-1'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-1'] = 0"
                  ><span>한국 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-1'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-1'] === 1"
                  :title="selected['controls-1'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-1'] = 1"
                  ><span>미주 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-1'] === 2 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-1'] === 2"
                  :title="selected['controls-1'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-1'] = 2"
                  ><span>일본 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-1'] === 3 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-1'] === 3"
                  :title="selected['controls-1'] === 3 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-1'] = 3"
                  ><span>중국 지역</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['controls-1'] === 0"
                class="tab_cont"
                :class="{ on: selected['controls-1'] === 0 }"
              >
                <div class="inner">
                  <p style="padding: 2% 0px">* 2026년 12월 16일(수) 18시 접수 완료 건까지</p>
                  <h4 class="hidden">한국 지역 (아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>한국 지역 (아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span class="txt_subj">업무시간</span>
                            <span
                              >평일 오전 9시 ~ 오후 6시, <br />
                              토 · 일요일 및 공휴일 휴무</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span
                              >한국 내 전용 : 1588-8180<br />
                              해외에서 이용 시 : 82-2-2669-8180</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">팩스번호</span>
                            <span
                              >한국에서 이용 시 : 02-2669-4275/4276<br />
                              해외에서 이용 시 : 82-2-2669-4275/4276</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">주소</span>
                            <span
                              >(07505) 서울시 강서구 오정로 443-83 <br />
                              아시아나타운 아시아나클럽 서비스센터</span
                            >
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['controls-1'] === 1"
                class="tab_cont"
                :class="{ on: selected['controls-1'] === 1 }"
              >
                <div class="inner">
                  <p style="padding: 2% 0px">
                    * 2026년 12월 15일(화) 18시 접수 완료 건까지 (미주 서부 시간 기준)
                  </p>
                  <h4 class="hidden">미주 지역 (아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>미주 지역 (아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span class="txt_subj">업무시간</span>
                            <span>
                              General Service : 08:00~17:00 (PST) <br />
                              Award Ticket Issuance : 14:30~18:00 (PST) <br />
                              * Closed Weekends &amp; Holidays</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span style="width: 330px">
                              1-800-227-4262 <br />
                              * Mail and fax services are currently unavailable in this region.
                              Please apply online or contact us by phone for assistance.</span
                            >
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['controls-1'] === 2"
                class="tab_cont"
                :class="{ on: selected['controls-1'] === 2 }"
              >
                <div class="inner">
                  <p style="padding: 2% 0px">* 2026년 12월 16일(수) 17시 접수 완료 건까지</p>
                  <h4 class="hidden">일본 지역 (아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>일본 지역 (아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span class="txt_subj">업무시간</span>
                            <span
                              >平日午前9時 ~ 午後5時30分 <br />
                              土 · 日曜日 · 祝休日は休業</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span
                              >03-3836-2692 81-3-3836-2692 <br />
                              (海外からかける場合)</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">팩스번호</span> <span>+81-3-5807-2603</span>
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">주소</span>
                            <span
                              >〒110-0005 東京都台東区上野1-10-12<br />
                              商工中金 第一生命ビル9階<br />
                              アシアナクラブサービスセンター</span
                            >
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['controls-1'] === 3"
                class="tab_cont"
                :class="{ on: selected['controls-1'] === 3 }"
              >
                <div class="inner">
                  <p style="padding: 2% 0px">
                    * 2026년 12월 16일(수) 17시 접수 완료 건까지 (중국 베이징 시간 기준)
                  </p>
                  <h4 class="hidden">중국 지역 (아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>중국 지역 (아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li>
                            <span class="txt_subj">업무시간</span>
                            <span>工作日 8:30 ~17:30 (周末及法定节假日休息)</span>
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span
                              >中国境内拨打时 : 400-650-8000<br />
                              中国境外拨打时 : 86-10-8451-0101</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">주소</span>
                            <span
                              >中国北京市朝阳区东三环北路霞光里<br />
                              18号佳程广场 A座12层 邮编 : 100027<br />
                              (中国地区不受理邮递接收)</span
                            >
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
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
  </AppOriginalGuide>
</template>
