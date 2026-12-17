<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'tab-0': 0, 'tab-1': 0, 'tab-2': 0 })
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
    <h3>프런트 존</h3>
    <button
      title="새창 열림"
      style="margin-bottom: 30px"
      type="button"
      @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202609170002530636')"
    >
      <img
        alt="12/17 이후 출발편 운영 변경 안내"
        :src="
          image(
            'https://ozimg.flyasiana.com/editor/image/20260921/dfe7e78e-e393-42e4-9fc5-77d55bca5f3a.jpeg',
          )
        "
      />
    </button>
    <h4 class="mar_to0">프런트 존</h4>
    <ul class="list_type2">
      <li>
        프런트 존은 이코노미 클래스 앞쪽 구역에 위치하여, 비행기 도착 후 다른 승객보다 우선적으로
        내리시기 유리합니다.
      </li>
      <li>
        해당 좌석은 항공편의 체크인이 시작되면 (<b>출발 48시간 전</b>) 잔여 좌석에 한해 무료로 배정
        가능합니다. 다만, 이 경우 좌석 수가 제한적일 수 있으니 사전에 좌석 점유를 원하시는 경우
        구매·예약하여 주시기 바랍니다.
      </li>
      <li>
        <b>국제선 프런트 존은 출발 48시간 전까지 홈페이지에서 사전 구매하시면 최대 5% 할인된 가격</b
        >으로 구매하실 수 있습니다.
      </li>
    </ul>
    <div class="btn_wrap_ceType1">
      <button
        class="btn_L red"
        type="button"
        @click.prevent="go('/I/KR/KO/RetrieveReservationList.do')"
      >
        좌석 선택 / 사전 구매하기
      </button>
    </div>
    <div class="mar_to30">
      <img
        alt=""
        :src="
          image(
            'https://ozimg.flyasiana.com/editor/image/20190918/63123fc3-f6c4-403a-8e0b-1429e5c921d5.jpeg',
          )
        "
      />
    </div>
    <div class="tab_area pc_type01 big_tab_area">
      <div class="tab_indicator">
        <ul class="col02">
          <li
            data-tabid="tab_01"
            class=""
            :class="{ on: selected['tab-0'] === 0 }"
          >
            <a
              href="#"
              :aria-selected="selected['tab-0'] === 0"
              :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 0"
              >2026년 12월 16일 이전 출발하는 <br />
              항공편 구매 안내</a
            >
          </li>
          <li
            data-tabid="tab_02"
            class=""
            :class="{ on: selected['tab-0'] === 1 }"
          >
            <a
              href="#"
              :aria-selected="selected['tab-0'] === 1"
              :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 1"
              >2026년 12월 17일부터 출발하는 <br />
              항공편 구매 안내</a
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
          <div class="tab_area pc_type01">
            <div
              class="tab_indicator"
              style="width: 100%"
            >
              <h4 style="margin-top: 0px">
                국제선 구매 가격(편도 기준, 2026년 12월 16일 출발편까지)
              </h4>
              <ul class="col02">
                <li
                  data-tabid="tab_01"
                  class=""
                  :class="{ on: selected['tab-1'] === 0 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-1'] === 0"
                    :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 0"
                    >온라인 사전 구매 가격 (5% 할인)</a
                  >
                </li>
                <li
                  data-tabid="tab_02"
                  class=""
                  :class="{ on: selected['tab-1'] === 1 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-1'] === 1"
                    :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 1"
                    >기본가격</a
                  >
                </li>
              </ul>
            </div>
            <div
              class="tab_container"
              style="width: 100%"
            >
              <div
                v-show="selected['tab-1'] === 0"
                style="width: 100%"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 0 }"
              >
                <table class="table_list">
                  <caption>
                    <strong>온라인 사전 구매 가격 (5% 할인)</strong>
                    <p>구분,발권처,노선,한국,미국,인도네시아,이외 지역로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: auto" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구분</th>
                      <th
                        colspan="4"
                        scope="col"
                      >
                        발권처
                      </th>
                    </tr>
                    <tr>
                      <th scope="col">노선</th>
                      <th scope="col">한국</th>
                      <th scope="col">미국</th>
                      <th scope="col">인도네시아</th>
                      <th scope="col">이외 지역</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="bg_gray">한국-일본,중국,동북아</td>
                      <td>19,000원</td>
                      <td>USD 19</td>
                      <td>-</td>
                      <td rowspan="4">
                        KRW를 구매 당일<br />
                        환율 적용하여<br />
                        현지 통화로 징수
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-동남아</td>
                      <td>38,000원</td>
                      <td>USD 38</td>
                      <td>IDR 470,000</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-서남아</td>
                      <td>47,000원</td>
                      <td>USD 47</td>
                      <td>-</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-미주,유럽,대양주</td>
                      <td>66,000원</td>
                      <td>USD 66</td>
                      <td>-</td>
                    </tr>
                  </tbody>
                </table>
                <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
              </div>
              <div
                v-show="selected['tab-1'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 1 }"
              >
                <table class="table_list">
                  <caption>
                    <strong>기본가격</strong>
                    <p>구분,발권처,노선,한국,미국,인도네시아,이외 지역로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: auto" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구분</th>
                      <th
                        colspan="4"
                        scope="col"
                      >
                        발권처
                      </th>
                    </tr>
                    <tr>
                      <th scope="col">노선</th>
                      <th scope="col">한국</th>
                      <th scope="col">미국</th>
                      <th scope="col">인도네시아</th>
                      <th scope="col">이외 지역</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="bg_gray">한국-일본,중국,동북아</td>
                      <td>20,000원</td>
                      <td>USD 20</td>
                      <td>-</td>
                      <td rowspan="4">
                        KRW를 구매 당일<br />
                        환율 적용하여<br />
                        현지 통화로 징수
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-동남아</td>
                      <td>40,000원</td>
                      <td>USD 40</td>
                      <td>IDR 500,000</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-서남아</td>
                      <td>50,000원</td>
                      <td>USD 50</td>
                      <td>
                        <p><br /></p>
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">한국-미주,유럽,대양주</td>
                      <td>70,000원</td>
                      <td>USD 70</td>
                      <td>-</td>
                    </tr>
                  </tbody>
                </table>
                <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
              </div>
              <h4 style="margin-top: 50px">
                국내선 구매 가격(편도 기준, 2026년 12월 16일 출발편까지)
              </h4>
              <table class="table_list">
                <caption>
                  <strong>국내선 구매 가격 (편도 기준)</strong>
                  <p>구분,한국,미국,기타 지역로 구성된 표입니다.</p>
                </caption>
                <colgroup>
                  <col
                    style="width: 25%"
                    span="4"
                  />
                </colgroup>
                <thead>
                  <tr>
                    <th>구분</th>
                    <th>한국</th>
                    <th>미국</th>
                    <th>기타 지역</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>국내선 프런트존 A</td>
                    <td>10,000원</td>
                    <td>10USD</td>
                    <td rowspan="2">
                      KRW를 구매 당일<br />
                      환율 적용하여<br />
                      현지 통화로 징수
                    </td>
                  </tr>
                  <tr>
                    <td>국내선 프런트존 B</td>
                    <td>7,000원</td>
                    <td>7USD</td>
                  </tr>
                </tbody>
              </table>
              <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
              <p
                class="col_blue"
                style="margin-top: 25px; font-size: 23px; font-weight: bold"
              >
                아시아나클럽 다이아몬드 이상 등급 회원의 혜택
              </p>
              <ul class="list_type2 mar_to10">
                <li>
                  아시아나클럽 다이아몬드, 다이아몬드플러스, 플래티늄 회원 본인은
                  <span
                    class="col_blue"
                    style="font-weight: bold"
                    >좌석 가능 시</span
                  >
                  무료로 프런트 존 좌석을 예약할 수 있습니다.
                </li>
              </ul>
              <p
                class="col_blue"
                style="margin-top: 25px; font-size: 23px; font-weight: bold"
              >
                상위 운임 고객의 혜택
              </p>
              <ul class="list_type2 mar_to10">
                <li>
                  국제선의 경우 상위 클래스 (Y, B, M) 항공권 구매 승객 본인은
                  <span
                    class="col_blue"
                    style="font-weight: bold"
                    >좌석 가능 시</span
                  >
                  무료로 프런트 존 좌석을 예약할 수 있습니다.<br />
                  (단, 국내선은 해당 혜택이 적용되지 않습니다.)
                </li>
              </ul>
              <h4>구매 시간 및 구매처</h4>
              <table class="table_list">
                <caption>
                  <strong>구매 시간 및 구매처 표</strong>
                  <p>구분,구매시간,구매처로 구성된 표입니다.</p>
                </caption>
                <colgroup>
                  <col style="width: 34%" />
                  <col style="width: 33%" />
                  <col style="width: 33%" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">구분</th>
                    <th scope="col">구매시간</th>
                    <th scope="col">구매처</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>국제선</td>
                    <td>항공기 출발 360일전 ~ 출발 48시간 전</td>
                    <td>아시아나항공 예약센터, 시내 지점 및 홈페이지, 모바일앱, 여행사</td>
                  </tr>
                  <tr>
                    <td>국내선</td>
                    <td>항공기 출발 30일전 ~ <b>출발 24시간 전</b></td>
                    <td>아시아나항공 예약센터 (한국지역), 홈페이지, 모바일앱</td>
                  </tr>
                </tbody>
              </table>
              <ul class="list_type2">
                <li>
                  프런트 존 좌석은 항공편의 체크인이 시작되면 (<b
                    >국제선: 출발 48시간 전/국내선: 출발 24시간 전</b
                  >) 잔여 좌석에 한해 무료로 배정 가능합니다. <br />
                  다만, 이 경우 좌석 수가 제한적일 수 있으니 사전에 좌석 점유를 원하시는 경우
                  구매·예약하여 주시기 바랍니다.
                </li>
                <li>
                  국제선 단체 그룹 예약(예약 클래스 G)의 경우 예약센터, 시내 지점, 여행사에서
                  사전구매가 가능합니다. (홈페이지, 모바일 앱 구매 불가)
                </li>
                <li>
                  다른 항공사에서 발권한 항공권 소지자는 사전 구매 불가능합니다. (단, 대한항공
                  항공권 소지 승객은 양사 예약센터 및 아시아나항공 홈페이지를 통해 사전 구매 가능)
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <div class="tab_area pc_type01">
            <div class="tab_indicator">
              <h4 style="margin-top: 0px">국제선 구매 가격(편도 기준)</h4>
              <ul class="col02">
                <li
                  data-tabid="tab_01"
                  class=""
                  :class="{ on: selected['tab-2'] === 0 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-2'] === 0"
                    :title="selected['tab-2'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-2'] = 0"
                    >온라인 사전 구매 가격 (5% 할인)</a
                  >
                </li>
                <li
                  data-tabid="tab_02"
                  class=""
                  :class="{ on: selected['tab-2'] === 1 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-2'] === 1"
                    :title="selected['tab-2'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-2'] = 1"
                    >기본가격</a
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
                <table class="table_list">
                  <caption>
                    <strong>온라인 사전 구매 가격 (5% 할인)</strong>
                    <p>구분,발권처,노선,한국,미국,인도네시아,이외 지역로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: auto" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구분</th>
                      <th
                        colspan="4"
                        scope="col"
                      >
                        발권처
                      </th>
                    </tr>
                    <tr>
                      <th scope="col">노선</th>
                      <th scope="col">한국</th>
                      <th scope="col">미국</th>
                      <th scope="col">인도네시아</th>
                      <th scope="col">이외 지역</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="bg_gray">
                        단거리 <br />
                        (한국-일본,중국,동북아)
                      </td>
                      <td>19,000원</td>
                      <td>USD 19</td>
                      <td>-</td>
                      <td rowspan="4">
                        KRW를 구매 당일<br />
                        환율 적용하여<br />
                        현지 통화로 징수
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">
                        중거리 <br />
                        (한국-동남아/서남아)
                      </td>
                      <td>28,000원</td>
                      <td>USD 28</td>
                      <td>IDR 399,000</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">
                        장거리 <br />
                        (한국-미국,유럽,대양주)
                      </td>
                      <td>66,000원</td>
                      <td>USD 66</td>
                      <td>-</td>
                    </tr>
                  </tbody>
                </table>
                <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
              </div>
              <div
                v-show="selected['tab-2'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-2'] === 1 }"
              >
                <table class="table_list">
                  <caption>
                    <strong>기본가격</strong>
                    <p>구분,발권처,노선,한국,미국,인도네시아,이외 지역로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: auto" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                    <col style="width: 200px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구분</th>
                      <th
                        colspan="4"
                        scope="col"
                      >
                        발권처
                      </th>
                    </tr>
                    <tr>
                      <th scope="col">노선</th>
                      <th scope="col">한국</th>
                      <th scope="col">미국</th>
                      <th scope="col">인도네시아</th>
                      <th scope="col">이외 지역</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="bg_gray">
                        단거리 <br />
                        (한국-일본,중국,동북아)
                      </td>
                      <td>20,000원</td>
                      <td>USD 20</td>
                      <td>-</td>
                      <td rowspan="4">
                        KRW를 구매 당일<br />
                        환율 적용하여<br />
                        현지 통화로 징수
                      </td>
                    </tr>
                    <tr>
                      <td class="bg_gray">
                        중거리 <br />
                        (한국-동남아/서남아)
                      </td>
                      <td>30,000원</td>
                      <td>USD 30</td>
                      <td>IDR 420,000</td>
                    </tr>
                    <tr>
                      <td class="bg_gray">
                        장거리 <br />
                        (한국-미국,유럽,대양주)
                      </td>
                      <td>70,000원</td>
                      <td>USD 70</td>
                      <td>-</td>
                    </tr>
                  </tbody>
                </table>
                <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
              </div>
              <h4 style="margin-top: 50px">국내선 구매 가격</h4>
              <table class="table_list">
                <caption>
                  <strong>국내선 구매 가격</strong>
                  <p>구분,가격로 구성된 표입니다.</p>
                </caption>
                <colgroup>
                  <col
                    style="width: 50%"
                    span="2"
                  />
                </colgroup>
                <thead>
                  <tr>
                    <th>구분</th>
                    <th>가격</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>국내선</td>
                    <td>무료</td>
                  </tr>
                </tbody>
              </table>
              <p
                class="col_blue"
                style="margin-top: 25px; font-size: 23px; font-weight: bold"
              >
                아시아나클럽 다이아몬드 이상 등급 회원의 혜택
              </p>
              <ul class="list_type2 mar_to10">
                <li>
                  국제선의 경우 아시아나클럽 다이아몬드, 다이아몬드플러스, 플래티늄 회원 본인은
                  <span
                    class="col_blue"
                    style="font-weight: bold"
                    >좌석 가능 시</span
                  >
                  무료로 프런트 존 좌석을 예약할 수 있습니다.
                </li>
              </ul>
              <p
                class="col_blue"
                style="margin-top: 25px; font-size: 23px; font-weight: bold"
              >
                상위 운임 고객의 혜택
              </p>
              <ul class="list_type2 mar_to10">
                <li>
                  국제선의 경우 상위 클래스 (Y, B, M) 항공권 구매 승객 본인은
                  <span
                    class="col_blue"
                    style="font-weight: bold"
                    >좌석 가능 시</span
                  >
                  무료로 프런트 존 좌석을 예약할 수 있습니다.
                </li>
              </ul>
              <p
                class="col_blue"
                style="margin-top: 25px; font-size: 23px; font-weight: bold"
              >
                구매 혜택
              </p>
              <ul class="list_type2 mar_to10">
                <li>위탁 수하물 우선 수취 및 우선 탑승 (Zone 1) 이 가능합니다.</li>
              </ul>
              <h4>구매 시간 및 구매처</h4>
              <table class="table_list">
                <caption>
                  <strong>구매 시간 및 구매처 표</strong>
                  <p>구분,구매시간,구매처로 구성된 표입니다.</p>
                </caption>
                <colgroup>
                  <col style="width: 34%" />
                  <col style="width: 33%" />
                  <col style="width: 33%" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col">구분</th>
                    <th scope="col">구매시간</th>
                    <th scope="col">구매처</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>국제선</td>
                    <td>항공기 출발 360일전 ~ 출발 48시간 전</td>
                    <td>아시아나항공 예약센터, 시내 지점 및 홈페이지, 모바일앱, 여행사</td>
                  </tr>
                </tbody>
              </table>
              <ul class="list_type2">
                <li>
                  프런트 존 좌석은 항공편의 체크인이 시작되면 (<b>출발 48시간 전</b>) 잔여 좌석에
                  한해 무료로 배정 가능합니다. <br />
                  다만, 이 경우 좌석 수가 제한적일 수 있으니 사전에 좌석 점유를 원하시는 경우
                  구매·예약하여 주시기 바랍니다.
                </li>
                <li>
                  국제선 단체 그룹 예약(예약 클래스 G)의 경우 예약센터, 시내 지점, 여행사에서
                  사전구매가 가능합니다. (홈페이지, 모바일 앱 구매 불가)
                </li>
                <li>
                  다른 항공사에서 발권한 항공권 소지자는 사전 구매 불가능합니다. (단, 대한항공
                  항공권 소지 승객은 양사 예약센터 및 아시아나항공 홈페이지를 통해 사전 구매 가능)
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <h4>기종별 프런트 존 좌석 배치도 안내</h4>
    <div class="preferseat_info_wrap">
      <ul>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/sub/img_airplain_A380-800.png')"
            />
          </div>
          <p class="title">A380-800</p>
          <button
            title="새 창 열림"
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201802220000728377"
            type="button"
            @click.prevent="go('CM201802220000728377')"
          >
            배치도
          </button>
        </li>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/sub/img_airplain_a350.png')"
            />
          </div>
          <p class="title">A350-900</p>
          <button
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201802220000728378"
            title="새 창 열림"
            type="button"
            @click.prevent="go('CM201802220000728378')"
          >
            배치도
          </button>
        </li>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/sub/img_airplain_B777.png')"
            />
          </div>
          <p class="title">B777-200ER</p>
          <button
            title="새 창 열림"
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201802220000728380"
            type="button"
            @click.prevent="go('CM201802220000728380')"
          >
            배치도
          </button>
        </li>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/sub/img_airplain_A330-300.png')"
            />
          </div>
          <p class="title">A330-300</p>
          <button
            title="새 창 열림"
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201802220000728382"
            type="button"
            @click.prevent="go('CM201802220000728382')"
          >
            배치도
          </button>
        </li>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/sub/img_airplane_a321-neo.png')"
            />
          </div>
          <p class="title">A321-neo</p>
          <button
            title="새 창 열림"
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201906120001140983"
            type="button"
            @click.prevent="go('CM201906120001140983')"
          >
            배치도
          </button>
        </li>
        <li>
          <div class="airplain_img_wrap">
            <img
              alt=""
              :src="
                image('https://flyasiana.com/C/pc/image/sub/img_airplain_A321-100_A321-200.png')
              "
            />
          </div>
          <p class="title">A321-200</p>
          <button
            title="새 창 열림"
            class="btn_XS white"
            data-cms-target="_blank"
            data-cms-url="CM201802220000728383"
            type="button"
            @click.prevent="go('CM201802220000728383')"
          >
            배치도
          </button>
        </li>
      </ul>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          공동 운항편 이용 고객, Cabin Baggage (CBBG) 이용 고객, Extra Seat(EXST) 이용 고객은 프런트
          존 좌석 이용이 제한됩니다.
        </li>
        <li>반려동물 동반 고객(항공기 기내로 반입하는 경우)은 맨 앞 28열 배정 불가합니다.</li>
        <li>
          구매한 옆 좌석에 유아를 동반한 고객이 착석할 수 있으며 좌석 앞 여유 공간이 있는 경우 다른
          승객의 이동 통로로 이용될 수 있습니다.
        </li>
        <li>
          프런트 존 좌석들은 일반 좌석과 간격이 동일합니다.<br />
          단, 국내선 맨 앞 28열 좌석은 일반 좌석 대비 다리 공간이 여유롭습니다.
        </li>
        <li>
          여정변경, 항공권 재발행, 수속국가 변동 등으로 인한 결제 화폐의 불일치시 유료좌석 구입이
          제한될 수 있습니다.
        </li>
      </ul>
    </div>
    <div class="gray_box mar_to0">
      <h5>환불 규정</h5>
      <ul class="list_type2">
        <li>
          구매한 프런트 존 좌석은 항공기 출발 48시간 전까지(<span style="font-weight: bold"
            >국내선: 출발 24시간 전까지</span
          >) 각 구매처에서 환불 가능합니다.
        </li>
        <li>
          출발 48시간 이내 (<span style="font-weight: bold">국내선: 출발 24시간 이내</span>)에는
          변경 및 환불이 불가능합니다.<br />
          단, 항공기 결항 및 지연 등 항공사 사정에 의해 좌석 지원이 불가한 경우 환불 가능합니다.
        </li>
        <li>
          출발 48시간 전까지의 경우라도, 항공권 취소 또는 일정 변경 시 추가요금 좌석은 자동 환불되지
          않습니다. 환불을 원하실 경우, 출발 전 48시간 전까지 항공권과 별도로 추가요금 좌석 구매처로
          직접 환불 요청을 해주십시오.
        </li>
        <li>
          미주 출,도착 항공편의 경우 결항, 6시간 이상 지연 등 중대 변경 발생시 예외 사항 없이 환불이
          가능합니다.(美 DOT 소비자 규정 준수)
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
