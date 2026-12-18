<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(2, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'tab-1': 0,
  'tab-2': 0,
  'tab-3': 0,
  'tab-4': 0,
  'tab-5': 0,
  'tab-6': 0,
  'tab-7': 0,
  'tab-8': 1,
  'tab-9': 1,
  'tab-10': 1,
  'tab-11': 0,
  'faq-12': 0,
  'faq-13': 0,
  'faq-14': 0,
  'faq-15': 0,
  'faq-16': 0,
  'faq-17': 0,
  'slide-18': 0,
  'booking-method': 0,
})
const playing = ref(false)
let slideTimer: ReturnType<typeof setInterval> | undefined
watch(playing, (value) => {
  clearInterval(slideTimer)
  if (value)
    slideTimer = setInterval(() => {
      selected.value['slide-18'] = ((selected.value['slide-18'] ?? 0) + 1) % 3
    }, 5000)
})
onBeforeUnmount(() => clearInterval(slideTimer))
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
    <h3>예약 안내</h3>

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
              :aria-selected="activeTab === 0"
              to="/guide/ticket-information"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>항공권 변경 및 환불</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/ticket-information?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>온라인 예약</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 2 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 2"
              to="/guide/ticket-information?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>전화 예약</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">항공권 안내</h4>
          <h4 class="mar_to0 mar_b20">전자 항공권 (e-Ticket)</h4>
          <div class="visual_banner middle_type bg_visual_eticket">
            <div class="banner_cont">
              <p>
                항공권 결제 시 전자항공권 여정안내서를 개인 이메일, 팩스 등으로 발급하여
                드립니다.<br />
                전자항공권 여정안내서는 출입국 신고 및 세관 통과 시 지참하셔야 하므로 전 여정에
                소지하여 주시기 바랍니다. 발급 받으신 전자항공권 여정안내서를 미리 인쇄하신 후, 탑승
                수속 시 제출하시면 빠르고 간편하게 탑승권(보딩패스)를 받으실 수 있습니다.
              </p>
              <button
                class="btn_M white"
                type="button"
                @click.prevent="popup = 'elecTicketpopup'"
              >
                전자항공권여정안내서 이용안내
              </button>
            </div>
          </div>
          <div class="title_wrap_type3">
            <h4 class="fl">항공권 변경 및 환불</h4>
          </div>
          <p>
            고객의 요청에 따라 항공권에 기재되어 있는 여정, 운송 항공사, 운임의 등급, 유효기간 등의
            변경을 하실 수 있습니다.
          </p>
          <p>
            판매운임과 구입처에 따라 정확한 차액 및 취소 규정이 다를 수 있으므로, 해당 구입처나
            항공사로 문의하여 주시기 바랍니다.
          </p>
          <div class="tab_area pc_type03 mar_to20 txt_line">
            <div class="tab_indicator">
              <ul>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 0"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 0"
                    >항공권 변경</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >항공권 환불/취소</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >환불금 수령 규정 안내</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >예약부도 위약금</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 4 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 4"
                    :title="selected['tab-0'] === 4 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 4"
                    >항공권 발권수수료</a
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
                <h4 class="hidden">항공권 변경</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt><span class="tit">국제선 항공권 변경</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          항공권의 변경은 구매 항공권의 운임 규정 및 구입처에 따라 적용 규정이 다를
                          수 있으므로 해당 구입처로 문의하여 주시기 바랍니다.
                        </li>
                        <li>
                          해외발 항공권의 경우 판매 지역과의 운임계산 내역 확인이 필요하므로 2~3일의
                          소요기간(시차 감안)이 필요합니다.
                        </li>
                        <li>
                          항공권의 변경이 가능한 경우에는 운임 규정에 따라 운임 차액 및 세금차액,
                          수수료가 발생될 수 있습니다. 정확한 안내를 위하여 해당 구입처로 문의하여
                          주시기 바랍니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">국내선 항공권 변경</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          국내선 항공운임은 탑승일자, 시간, 구간에 따라 상이하므로 새로운 여정과
                          이전 여정의 운임차액을 지불하실 수 있습니다. 또한 환불처리 후 새로운
                          항공권을 발행가능 합니다.
                        </li>
                        <li>
                          국내선 항공권의 유효기간은 최초 구매일로부터 1년이며, 추가 연장은
                          불가하므로 기간 내에 사용하셔야 합니다.
                        </li>
                        <li>
                          항공권의 종류에 따라 유효기간이 1년 미만인 경우 등 변경에 관련된
                          제한사항이 있을 수 있으므로 자세한 내용은 구입처 또는 영업소로 문의하여
                          주시기 바랍니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">결제수단 변경</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          카드→현금, 현금→카드, 카드 종류 변경 (개인→법인 카드, A→B카드), 할부 개월
                          수 변경 등 기 구입한 항공권의 지불 수단 변경은 불가합니다.
                        </li>
                        <li>
                          반드시 탑승 전에 기 구매한 항공권을 전체 환불 후 신규 구매하셔야 하며,
                          환불 시 운임 규정에 따라 환불 수수료가 부과됩니다. 항공권 신규 구매 시,
                          최초 결제 금액과 달라질 수 있습니다.
                        </li>
                        <li>탑승 완료 후 지불 수단 변경 또는 지불 카드 변경이 불가 합니다.</li>
                      </ul>
                    </dd>
                  </dl>
                </div>
                <div class="title_wrap_type3">
                  <h4 class="fl">좌석승급</h4>
                </div>
                <p class="mar_b20">
                  구입하신 항공권의 좌석등급에서 상위의 좌석등급으로 변경이 가능합니다.<br />
                  상위의 좌석등급으로 변경하실 때에는 마일리지 공제, 상위 좌석등급과 운임 차액
                  재계산을 통하여 좌석승급을 해드립니다.
                </p>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >마일리지 공제로 <br />
                        좌석승급 하기</span
                      >
                      <button
                        class="btn_XS white mar_to10"
                        data-cms-url="CM201802220000728466"
                        type="button"
                        @click.prevent="go('CM201802220000728466')"
                      >
                        나의 마일리지 확인
                      </button>
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          고객께서 보유하신 아시아나클럽 적립 마일리지를 공제하여 상위등급의
                          좌석으로 승급하여 드립니다.
                        </li>
                        <li>
                          단, 한번에 두 단계 차상급으로의 좌석승급은 가능하지 않습니다. 또한 아래의
                          경우에는 차상급 좌석 승급이 불가하오니 이용에 유의하시기 바랍니다.
                          <dl>
                            <dt>[좌석승급 불가 항공권]</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>항공권 fare basis란에 50% 초과하여 할인율이 표기된 항공권</li>
                                <li>차상급 좌석승급 불가 조건으로 판매된 특별 할인 항공권</li>
                                <li>마일리지 항공권</li>
                                <li>무료 항공권 또는 IT 운임 항공권</li>
                                <li>단체요금 항공권(예약 클래스 G)</li>
                                <li>
                                  스타얼라이언스 및 그 외의 항공사에서 판매된 항공권 (탑승 구간이
                                  U,Q,K,S,V,L,W,T,G 클래스)
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >운임 차액 지불로 <br />
                        좌석승급 하기</span
                      >
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          항공권상의 기재된 좌석등급에 해당하는 운임과 상위 좌석등급에 해당하는
                          운임과의 차액을 재계산한 후 그 차액과 재발행 수수료를 지불하시고
                          좌석승급을 할 수 있습니다. 단 변경 제한 조건이 있는 항공권의 경우는
                          제외됩니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">항공권 환불/취소</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt><span class="tit">항공권 환불/취소 안내</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          항공권 환불/취소는 구입처에 따라 규정이 다를 수 있으므로 구입하신 구입처로
                          문의하시기 바랍니다.
                        </li>
                        <li>국내선 환불 신청 기한은 항공권 유효기간 만료일 이내입니다.</li>
                        <li>
                          국제선 환불 신청 기한은 항공권 유효기간 만료일로부터 30일 이내입니다.
                        </li>
                        <li>
                          환불 신청 시, 항공권 명의인이 신청해야 하며 대리인이 신청할 경우에는 추가
                          서류가 발생 할 수 있으니 구입하신 발행처로 문의하시기 바랍니다.
                        </li>
                        <li>
                          한국발 국제선 전체미사용 항공권의 경우 환불 접수시점에 따라 환불 위약금이
                          차등 부과됩니다.
                        </li>
                        <li>
                          한국 외 출발 국제선 환불 위약금은 구매 항공권의 운임 규정을 확인해주시기
                          바랍니다.
                        </li>
                      </ul>
                      <button
                        class="btn_S mar_to15 white only_jp"
                        type="button"
                        @click.prevent="popup = 'refundpopup_jp'"
                      >
                        일본 출발 국제선 환불 및 재발행 수수료 안내
                      </button>
                      <button
                        class="btn_S mar_to15 white"
                        type="button"
                        @click.prevent="popup = 'refundpopup'"
                      >
                        한국 출발 국제선 환불 위약금 안내
                      </button>
                      <button
                        class="btn_S mar_to15 white"
                        type="button"
                        @click.prevent="popup = 'refundmoneypopup'"
                      >
                        국내선 환불 수수료 안내
                      </button>
                      <button
                        class="btn_S mar_to15 white"
                        type="button"
                        @click.prevent="popup = 'refundarrivalpopup'"
                      >
                        미주 출/도착편 비정상 운항시, 환불 절차 안내
                      </button>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">환불금 수령 규정 안내</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt><span class="tit">환불금 수령 규정 안내</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>현금 구매 항공권은 항공권 명의인의 계좌로 입금 받으실 수 있습니다.</li>
                        <li>
                          신용카드 구매 항공권은 현금으로 수령 할 수 없으며, 해당 카드사로 환불
                          정보가 이관되어 카드사 규정에 의해 지급됩니다.
                        </li>
                        <li>
                          신용카드로 구매한 항공권의 환불금은 고객의 결제일/카드사의 처리주기 등에
                          따라 수령시기가 각각 다르므로 정확한 환불금의 처리 절차는 환불금 승인 이후
                          영업일 기준 2~5일 경과 후, 해당 카드사로 문의하시기 바랍니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">예약부도 위약금</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >예약부도 위약금<br />
                        (No-show penalty)</span
                      >
                    </dt>
                    <dd>
                      <p class="mar_b20">
                        항공기 출발 시각 이전까지 항공편 예약취소 없이 탑승 하지 않거나, 탑승수속 후
                        탑승을 하지 않는 경우에는 예약 부도 위약금 (No-show penalty)이 부과되며,
                        변경 또는 환불 시 해당 항공권의 규정에 따라 별도로 재발행 수수료 및 환불
                        위약금이 적용됩니다.
                      </p>
                      <div class="title_wrap_type3">
                        <h5>국제선</h5>
                      </div>
                      <p class="mar_b10">
                        - 항공기 출발시간 이전까지 확약된 항공편의 취소를 통보하지 않은 고객
                        (No-show penalty)
                      </p>
                      <table class="table_list">
                        <caption>
                          <strong>예약부도 위약금 표</strong>
                          <p>
                            구분,항공권 발권일 기준,한국지역 적용 기준,해외지역 적용 기준,C
                            (비즈니스석),Y (이코노미석)로 구성된 표입니다.
                          </p>
                        </caption>
                        <colgroup>
                          <col style="width: 25%" />
                          <col style="width: 25%" />
                          <col style="width: 25%" />
                          <col style="width: 25%" />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>구분</th>
                            <th>항공권 발권일 기준</th>
                            <th>한국지역 적용 기준</th>
                            <th>해외지역 적용 기준</th>
                          </tr>
                          <tr>
                            <th rowspan="2">C (비즈니스석)</th>
                            <td>2023년 12월 26일 이후 2024년 10월 31일 이전 발권</td>
                            <td>KRW 300,000</td>
                            <td>USD 300.00</td>
                          </tr>
                          <tr>
                            <td>2024년 11월 1일 이후 발권</td>
                            <td>KRW 400,000</td>
                            <td>USD 400.00</td>
                          </tr>
                          <tr>
                            <th rowspan="2">Y (이코노미석)</th>
                            <td>2023년 12월 26일 이후 2024년 10월 31일 이전 발권</td>
                            <td>KRW 120,000</td>
                            <td>USD 120.00</td>
                          </tr>
                          <tr>
                            <td>2024년 11월 1일 이후 발권</td>
                            <td>KRW 160,000</td>
                            <td>USD 160.00</td>
                          </tr>
                        </tbody>
                      </table>
                      <p>
                        <b
                          >※ 2023년 12월 25일 이전 발권기준 : 한국지역 적용 기준 (KRW 120,000),
                          해외지역 적용 기준 (USD 120.00)</b
                        >
                      </p>
                      <p class="mar_b10 mar_to40">
                        - 출국장 입장 후 자발적 미탑승 고객 (Gate No-show penalty)
                      </p>
                      <table class="table_list">
                        <caption>
                          <strong>예약부도 위약금 표</strong>
                          <p>
                            항공권 발권일 기준,국제선,2023년 12월 26일 이전 발권,2023년 12월 26일
                            이후 발권로 구성된 표입니다.
                          </p>
                        </caption>
                        <colgroup>
                          <col style="width: 33.3333%" />
                          <col style="width: 33.3333%" />
                          <col style="width: 33.3333%" />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th rowspan="2">항공권 발권일 기준</th>
                            <th colspan="2">국제선</th>
                          </tr>
                          <tr>
                            <td class="bg_gray">한국지역에서 징수 시</td>
                            <td class="bg_gray">해외 지역에서 징수 시</td>
                          </tr>
                          <tr>
                            <th>2023년 12월 26일 이전 발권</th>
                            <td>KRW 300,000</td>
                            <td>USD 300.00</td>
                          </tr>
                          <tr>
                            <th>2023년 12월 26일 이후 발권</th>
                            <td>KRW 500,000</td>
                            <td>USD 500.00</td>
                          </tr>
                        </tbody>
                      </table>
                      <div class="title_wrap_type3">
                        <h5>국내선</h5>
                      </div>
                      <p class="mar_b10">
                        - 항공기 출발시간 이전까지 확약된 항공편의 취소를 통보하지 않은 고객
                        (No-show penalty)
                      </p>
                      <table class="table_list">
                        <caption>
                          <strong>예약부도 위약금 표</strong>
                          <p>발권일,예약부도 위약금로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 33.3333%" />
                          <col style="width: 33.3333%" />
                          <col style="width: 33.3333%" />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>발권일</th>
                            <td>2024. 03. 31. 이전 발권 항공권</td>
                            <td>2024. 04. 01. 이후 발권 항공권</td>
                          </tr>
                          <tr>
                            <th>예약부도 위약금</th>
                            <td>
                              10,000원<br />
                              (편도 금액)
                            </td>
                            <td>
                              15,000원<br />
                              (편도 금액)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 4"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 4 }"
              >
                <h4 class="hidden">
                  국제선 항공권<br />
                  발권 수수료 적용 안내
                </h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >국제선 항공권<br />
                        발권 수수료 적용 안내</span
                      >
                    </dt>
                    <dd>
                      <p class="mar_b20">
                        2020년 11월 10일부터 아시아나항공 예약 센터 및 시내/공항 지점에서 국제선
                        항공권 및 마일리지를 이용한 국제선 마일리지 항공권을 발권 또는 변경
                        재발행하시는 경우 아래와 같이 항공권 발권수수료가 적용됩니다.
                      </p>
                      <table class="table_list">
                        <caption>
                          <strong
                            >국제선 항공권<br />
                            발권 수수료 적용 안내 표</strong
                          >
                          <p>발권처,발권 지역별 통화 기준로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 50%" />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>발권처</th>
                            <th>발권 지역별 통화 기준</th>
                          </tr>
                          <tr>
                            <td>예약 센터, 시내/공항 지점</td>
                            <td>
                              <b style="color: red">3만원</b><br />
                              · 항공권 1매당 승객 1인 기준<br />
                              · 발권 지역별 통화 기준으로 적용<br />
                              (USD 30/JPY 3,300/CNY 200/GBP 30 등)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >국내선 항공권 <br />
                        발권 수수료 적용 안내</span
                      >
                    </dt>
                    <dd>
                      <p class="mar_b20">
                        2021년 1월 4일부터 아시아나항공 예약 센터 및 시내/공항 지점에서 국내선
                        항공권 및 마일리지를 이용한 국내선 마일리지 항공권을 발권 또는 변경 재발행
                        하시는 경우 아래와 같이 항공권 발권 수수료가 적용됩니다.
                      </p>
                      <table class="table_list">
                        <caption>
                          <strong>국내선 항공권 발권 수수료 적용 안내 표</strong>
                          <p>발권처,발권 수수료로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 50%" />
                          <col />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th>발권처</th>
                            <th>발권 수수료</th>
                          </tr>
                          <tr>
                            <td>예약 센터, 시내/공항 지점</td>
                            <td>
                              <b style="color: red">편도 1인당 5,000원</b><br />
                              (VAT 포함)
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">온라인 예약</h4>
          <div class="visual_slider_wrap">
            <div class="swiper-container visual_slider swiper-container-horizontal">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-18'] === 0"
                  class="swiper-slide swiper-slide-active"
                  data-swiper-slide-index="0"
                  style="width: 1180px; margin-right: 20px"
                >
                  <div class="visual_banner bg_visual_revInfo01">
                    <div class="banner_cont">
                      <p class="title">쉽고 편리한 온라인 예약을 이용해보세요!</p>
                      <p>PC는 물론, 모바일로도 간편하게 예약 가능!</p>
                      <button
                        data-cms-url="CM201802220000728255"
                        class="btn_M white"
                        type="button"
                        @click.prevent="go('CM201802220000728255')"
                      >
                        항공권 예약
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  v-show="selected['slide-18'] === 1"
                  class="swiper-slide swiper-slide-next"
                  data-swiper-slide-index="1"
                  style="width: 1180px; margin-right: 20px"
                >
                  <div class="visual_banner bg_visual_revInfo02">
                    <div class="banner_cont">
                      <p class="title">쉽고 편리한 온라인 예약을 이용해보세요!</p>
                      <p>온라인 예약 시 쿠폰 및 할인 혜택!</p>
                      <button
                        data-cms-url="CM201802220000728255"
                        class="btn_M white"
                        type="button"
                        @click.prevent="go('CM201802220000728255')"
                      >
                        항공권 예약
                      </button>
                    </div>
                  </div>
                </div>
                <div
                  v-show="selected['slide-18'] === 2"
                  class="swiper-slide swiper-slide-duplicate-prev"
                  data-swiper-slide-index="2"
                  style="width: 1180px; margin-right: 20px"
                >
                  <div class="visual_banner bg_visual_revInfo03">
                    <div class="banner_cont">
                      <p class="title">쉽고 편리한 온라인 예약을 이용해보세요!</p>
                      <p>예약 조회, 변경, 취소도 온라인으로!</p>
                      <button
                        data-cms-url="CM201802220000728255"
                        class="btn_M white"
                        type="button"
                        @click.prevent="go('CM201802220000728255')"
                      >
                        항공권 예약
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="swiper_control">
              <div class="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets">
                <a
                  class="swiper-pagination-bullet"
                  :class="{ 'swiper-pagination-bullet-active': selected['slide-18'] === 0 }"
                  :aria-current="selected['slide-18'] === 0 ? 'true' : undefined"
                  href="#"
                  @click.prevent="selected['slide-18'] = 0"
                  ><span class="hidden">1번째 슬라이드</span></a
                ><a
                  class="swiper-pagination-bullet"
                  :class="{ 'swiper-pagination-bullet-active': selected['slide-18'] === 1 }"
                  :aria-current="selected['slide-18'] === 1 ? 'true' : undefined"
                  href="#"
                  @click.prevent="selected['slide-18'] = 1"
                  ><span class="hidden">2번째 슬라이드</span></a
                ><a
                  class="swiper-pagination-bullet"
                  :class="{ 'swiper-pagination-bullet-active': selected['slide-18'] === 2 }"
                  :aria-current="selected['slide-18'] === 2 ? 'true' : undefined"
                  href="#"
                  @click.prevent="selected['slide-18'] = 2"
                  ><span class="hidden">3번째 슬라이드</span></a
                >
              </div>
              <a
                :class="playing ? 'btn_stop' : 'btn_play'"
                href="#"
                :aria-label="playing ? '정지' : '재생'"
                @click.prevent="playing = !playing"
              >
                <span class="hidden">{{ playing ? '정지' : '재생' }}</span>
              </a>
            </div>
          </div>
          <div
            class="tab_area pc_type02"
            data-tabtype="bookLink"
          >
            <div class="tab_indicator">
              <ul class="col05">
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 0 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 0"
                    :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 0"
                    >항공권 예약</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 1 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 1"
                    :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 1"
                    >항공권 변경</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 2 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 2"
                    :title="selected['tab-1'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 2"
                    >항공권 취소/환불</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 3 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 3"
                    :title="selected['tab-1'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 3"
                    >마일리지 사용</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 4 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 4"
                    :title="selected['tab-1'] === 4 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 4"
                    >할인 쿠폰 사용</a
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
                <h4 class="hidden">항공권 예약</h4>
                <div class="title_wrap_type3">
                  <h4 class="fl">온라인 항공권 예약</h4>
                  <div class="fr">
                    <button
                      data-cms-url="CM201802220000728255"
                      class="btn_XS gray"
                      type="button"
                      @click.prevent="go('CM201802220000728255')"
                    >
                      항공권 예약</button
                    ><button
                      data-cms-url="CM201802220000728256"
                      class="btn_XS gray"
                      type="button"
                      @click.prevent="go('CM201802220000728256')"
                    >
                      최저가 간편조회
                    </button>
                  </div>
                </div>
                <div class="icon_wrap type01 col5 mar_b40">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m booking ico_info_01"></span>
                      <p class="txt">여정 선택</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m booking ico_info_02"></span>
                      <p class="txt">항공편 선택</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m booking ico_info_03"></span>
                      <p class="txt">탑승정보 입력</p>
                    </li>
                    <li>
                      <span class="label">04</span>
                      <span class="icoset_m booking ico_info_04"></span>
                      <p class="txt"><em>(좌석배정)</em>운임확인/결제</p>
                    </li>
                    <li>
                      <span class="label">05</span>
                      <span class="icoset_m booking ico_info_05"></span>
                      <p class="txt">예약완료</p>
                    </li>
                  </ol>
                </div>
                <div class="tab_area pc_type03">
                  <div class="tab_indicator">
                    <ul>
                      <li :class="{ on: selected['booking-method'] === 0 }">
                        <a
                          style="height: 21px"
                          href="#"
                          :aria-selected="selected['booking-method'] === 0"
                          @click.prevent="selected['booking-method'] = 0"
                          >국제선</a
                        >
                      </li>
                      <li :class="{ on: selected['booking-method'] === 1 }">
                        <a
                          style="height: 21px"
                          href="#"
                          :aria-selected="selected['booking-method'] === 1"
                          @click.prevent="selected['booking-method'] = 1"
                          >한국 국내선</a
                        >
                      </li>
                      <li :class="{ on: selected['booking-method'] === 2 }">
                        <a
                          style="height: 21px"
                          href="#"
                          :aria-selected="selected['booking-method'] === 2"
                          @click.prevent="selected['booking-method'] = 2"
                          >온라인 결제</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['booking-method'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['booking-method'] === 0 }"
                    >
                      <h4 class="hidden">국제선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">국제선 항공권 예약</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                국제선 항공권 온라인 예약은 조회일로부터 최대 360일, 최소 항공편
                                출발 2시간 전까지 예약이 가능합니다.
                              </li>
                              <li>
                                구매하신 항공권의 유효기간은 운임조건에 따라 다르오니 예약 시
                                운임조건을 꼭 확인하시기 바랍니다.
                              </li>
                              <li>
                                국제선 예약 시 이름이 여권과 동일하지 않을 경우 출발지/도착지
                                공항에서 탑승/입국이 거절될 수 있고 아시아나항공에서는 이에 대한
                                책임을 지지 않습니다.
                              </li>
                              <li>
                                결제정보(카드 소유자 성명 등)는 반드시 영문으로 입력하여야 하며,
                                탑승하는 본인 명의의 카드만 사용할 수 있으며, 원칙적으로 타인의
                                카드는 사용할 수 없습니다. 공항 탑승 수속 시 탑승자 성명과 카드
                                명의가 상이할 경우 카드 소지 여부를 확인할 수 있습니다. 카드 확인이
                                불가할 경우 당사 신용거래조건 및 국제운송약관 제3조에 의거 탑승을
                                거부할 수 있으므로 각별히 주의해 주시기 바랍니다. 당사는 상기 사유로
                                인하여 탑승이 거부되는 경우 그로 인한 책임을 부담하지 않습니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">탑승인원 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                홈페이지/모바일을 통한 예약은 성인과 소아, 유아를 포함하여 최대
                                9명까지 가능합니다.
                              </li>
                              <li>
                                소아, 유아 예약 및 임산부, 몸이 불편한 승객 관련 유의사항은'도움이
                                필요한 고객' 메뉴에서 확인하실 수 있습니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728320"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728320')"
                                  >도움이 필요한 고객 바로가기</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type">공동 운항, 외항사 운항 구간 이용 안내</span>
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                아시아나항공 운항노선 외 제휴항공사 공동 운항 구간 또한
                                홈페이지/모바일 예약이 가능합니다. (단, 일부 노선의 경우는
                                홈페이지/모바일 예매가 불가할 수도 있으므로 예약 시 확인하여 주시기
                                바랍니다.)
                              </li>
                              <li>
                                제휴항공사가 운항/공동 운항 하는 구간은 해당 항공사에서 항공권 구입
                                시와 운임이 다를 수 있습니다.
                              </li>
                              <li>
                                제휴항공사가 운항/공동 운항 하는 구간은 해당 항공사 탑승 수속
                                카운터를 이용하시기 바랍니다.
                              </li>
                              <li>
                                홈페이지/모바일에서는 아시아나항공 취항도시를 비롯하여 미취항 주요
                                도시에 대한 예매가 가능합니다. 예매 가능 도시는 도착지 목록에서
                                확인하여 주시기 바랍니다.
                              </li>
                              <li>
                                <strong
                                  >타항공사 및 공동 운항사 자체규정에 따라 만 15세 미만 승객이
                                  성인보호자 없이 여행시 탑승이 제한될 수 있으므로 해당 항공사로
                                  탑승 가능여부를 반드시 확인하여 주시기 바랍니다.</strong
                                >
                              </li>
                              <li>
                                공동 운항편 수하물은 공동 운항 협정에 따라 운항항공사 또는
                                판매항공사(아시아나항공) 규정이 적용되므로 사전에 확인하시기
                                바랍니다.
                              </li>
                              <li>
                                수하물에 대한 최종안내는 항공편 구매 후 전자항공권 여정안내서
                                (E-Ticket)을 통해 확인이 가능합니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728301"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728301')"
                                  >공동 운항사 수하물 규정 보러가기</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">수하물 규정</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                국제선 수하물은 이코노미 클래스 기준으로 미주 구간은 23Kg 이내
                                2개까지, 미주 제외 구간은 23Kg 이내 1개까지 무료이며, <br />
                                타 항공사로 연결 시 해당 항공사의 무료수하물 허용량 기준이 당사와
                                상이할 수 있습니다.
                              </li>
                              <li>
                                기내 반입 가능 수하물, 초과 수하물 요금, 악기 등과 같은 특수 수하물
                                등 상세한 수하물 규정을 꼭 확인해주시기 바랍니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728299"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728299')"
                                  >국제선 수하물 규정 보러가기</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>
                                    주중 07:00 ~ 24:00<br />
                                    주말/공휴일 08:00 ~ 24:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['booking-method'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['booking-method'] === 1 }"
                    >
                      <h4 class="hidden">한국 국내선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">한국 국내선 항공권 예약</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                한국 국내선 항공권 온라인 예약은 조회일로부터 최대 360일, 최소
                                항공편 출발40분 전까지 구매 가능합니다.
                              </li>
                              <li>
                                국내선 항공권의 유효기간은 최초 구매일로부터 1년이며, 추가 연장은
                                불가하므로 기간 내에 사용하셔야 합니다.
                              </li>
                              <li>
                                인터넷 한국 국내선 항공권 구입시에는 예약과 동시에 구매를 하셔야
                                하며, 구매하지 않으시면 예약이 완료되지 않습니다.
                              </li>
                              <li>
                                한국 국내선의 예약 시간은 정기 스케줄 변경과 함께 정기 정비 작업으로
                                인하여 전 노선에 시간 변동 및 운항/비운항이 예고 없이 발행할 수
                                있음을 양지하여 주시기 바랍니다.
                              </li>
                              <li>
                                항공권 구매 후 탑승시점에 유류할증료가 인상되어도 차액을 징수하지
                                않으며, 인하되어도 환급되지 않습니다. <br />
                                한국 국내선 유류할증료를 확인하세요.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  target="_blank"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="
                                    go(
                                      'https://flyasiana.com/C/KR/KO/customer/notice/list?dispCt=02',
                                    )
                                  "
                                  >한국 국내선 유류할증료 안내</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">탑승인원 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                홈페이지/모바일을 통한 예약은 성인과 소아, 유아를 포함하여 최대
                                9명까지 가능합니다.
                              </li>
                              <li>
                                소아, 유아 예약 및 임산부, 몸이 불편한 승객 관련 유의사항은'도움이
                                필요한 고객' 메뉴에서 확인하실 수 있습니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728320"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728320')"
                                  >도움이 필요한 고객 바로가기</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">공동 운항 이용 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                <strong
                                  >부산-제주, 김포-부산, 김포-제주 노선은 에어부산과 공동
                                  운항합니다. (운항사 : 에어부산)</strong
                                >
                              </li>
                              <li>
                                공동 운항편에 대하여 공동 운항사와 운임 차액이 발생할 수 있으며,
                                공동 운항 운임 및 개인 특별 할인은 구매 전 확인하시기 바랍니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  href="https://www.airbusan.com/content/individual/booking/fareDomestic"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  class="btn_arrow"
                                  >공동 운항편 운임 및 개인특별할인 조회</a
                                >
                              </li>
                              <li>
                                부산출발 제주도착 아시아나항공 운항편은 에어부산에서 탑승수속을
                                대행하고 있습니다.
                              </li>
                              <li>
                                에어부산 공동 운항편의 경우 출발 30분 전까지 에어부산 홈페이지에서
                                인터넷 좌석배정이 가능합니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">개인할인 운임</span></dt>
                          <dd>
                            <p class="text_type7">[할인 대상 공통사항]</p>
                            <ul class="list_type2">
                              <li>
                                항공권 구매 시 탑승자에 따라 개인 특별 할인을 받으실 수 있으며, 할인
                                대상자 및 할인 내용, 준비 서류는 구매 전 확인하시기 바랍니다.
                              </li>
                              <li>
                                아시아나항공 홈페이지를 통해 개인 특별 할인을 받으신 경우 탑승 당일
                                공항에서 할인 증빙 서류를 제시하셔야 합니다. 미 지참 시 정상
                                운임으로 차액 지불 후 탑승하실 수 있습니다.
                              </li>
                              <li>
                                탑승 완료 후 소급 할인 적용이 불가하므로 반드시 항공권 구매 전
                                확인하시기 바랍니다.
                              </li>
                              <li>
                                개인 할인은 정상 운임에만 적용되며, 인터넷 할인 운임과 이중 적용이
                                불가합니다.
                              </li>
                            </ul>
                            <p class="text_type7 mar_to30">[장애인 할인]</p>
                            <ul class="list_type2">
                              <li>
                                장애인 할인은 본인의 급수에 따라, 중증(혹은 1~3급)의 경우 일반
                                성인운임의 50%, 경증(혹은 4~6급)의 경우 일반 성인운임의 30% 할인이
                                되며, 동반보호자에 대해서는 중증(혹은 1-3급)인 장애인과 동반 시에만
                                1인에 한하여 일반 성인운임의 50% 할인이 가능합니다. (장애인 소아도
                                동일)
                              </li>
                              <li>
                                에어부산 공동 운항편 이용 시에도 할인 가능합니다. <br />
                                장애인 1-3급: 30% | 4-6급: 10% | 장애인(소아) 1-3급: 50% | 4-6급:
                                30% | 장애인 1-3급(성인,소아) 관계 없이 동반보호자 1인: 30%
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['booking-method'] === 2"
                      class="tab_cate"
                      :class="{ on: selected['booking-method'] === 2 }"
                    >
                      <h4 class="hidden">온라인 결제</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">결제방식 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                온라인 결제 가능한 결제 수단을 지역별로 확인해주시기 바랍니다.
                                <ul>
                                  <li>
                                    <strong>한국지역</strong><br />
                                    <span style="line-height: 1.5">
                                      원화(KRW) 결제 : 한국발행 신용카드, 간편결제, 계좌이체,
                                      해외발행 신용카드(VISA, MASTER, JCB) UATP, <br />
                                      Apple Pay (MAC OS 사용기기) <br />
                                      USD 결제 : PayPal</span
                                    >
                                  </li>
                                  <li>
                                    <strong>일본지역</strong> : 신용카드/체크카드, 라쿠텐페이,
                                    편의점(30만엔 미만)/은행 결제, PayPal, PayPay
                                  </li>
                                  <li>
                                    <strong>중국지역</strong> : Alipay, China Unionpay, Wechat Pay,
                                    신용카드, UATP
                                  </li>
                                  <li>
                                    <strong>미주지역</strong> : 신용카드(미국, 캐나다, 일부 한국
                                    발행카드), PayPal, UATP
                                  </li>
                                  <li>
                                    <strong>그 외 지역</strong> : 신용카드/체크카드(일부 지역),
                                    PayPal(일부 지역), UATP
                                  </li>
                                </ul>
                              </li>
                              <li>
                                예약완료 페이지를 정상적으로 확인하지 못한 경우 지점 및 예약센터로
                                문의하여 주시기 바랍니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">항공권 결제 지원환경</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                아시아나항공 홈페이지는 보안서버 인증서 방식인 Verisign을 사용하여
                                SSL(Secure Socket Layer)방식으로 정보를 암호화하여 전송합니다.
                              </li>
                              <li>
                                쿠키(cookie)와 자바스크립트 팝업을 허용하여 사용하시기 바랍니다.
                              </li>
                              <li>
                                Mac OS에서도 온라인 예약이 가능합니다. (단, 국민/BC 카드 (ISP) 결제
                                불가)
                              </li>
                              <li>
                                온라인 카드 결제 진행을 위해서 브라우저의 팝업 설정을 허용해주시기
                                바랍니다.
                                <a
                                  id="btn_browserNotipopup"
                                  class="btn_arrow"
                                  href="#"
                                  @click.prevent="popup = 'browserNotipopup'"
                                  >브라우저별 팝업 설정 안내</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">한국지역 결제 시 유의사항</span></dt>
                          <dd>
                            <p class="text_type7">【신용카드 결제】</p>
                            <ul class="list_type2">
                              <li>
                                아시아나 항공 홈페이지에서는 안전한 전자 상거래를 위하여 각 카드사의
                                심화 인증 서비스 (ISP 안전결제/MPI안심클릭)를 통해 결제를 진행하고
                                있습니다.
                              </li>
                              <li>
                                한국발행카드로 결제하려면 각 카드사 인증 프로그램에 가입해야 하며
                                카드사가 제공하는 간편 결제(앱카드 결제 등)는 KRW로 지불 시에만 이용
                                가능합니다.
                              </li>
                              <li>
                                일부 체크/선불/기프트 카드는 신용 카드사의 가맹점 제한 또는 환불
                                정책 등의 사유로 결제가 제한될 수 있습니다.(결제 불가 카드는
                                신용카드사 정책에 따라 변동될 수 있습니다.)
                              </li>
                              <li>
                                카드 발행 국가의 통화가 아닌 다른 나라의 통화로 결제되는 경우, 해외
                                사용 수수료 등이 추가 청구될 수 있습니다. (예, 한국 발행 카드로 USD
                                표시 운임을 구매하는 경우)
                              </li>
                              <li>
                                법인카드 결제 시 개인 카드와 마찬가지로 온라인 인증프로그램 등록 후
                                사용 가능합니다. 일부 법인카드의 경우 온라인 인증프로그램 등록에
                                제한이 있는 경우도 있으니 해당 카드사로 문의 해주시기 바랍니다.
                              </li>
                              <li>
                                인증관련 오류 발생 시 해당 카드사로 문의해 주시기 바랍니다.
                                <a
                                  id="btn_CardCenter"
                                  class="btn_arrow"
                                  href="#"
                                  @click.prevent="popup = 'CardCenter'"
                                  >카드사별 고객상담센터 안내</a
                                >
                              </li>
                            </ul>
                            <p class="text_type7 mar_to30">【한국 외 발행 카드 결제 안내】</p>
                            <ul class="list_type2">
                              <li>
                                안전한 결제를 위하여 카드사의 '안심클릭' 또는 VISA사의
                                <a
                                  href="https://www.visa.com/"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Visa Secure(Verified by VISA)</a
                                >, MasterCard사의
                                <a
                                  href="http://www.mastercard.com"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >MasterCard Securecode</a
                                >, JCB사의
                                <a
                                  href="https://www.jcb.co.jp/?link_id=cojp_logo"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  class="link_popup"
                                  title="새 창 열림"
                                  >J/Secure</a
                                >, American Express사의
                                <a
                                  href="https://www.americanexpress.com/ja-jp/?inav=NavLogo"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >American Express SafeKey</a
                                >, Diners Club INTERNATIONAL사의
                                <a
                                  href="https://www.diners.co.jp/ja/index.html"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Diners Club INTERNATIONAL ProtectBuy</a
                                >
                                인증 등록을 사전 실시해주시기 바랍니다.
                              </li>
                            </ul>
                            <p class="text_type7 mar_to30">【한국지역 간편결제】</p>
                            <div class="faq_acco_wrap border_top mar_to20">
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-12']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-12'])"
                                    @click.prevent="selected['faq-12'] = selected['faq-12'] ? 0 : 1"
                                    >Npay
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-12'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  style="display: none"
                                  :style="{ display: selected['faq-12'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      Npay는 네이버ID로 신용카드 또는 은행계좌 정보를 등록하여
                                      결제할 수 있는 간편 결제 서비스입니다. 주문 변경 시 카드사
                                      혜택 및 할부 적용 여부는 해당 카드사 정책에 따라 변경될 수
                                      있습니다. 지원 가능 결제수단 : Npay 결제창 내 노출되는 모든
                                      카드/계좌 Npay 카드 간편결제는 Npay에서 제공하는 카드사 별
                                      무이자, 청구할인 혜택을 받을 수 있습니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-13']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-13'])"
                                    @click.prevent="selected['faq-13'] = selected['faq-13'] ? 0 : 1"
                                    >카카오페이
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-13'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  :style="{ display: selected['faq-13'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      카카오페이는 연결하신 신용/체크카드 또는 카카오페이머니로 쉽고
                                      편리하게 이용 가능합니다. 결제수단 : 신용/체크카드,
                                      카카오페이머니, 카카오페이포인트(신용/체크카드 or
                                      카카오페이머니 중 한가지와 복합결제 가능) 카카오페이 결제 시
                                      신용카드 무이자 할부 및 제휴카드 혜택은 카카오페이의 규정을
                                      따릅니다. 카카오페이머니는 1회당 200만원, 카드는 개인별 한도,
                                      카카오페이포인트는 1P당 1원의 가치로 최대 2백만P까지 사용
                                      가능합니다. 그 외 자세한 사항은 카카오톡 채널 (카카오페이
                                      고객센터) 페이봇 서비스 이용 또는 고객센터 1644-7405로 문의
                                      바랍니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-14']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-14'])"
                                    @click.prevent="selected['faq-14'] = selected['faq-14'] ? 0 : 1"
                                    >토스페이
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-14'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  style="display: none"
                                  :style="{ display: selected['faq-14'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      토스페이는 토스 앱에서 비밀번호 또는 지문 인증을 통해,
                                      토스머니 및 신용카드로 결제할 수 있는 간편결제 서비스입니다.
                                      본인 명의 스마트폰 토스 앱에서 본인 명의 계좌로 토스머니를
                                      충전하거나 본인 명의 신용카드 등록 후 이용할 수 있습니다.
                                      토스머니 결제 서비스 이용한도는 성인회원 기준 1회 최대
                                      200만원, 미성년자 회원(만 14세 이상 19세 미만) 기준 1회
                                      30만원입니다. 토스페이 결제 시 신용카드 무이자 할부 및
                                      제휴카드 혜택은 토스페이의 규정을 따릅니다. 토스페이 관련
                                      공지사항과 FAQ는 토스(toss) 앱에서 확인할 수 있으며, 기타 문의
                                      및 상담은 토스(toss) 고객센터 1599-4905로 문의 바랍니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-15']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-15'])"
                                    @click.prevent="selected['faq-15'] = selected['faq-15'] ? 0 : 1"
                                    >PAYCO
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-15'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  style="display: none"
                                  :style="{ display: selected['faq-15'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      PAYCO(페이코)는 는 신용카드 및 PAYCO 충전포인트로 결제할 수
                                      있는 간편 결제 서비스입니다. 결제 가능 수단 : 국내 모든
                                      신용/체크카드, PAYCO 충전 포인트(적립포인트는 사용 불가) 최대
                                      충전 및 보유 가능 PAYCO 포인트 : 200만 포인트 (PAYCO의 모바일
                                      앱에서 충전 가능) 휴대전화와 카드 명의자가 같아야 결제할 수
                                      있으며, 결제금액 제한은 없습니다. PAYCO 결제 시 신용카드
                                      무이자 할부 및 제휴카드 혜택은 PAYCO 규정에 따릅니다. PAYCO
                                      관련 공지사항과 FAQ는 PAYCO 앱에서 확인할 수 있으며, 기타 문의
                                      및 상담은 PAYCO 고객센터(1544-6891/help@payco.com)로
                                      문의바랍니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-16']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-16'])"
                                    @click.prevent="selected['faq-16'] = selected['faq-16'] ? 0 : 1"
                                    >삼성페이
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-16'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  style="display: none"
                                  :style="{ display: selected['faq-16'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      스마트폰 명의자와 카드 명의자가 동일한 경우에만 삼성페이
                                      서비스에 카드 등록이 가능합니다. 삼성페이 지원 가능한 단말기는
                                      삼성페이 홈페이지(www.samsung.com/sec/samsung-pay)에서
                                      확인하실 수 있으며, 기타 문의 및 상담은 삼성페이
                                      고객센터(1588-7456)로 문의 바랍니다. 삼성페이에 등록한 카드를
                                      지문 또는 비밀번호로 인증하여, 안전하고 간편하게 결제할 수
                                      있습니다. 결제 가능한 카드 : 삼성, 하나, 롯데, 신한, 현대,
                                      BC(KB국민, 카카오뱅크, Citi카드 제외) 할부 결제는 5만원 이상인
                                      경우에만 가능하며 법인/체크카드는 무이자 할부 적용이
                                      불가합니다. 세부 내용은 개별 카드사로 문의하여 주시기
                                      바랍니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div
                                class="faq_wrap"
                                :class="{ on: Boolean(selected['faq-17']) }"
                              >
                                <p class="acco_tit">
                                  <a
                                    href="#"
                                    :aria-expanded="Boolean(selected['faq-17'])"
                                    @click.prevent="selected['faq-17'] = selected['faq-17'] ? 0 : 1"
                                    >Apple Pay
                                    <span class="btn_faq_toggle">{{
                                      selected['faq-17'] ? '내용 접기' : '내용 펼치기'
                                    }}</span></a
                                  >
                                </p>
                                <div
                                  class="acco_cont"
                                  style="display: none"
                                  :style="{ display: selected['faq-17'] ? 'block' : 'none' }"
                                >
                                  <div class="img_cont">
                                    <div>
                                      iOS를 탑재한 iPhone 등의 Apple기기를 통해 접속한 아시아나항공
                                      모바일 앱 및 모바일 웹사이트에서 Apple Pay로 항공권 구매가
                                      가능합니다. iOS에 표준 탑재되어 있는 지갑 앱에 현대카드를
                                      추가한 후, Face ID 나 Touch ID를 이용하여 결제가 진행됩니다.
                                      결제 가능한 카드는 현대카드에서 발행된 Visa, Master card, AMEX
                                      및 국내 전용 카드입니다. Apple Pay 관련 추가 문의사항은 Apple
                                      공식 홈페이지(https://www.apple.com/kr/apple-pay/)를
                                      참고해주시기 바랍니다.
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <p class="text_type7 mar_to30">【BankPay 실시간 계좌이체】</p>
                            <ul class="list_type2">
                              <li>
                                금융결제원에서 제공하는 BankPay 서비스를 이용하여 고객님의 은행
                                계좌에서 실시간으로 항공권 구매 금액을 이체, 결제하는 서비스입니다.
                                (계좌당 1일 한도 금액 : 1천만원)
                              </li>
                              <li>
                                BankPay 결제창 내에서 간편결제, 일반결제, 혹은 앱결제(QR결제) 인증을
                                통해 결제가 진행됩니다.
                                <ul>
                                  <li>
                                    간편결제 : 계좌정보를 미리 등록하여, 결제 시 휴대전화 번호,
                                    사업자 등록번호와 BankPay PIN 번호 입력으로 빠르게 결제할 수
                                    있습니다.
                                  </li>
                                  <li>
                                    일반결제 : 계좌정보를 직접 입력하여 결제하는 방식으로, 개인
                                    고객의 경우 금융결제원에서 발행된 공동인증서 및 금융인증서로
                                    인증 진행합니다. 타 기관 인증서 고객은 휴대폰 인증 등을 통해
                                    결제 가능하며, 법인 고객의 경우 공동인증서로만 인증 가능하되,
                                    모든 공동인증서로 진행 가능합니다.
                                  </li>
                                  <li>
                                    앱결제 : BankPay 앱에서 뱅크페이 앱결제를 선택하신 후, QR 코드를
                                    인식하거나 구매코드를 입력하여 결제합니다.
                                  </li>
                                </ul>
                              </li>
                              <li>
                                브라우저의 팝업차단이 설정되어 있는 경우, 사용하시는 브라우저의 설정
                                메뉴를 확인하시어 '팝업 차단 해제' 후 결제를 진행해주시기
                                바랍니다.또한 브라우저 환경에 따라 서비스 이용이 제한될 수 있으니,
                                브라우저 환경을 확인해 주세요.<br />
                                * 지원 브라우저 : Internet Explorer (버전9 이상) , Chrome (버전10
                                이상) , Opera (버전20 이상), FireFox (버전27 이상)
                              </li>
                            </ul>
                            <p class="text_type7 mar_to30">【공통 유의사항】</p>
                            <ul class="list_type2">
                              <li class="col_red">
                                구매 후 항공권의 결제 수단을 변경할 수 없습니다.
                              </li>
                              <li class="col_red">
                                카드 결제 시 카드 발행국 이외 통화로 결제하는 경우 해외 사용 수수료
                                및 카드사 수수료 등이 추가 청구될 수 있습니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">중국지역 결제 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                중국지역 홈페이지/모바일에서 결제 가능한 화폐 단위는 CNY와 KRW
                                2가지입니다. <br />
                                CNY 결제를 선택하는 경우 Alipay, China Unionpay 및 Wechat Pay
                                이용해서 지불 가능하며, KRW 결제를 선택하는 경우 VISA카드,
                                Master카드 및 대부분 한국 신용카드를 이용할 수 있습니다.
                              </li>
                              <li>
                                예약과 동시에 결제가 완료되지 않으면 항공권 구매가 불가하며, 예약이
                                자동 취소되므로 유의하여 주시기 바랍니다.
                              </li>
                              <li>
                                중국 정부 세무 관련 규정에 따라 중국지역 홈페이지에서 항공권 구입 후
                                영수증(发票)을 제공할 수 없습니다.
                              </li>
                              <li>
                                <strong>China unionpay 결제 시</strong> 인터넷뱅킹 결제 금액 제한
                                규정에 의해 결제가 불가할 수 있습니다. 이 경우 China unionpay
                                사이트의 안내에 따라 사용 가능한 카드로 변경 후 재시도하여 주시기
                                바랍니다.
                              </li>
                              <li>
                                <strong>Alipay 결제 시</strong> 인터넷뱅킹 결제 금액 제한 규정에
                                의해 결제가 불가할 수 있습니다. 이 경우 Alipay 계정에 충전 후 잔액
                                결제를 사용하여 주시기 바랍니다.
                              </li>
                              <li>
                                <strong>Wechat Pay 결제 시</strong> 중국인 신분증으로 인증한 위챗
                                계정만 사용 가능합니다.최종 결제 금액은 환율 관계로 안내 금액과 소폭
                                차이가 발생합니다.
                              </li>
                              <li>
                                지불 성공 후 자동 발권을 실패하는 경우(항공권번호 생성하지 않고
                                여정안내서 못 받았음)에는 즉시 중국 지역 예약센터(+86-10-8451-0101)
                                혹은 출발지 지점으로 연락하여 주시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                              <li>
                                <strong>KRW 결제를 선택 시</strong> VISA카드, Master 카드 및 한국
                                발행 신용카드를 이용할 수 있습니다. 결제 시 요금은 CNY 요금을 직접
                                환산후의 KRW 금액으로 보여주며 최종 지불 금액은 KRW 금액 기준입니다.
                                <br />
                                한국 이외 지역에서 발행한 국제신용카드를 이용 시 정산 화폐 단위에
                                따라 외환차손 발생할 수 있으니 유의하시기 바랍니다. 3D Secure 인증이
                                가능한 신용카드를 사용하실 경우 인증 후 발권하시는 것을 추천합니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>
                                    주중 07:00 ~ 24:00<br />
                                    주말/공휴일 08:00 ~ 24:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['booking-method'] === 3"
                      class="tab_cate"
                      :class="{ on: selected['booking-method'] === 3 }"
                    >
                      <h4 class="hidden">모바일웹 결제방식</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">결제방식 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>안드로이드폰, 아이폰 기기에서만 결제하실 수 있습니다.</li>
                              <li>
                                모바일 결제 가능한 결제 수단을 지역별로 확인해주시기 바랍니다.
                                <ul>
                                  <li>
                                    <strong>한국지역</strong> : 신용카드(삼성, 롯데, 현대, 신한,
                                    하나, 시티, KB국민, BC, 우리, 제주, 농협, 산업은행, 수협, 전북,
                                    광주, 해외발행 VISA, MASTER, JCB 카드), 계좌이체,
                                    간편결제(네이버페이, 삼성페이), UATP, Apple Pay (iOS 사용 기기)
                                  </li>
                                  <li>
                                    <strong>일본지역</strong> : 신용카드/체크카드, 라쿠텐페이,
                                    편의점(30만엔 미만)/은행 결제, PayPal
                                  </li>
                                  <li>
                                    <strong>중국지역</strong> : Alipay, China Unionpay, Wechat Pay,
                                    신용카드, UATP
                                  </li>
                                  <li>
                                    <strong>미주지역</strong> : 신용카드(미국, 캐나다, 일부 한국
                                    발행카드), PayPal, UATP
                                  </li>
                                  <li>
                                    <strong>그 외 지역</strong> : 신용카드/체크카드(일부 지역),
                                    PayPal(일부 지역), UATP
                                  </li>
                                </ul>
                              </li>
                              <li>
                                안전한 결제를 위하여 카드사의 '안심클릭' 또는 VISA사의
                                <a
                                  href="https://www.visa.com/"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Visa Secure(Verified by VISA)</a
                                >, MasterCard사의
                                <a
                                  href="http://www.mastercard.com"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >MasterCard Securecode</a
                                >, JCB사의
                                <a
                                  href="https://www.jcb.co.jp/?link_id=cojp_logo"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  class="link_popup"
                                  title="새 창 열림"
                                  >J/Secure</a
                                >, American Express사의
                                <a
                                  href="https://www.americanexpress.com/ja-jp/?inav=NavLogo"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >American Express SafeKey</a
                                >, Diners Club INTERNATIONAL사의
                                <a
                                  href="https://www.diners.co.jp/ja/index.html"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Diners Club INTERNATIONAL ProtectBuy</a
                                >
                                인증 등록을 사전 실시해주시기 바랍니다.
                              </li>
                              <li class="col_red">
                                모바일 Web/App 접속 시 앱(App) 설치가 필요하며, 이용하실 카드의
                                결제모듈 앱(App) 설치 여부를 반드시 확인하시고 예매를 시작하시기
                                바랍니다.
                              </li>
                              <li class="no_bullet">
                                iOS :
                                <a
                                  href="https://itunes.apple.com/kr/app/isp-%ED%8E%98%EC%9D%B4%EB%B6%81/id369125087?mt=8"
                                  class="btn_arrow"
                                  title="새 창 열림"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  >안전결제(ISP) 모바일 애플리케이션 설치</a
                                >
                                <a
                                  href="https://itunes.apple.com/kr/app/apple-store/id375380948?mt=8"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안심클릭(MPI) 모바일 애플리케이션 설치</a
                                >
                                <span class="col_red"> (모바일에서 이용)</span>
                              </li>
                              <li class="no_bullet">
                                Android :
                                <a
                                  href="https://play.google.com/store/apps/details?id=kvp.jjy.MispAndroid320"
                                  class="btn_arrow"
                                  title="새 창 열림"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  >안전결제(ISP) 모바일 애플리케이션 설치</a
                                >
                                <a
                                  href="https://play.google.com/store"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안심클릭(MPI) 모바일 애플리케이션 설치</a
                                >
                                <span class="col_red"> (모바일에서 이용)</span>
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">한국지역 결제 시 유의사항</span></dt>
                          <dd>
                            <p class="text_type7">[신용카드 결제]</p>
                            <ul class="list_type2">
                              <li>
                                결제 가능 카드 이외의 카드 및 직불 / 선불 / 기프트 카드는 결제
                                불가능합니다.
                              </li>
                              <li>
                                결제 총 금액이 30만원 이상일 경우 반드시 공인인증서가 필요합니다.
                                (삼성카드는 50만원 이상일 경우 필요) 공인인증서는 거래은행에서
                                발급받으시기 바랍니다.
                              </li>
                              <li>안드로이드 기기에서는 백신 설치 후 이용하실 수 있습니다.</li>
                              <li class="col_red">
                                Wi-Fi 또는 전파 수신 강도에 따라 예약 및 구매가 원활하지 않을 수
                                있습니다.
                              </li>
                            </ul>
                            <p class="text_type7 mar_to30">[실시간 계좌이체]</p>
                            <ul class="list_type2">
                              <li>
                                계좌이체 결제는 금융결제원 계좌이체 앱 설치 및 공인인증서 저장 후
                                진행 가능합니다.
                              </li>
                              <li>
                                계좌이체 선택하시면 금융결제원 Bank pay 애플리케이션이 자동으로
                                활성화됩니다.
                              </li>
                              <li>
                                계좌이체 구매 후 180일 경과 시 인터넷 환불처리가 불가하며 예약센터
                                또는 지점 방문 후 탑승자 본인에게만 환불이 가능합니다.
                              </li>
                              <li>결제 후 결제수단 변경이 불가합니다.</li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">중국지역 결제 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                중국지역 홈페이지/모바일에서 결제 가능한 화폐 단위는 CNY와 KRW
                                2가지입니다. <br />
                                CNY 결제를 선택하는 경우 Alipay, China Unionpay 및 Wechat Pay
                                이용해서 지불 가능하며, KRW 결제를 선택하는 경우 VISA카드,
                                Master카드 및 대부분 한국 신용카드를 이용할 수 있습니다.
                              </li>
                              <li>
                                예약과 동시에 결제가 완료되지 않으면 항공권 구매가 불가하며, 예약이
                                자동 취소되므로 유의하여 주시기 바랍니다.
                              </li>
                              <li>
                                중국 정부 세무 관련 규정에 따라 중국지역 홈페이지에서 항공권 구입 후
                                영수증(发票)을 제공할 수 없습니다.
                              </li>
                              <li>
                                <strong>China unionpay 결제 시</strong> 인터넷뱅킹 결제 금액 제한
                                규정에 의해 결제가 불가할 수 있습니다. 이 경우 China unionpay
                                사이트의 안내에 따라 사용 가능한 카드로 변경 후 재시도하여 주시기
                                바랍니다.
                              </li>
                              <li>
                                <strong>Alipay 결제 시</strong> 인터넷뱅킹 결제 금액 제한 규정에
                                의해 결제가 불가할 수 있습니다. 이 경우 Alipay 계정에 충전 후 잔액
                                결제를 사용하여 주시기 바랍니다.
                              </li>
                              <li>
                                <strong>Wechat Pay 결제 시</strong> 중국인 신분증으로 인증한 위챗
                                계정만 사용 가능합니다.최종 결제 금액은 환율 관계로 안내 금액과 소폭
                                차이가 발생합니다.
                              </li>
                              <li>
                                지불 성공 후 자동 발권을 실패하는 경우(항공권번호 생성하지 않고
                                여정안내서 못 받았음)에는 즉시 중국 지역 예약센터 <br />
                                (+86-10-8451-0101) 혹은 출발지 지점으로 연락하여 주시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                              <li>
                                <strong>KRW 결제를 선택 시</strong> VISA카드, Master 카드 및 한국
                                발행 신용카드를 이용할 수 있습니다. 결제 시 요금은 CNY 요금을 직접
                                환산후의 KRW 금액으로 보여주며 최종 지불 금액은 KRW 금액 기준입니다.
                                <br />
                                한국 이외 지역에서 발행한 국제신용카드를 이용 시 정산 화폐 단위에
                                따라 외환차손 발생할 수 있으니 유의하시기 바랍니다. <br />
                                3D Secure 인증이 가능한 신용카드를 사용하실 경우 인증 후 발권하시는
                                것을 추천합니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>
                                    주중 07:00 ~ 24:00<br />
                                    주말/공휴일 08:00 ~ 24:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['booking-method'] === 4"
                      class="tab_cate"
                      :class="{ on: selected['booking-method'] === 4 }"
                    >
                      <h4 class="hidden">태블릿 결제방식</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">태블릿 결제방식</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                태블릿으로 온라인 예약 결제 시에는 다음의 결제 수단으로만 결제가
                                가능합니다.
                              </li>
                            </ul>
                            <div class="table_list_wrap">
                              <table class="table_list">
                                <caption>
                                  <strong>항공권 결제 지원환경 표</strong>
                                  <p>한국지역,일본지역,중국지역,그 외 지역로 구성된 표입니다.</p>
                                </caption>
                                <colgroup>
                                  <col />
                                  <col style="width: 24%" />
                                  <col style="width: 24%" />
                                  <col style="width: 24%" />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th scope="col">한국지역</th>
                                    <th scope="col">일본지역</th>
                                    <th scope="col">중국지역</th>
                                    <th scope="col">그 외 지역</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td>신용카드</td>
                                    <td>신용카드</td>
                                    <td>China unionpay</td>
                                    <td rowspan="2">신용카드</td>
                                  </tr>
                                  <tr>
                                    <td>
                                      삼성페이,<br />
                                      Apple Pay (iOS 사용 기기)
                                    </td>
                                    <td>
                                      편의점 결제<br />
                                      (30만엔 미만)
                                    </td>
                                    <td>신용카드</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                            <span class="col_brown2 dis_inblock mar_b20"
                              >※ 단, 한국발생 신용카드의 경우 iOS : 삼성, 하나 / Android : 롯데,
                              하나만 가능</span
                            >
                            <ul class="list_type2">
                              <li>
                                안전한 결제를 위하여 카드사의 '안심클릭' 또는 VISA사의
                                <a
                                  href="https://www.visa.com/"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Visa Secure(Verified by VISA)</a
                                >, MasterCard사의
                                <a
                                  href="http://www.mastercard.com"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >MasterCard Securecode</a
                                >, JCB사의
                                <a
                                  href="https://www.jcb.co.jp/?link_id=cojp_logo"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  class="link_popup"
                                  title="새 창 열림"
                                  >J/Secure</a
                                >, American Express사의
                                <a
                                  href="https://www.americanexpress.com/ja-jp/?inav=NavLogo"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >American Express SafeKey</a
                                >, Diners Club INTERNATIONAL사의
                                <a
                                  href="https://www.diners.co.jp/ja/index.html"
                                  class="link_popup"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >Diners Club INTERNATIONAL ProtectBuy</a
                                >
                                인증 등록을 사전 실시해주시기 바랍니다.
                              </li>
                              <li class="col_red">
                                태블릿 기기 내 모바일 Web/App 접속 시 App 설치가 필요하며, 이용하실
                                카드의 결제모듈 App 설치 여부를 반드시 확인하시고 예매를 시작하시기
                                바랍니다.
                              </li>
                              <li class="no_bullet">
                                iOS :
                                <a
                                  href="https://itunes.apple.com/kr/app/isp-%ED%8E%98%EC%9D%B4%EB%B6%81/id369125087?mt=8"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안전결제(ISP) 모바일 애플리케이션 설치</a
                                >
                                <a
                                  href="https://itunes.apple.com/kr/app/apple-store/id375380948?mt=8"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안심클릭(MPI) 모바일 애플리케이션 설치</a
                                ><span class="col_red"> (태블릿에서 이용)</span>
                              </li>
                              <li class="no_bullet">
                                Android :
                                <a
                                  href="https://play.google.com/store/apps/details?id=kvp.jjy.MispAndroid320"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안전결제(ISP) 모바일 애플리케이션 설치</a
                                >
                                <a
                                  href="https://play.google.com/store"
                                  class="btn_arrow"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  >안심클릭(MPI) 모바일 애플리케이션 설치</a
                                ><span class="col_red"> (태블릿에서 이용)</span>
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type">한국지역 신용카드 결제 시 유의사항</span>
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                결제 가능 카드 이외의 카드 및 직불 / 선불 / 기프트 카드는 결제
                                불가능합니다.
                              </li>
                              <li>
                                결제 총 금액이 30만원 이상일 경우 반드시 공인인증서가 필요합니다.
                                (삼성카드는 50만원 이상일 경우 필요) 공인인증서는 거래은행에서
                                발급받으시기 바랍니다.
                              </li>
                              <li>안드로이드 기기에서는 백신 설치 후 이용하실 수 있습니다.</li>
                              <li class="col_red">
                                Wi-Fi 또는 전파 수신 강도에 따라 예약 및 구매가 원활하지 않을 수
                                있습니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">중국지역 결제 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                중국지역 태블릿에서 China unionpay, 일부 중국 외 발행카드로 결제
                                가능합니다.
                              </li>
                              <li>
                                예약과 동시에 결제가 완료되지 않으면 항공권 구매가 불가하며, 예약이
                                자동 취소되므로 유의하여 주시기 바랍니다.
                              </li>
                              <li>
                                중국 정부 세무 관련 규정에 따라 중국지역 홈페이지에서 항공권 구입 후
                                영수증(发票)을 제공할 수 없습니다.
                              </li>
                              <li>
                                <strong>China unionpay 결제 시</strong> 인터넷뱅킹 결제 금액 제한
                                규정에 의해 결제가 불가할 수 있습니다. 이 경우 China unionpay
                                사이트의 안내에 따라 사용 가능한 카드로 변경 후 재시도하여 주시기
                                바랍니다.
                              </li>
                              <li>
                                지불 성공 후 자동 발권을 실패하는 경우(항공권번호 생성하지 않고
                                여정안내서 못 받았음)에는 즉시 중국 지역 예약센터<br />
                                (+86-10-8451-0101) 혹은 출발지 지점으로 연락하여 주시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>
                                    주중 07:00 ~ 24:00<br />
                                    주말/공휴일 08:00 ~ 24:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 1 }"
              >
                <h4 class="hidden">항공권 변경</h4>
                <div class="title_wrap_type3">
                  <h4 class="fl">항공권 온라인 변경</h4>
                  <div class="fr">
                    <button
                      data-cms-url="CM201802220000728271"
                      class="btn_XS gray"
                      type="button"
                      @click.prevent="go('CM201802220000728271')"
                    >
                      예약조회
                    </button>
                  </div>
                </div>
                <div class="icon_wrap type01 col4 mar_b40">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m booking ico_info_06"></span>
                      <p class="txt">예약조회</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m booking ico_info_07"></span>
                      <p class="txt">변경할 여정 선택</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m booking ico_info_08"></span>
                      <p class="txt">
                        변경 후 항공편/운임 선택 <br />
                        및 확인/결제
                      </p>
                    </li>
                    <li>
                      <span class="label">04</span>
                      <span class="icoset_m booking ico_info_09"></span>
                      <p class="txt">변경완료</p>
                    </li>
                  </ol>
                </div>
                <div class="tab_area pc_type03">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        class=""
                        :class="{ on: selected['tab-2'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-2'] === 0"
                          :title="selected['tab-2'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-2'] = 0"
                          >국제선</a
                        >
                      </li>
                      <li
                        class=""
                        :class="{ on: selected['tab-2'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-2'] === 1"
                          :title="selected['tab-2'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-2'] = 1"
                          >한국 국내선</a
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
                      <h4 class="hidden">국제선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">예약 변경</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공권 운임 규정상 구간 변경이 불가한 조건으로 판매된 항공권은 구간
                                변경 요청이 불가하오니 취소/환불 후 재구매 하여 주시기 바랍니다.
                              </li>
                              <li>
                                구매하신 항공권의 구간을 변경하는 경우, 변경된 구간의 변경 요청일
                                당일 적용가능 운임으로 항공권을 재발행 해야 합니다.
                              </li>
                              <li>
                                이때 구매하신 항공권과 운임차액이 발생하는 경우 차액이
                                징수/환불되며, 운임 규정에 따라 재발행 수수료가 추가 징수될 수
                                있습니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">날짜/편명 변경</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                날짜 및 편명 변경이 불가한 조건으로 판매된 항공권은 예약 변경이
                                불가합니다.
                              </li>
                              <li>
                                날짜 및 편명 변경이 가능한 조건의 항공권이라도 변경일 당일 유효한
                                운임으로 재계산됩니다. <br />
                                재계산 시 동일한 운임/조건 적용이 불가한 경우(판매기간, 시즌, 요일,
                                편명, 예약클래스 등)에는 적용 가능한 운임으로 변경하여 재발행시에만
                                날짜변경이 가능합니다. 재발행시 운임 차액 및 재발행수수료는 별도로
                                징수됩니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">예약 변경 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li style="color: red">
                                한국발 온라인 예약 변경은 전체 미사용 시 총 3회까지만 가능합니다.
                                (2022년 7월 1일 발권일 기준)
                              </li>
                              <li>
                                동일 예약번호 내 일부 인원만 변경, 좌석등급 변경을 원할 시
                                예약센터로 연락해주시기 바랍니다.
                              </li>
                              <li>
                                예약변경 시 사전에 예약하신 좌석, 기내식 등 부가서비스는 자동으로
                                취소되오니 변경 완료 후 다시 신청하여 주시기 바랍니다.
                              </li>
                              <li>
                                사전에 유료석을 구입하신 경우 여정변경 시 출발 48시간 이전 유료석은
                                자동 환불 처리되며, 출발 48시간 이내 유료석은 환불 불가 처리됩니다.
                                (일부 예약변경으로 인한 유료석 변경은 기존 할인된 유료석 가격이 아닌
                                정상 운임으로 추가징수 됩니다.)
                              </li>
                              <li>
                                최초 항공권 예약 시 할인 쿠폰을 사용한 경우, 할인 받으신 금액이 추가
                                운임에 부가됩니다.
                              </li>
                              <li>항공권 재발행시 당일 재발행 취소는 불가할 수 있습니다.</li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>08:00 ~ 24:00 (PST)</td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-2'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-2'] === 1 }"
                    >
                      <h4 class="hidden">한국 국내선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">예약 변경</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                예약변경에 따른 차액 발생 시 추가 결제 및 환불 절차가 진행됩니다.
                              </li>
                              <li>
                                홈페이지 또는 모바일에서 구매하신 한국 국내선 항공권의 여정 변경,
                                취소/환불은 반드시 홈페이지 및 모바일에서만 가능(예약센터 및 지점,
                                공항 발권 카운터에서 불가)하며, 할인 항공권의 운임 규정 중 여정
                                변경, 취소/환불이 불가할 수 있으므로 구매하신 항공권의 운임 규정을
                                확인하시기 바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">예약 변경 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                동일 예약번호 내 일부 인원만 변경, 좌석등급 변경을 원할 시
                                예약센터로 연락해주시기 바랍니다.
                              </li>
                              <li>
                                변경된 여정의 할인율이 50%를 초과한 경우 마일리지 적립 및 탑승횟수
                                추가가 불가하며, 특가운임으로 변경 하신 후에는 부분취소/환불이나
                                여정변경이 불가하오니 전체 취소/환불 후 재구매하여 주시기 바랍니다.
                              </li>
                              <li>
                                예약변경 시 사전에 예약하신 좌석 등 부가서비스는 자동으로 취소되오니
                                변경 완료 후 다시 신청하여 주시기 바랍니다.
                              </li>
                              <li>
                                최초 항공권 예약 시 할인 쿠폰을 사용한 경우, 할인 받으신 금액이 추가
                                운임에 부가됩니다.
                              </li>
                              <li>온라인 예약변경은 총 3회까지만 가능합니다.</li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 2 }"
              >
                <h4 class="hidden">항공권 취소/환불</h4>
                <div class="title_wrap_type3">
                  <h4 class="fl">항공권 온라인 취소/환불</h4>
                  <div class="fr">
                    <button
                      data-cms-url="CM201802220000728271"
                      class="btn_XS gray"
                      type="button"
                      @click.prevent="go('CM201802220000728271')"
                    >
                      예약조회
                    </button>
                  </div>
                </div>
                <div class="icon_wrap type01 col3 mar_b40 pad_b40">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m booking ico_info_10"></span>
                      <p class="txt">예약조회</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m booking ico_info_11"></span>
                      <p class="txt">
                        예약취소/환불 <em class="dis_inblock">또는</em> 환불신청(접수)
                      </p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m booking ico_info_12"></span>
                      <p class="txt">취소/환불완료</p>
                    </li>
                  </ol>
                </div>
                <div class="tab_area pc_type03">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        class=""
                        :class="{ on: selected['tab-3'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-3'] === 0"
                          :title="selected['tab-3'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-3'] = 0"
                          >국제선</a
                        >
                      </li>
                      <li
                        class=""
                        :class="{ on: selected['tab-3'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-3'] === 1"
                          :title="selected['tab-3'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-3'] = 1"
                          >한국 국내선</a
                        >
                      </li>
                      <li
                        class=""
                        :class="{ on: selected['tab-3'] === 2 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-3'] === 2"
                          :title="selected['tab-3'] === 2 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-3'] = 2"
                          >환불 신청(접수)</a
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
                      <h4 class="hidden">국제선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">항공권 취소/환불 기간</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                <span class="col_brown2 fo_bol"
                                  >항공권 예약 취소/환불 신청 기간은 항공권 유효기간 만료일로부터
                                  30일 이내에만 가능합니다.</span
                                >
                                <br />
                                특가항공권 유효기간은 운임 별로 상이하므로 구매 시 꼭 확인하시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type"
                              >당일 구매 항공권 및 구매 후 24시간 이내 취소/환불</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                구매 후 24시간 이내 전체 미사용 항공권 환불 시, 환불 위약금 및 환불
                                서비스 수수료가 면제됩니다.
                              </li>
                              <li>
                                아시아나항공 지점 및 예약센터를 통해 구매하신 항공권을 당일
                                취소/환불하는 경우 및 구매 후 24시간 이내 취소/환불을 원하실 경우
                                지점별 영업시간 내에만 가능하므로 사전에 확인하신 후 문의하여 주시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">부분 사용 항공권의 취소/환불</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                일부 구간을 사용한 항공권을 취소/환불하시는 경우 지불하신 요금에서
                                사용하신 구간의 편도 운임 (유류할증료 및 세금 포함)을 <br />
                                제외한 미사용 금액이 환불금으로 계산됩니다. 또한, 운임 규정에 따라서
                                환불수수료 및 위약금이 추가 공제됩니다.
                              </li>
                              <li>
                                일부 할인 항공권의 경우 규정상 편도 취소/환불이 불가하거나 환불
                                금액이 없을 수도 있습니다. 단, 미사용 구간에 대한 유류할증료 및
                                세금은 환불됩니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공기 결항에 따른 취소/환불</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li class="col_brown2">
                                기상이나 항공사 사정으로 결항되어 미 탑승한 항공권은 자동으로
                                취소/환불되지 않습니다. 이 경우 환불수수료를 면제해드리고 <br />
                                있으나, 홈페이지 또는 모바일에서 취소/환불하실 경우 결항 사유와
                                상관없이 환불수수료가 공제되오니 반드시 예약센터나 <br />
                                아시아나항공 지점, 공항 카운터로 신청하여 주시기 바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공권 취소/환불 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공기 출발 시각 이전까지 항공편 예약취소 없이 탑승 하지 않거나,
                                탑승수속 후 탑승을 하지 않는 경우에는 예약 부도 위약금 (No-show
                                penalty)이 부과되며, 변경 또는 환불 시 해당 항공권의 규정에 따라
                                별도로 재발행 수수료 및 환불 위약금이 적용됩니다. <br />
                                <button
                                  class="btn_arrow"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="
                                    go('/C/KR/KO/contents/ticket-information?tabId=tab_01_04')
                                  "
                                >
                                  예약부도 위약금
                                </button>
                              </li>
                              <li>
                                동일 예약번호 내 일부 인원만 변경 또는 취소/환불을 원할 시
                                예약센터로 연락해주시기 바랍니다.
                              </li>
                              <li>
                                당시의 결제 수단으로 환불이 진행되며, 여정변경 등으로 차액이 발생한
                                항공권은 환불 시일이 추가로 소요될 수 있습니다.
                              </li>
                              <li>
                                한국 출발 항공권은 비행기 출발 91일 전 취소/환불 시에는 환불
                                수수료가 적용되지 않습니다.
                              </li>
                              <li>
                                온라인 예약 취소/환불이 불가한 경우 지점 및 예약센터로 문의하여
                                주시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">중국지역의 취소/환불 추가 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                노선 및 항공권 종류에 따라 환불 위약금 및 수수료가 다양하게
                                부과됩니다. 구매하신 항공권의 운임규정을 확인하시기 바랍니다.
                              </li>
                              <li>
                                중국발 항공권의 경우 전체 미사용 항공권 한해서 온라인을 통한
                                취소/환불 서비스를 제공하며 부분 사용 항공권의 경우 중국지역
                                예약센터로 요청하여 주시기 바랍니다.
                                <ul class="col_brown2">
                                  <li>
                                    본인 신청 시 필수 증빙 : 탑승자 본인 여권, 항공권 여정안내서,
                                    환불 신청서
                                  </li>
                                  <li>
                                    타인 신청 시 필수 증빙 : 탑승자 본인 여권 사본, 항공권
                                    여정안내서, 환불 신청서, 본인 위임장, 위탁인 여권
                                  </li>
                                  <li>
                                    필수 증빙을 제공하지 못하는 경우 환불이 불가하오니 항공권 구매
                                    시 유의하시기 바랍니다.
                                  </li>
                                </ul>
                              </li>
                              <li>
                                아시아나항공 홈페이지, 모바일 및 아시아나항공 카운터 이외의 구입처를
                                통하여 구매하신 항공권의 경우 구입처로 취소/환불 요청하여 주시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>08:00 ~ 24:00 (PST)</td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-3'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-3'] === 1 }"
                    >
                      <h4 class="hidden">한국 국내선</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit">항공권 취소/환불 기간</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                환불은 항공권의 유효기간 만료일 이전에 신청하여 주시기 바랍니다.
                              </li>
                              <li>
                                특가항공권 유효기간은 운임별로 상이하므로 구매 시 꼭 확인하시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">당일 구매 항공권의 취소/환불</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                온라인에서 구매하신 항공권을 구매 후 24시간 이내, 전체 미사용
                                항공권으로 항공기 출발 전 취소/환불하는 경우에는 환불 수수료가
                                면제됩니다.
                              </li>
                              <li>
                                아시아나항공 지점 및 예약센터를 통해 구매하신 당일 항공권
                                취소/환불을 원하실 경우 지점별 영업시간 내에만 가능하므로 사전에
                                확인하신 후 문의하여 주시기 바랍니다.
                              </li>
                              <li>
                                단, 홈페이지 또는 모바일에서 구매하신 국내선 항공권의 여정 변경,
                                취소 및 환불은 홈페이지 및 모바일에서 가능 (지점, 공항 발권
                                카운터에서 불가)하며, 할인 항공권의 운임 규정 중 여정 변경, 환불이
                                불가할 수 있으므로 구매하신 항공권의 운임 규정을 확인하시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">부분 사용 항공권의 취소/환불</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                부분 환불 가능 여부는 운임에 따라 상이하므로 운임규정을 반드시 확인
                                하시기 바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공기 결항에 따른 취소/환불</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li class="col_brown2">
                                기상으로 결항 시 탑승 항공권은 자동 환불되지 않으나, 환불을 원하시는
                                경우 환불수수료 면제가 가능합니다. 홈페이지 또는 모바일에서 수수료
                                면제 확인 후 환불하시거나 예약 센터 1588-8000 (운영 시간
                                0700L~1900L), 아시아나항공 지점, 공항 카운터로 신청하여 주시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공권 취소/환불 시 유의사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공편 출발까지 예약 취소 없이 탑승하지 않는 경우 예약 부도 위약금을
                                징수합니다.
                              </li>
                              <li>
                                예약 부도 위약금은 날짜변경과 취소/환불 시 재발행 수수료 및 환불
                                위약금과 별도로 적용되며 구매하신 구간마다 각각 징수되오니 이용에
                                착오 없으시기 바랍니다.
                              </li>
                            </ul>
                            <br />
                            <dl>
                              <dt>[운임 별 환불수수료 / 예약 부도 위약금] 부과기준 : 편도</dt>
                              <dd>
                                <div class="table_list_wrap">
                                  <table class="table_list">
                                    <caption>
                                      <strong
                                        >항공권 취소/환불 시 <br />
                                        유의사항 표</strong
                                      >
                                      <p>
                                        구분,비즈니스 클래스,이코노미클래스,정상 운임,할인 운임,특가
                                        운임로 구성된 표입니다.
                                      </p>
                                    </caption>
                                    <colgroup>
                                      <col />
                                      <col />
                                      <col style="width: 16.6667%" />
                                      <col style="width: 16.6667%" />
                                      <col style="width: 16.6667%" />
                                      <col style="width: 16.6667%" />
                                    </colgroup>
                                    <thead>
                                      <tr>
                                        <th
                                          rowspan="2"
                                          colspan="2"
                                        >
                                          구분
                                        </th>
                                        <th rowspan="2">비즈니스 클래스</th>
                                        <th colspan="3">이코노미클래스</th>
                                      </tr>
                                      <tr>
                                        <th>정상 운임</th>
                                        <th>할인 운임</th>
                                        <th>특가 운임</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <td colspan="2">예약 클래스</td>
                                        <td>C,U</td>
                                        <td>Y</td>
                                        <td>A, B, M, H, E, Q, K, S, V</td>
                                        <td>L, W, T, G, F, J, D, Z, O</td>
                                      </tr>
                                      <tr>
                                        <td rowspan="2">환불 수수료</td>
                                        <td>
                                          2024.3.31.<br />
                                          이전 발권
                                        </td>
                                        <td>3,000원</td>
                                        <td>3,000원</td>
                                        <td>7,000원</td>
                                        <td>9,000원</td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left">
                                          2024.4.01.<br />
                                          이후 발권
                                        </td>
                                        <td>3,000원</td>
                                        <td>3,000원</td>
                                        <td>8,000원</td>
                                        <td>12,000원</td>
                                      </tr>
                                      <tr>
                                        <td rowspan="2">예약부도 위약금</td>
                                        <td>
                                          2024.3.31.<br />
                                          이전 발권
                                        </td>
                                        <td colspan="4">10,000원</td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left">
                                          2024.4.01.<br />
                                          이후 발권
                                        </td>
                                        <td colspan="4">15,000원</td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </div>
                                <span class="text_type5 dis_inblock mar_b20"
                                  >※ 단, ① 고객의 귀책사유가 아닌 경우, ② 모든 무상 항공권 (마일리지
                                  항공권 포함), ③ 국제선 연결 한국 국내선 항공권, ④ 탑승 당일 대체편
                                  탑승의 경우 예약부도위약금이 면제됩니다.</span
                                >
                              </dd>
                            </dl>
                            <ul class="list_type2">
                              <li>
                                동일 예약번호 내 일부 인원만 환불을 원할 시 예약센터로 연락해주시기
                                바랍니다.
                              </li>
                              <li>
                                당시의 결제 수단으로 환불이 진행되며, 여정변경 등으로 차액이 발생한
                                항공권은 환불 시일이 추가로 소요될 수 있습니다.
                              </li>
                              <li>
                                온라인 예약 취소/환불이 불가한 경우 예약센터로 문의하여 주시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-3'] === 2"
                      class="tab_cate"
                      :class="{ on: selected['tab-3'] === 2 }"
                    >
                      <h4 class="hidden">환불 신청(접수)</h4>
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공권 환불 신청 접수</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                동일 예약번호 내 일부 인원만 환불을 원할 시 예약센터로 연락해 주시기
                                바랍니다.
                              </li>
                              <li>
                                환불 신청 완료 후 예약 취소되며 예약 취소 후 예약 복구는 불가하오니
                                신중히 신청하여 주시기 바랍니다.
                              </li>
                              <li>
                                환불신청 후 영업일 기준 5~7일에 환불 처리됩니다. 환불처리 완료 후
                                최종 환불금은 지점 혹은 예약센터에서 환불 신청하신 이메일로 안내해
                                드릴 예정입니다.
                              </li>
                              <li>
                                자세한 문의는 지점 혹은 예약센터로 문의하여 주시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728519"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728519')"
                                  >지점연락처</a
                                >
                              </li>
                              <li>
                                환불완료 후 결제사에 환불 반영되기까지 2~4주 소요되나 결제수단에
                                따라 환불시기가 다르게 처리될 수 있습니다. 자세한 문의는 결제사에
                                문의하여 주시기 바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 3 }"
              >
                <h4 class="hidden">마일리지 사용</h4>
                <div class="title_wrap_type3">
                  <h4 class="fl">마일리지 사용 안내</h4>
                  <div class="fr">
                    <button
                      data-cms-url="CM201802220000728255"
                      class="btn_XS gray"
                      type="button"
                      @click.prevent="go('CM201802220000728255')"
                    >
                      마일리지 항공권 예약
                    </button>
                  </div>
                </div>
                <div class="tab_area pc_type03">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        class=""
                        :class="{ on: selected['tab-4'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-4'] === 0"
                          :title="selected['tab-4'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-4'] = 0"
                          >아시아나항공</a
                        >
                      </li>
                      <li
                        class=""
                        :class="{ on: selected['tab-4'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-4'] === 1"
                          :title="selected['tab-4'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-4'] = 1"
                          >스타얼라이언스</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['tab-4'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-4'] === 0 }"
                    >
                      <h4 class="hidden">아시아나항공</h4>
                      <div class="line_row_wrap">
                        <div
                          class="secession_banner"
                          style="padding: 20px 0px; border-bottom: 1px solid rgb(221, 221, 221)"
                        >
                          <button
                            title="새창 열림"
                            type="button"
                            @click.prevent="
                              go('/C/KR/KO/customer/notice/detail?id=CM202610120002530836')
                            "
                          >
                            <img
                              alt="제휴항공사 및 스타얼라이언스 마일리지 제휴 종료 안내 3"
                              :src="
                                image(
                                  'https://ozimg.flyasiana.com/editor/image/20261014/a475d67d-38ad-4806-8225-aea318ea893c.jpeg',
                                )
                              "
                            />
                          </button>
                        </div>
                        <dl class="line_row">
                          <dt><span class="tit">마일리지 적립 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                아시아나항공 마일리지는 아시아나항공 탑승, 스타얼라이언스 회원사 및
                                제휴항공사 탑승, 적립 제휴사 이용, 누락 마일리지 적립 등을 통해
                                적립이 가능합니다.
                              </li>
                              <li>
                                마일리지 적립 관련 자세한 사항은 마일리지 적립안내에서 확인하실 수
                                있습니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728412"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728412')"
                                  >아시아나항공 마일리지 적립안내</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">마일리지 항공권 예약 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공권 예약 메뉴 상단에서'마일리지 항공권 예약하기' 버튼을
                                클릭하시면 마일리지 항공권 예약을 진행하실 수 있습니다.
                              </li>
                              <li>
                                아시아나클럽 회원에 한하여 본인 및 가족 회원의 마일리지 항공권
                                발급이 가능합니다.
                              </li>
                              <li>
                                가족 회원 등록 시 회원님과 직계 가족의 마일리지를 합산하여 마일리지
                                항공권을 이용할 수 있습니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728404"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728404')"
                                  >가족합산제도 안내 자세히 보기</a
                                >
                              </li>
                              <li>
                                2014년 11월 6일까지 플래티늄, 다이아몬드플러스, 다이아몬드
                                회원으로서 적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및
                                해당 마일 소진시까지 타인명의 마일리지 양도 발급이 가능합니다. (단,
                                온라인에서는 타인명의 마일리지 양도 발급 불가)
                              </li>
                              <li>
                                성수기 기간에는 기본 공제 마일에 50%를 추가 공제하오니, 항공권 발급
                                전 반드시 확인하시기 바랍니다.
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728431"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728431')"
                                  >성수기 확인하기</a
                                >
                              </li>
                              <li>
                                다음의 경우에는 온라인 마일리지 항공권 발급이 제한됩니다.
                                <ol>
                                  <li>에어부산을 제외한 공동 운항(code share)편을 이용하실 경우</li>
                                  <li>
                                    유아(만 2세 미만) 승객의 스타얼라이언스 마일리지 항공권을
                                    발급하고자 하는 경우
                                  </li>
                                </ol>
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">마일리지 항공권의 변경 안내</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                여정변경 시 항공권을 발급 하신 회원번호로 로그인 하셔야 변경이
                                가능합니다.
                              </li>
                              <li>
                                여정변경 시 탑승 일자(편도기준)에 따라 성수기/비수기가 각각 새로
                                적용 되며, 변경 시점에 따라 마일리지/세금/제반 요금 등의 차액이
                                발생할 수 있습니다. 추가 금액은 결제가 필요하며, 환불 금액은 카드사
                                혹은 계좌로 자동 환불 처리됩니다.
                              </li>
                              <li>
                                여정변경을 할 경우 항공권의 유효기간은 항공권 최초 발급일로 유지
                                적용됩니다.
                              </li>
                              <li>
                                역구간으로의 변경은 불가합니다.
                                <ul>
                                  <li class="nobul col_brown2">
                                    예1) 인천-나리타-인천 왕복항공권 : 인천-나리타 탑승 후 잔여구간
                                    인천-나리타로 사용 불가
                                  </li>
                                  <li class="nobul col_brown2">
                                    예2) 인천-나리타 편도항공권 : 나리타-인천으로 역사용
                                    불가(나리타-인천 항공권으로 재발행 또는 항공권 환불 후 새로운
                                    항공권으로 발급)
                                  </li>
                                </ul>
                              </li>
                              <li>
                                이원구간(한국경유)의 경우 여정 중 첫 구간 사용 후 잔여구간을 다른
                                대노선으로 변경 시 환급 후 재공제 합니다. (환급수수료 부과) 이때,
                                이원구간 공제기준이 적용되지 않으며 대노선은 한국, 일본, 중국,
                                동남아시아/인도, 미주/북미, 유럽, 대양주/사이판/팔라우,
                                러시아/중앙아시아, 중남미, 중동/아프리카로 구분됩니다.
                              </li>
                              <li>항공권 발급 후 명의 변경은 불가 합니다.</li>
                              <li>
                                국제선의 경우 출발 전 단순 날짜/구간/시즌 변경 시 재발행 수수료가
                                부과되며, 첫 구간 사용 후 두번째 구간의 단순 날짜 변경(동일구간,
                                동일시즌)은 수수료 없이 변경 가능합니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type"
                              >마일리지 항공권<br />
                              환급 및 환급수수료 안내</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                마일리지 항공권은 현금으로 환불되지 않으며, 판매 및 교환 등을 하실
                                수 없습니다.
                              </li>
                              <li>
                                마일리지 항공권은 항공권에 명시된 분이 사용하셔야 하며, 명의 변경은
                                불가합니다.
                              </li>
                              <li>
                                회원의 사망 시 해당 회원의 마일리지 및 제반 혜택은 타인(가족
                                포함)에게 양도되지 않습니다.
                              </li>
                              <li>
                                마일리지 항공권 발권 (차상급 좌석승급 포함) 후 사용하지 않고 12개월
                                이내에 취소/환급 시 승객 1인당(티켓당)3,000마일 또는 USD 30의
                                환급수수료가 부과됩니다. 발권일로부터 12개월 이후 환급 시에는 승객
                                1인당(티켓당) 1만마일 또는 USD 100의 환급수수료가 부과됩니다.
                              </li>
                            </ul>
                            <dl>
                              <dt>[미사용 마일리지 항공권 취소/환급 안내]</dt>
                              <dd>
                                <div class="table_list_wrap">
                                  <table class="table_list tb_left">
                                    <caption>
                                      <strong>결제금액</strong>
                                      <p>
                                        구분,수수료 구분,수수료,비고,국내선,국제선,OZ,STAR로 구성된
                                        표입니다.
                                      </p>
                                    </caption>
                                    <colgroup>
                                      <col style="width: 70px" />
                                      <col style="width: 70px" />
                                      <col style="width: 160px" />
                                      <col style="width: 230px" />
                                      <col style="width: auto" />
                                    </colgroup>
                                    <thead>
                                      <tr>
                                        <th
                                          scope="col"
                                          colspan="2"
                                        >
                                          구분
                                        </th>
                                        <th scope="col">수수료 구분</th>
                                        <th scope="col">수수료</th>
                                        <th scope="col">비고</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr>
                                        <th
                                          scope="row"
                                          colspan="2"
                                          rowspan="2"
                                          class="bg_gray"
                                        >
                                          국내선
                                        </th>
                                        <td class="text_center">환급 수수료</td>
                                        <td>5,000원 또는 500마일</td>
                                        <td>온라인에서 환불 시 500마일 부과</td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left text_center">예약 부도 위약금</td>
                                        <td>15,000원 또는 1,500마일</td>
                                        <td>
                                          ∙ 예약부도 후 환불 시 1항목만 부과<br />
                                          ∙ 발권일 기준 2024년 7월 31일 이전 : 5,000원 또는 500마일
                                          징수
                                        </td>
                                      </tr>
                                      <tr>
                                        <th
                                          scope="row"
                                          rowspan="6"
                                          class="bg_gray pad_0"
                                        >
                                          국제선
                                        </th>
                                        <th
                                          scope="row"
                                          rowspan="3"
                                          class="bg_gray pad_0"
                                        >
                                          OZ
                                        </th>
                                        <td class="text_center">환급 수수료</td>
                                        <td>USD 30.00 또는 3,000마일</td>
                                        <td>
                                          온라인에서 환불 시 3,000마일 부과 <br />
                                          *전체 미사용 항공권 : 첫 출발일 기준 91일 이전 환불시
                                          미징수
                                        </td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left text_center">재발행수수료</td>
                                        <td>USD 30.00 또는 3,000마일</td>
                                        <td>
                                          온라인에서 재발행 시 USD 30.00 부과 <br />
                                          <span class="col_brown"
                                            >* 재발행시마다 부과<span></span
                                          ></span>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left text_center">예약 부도 위약금</td>
                                        <td>
                                          ∙ 탑승 Cabin 기준 징수<br />
                                          - 이코노미석 USD 120.00 또는 12,000마일<br />
                                          - 비즈니스석 USD 300.00 또는 30,000마일<br />
                                          ∙ Gate No-show penalty : USD 500.00 또는 50,000마일
                                        </td>
                                        <td>
                                          ∙ 환불/재발행수수료와 별도부과(이중부과)<br />
                                          ∙ 발권일 기준 2024년 7월 31일 이전 : USD 50.00 또는
                                          5,000마일
                                        </td>
                                      </tr>
                                      <tr>
                                        <th
                                          scope="row"
                                          rowspan="3"
                                          class="bg_gray bor_left pad_0"
                                        >
                                          STAR
                                        </th>
                                        <td class="text_center">환급 수수료</td>
                                        <td>USD 30.00 또는 3,000마일</td>
                                        <td>
                                          온라인 발권분에 한해 온라인에서 출발 전 전체 환불 시
                                          수수료 면제
                                        </td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left text_center">재발행수수료</td>
                                        <td>USD 30.00 또는 3,000마일</td>
                                        <td>USD 30.00 또는 3,000마일</td>
                                      </tr>
                                      <tr>
                                        <td class="bor_left text_center">예약 부도 위약금</td>
                                        <td>
                                          ∙ 탑승 Cabin 기준 징수<br />
                                          - 이코노미석 USD 120.00 또는 12,000마일<br />
                                          - 비즈니스석 USD 300.00 또는 30,000마일<br />
                                          ∙ Gate No-show penalty : USD 500.00 또는 50,000마일
                                        </td>
                                        <td>
                                          ∙ 환불/재발행수수료와 별도부과(이중부과)<br />
                                          ∙ 발권일 기준 2024년 7월 31일 이전 : USD 50.00 또는
                                          5,000마일
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <ul>
                                    <li class="text_type5 dis_inblock">
                                      * 예약 부도 위약금(No-show penalty) : 항공기 출발시간 이전까지
                                      확약된 항공편의 취소를 통보하지 않은 고객
                                    </li>
                                    <li class="text_type5 dis_inblock mar_b20">
                                      * Gate No-show penalty : 출국장 입장 후 자발적 미탑승 고객
                                    </li>
                                  </ul>
                                </div>
                              </dd>
                            </dl>
                            <ul class="list_type2">
                              <li>
                                유효기간 이후의 환급 위약금은 USD100.00 또는 10,000마일입니다.
                              </li>
                              <li>
                                온라인에서 취소/환급 시 수수료는 마일리지로만 부과되며, 온라인에서
                                국제선 재발행 시 수수료는 USD 30 로만 부과되며, 처리 후 수수료
                                변경은 불가합니다.
                              </li>
                              <li>
                                당일 환불 접수하는 마일리지 항공권 및 출발 7일 이전 구매 후 24시간
                                이내 환불 접수된 국제선 마일리지 항공권(마일리지 좌석승급 제외)은
                                환급 수수료를 부과하지 않습니다.
                              </li>
                              <li>
                                동일 예약번호 내 일부 인원만 환불을 원할 시 예약센터로 연락해주시기
                                바랍니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>08:00 ~ 24:00 (PST)</td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-4'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-4'] === 1 }"
                    >
                      <h4 class="hidden">스타얼라이언스</h4>
                      <div class="line_row_wrap">
                        <div
                          class="secession_banner"
                          style="padding: 20px 0px; border-bottom: 1px solid rgb(221, 221, 221)"
                        >
                          <button
                            title="새창 열림"
                            type="button"
                            @click.prevent="
                              go('/C/KR/KO/customer/notice/detail?id=CM202610120002530836')
                            "
                          >
                            <img
                              alt="제휴항공사 및 스타얼라이언스 마일리지 제휴 종료 안내 3"
                              :src="
                                image(
                                  'https://ozimg.flyasiana.com/editor/image/20261014/a475d67d-38ad-4806-8225-aea318ea893c.jpeg',
                                )
                              "
                            />
                          </button>
                        </div>
                        <dl class="line_row">
                          <dt><span class="tit pc_type">스타얼라이언스 마일리지 적립</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                아시아나항공은 스타얼라이언스의 정규 회원사로, 스타얼라이언스 항공사
                                및 기타 제휴항공사 탑승 시에도 아시아나클럽 마일리지를 적립하실 수
                                있습니다.
                              </li>
                              <li>
                                또한, 적립하신 마일리지로 스타얼라이언스 항공과 기타 제휴 항공사의
                                마일리지 항공권을 이용 하실 수 있습니다.
                              </li>
                              <li>
                                스타얼라이언스 마일리지 적립 관련 자세한 사항은 마일리지
                                적립안내에서 확인하실 수 있습니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728434"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728434')"
                                  >스타얼라이언스/제휴항공사 마일리지 적립안내</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type"
                              >스타얼라이언스 마일리지 항공권 예약 및 발급</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공권 예약 메뉴 상단에서'마일리지로 예약 적용하기' 버튼을
                                클릭하시면 마일리지 항공권 예약을 진행하실 수 있습니다.
                              </li>
                              <li>
                                아시아나클럽 회원에 한하여 본인 및 가족 회원의 마일리지 항공권
                                발급이 가능합니다. <br />
                                <span class="text_type5"
                                  >※ 항공권 예약 관련 유의사항은'항공권 예약' 안내 참고</span
                                >
                              </li>
                              <li>
                                최소 1개의 구간에서 부터 최대 6개의 구간까지 도시를 선택하여 예약이
                                가능합니다.
                              </li>
                              <li>
                                경유편(Transit)이 포함된 여정일 경우 최대 8구간까지 예약이 가능하며,
                                도시 선택 시 아래와 같이 단계적으로 진행 해 주시기 바랍니다.
                              </li>
                              <li>
                                유아(만2세 미만)의 마일리지 항공권을 원하실 경우, 온라인으로 예약이
                                불가 하오니 예약센터 (국내지역: 1588-8000, 해외지역:
                                82-2-2669-8000)를 통해 예약해 주시기 바랍니다.
                              </li>
                              <li>
                                <strong
                                  >유아(만2세 미만) 및 어린이의 경우에도 성인과 동일한 마일리지를
                                  공제합니다.</strong
                                >
                                단, 좌석을 차지하지 않는 유아의 경우 유아용 유료 항공권(성인
                                정상요금의 10%)으로 여행하실 수 있습니다. <br />
                                유아용 유료항공권은 실제 탑승하시는 항공사로 요청하여 주시기
                                바랍니다.
                              </li>
                              <li>
                                프리미엄 클래스 선택 시 홈페이지에서 예약 및 발급이 불가합니다.
                              </li>
                              <li>예약이 확약된 경우에만 홈페이지에서 발급이 가능합니다.</li>
                              <li>첫 여정의 출발 3일 전까지만 홈페이지에서 발급 가능합니다.</li>
                              <li>
                                발급 시한은 아래와 같이 적용되며, 기한 내 발급이 되지 않는 경우에는
                                예약이 취소될 수 있습니다.
                                <ul>
                                  <li>
                                    <strong>예약</strong> 시점일로부터 출발일이 96시간 이후인 경우 :
                                    예약 후 최소 72시간 내 발급
                                  </li>
                                  <li>
                                    <strong>예약</strong> 시점으로부터 출발일이 96시간 이내인 경우 :
                                    예약 후 최소 24시간 내 발급
                                  </li>
                                </ul>
                              </li>
                              <li>
                                홈페이지에서는 세계일주 보너스 항공권 공제마일 적용이 불가합니다.
                                (마일리지 공제표에 따른 각 구간별 공제)
                              </li>
                              <li>
                                스타얼라이언스 마일리지 항공권 관련 자세한 사항은 마일리지
                                적립안내에서 확인하실 수 있습니다.
                              </li>
                              <li class="no_bullet">
                                <a
                                  class="btn_arrow"
                                  data-cms-url="CM201802220000728434"
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  title="새 창 열림"
                                  href="#"
                                  @click.prevent="go('CM201802220000728434')"
                                  >스타얼라이언스 마일리지 항공권 이용안내</a
                                >
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type"
                              >스타얼라이언스 마일리지 항공권 변경 및 취소/환급</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                스타얼라이언스 마일리지로 예약한 항공권은 온라인 예약 변경이
                                불가합니다.
                              </li>
                              <li>
                                전체 미사용 항공권에 한하여 온라인 예약 취소/환급이 가능합니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 4"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 4 }"
              >
                <h4 class="hidden">할인 쿠폰 사용</h4>
                <div class="title_wrap_type3">
                  <h4 class="fl">할인 쿠폰 사용 안내</h4>
                  <div class="fr">
                    <button
                      class="btn_XS gray"
                      title="새창 열림"
                      type="button"
                      @click.prevent="
                        go('/I/KR/KO/ShowCouponList.do?couponType=ONLINE&amp;tabType=DOWNLOAD')
                      "
                    >
                      쿠폰함
                    </button>
                  </div>
                </div>
                <div class="tab_area pc_type03">
                  <div class="tab_indicator">
                    <ul>
                      <li
                        data-tabid=""
                        class=""
                        :class="{ on: selected['tab-5'] === 0 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-5'] === 0"
                          :title="selected['tab-5'] === 0 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-5'] = 0"
                          >항공권 할인쿠폰</a
                        >
                      </li>
                      <li
                        data-tabid="evoucher"
                        class=""
                        :class="{ on: selected['tab-5'] === 1 }"
                      >
                        <a
                          href="#"
                          :aria-selected="selected['tab-5'] === 1"
                          :title="selected['tab-5'] === 1 ? '선택됨' : undefined"
                          @click.prevent="selected['tab-5'] = 1"
                          >e-Voucher</a
                        >
                      </li>
                    </ul>
                  </div>
                  <div class="tab_container">
                    <div
                      v-show="selected['tab-5'] === 0"
                      class="tab_cate"
                      :class="{ on: selected['tab-5'] === 0 }"
                    >
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt><span class="tit pc_type">항공권 할인쿠폰 사용 방법</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                온라인 예약 및 결제 시에만 1회 사용 가능하며, 쿠폰을 다운로드 받거나
                                쿠폰코드를 직접 입력하여 사용할 수 있습니다.
                              </li>
                              <li>쿠폰 다운로드/사용 방법 및 기타 유의사항은 아래와 같습니다.</li>
                            </ul>
                            <dl>
                              <dt class="fo_bol mar_to20">마이아시아나 쿠폰함에서 쿠폰 다운받기</dt>
                              <dd>
                                <ul class="list_type2">
                                  <li>
                                    회원 로그인 후
                                    <a
                                      class="btn_arrow"
                                      title="새창 열림"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          '/I/KR/KO/ShowCouponList.do?couponType=ONLINE&amp;tabType=DOWNLOAD',
                                        )
                                      "
                                      >마이아시아나&gt;쿠폰함&gt;쿠폰다운로드</a
                                    >
                                    화면에서 원하는 쿠폰을 선택한 후 다운로드하세요.
                                  </li>
                                </ul>
                                <p class="img_infoBrowser">
                                  <img
                                    alt=""
                                    :src="
                                      image(
                                        'https://ozimg.flyasiana.com/editor/image/20210305/c5122b8e-d630-419a-91fb-0897ca374002.jpeg',
                                      )
                                    "
                                  />
                                </p>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">항공권 예약에서 쿠폰 사용하기</dt>
                              <dd>
                                <ul class="list_type2">
                                  <li>
                                    <a
                                      class="btn_arrow"
                                      data-cms-url="CM201802220000728255"
                                      href="#"
                                      @click.prevent="go('CM201802220000728255')"
                                      >항공권 예약</a
                                    >
                                    화면에서 원하는 여정을 입력 후'항공권 조회'를 클릭하시면 선택한
                                    여정에 사용 가능한 쿠폰을 확인하실 수 있습니다.
                                  </li>
                                  <li>
                                    쿠폰을 다운로드 하거나 보유 쿠폰을 선택하시면 할인된 가격으로
                                    예약을 진행하실 수 있습니다.
                                  </li>
                                  <li>
                                    일부 프로모션은 직접 쿠폰코드를 입력하여 쿠폰 등록 및 사용이
                                    가능합니다.
                                  </li>
                                  <li>
                                    결제 단계에서만 선택 가능한 쿠폰이 있으니 각 쿠폰의 사용 조건을
                                    참고하시기 바랍니다.
                                    <ul>
                                      <li class="nobul col_red">
                                        ※ 부가서비스 쿠폰은 옵션 선택 페이지에서만 선택/변경이
                                        가능합니다.
                                      </li>
                                    </ul>
                                  </li>
                                </ul>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">PC 항공권 예약'쿠폰 선택' 화면</dt>
                              <dd>
                                <p class="img_infoBrowser">
                                  <img
                                    alt=""
                                    :src="
                                      image(
                                        'https://ozimg.flyasiana.com/editor/image/20210305/fc9ff0e4-9553-43e6-820e-789485a788a1.jpeg',
                                      )
                                    "
                                  />
                                </p>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">Mobile 항공권 예약'쿠폰 선택' 화면</dt>
                              <dd>
                                <p class="img_infoBrowser">
                                  <img
                                    alt=""
                                    :src="
                                      image(
                                        'https://ozimg.flyasiana.com/editor/image/20210305/bf645e51-65f5-4b2d-a45b-e24d83092f41.jpeg',
                                      )
                                    "
                                  />
                                </p>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">PC 결제 단계'쿠폰 선택' 화면</dt>
                              <dd>
                                <p class="img_infoBrowser">
                                  <img
                                    alt=""
                                    :src="
                                      image(
                                        'https://ozimg.flyasiana.com/editor/image/20210305/c1a0a49c-432e-4193-8b8a-13d13c8e7590.jpeg',
                                      )
                                    "
                                  />
                                </p>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">Mobile 결제 단계'쿠폰 선택' 화면</dt>
                              <dd>
                                <p class="img_infoBrowser">
                                  <img
                                    alt=""
                                    :src="
                                      image(
                                        'https://ozimg.flyasiana.com/editor/image/20210305/0a7bbfc8-e29b-40d3-860b-47cb1cea1320.jpeg',
                                      )
                                    "
                                  />
                                </p>
                              </dd>
                            </dl>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt><span class="tit">쿠폰 사용 시 안내사항</span></dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                사용 가능한 쿠폰을 선택하시면, 할인된 가격으로 예약을 진행하실 수
                                있습니다.
                              </li>
                              <li>
                                쿠폰은 온라인에서만 사용 가능하며, 다운로드 받거나 직접 입력하여
                                사용할 수 있습니다.
                              </li>
                              <li>
                                쿠폰은 항공 운임 및 유료석/수하물 등 부가서비스에만 할인이
                                가능합니다. (유류할증료/TAX 할인 불가)
                              </li>
                              <li>
                                보유하신 쿠폰은 단 1회만 사용 가능하며, 항공권 또는 부가서비스 당
                                1개의 쿠폰만 사용 가능합니다.
                              </li>
                              <li>
                                쿠폰의 출도착지와 일치하지 않거나 사용기간이 지난 쿠폰의 경우 사용이
                                불가능합니다.
                              </li>
                              <li>
                                공동운항(코드쉐어) 및 타항공사 포함 항공권에는 쿠폰 사용이
                                불가합니다.
                              </li>
                              <li>마일리지 항공권 발권 및 좌석 승급 시에는 사용할 수 없습니다.</li>
                              <li>
                                쿠폰을 사용한 항공권의 일정을 변경할 경우, 조건에 따라 할인금액
                                재징수 및 재발행 수수료가 발생할 수 있습니다.
                              </li>
                              <li>
                                이미 구매한 항공권의 쿠폰 적용을 위해서는 소급 처리가 불가하므로
                                환불 후 재구매하여야 하며, 환불 시 환불수수료가 발생할 수 있습니다.
                              </li>
                              <li>
                                쿠폰 할인 이벤트는 사정에 따라 사전 예고 없이 변경될 수 있습니다.
                              </li>
                              <li>회원 탈퇴 시 보유중인 쿠폰은 사용할 수 없습니다.</li>
                              <li>기타 세부사항은 각 쿠폰의 사용 조건을 참고하시기 바랍니다.</li>
                              <li>
                                쿠폰을 사용한 항공권을 오프라인에서 변경하는 경우, 할인금액 재 징수
                                및 각종 수수료가 발생할 수 있습니다. (※ 결제수단 변경 포함)
                              </li>
                            </ul>
                          </dd>
                        </dl>
                      </div>
                      <div class="gray_box">
                        <div class="cont">
                          <h5 class="fl">서비스 안내</h5>
                          <div class="list_wrap">
                            <table class="table_list">
                              <caption>
                                <strong>서비스 안내</strong>
                                <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
                              </caption>
                              <colgroup>
                                <col style="width: 165px" />
                                <col style="width: 330px" />
                                <col style="width: 330px" />
                              </colgroup>
                              <thead>
                                <tr>
                                  <th scope="col">지역</th>
                                  <th scope="col">연락처</th>
                                  <th scope="col">업무시간 (현지 시간 기준)</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>한국</td>
                                  <td>
                                    +82-2-2669-8000<br />
                                    (한국 내 : 1588-8000, 02-2669-8000)
                                  </td>
                                  <td>
                                    국제선 상담 : 주중 07:00 ~ 22:00 <br />
                                    주말/공휴일 08:00 ~ 19:00 <br />
                                    국내선 상담 : 07:00 ~ 19:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>일본</td>
                                  <td>
                                    +81-3-5812-6600<br />
                                    (일본 내 : 0570-082-555)
                                  </td>
                                  <td>09:00 ~ 18:00</td>
                                </tr>
                                <tr>
                                  <td>중국</td>
                                  <td>
                                    +86-10-8451-0101<br />
                                    (중국 내 : 400-650-8000)<br />
                                    (국가번호 86 필수 입력)
                                  </td>
                                  <td>08:30 ~ 17:30</td>
                                </tr>
                                <tr>
                                  <td>미국</td>
                                  <td>+1-800-227-4262</td>
                                  <td>
                                    주중 07:00 ~ 24:00<br />
                                    주말/공휴일 08:00 ~ 24:00
                                  </td>
                                </tr>
                                <tr>
                                  <td>독일</td>
                                  <td>+49-69-9210-190</td>
                                  <td>
                                    09:00~12:30, 13:30~17:00 (독일 헤센주 법정 공휴일 포함 공휴일
                                    휴무)
                                  </td>
                                </tr>
                                <tr>
                                  <td>프랑스</td>
                                  <td>+33-1-8180-0940</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>영국</td>
                                  <td>+44-845-602-9900</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>이탈리아</td>
                                  <td>로마 : +39-06-6595-26975</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>튀르키예</td>
                                  <td>+90-212-256-4144</td>
                                  <td>월~금 09:00 ~12:00,13:00~17:00 , 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>싱가포르</td>
                                  <td>+65-6225-3866</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                                <tr>
                                  <td>시드니</td>
                                  <td>+61-2-9260-4300</td>
                                  <td>월~금 09:00 ~ 17:00, 공휴일 휴무</td>
                                </tr>
                              </tbody>
                            </table>
                            <div class="btn_wrap_leriType2">
                              <div class="left">
                                <span class="text_type1"
                                  >기타 지역은 출발지 아시아나항공 시내지점으로 문의해
                                  주십시오.</span
                                >
                              </div>
                              <div class="right">
                                <button
                                  data-cms-target="_blank"
                                  rel="noopener noreferrer"
                                  data-cms-url="CM201802220000728519"
                                  class="btn_XS white"
                                  title="새 창 열림"
                                  type="button"
                                  @click.prevent="go('CM201802220000728519')"
                                >
                                  지점연락처
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-5'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-5'] === 1 }"
                    >
                      <div class="line_row_wrap">
                        <dl class="line_row">
                          <dt>
                            <span class="tit pc_type"
                              >e-Voucher<br />
                              온라인 사용 방법 안내</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                온라인 예약 및 결제 시 사용 가능하며, 로그인 후 쿠폰함에서 보유한
                                e-Voucher를 확인하거나 직접 e-Voucher 코드를 입력하여 사용할 수
                                있습니다.
                              </li>
                              <li>e-Voucher 등록/사용 방법 및 기타 유의사항은 아래와 같습니다.</li>
                              <li>
                                비회원의 경우는 항공권 예약 후 결제단계에서 사용할 e-Voucher코드를
                                직접 입력할 수 있습니다.
                              </li>
                            </ul>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit"
                              >마이아시아나 쿠폰함에서 <br />
                              e-Voucher 확인 및<br />
                              등록하기</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                회원 로그인 후
                                <button
                                  style="vertical-align: baseline"
                                  class="link"
                                  title="새창 열림"
                                  type="button"
                                  @click.prevent="go('/I/KR/KO/ShowCouponList.do')"
                                >
                                  마이아시아나&gt;쿠폰함&gt;e-Voucher
                                </button>
                                화면에서 발급된 e-Voucher를 확인해주세요.
                              </li>
                              <li>
                                쿠폰함에서 확인할 수 없다면 알림톡 또는 이메일로 받으신
                                e-Voucher코드를 입력하고 등록해 주세요.
                              </li>
                            </ul>
                            <p class="img_infoBrowser">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/editor/image/20250408/00fbdd49-f143-40a1-9062-46673f078306.jpeg',
                                  )
                                "
                              />
                            </p>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit"
                              >항공권 예약에서<br />
                              e-Voucher 사용하기</span
                            >
                          </dt>
                          <dd>
                            <ul class="list_type2">
                              <li>
                                항공권 예약 후 결제단계에서 사용가능한 e-Voucher를 확인할 수
                                있습니다.
                              </li>
                              <li>
                                비회원의 경우, e-Voucher를 등록하지 않아도 결제단계에서 코드를
                                입력하여 사용할 수 있습니다.
                              </li>
                            </ul>
                            <p class="img_infoBrowser">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/editor/image/20260324/7c49dd70-ec16-4031-91ef-a1f7844239cd.jpeg',
                                  )
                                "
                              />
                            </p>
                          </dd>
                        </dl>
                        <dl class="line_row">
                          <dt>
                            <span class="tit"
                              >e-Voucher 사용 시<br />
                              유의사항
                            </span>
                          </dt>
                          <dd>
                            <dl>
                              <dd>
                                <ul class="list_type2">
                                  <li>
                                    e-Voucher는 발급 받으신 본인만 사용할 수 있으며, 다른 사람에게
                                    양도할 수 없습니다.
                                  </li>
                                  <li>
                                    아시아나항공 홈페이지 및 지점에서 사용할 수 있으며, 여행
                                    대리점에서는 사용할 수 없습니다.
                                  </li>
                                  <li>마일리지 항공권 및 여행사 항공권에는 사용할 수 없습니다.</li>
                                  <li>
                                    아시아나항공 항공권(공항이용료, 세금, 유류할증료 제외/ 타사
                                    연결편 또는 내항기 포함 예약 시 제외) 구매 시 또는 아시아나항공
                                    운항 구간의 초과 수하물 요금, 추가 요금 좌석 (업그레이드
                                    스탠바이 제외) 구매 시, 아시아나 인터넷 면세점 이용 시
                                    e-Voucher에 표시된 유효한 금액만큼을 할인하여 드립니다.
                                    (공동운항편 제외)
                                  </li>
                                  <li>
                                    단, 원화(KRW) 이외의 통화로 환산할 경우에는 접수일의 기준환율을
                                    적용합니다.
                                  </li>
                                  <li>발행일로부터 1년간 유효하며, 현금으로 환불할 수 없습니다.</li>
                                  <li>
                                    원하는 만큼 나눠서 사용한 후에도, 남은 금액은 유효기간 안에 다시
                                    사용할 수 있습니다.
                                  </li>
                                  <li>홈페이지 항공권 할인쿠폰과 중복으로 사용할 수 있습니다.</li>
                                </ul>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">[홈페이지 및 모바일 앱에서 사용하는 경우]</dt>
                              <dd>
                                <ul class="list_type2">
                                  <li>
                                    <b>사용 범위</b>
                                    <ul>
                                      <li>항공권(운임) 구매 (공항이용료, 세금, 유류할증료 제외)</li>
                                      <li>
                                        추가요금 부가서비스 이용료 : 추가 요금 좌석 구매, 초과
                                        수하물 요금
                                      </li>
                                      <li>
                                        아시아나 인터넷 면세점(dutyfree.flyasiana.com) 상품 구매
                                        (주류 제외)
                                      </li>
                                    </ul>
                                  </li>
                                  <li>
                                    <b>사용 방법 </b>
                                    <ul>
                                      <li>
                                        [결제 단계 &gt; 쿠폰/할인/e-Voucher]에서 조회 후 사용 가능
                                      </li>
                                    </ul>
                                  </li>
                                  <li>
                                    <b>주의사항</b>
                                    <ul>
                                      <li>
                                        로그인한 경우 다인 예약이 가능하나 e-Voucher는 로그인하신
                                        탑승객 본인만 사용 가능합니다.
                                      </li>
                                      <li>
                                        비회원은 1인만 예약, 발권, 추가요금 부가서비스 결제가
                                        가능합니다.&nbsp;
                                      </li>
                                      <li>결제수단 중 신용카드로만 결제 가능합니다.</li>
                                      <li>
                                        항공권 및 추가요금 부가서비스를 간편결제로 구매한 경우,
                                        e-Voucher를 사용하여 추가요금 부가서비스 구매가
                                        불가능합니다.
                                      </li>
                                      <li>
                                        e-Voucher 사용한 항공권의 환불 시 환불수수료로 e-Voucher가
                                        우선 사용됩니다.
                                      </li>
                                      <li>
                                        e-Voucher 사용시 국내선/국제선 온라인상 예약변경이
                                        불가합니다.
                                      </li>
                                    </ul>
                                  </li>
                                </ul>
                              </dd>
                            </dl>
                            <dl>
                              <dt class="fo_bol">
                                [아시아나항공 예약센터 및 지점에서 사용하는 경우]
                              </dt>
                              <dd>
                                <ul class="list_type2">
                                  <li>
                                    <b>사용 범위</b>
                                    <ul>
                                      <li>항공권(운임) 구매(공항이용료, 세금, 유류할증료 제외)</li>
                                      <li>
                                        항공권 변경 시 발생되는 운임 차액 및 수수료(발권수수료 제외)
                                      </li>
                                      <li>
                                        추가요금 부가서비스 이용료 : 추가 요금 좌석 구매, 초과
                                        수하물 요금 (국내공항 한정)
                                      </li>
                                      <li>해외공항 향후적용</li>
                                    </ul>
                                  </li>
                                </ul>
                              </dd>
                            </dl>
                          </dd>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <h4 class="hidden">전화/공항 예약</h4>
          <div class="visual_banner bg_visual_revInfo03">
            <div class="banner_cont">
              <p class="title">한국지역 전화 예약</p>
              <p>
                아시아나항공의 국내/국제선 구간을 전화로 예약하시는 고객께서는<br />
                신용카드로 항공권 구매가 가능하며 공항에서 직접 항공권(탑승권)을 발급 받으시면
                됩니다.
              </p>
            </div>
          </div>
          <div class="tab_area pc_type03">
            <div class="tab_indicator">
              <ul>
                <li
                  data-tabid="tab_01"
                  class=""
                  :class="{ on: selected['tab-6'] === 0 }"
                >
                  <a
                    style="height: 21px"
                    href="#"
                    :aria-selected="selected['tab-6'] === 0"
                    :title="selected['tab-6'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-6'] = 0"
                    >서비스 이용안내</a
                  >
                </li>
                <li
                  data-tabid="tab_02"
                  class=""
                  :class="{ on: selected['tab-6'] === 1 }"
                >
                  <a
                    style="height: 21px"
                    href="#"
                    :aria-selected="selected['tab-6'] === 1"
                    :title="selected['tab-6'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-6'] = 1"
                    >ARS 서비스</a
                  >
                </li>
                <li
                  data-tabid="tab_03"
                  class=""
                  :class="{ on: selected['tab-6'] === 2 }"
                >
                  <a
                    style="height: 21px"
                    href="#"
                    :aria-selected="selected['tab-6'] === 2"
                    :title="selected['tab-6'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-6'] = 2"
                    >자동예약 이용방법</a
                  >
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-6'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-6'] === 0 }"
              >
                <h4 class="hidden">서비스 이용안내</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >항공권 전화예약<br />
                        서비스 이용절차</span
                      >
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          전화로 예약(예약센터 1588-8000/02-2669-8000)과 동시에 발권을 요청하시고,
                          신용카드 번호를 알려주십시오.
                        </li>
                        <li>
                          국내선의 경우 개인 할인(장애인, 국가유공자 등) 이 가능한 경우가 있으므로
                          사전에 확인하여 주십시오.
                          <a
                            class="btn_arrow"
                            data-cms-url="CM201802220000728268"
                            data-cms-target="_blank"
                            title="새 창 열림"
                            href="#"
                            @click.prevent="go('CM201802220000728268')"
                            >국내선 운임 확인하기</a
                          >
                        </li>
                        <li>개인 할인(장애인, 국가유공자 등)은 한국출발 항공권만 가능합니다.</li>
                        <li>
                          출발 당일 신분증을 소지하시고 공항 카운터에서 항공권(탑승권)을 발급
                          받으시면 됩니다.<br />
                          (할인대상자의 경우 관련 증명서를 소지하셔야 합니다.)
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >항공권 전화예약 시<br />
                        환불 안내</span
                      >
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          출발 이전에 전화로 예약을 취소하면 결제하신 신용카드사로 환불금이
                          전송됩니다. 환불금 입금은 신용카드사의 정책에 따라 차이가 있으므로 해당
                          카드사로 문의하여 주시기 바랍니다. 국제선의 경우 항공권과 탑승권을 받으신
                          경우는 항공권과 탑승권을 가지고 아시아나 카운터나 영업소에 환불 신청을
                          하여 주십시오.
                        </li>
                        <li>
                          예약 취소 및 환불 요청 없이는 환불이 되지 않으므로 반드시 예약 취소와 환불
                          여부를 알려주시기 바랍니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >전화예약 시 사전<br />
                        좌석배정 서비스</span
                      >
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          전화(지점 방문 예약/발권 포함)로 예약 시 사전 좌석배정 요청하실 수
                          있습니다.
                          <ul>
                            <li>국내선: 항공편 출발시간 30일 전부터 24시간 전까지</li>
                            <li>국제선: 항공편 출발시간 360일 전부터 48시간 전까지</li>
                          </ul>
                        </li>
                        <li>
                          출발 당일 탑승수속을 완료하지 않으시면 사전에 예약하신 좌석이 취소될 수
                          있습니다.
                          <ul>
                            <li>국내선 출발 30분 전까지</li>
                            <li>국제선 출발 70분 전까지</li>
                          </ul>
                        </li>
                      </ul>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-6'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-6'] === 1 }"
              >
                <h4 class="hidden">ARS 서비스</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >ARS 서비스<br />
                        이용방법</span
                      >
                    </dt>
                    <dd>
                      <table class="table_form">
                        <caption>
                          <strong>ARS 서비스 이용방법 표</strong>
                          <p>Step 01,Step 02로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 121px" />
                          <col style="width: auto" />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th
                              scope="row"
                              class="NamoSE_border_show"
                            >
                              Step 01
                            </th>
                            <td class="taL">
                              아시아나항공 <span class="col_brown2">예약센터 1588-8000</span>로
                              전화를 합니다.
                            </td>
                          </tr>
                          <tr>
                            <th
                              scope="row"
                              class="NamoSE_border_show"
                            >
                              Step 02
                            </th>
                            <td class="taL">
                              ARS 자동안내
                              <div class="tab_area pc_type03 mar_to20">
                                <div class="tab_indicator">
                                  <ul>
                                    <li
                                      class=""
                                      :class="{ on: selected['tab-7'] === 0 }"
                                    >
                                      <a
                                        href="#"
                                        :aria-selected="selected['tab-7'] === 0"
                                        :title="selected['tab-7'] === 0 ? '선택됨' : undefined"
                                        @click.prevent="selected['tab-7'] = 0"
                                        >1번 국내선</a
                                      >
                                    </li>
                                    <li
                                      class=""
                                      :class="{ on: selected['tab-7'] === 1 }"
                                    >
                                      <a
                                        href="#"
                                        :aria-selected="selected['tab-7'] === 1"
                                        :title="selected['tab-7'] === 1 ? '선택됨' : undefined"
                                        @click.prevent="selected['tab-7'] = 1"
                                        >2번 국제선</a
                                      >
                                    </li>
                                    <li
                                      class=""
                                      :class="{ on: selected['tab-7'] === 2 }"
                                    >
                                      <a
                                        href="#"
                                        :aria-selected="selected['tab-7'] === 2"
                                        :title="selected['tab-7'] === 2 ? '선택됨' : undefined"
                                        @click.prevent="selected['tab-7'] = 2"
                                        >3번 영어</a
                                      >
                                    </li>
                                    <li
                                      class=""
                                      :class="{ on: selected['tab-7'] === 3 }"
                                    >
                                      <a
                                        href="#"
                                        :aria-selected="selected['tab-7'] === 3"
                                        :title="selected['tab-7'] === 3 ? '선택됨' : undefined"
                                        @click.prevent="selected['tab-7'] = 3"
                                        >4번 일본어</a
                                      >
                                    </li>
                                    <li
                                      class=""
                                      :class="{ on: selected['tab-7'] === 4 }"
                                    >
                                      <a
                                        href="#"
                                        :aria-selected="selected['tab-7'] === 4"
                                        :title="selected['tab-7'] === 4 ? '선택됨' : undefined"
                                        @click.prevent="selected['tab-7'] = 4"
                                        >5번 중국어</a
                                      >
                                    </li>
                                  </ul>
                                </div>
                                <div class="tab_container">
                                  <div
                                    v-show="selected['tab-7'] === 0"
                                    class="tab_cate"
                                    :class="{ on: selected['tab-7'] === 0 }"
                                  >
                                    <h4 class="hidden">1번 국내선</h4>
                                    <table class="table_list">
                                      <caption>
                                        <strong>ARS 1번 국내선 이용방법 표</strong>
                                        <p>1번,2번,1번,2번,3번,4번,5번,0번로 구성된 표입니다.</p>
                                      </caption>
                                      <colgroup>
                                        <col style="width: 80px" />
                                        <col style="width: auto" />
                                        <col style="width: 80px" />
                                        <col style="width: auto" />
                                      </colgroup>
                                      <tbody>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            1번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            ARS 자동 예약
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            rowspan="2"
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td
                                            rowspan="2"
                                            class="taL"
                                          >
                                            아시아나클럽 규정 및 회원정보 관련 문의
                                          </td>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            1번
                                          </th>
                                          <td class="taL">마일리지 항공권 예약</td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray bor_left NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td class="taL">
                                            아시아나클럽 규정 및 회원정보 관련 문의
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            3번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            항공편 출도착 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            4번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            운항스케줄 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            5번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            국내선 운임 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            0번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            직원 연결
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                  <div
                                    v-show="selected['tab-7'] === 1"
                                    class="tab_cate"
                                    :class="{ on: selected['tab-7'] === 1 }"
                                  >
                                    <h4 class="hidden">2번 국제선</h4>
                                    <table class="table_list">
                                      <caption>
                                        <strong>ARS 2번 국제선 이용방법 표</strong>
                                        <p>
                                          1번,2번,2번,3번,3번,1번,2번,4번,5번,0번,1번,2번,1번,2번,3번로
                                          구성된 표입니다.
                                        </p>
                                      </caption>
                                      <colgroup>
                                        <col style="width: 80px" />
                                        <col style="width: auto" />
                                        <col style="width: 80px" />
                                        <col style="width: auto" />
                                      </colgroup>
                                      <tbody>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            1번
                                          </th>
                                          <td
                                            colspan="5"
                                            class="taL"
                                          >
                                            아시아나클럽 규정 및 회원정보 관련 문의
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            rowspan="3"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td
                                            rowspan="3"
                                            class="taL"
                                          >
                                            수하물 자동안내
                                          </td>
                                          <td class="bg_gray NamoSE_border_show">1번</td>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            휴대수하물 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray bor_left NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            위탁수하물 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th class="bg_gray bor_left NamoSE_border_show">3번</th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            운송제한물품 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            rowspan="2"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            3번
                                          </th>
                                          <td
                                            rowspan="2"
                                            class="taL"
                                          >
                                            반려동물동반 규정 자동안내
                                          </td>
                                          <th class="bg_gray NamoSE_border_show">1번</th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            기내반입 규정 안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            scope="row"
                                            class="bg_gray bor_left NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            수하물위탁 규정 안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th class="bg_gray NamoSE_border_show">4번</th>
                                          <td
                                            colspan="5"
                                            class="taL"
                                          >
                                            항공편 출도착 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th class="bg_gray NamoSE_border_show">5번</th>
                                          <td
                                            colspan="5"
                                            class="taL"
                                          >
                                            운항스케줄 자동안내
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            rowspan="4"
                                            class="bg_gray NamoSE_border_show"
                                          >
                                            0번
                                          </th>
                                          <td
                                            rowspan="4"
                                            class="taL"
                                          >
                                            직원 연결
                                          </td>
                                          <th class="bg_gray NamoSE_border_show">1번</th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            항공권 구입 및 이용 문의
                                          </td>
                                        </tr>
                                        <tr>
                                          <th
                                            rowspan="2"
                                            class="bg_gray bor_left NamoSE_border_show"
                                          >
                                            2번
                                          </th>
                                          <td
                                            rowspan="2"
                                            class="taL"
                                          >
                                            마일리지 항공권<br />이용 문의
                                          </td>
                                          <th class="bg_gray bor_left NamoSE_border_show">1번</th>
                                          <td class="taL">아시아나항공편<br />이용 문의</td>
                                        </tr>
                                        <tr>
                                          <th class="bg_gray bor_left NamoSE_border_show">2번</th>
                                          <td class="taL">스타얼라이언스<br />이용 문의</td>
                                        </tr>
                                        <tr>
                                          <th class="bg_gray bor_left NamoSE_border_show">3번</th>
                                          <td
                                            colspan="3"
                                            class="taL"
                                          >
                                            아시아나항공 홈페이지에서 구매한 항공권 이용 문의
                                          </td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                  <div
                                    v-show="selected['tab-7'] === 2"
                                    class="tab_cate"
                                    :class="{ on: selected['tab-7'] === 2 }"
                                  >
                                    <h4 class="hidden">3번 영어</h4>
                                    예약 직원 연결
                                  </div>
                                  <div
                                    v-show="selected['tab-7'] === 3"
                                    class="tab_cate"
                                    :class="{ on: selected['tab-7'] === 3 }"
                                  >
                                    <h4 class="hidden">4번 일본어</h4>
                                    예약 직원 연결
                                  </div>
                                  <div
                                    v-show="selected['tab-7'] === 4"
                                    class="tab_cate"
                                    :class="{ on: selected['tab-7'] === 4 }"
                                  >
                                    <h4 class="hidden">5번 중국어</h4>
                                    예약 직원 연결
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-6'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-6'] === 2 }"
              >
                <h4 class="hidden">자동예약 이용방법</h4>
                <div class="line_row_wrap">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >국내선 자동예약 <br />
                        이용방법</span
                      >
                    </dt>
                    <dd>
                      <ul class="list_type2">
                        <li>
                          자동예약 서비스는 국내선 예약만 가능하며, 아시아나클럽 회원이신 경우에만
                          이용하실 수 있습니다.
                        </li>
                      </ul>
                      <table class="table_form">
                        <caption>
                          <strong>자동예약 이용방법</strong>
                          <p>Step 01,Step 02,Step 03로 구성된 표입니다.</p>
                        </caption>
                        <colgroup>
                          <col style="width: 121px" />
                          <col style="width: auto" />
                        </colgroup>
                        <tbody>
                          <tr>
                            <th
                              scope="row"
                              class="NamoSE_border_show"
                            >
                              Step 01
                            </th>
                            <td class="taL">
                              아시아나항공 <span class="col_brown2">예약센터 1588-8000</span>로
                              전화를 합니다.
                              <ul>
                                <li>1번 국내선 선택</li>
                                <li>1번 ARS 자동 예약 선택</li>
                              </ul>
                            </td>
                          </tr>
                          <tr>
                            <th
                              scope="row"
                              class="NamoSE_border_show"
                            >
                              Step 02
                            </th>
                            <td class="taL">
                              <ul>
                                <li>1번 편도 / 2번 왕복 선택</li>
                                <li>출발도시를 선택하세요.</li>
                                <li>도착도시를 선택하세요.</li>
                                <li>출발일자를 4자리로 입력하세요. 예) 7월 15일 0715</li>
                                <li>원하는 시간대를 2자리로 입력하세요. 예) 오후 1시 13</li>
                                <li>
                                  원하는 항공편을 입력하세요. 최대 5편까지 잔여좌석 포함하여
                                  안내합니다.
                                </li>
                                <li>
                                  좌석수 선택 최대 9좌석까지 예약 가능합니다. 왕복인 경우 동일
                                  좌석수로 예약됩니다.
                                </li>
                              </ul>
                            </td>
                          </tr>
                          <tr>
                            <th
                              scope="row"
                              class="NamoSE_border_show"
                            >
                              Step 03
                            </th>
                            <td class="taL">
                              <ul>
                                <li>아시아나 클럽 회원번호와 [*]를 입력하세요.</li>
                                <li>
                                  휴대전화번호 입력 +[*] 연락 가능한 휴대전화번호를 입력하세요.
                                </li>
                                <li>
                                  예약된 내용을 확인합니다.
                                  <ul>
                                    <li>1번 : 예약완료</li>
                                    <li>2번 : 취소</li>
                                    <li>9번 : 다시 듣기</li>
                                  </ul>
                                </li>
                                <li>
                                  직원을 연결하여 신용카드로 결제를 진행합니다.
                                  <ul>
                                    <li>0번 : 직원 연결</li>
                                    <li>1번 : 여정안내 문자 수신 요청</li>
                                    <li>#번 : 전단계 이동 # 입력</li>
                                  </ul>
                                </li>
                              </ul>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'elecTicketpopup'"
      id="elecTicketpopup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="전자항공권 여정안내서 이용안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>전자항공권 여정안내서 이용안내</h4>
          <ul class="list_type3">
            <li>
              전자항공권 여정안내서는 입출국 및 세관 통과 시 제시하도록 요구될 수 있으므로 탑승자
              본인이 필히 출력하시어 전 여행기간 동안 소지하여 주시고, 함께 제공되는 법적고지문 또한
              확인하여 주시기 바랍니다.
            </li>
            <li>
              전자항공권 여정안내서는 출력하신 후 공항에서 탑승수속을 하시거나, 아시아나항공
              홈페이지(<a
                href="http://flyasiana.com"
                target="_blank"
                rel="noopener noreferrer"
                title="새 창 열림"
                class="link_popup"
                >flyasiana.com</a
              >), 모바일 웹(<a
                href="http://m.flyasiana.com"
                target="_blank"
                rel="noopener noreferrer"
                title="새 창 열림"
                class="link_popup"
                >m.flyasiana.com</a
              >)/앱에서 인터넷 체크인 후 항공기에 탑승하실 수 있습니다.
            </li>
            <li>
              전자항공권 여정안내서상의 영문성명과 여권상의 영문성명이 일치하는지 확인하여 주시기
              바랍니다.
            </li>
            <li>
              탑승용 쿠폰 사용순서 : 탑승용 쿠폰은 여객용 쿠폰(전자항공권 여정안내서)에 명시된
              출발지로부터 순서대로 사용되어야 합니다.
            </li>
            <li>
              공동운항편의 항공권 변경 시에는 반드시 사전문의를 하셔야 하며, 운항항공사의 규정에
              따라 변경이 불가할 수도 있습니다.
            </li>
            <li>
              일부 공동운항편은 운항항공사에 따라 탑승수속 카운터가 다를 수 있으니 확인하시기
              바랍니다.
            </li>
            <li>
              공동운항편에 대한 보다 자세한 사항은 당사 홈페이지(<a
                href="http://flyasiana.com"
                target="_blank"
                rel="noopener noreferrer"
                title="새 창 열림"
                class="link_popup"
                >flyasiana.com</a
              >)을 참고하시기 바랍니다.
            </li>
          </ul>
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
      v-if="popup === 'refundpopup_jp'"
      id="refundpopup_jp"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="일본 출발 국제선 환불 및 재발행 수수료 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1050px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>일본 출발 국제선 환불 및 재발행 수수료 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="tab_area pc_type01">
              <div class="tab_indicator">
                <ul class="col02">
                  <li
                    data-tabid="tab_01"
                    class=""
                    :class="{ on: selected['tab-8'] === 0 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-8'] === 0"
                      :title="selected['tab-8'] === 0 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-8'] = 0"
                      >2026년1월20일 이전</a
                    >
                  </li>
                  <li
                    data-tabid="tab_02"
                    class=""
                    :class="{ on: selected['tab-8'] === 1 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-8'] === 1"
                      :title="selected['tab-8'] === 1 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-8'] = 1"
                      >2026년1월21일 이후</a
                    >
                  </li>
                </ul>
              </div>
              <div class="tab_container">
                <div
                  v-show="selected['tab-8'] === 0"
                  class="tab_cate"
                  :class="{ on: selected['tab-8'] === 0 }"
                >
                  <table class="table_list">
                    <caption>
                      환불 수수료
                      <p>
                        환불 수수료,예약 클래스,한국 행,한국 경유 단/중거리 행,한국 경유 유럽/호주
                        행,한국 경유 미주 행,J,C,D,Z,U,Y,B,M,H,E,Q,K,A,S,V,W,T로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col width="15%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="*" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th colspan="5">환불 수수료</th>
                      </tr>
                      <tr>
                        <th>예약 클래스</th>
                        <th>한국 행</th>
                        <th>
                          한국 경유 <br />
                          단/중거리 행
                        </th>
                        <th>
                          한국 경유<br />
                          유럽/호주 행
                        </th>
                        <th>
                          한국 경유<br />
                          미주 행
                        </th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <th>J</th>
                        <td colspan="4">무료 ※</td>
                      </tr>
                      <tr>
                        <th>C</th>
                        <td>7,500엔</td>
                        <td>10,000엔</td>
                        <td>15,000엔</td>
                        <td rowspan="4">30,000엔</td>
                      </tr>
                      <tr>
                        <th>D</th>
                        <td rowspan="3">20,000엔</td>
                        <td rowspan="3">30,000엔</td>
                        <td rowspan="3">30,000엔</td>
                      </tr>
                      <tr>
                        <th>Z</th>
                      </tr>
                      <tr>
                        <th>U</th>
                      </tr>
                      <tr>
                        <th>Y</th>
                        <td colspan="4">무료 ※</td>
                      </tr>
                      <tr>
                        <th>B</th>
                        <td rowspan="2">7,500엔</td>
                        <td rowspan="2">10,000엔</td>
                        <td rowspan="2">15,000엔</td>
                        <td rowspan="10">30,000엔</td>
                      </tr>
                      <tr>
                        <th>M</th>
                      </tr>
                      <tr>
                        <th>H</th>
                        <td rowspan="4">10,000엔</td>
                        <td rowspan="4">20,000엔</td>
                        <td rowspan="4">30,000엔</td>
                      </tr>
                      <tr>
                        <th>E</th>
                      </tr>
                      <tr>
                        <th>Q</th>
                      </tr>
                      <tr>
                        <th>K</th>
                      </tr>
                      <tr>
                        <th>A</th>
                        <td>-</td>
                        <td rowspan="4">40,000엔</td>
                        <td rowspan="4">60,000엔</td>
                      </tr>
                      <tr>
                        <th>S</th>
                        <td rowspan="4">20,000엔</td>
                      </tr>
                      <tr>
                        <th>V</th>
                      </tr>
                      <tr>
                        <th>W</th>
                      </tr>
                      <tr>
                        <th>T</th>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  v-show="selected['tab-8'] === 1"
                  class="tab_cate"
                  :class="{ on: selected['tab-8'] === 1 }"
                >
                  <table class="table_list">
                    <caption>
                      환불 수수료
                      <p>
                        환불 수수료,예약 클래스,한국 행,한국 경유 단/중거리 행,한국 경유 유럽/호주
                        행,한국 경유 미주 행,J,C,D,Z,U,Y,B,M,H,E,Q,K,A,S,V,W,T로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col width="15%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="*" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th colspan="5">환불 수수료</th>
                      </tr>
                      <tr>
                        <th>예약 클래스</th>
                        <th>한국 행</th>
                        <th>
                          한국 경유 <br />
                          단/중거리 행
                        </th>
                        <th>
                          한국 경유<br />
                          유럽/호주 행
                        </th>
                        <th>
                          한국 경유<br />
                          미주 행
                        </th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <th>J</th>
                        <td colspan="4">무료 ※</td>
                      </tr>
                      <tr>
                        <th>C</th>
                        <td>7,500엔</td>
                        <td>10,000엔</td>
                        <td>15,000엔</td>
                        <td rowspan="2">30,000엔</td>
                      </tr>
                      <tr>
                        <th>D</th>
                        <td rowspan="3">20,000엔</td>
                        <td rowspan="3">30,000엔</td>
                        <td rowspan="3">30,000엔</td>
                      </tr>
                      <tr>
                        <th>Z</th>
                        <td rowspan="2">50,000엔</td>
                      </tr>
                      <tr>
                        <th>U</th>
                      </tr>
                      <tr>
                        <th>Y</th>
                        <td colspan="4">무료 ※</td>
                      </tr>
                      <tr>
                        <th>B</th>
                        <td rowspan="2">7,500엔</td>
                        <td rowspan="2">10,000엔</td>
                        <td rowspan="2">15,000엔</td>
                        <td rowspan="10">30,000엔</td>
                      </tr>
                      <tr>
                        <th>M</th>
                      </tr>
                      <tr>
                        <th>H</th>
                        <td rowspan="4">10,000엔</td>
                        <td rowspan="8">20,000엔</td>
                        <td rowspan="8">30,000엔</td>
                      </tr>
                      <tr>
                        <th>E</th>
                      </tr>
                      <tr>
                        <th>Q</th>
                      </tr>
                      <tr>
                        <th>K</th>
                      </tr>
                      <tr>
                        <th>A</th>
                        <td>-</td>
                      </tr>
                      <tr>
                        <th>S</th>
                        <td rowspan="4">10,000엔</td>
                      </tr>
                      <tr>
                        <th>V</th>
                      </tr>
                      <tr>
                        <th>W</th>
                      </tr>
                      <tr>
                        <th>T</th>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <ul class="list_type_blt mar_to10">
              <li>단, 서비스 수수료 JPY2,500/한국홈페이지에서 구입 시 30,000원 공제</li>
            </ul>
            <div class="tab_area pc_type01 mar_to50">
              <div class="tab_indicator">
                <ul class="col02">
                  <li
                    data-tabid="tab_01"
                    class=""
                    :class="{ on: selected['tab-9'] === 0 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-9'] === 0"
                      :title="selected['tab-9'] === 0 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-9'] = 0"
                      >2026년1월20일 이전</a
                    >
                  </li>
                  <li
                    data-tabid="tab_02"
                    class=""
                    :class="{ on: selected['tab-9'] === 1 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-9'] === 1"
                      :title="selected['tab-9'] === 1 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-9'] = 1"
                      >2026년1월21일 이후</a
                    >
                  </li>
                </ul>
              </div>
              <div class="tab_container">
                <div
                  v-show="selected['tab-9'] === 0"
                  class="tab_cate"
                  :class="{ on: selected['tab-9'] === 0 }"
                >
                  <table class="table_list">
                    <caption>
                      재발행 수수료
                      <p>
                        재발행 수수료,예약 클래스,한국 행,한국 경유 단/중거리 행,한국 경유 유럽/호주
                        행,한국 경유 미주 행,J,C,D,Z,U,Y,B,M,H,E,Q,K,A,S,V,W,T로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col width="15%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="*" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th colspan="5">재발행 수수료</th>
                      </tr>
                      <tr>
                        <th>예약 클래스</th>
                        <th>한국 행</th>
                        <th>
                          한국 경유 <br />
                          단/중거리 행
                        </th>
                        <th>
                          한국 경유<br />
                          유럽/호주 행
                        </th>
                        <th>
                          한국 경유<br />
                          미주 행
                        </th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <th>J</th>
                        <td colspan="4">무료</td>
                      </tr>
                      <tr>
                        <th>C</th>
                        <td>5,000엔</td>
                        <td rowspan="4">10,000엔</td>
                        <td>15,000엔</td>
                        <td>20,000엔</td>
                      </tr>
                      <tr>
                        <th>D</th>
                        <td rowspan="2">10,000엔</td>
                        <td rowspan="3">20,000엔</td>
                        <td rowspan="3">30,000엔</td>
                      </tr>
                      <tr>
                        <th>Z</th>
                      </tr>
                      <tr>
                        <th>U</th>
                        <td>15,000엔</td>
                      </tr>
                      <tr>
                        <th>Y</th>
                        <td colspan="4">무료</td>
                      </tr>
                      <tr>
                        <th>B</th>
                        <td rowspan="2">5,000엔</td>
                        <td rowspan="6">10,000엔</td>
                        <td rowspan="2">15,000엔</td>
                        <td rowspan="2">20,000엔</td>
                      </tr>
                      <tr>
                        <th>M</th>
                      </tr>
                      <tr>
                        <th>H</th>
                        <td rowspan="4">8,000엔</td>
                        <td rowspan="4">20,000엔</td>
                        <td rowspan="8">30,000엔</td>
                      </tr>
                      <tr>
                        <th>E</th>
                      </tr>
                      <tr>
                        <th>Q</th>
                      </tr>
                      <tr>
                        <th>K</th>
                      </tr>
                      <tr>
                        <th>A</th>
                        <td>-</td>
                        <td rowspan="4">15,000엔</td>
                        <td rowspan="4">30,000엔</td>
                      </tr>
                      <tr>
                        <th>S</th>
                        <td rowspan="4">15,000엔</td>
                      </tr>
                      <tr>
                        <th>V</th>
                      </tr>
                      <tr>
                        <th>W</th>
                      </tr>
                      <tr>
                        <th>T</th>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  v-show="selected['tab-9'] === 1"
                  class="tab_cate"
                  :class="{ on: selected['tab-9'] === 1 }"
                >
                  <table class="table_list">
                    <caption>
                      재발행 수수료
                      <p>
                        재발행 수수료,예약 클래스,한국 행,한국 경유 단/중거리 행,한국 경유 유럽/호주
                        행,한국 경유 미주 행,J,C,D,Z,U,Y,B,M,H,E,Q,K,A,S,V,W,T로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col width="15%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="22%" />
                      <col width="*" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th colspan="5">재발행 수수료</th>
                      </tr>
                      <tr>
                        <th>예약 클래스</th>
                        <th>한국 행</th>
                        <th>
                          한국 경유 <br />
                          단/중거리 행
                        </th>
                        <th>
                          한국 경유<br />
                          유럽/호주 행
                        </th>
                        <th>
                          한국 경유<br />
                          미주 행
                        </th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <th>J</th>
                        <td colspan="4">무료</td>
                      </tr>
                      <tr>
                        <th>C</th>
                        <td>5,000엔</td>
                        <td rowspan="4">10,000엔</td>
                        <td>15,000엔</td>
                        <td>20,000엔</td>
                      </tr>
                      <tr>
                        <th>D</th>
                        <td rowspan="3">10,000엔</td>
                        <td rowspan="3">20,000엔</td>
                        <td rowspan="3">30,000엔</td>
                      </tr>
                      <tr>
                        <th>Z</th>
                      </tr>
                      <tr>
                        <th>U</th>
                      </tr>
                      <tr>
                        <th>Y</th>
                        <td colspan="4">무료</td>
                      </tr>
                      <tr>
                        <th>B</th>
                        <td rowspan="2">5,000엔</td>
                        <td rowspan="10">10,000엔</td>
                        <td rowspan="2">15,000엔</td>
                        <td rowspan="2">20,000엔</td>
                      </tr>
                      <tr>
                        <th>M</th>
                      </tr>
                      <tr>
                        <th>H</th>
                        <td rowspan="4">8,000엔</td>
                        <td rowspan="8">20,000엔</td>
                        <td rowspan="8">30,000엔</td>
                      </tr>
                      <tr>
                        <th>E</th>
                      </tr>
                      <tr>
                        <th>Q</th>
                      </tr>
                      <tr>
                        <th>K</th>
                      </tr>
                      <tr>
                        <th>A</th>
                        <td>-</td>
                      </tr>
                      <tr>
                        <th>S</th>
                        <td rowspan="4">8,000엔</td>
                      </tr>
                      <tr>
                        <th>V</th>
                      </tr>
                      <tr>
                        <th>W</th>
                      </tr>
                      <tr>
                        <th>T</th>
                        <td>-</td>
                        <td>-</td>
                        <td>-</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <ul class="list_type_blt mar_to10">
              <li>
                단거리 / 중거리・・・중국/동남아시아/중앙아시아/미크로네시아<br />
                단거리 : 중국, 홍콩, 타이베이, 가오슝, 울란바타르<br />
                중거리 : 동남아(홍콩, 타이베이, 가오슝 제외), 알마티, 타슈켄트, 사이판, 팔라우
              </li>
              <li>
                이전 규정
                <button
                  class="btn-link"
                  title="새창열림"
                  type="button"
                  @click.prevent="go('/C/JP/KO/customer/notice/detail?id=CM202411010002522817')"
                >
                  <span class="btn-link">[자세히 보기]</span>
                </button>
              </li>
            </ul>
            <br />

            <ul class="list_type_blt">
              <li>
                구매 후 24시간 이내 전체 미사용 항공권 환불 시, 환불 위약금 및 환불 서비스 수수료가
                면제됩니다.<br />
                (단, 당사 홈페이지(PC/모바일), APP 발권 분 한정)
              </li>
              <li>부분 사용한 항공권의 경우 사용 구간의 운임과 환불 위약금이 공제됩니다.</li>
              <li>
                두 가지 이상의 운임종류가 결합된 항공권의 경우 적용된 항공운임 및 여정의 구성에 따라
                상이한 환불 위약금이 적용될 수 있습니다.
              </li>
              <li>
                전체 미사용 항공권의 환불시는 환불 접수 시점 별 환불 위약금이 차등 적용됩니다.<br />
                단, 2024년 10월 31일 이전 항공권 재발행된 경우는 최초 발행 항공권 및 재발행된
                항공권의 부분환불 위약금 중 높은 위약금이 적용됩니다.
              </li>
              <li>유/소아 운임에 할인이 적용된 경우 환불 위약금에 동일한 할인율이 적용됩니다.</li>
              <li>
                보너스항공권은 자체의 별도 규정이 적용됩니다. 또한 여행사에서 구매하신 항공권은
                판매처에 문의하여 주시기 바랍니다.
              </li>
            </ul>
          </div>
        </div>
        <b
          ><a
            class="dim_close"
            href="#"
            aria-label="닫기"
            @click.prevent="popup = ''"
            ><span class="hidden">닫기</span></a
          ></b
        >
      </div>
    </div>
    <div
      v-if="popup === 'refundpopup'"
      id="refundpopup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="한국 출발 국제선 환불 위약금 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1050px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>한국 출발 국제선 환불 위약금 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="tab_area pc_type01">
              <div class="tab_indicator">
                <ul class="col02">
                  <li
                    data-tabid="tab_01"
                    class=""
                    :class="{ on: selected['tab-10'] === 0 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-10'] === 0"
                      :title="selected['tab-10'] === 0 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-10'] = 0"
                      >발권일 2024년 12월 1일 ~ <br />
                      2025년 12월 16일 이전</a
                    >
                  </li>
                  <li
                    data-tabid="tab_02"
                    class=""
                    :class="{ on: selected['tab-10'] === 1 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-10'] === 1"
                      :title="selected['tab-10'] === 1 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-10'] = 1"
                      >발권일 2025년 12월 17일 이후</a
                    >
                  </li>
                </ul>
              </div>
              <div class="tab_container">
                <div
                  v-show="selected['tab-10'] === 0"
                  class="tab_cate"
                  :class="{ on: selected['tab-10'] === 0 }"
                >
                  <table class="table_list">
                    <caption>
                      클래스별 마일리지 적립 기준 표
                      <p>
                        예약 클래스,1) 노선 구분,환불 위약금,재발행 수수료,전체 미사용 항공권
                        (출발일 기준 환불 접수일),부분사용 항공권,~91일 이전,90~61일 이전,60~41일
                        이전,40~21일 이전,20~11일 이전,10일 이내~,시점 무관로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 9%" />
                      <col style="width: 9%" />
                      <col style="width: 9%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th
                          scope="col"
                          rowspan="3"
                        >
                          예약 클래스
                        </th>
                        <th
                          scope="col"
                          rowspan="3"
                        >
                          1) 노선 구분
                        </th>
                        <th
                          scope="col"
                          colspan="7"
                        >
                          환불 위약금
                        </th>
                        <th
                          scope="col"
                          rowspan="3"
                        >
                          재발행 수수료
                        </th>
                      </tr>
                      <tr>
                        <th
                          scope="col"
                          colspan="6"
                        >
                          전체 미사용 항공권<br />
                          (출발일 기준 환불 접수일)
                        </th>
                        <th scope="col">
                          부분사용<br />
                          항공권
                        </th>
                      </tr>
                      <tr>
                        <th scope="col">~91일 이전</th>
                        <th scope="col">90~61일 이전</th>
                        <th scope="col">60~41일 이전</th>
                        <th scope="col">40~21일 이전</th>
                        <th scope="col">20~11일 이전</th>
                        <th scope="col">10일 이내~</th>
                        <th scope="col">시점 무관</th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          J
                        </td>
                        <td>단거리</td>
                        <td rowspan="33">없음</td>
                        <td
                          colspan="6"
                          rowspan="3"
                        >
                          없음 (단, 서비스 수수료 3만원 징수)
                        </td>
                        <td rowspan="3">없음</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          C
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">3만원</td>
                        <td>6만원</td>
                        <td>6만원</td>
                        <td>7만원</td>
                        <td>9만원</td>
                        <td>5만원</td>
                        <td>4만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>8만원</td>
                        <td>8만원</td>
                        <td>12만원</td>
                        <td>13만원</td>
                        <td>10만원</td>
                        <td>5만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>16만원</td>
                        <td>16만원</td>
                        <td>18만원</td>
                        <td>23만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          D
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>12만원</td>
                        <td>12만원</td>
                        <td>14만원</td>
                        <td>18만원</td>
                        <td>10만원</td>
                        <td>7만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>22만원</td>
                        <td>22만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>32만원</td>
                        <td>32만원</td>
                        <td>36만원</td>
                        <td>45만원</td>
                        <td>30만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          Z, U
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>12만원</td>
                        <td>12만원</td>
                        <td>14만원</td>
                        <td>18만원</td>
                        <td>10만원</td>
                        <td>7만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>22만원</td>
                        <td>22만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>32만원</td>
                        <td>32만원</td>
                        <td>36만원</td>
                        <td>45만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          Y
                        </td>
                        <td>단거리</td>
                        <td
                          colspan="6"
                          rowspan="3"
                        >
                          없음 (단, 서비스 수수료 3만원 징수)
                        </td>
                        <td rowspan="3">없음</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          B
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>6만원</td>
                        <td>6만원</td>
                        <td>7만원</td>
                        <td>9만원</td>
                        <td>5만원</td>
                        <td>4만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>8만원</td>
                        <td>8만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>7만원</td>
                        <td>5만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>16만원</td>
                        <td>16만원</td>
                        <td>18만원</td>
                        <td>23만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          M
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>6만원</td>
                        <td>6만원</td>
                        <td>7만원</td>
                        <td>9만원</td>
                        <td>5만원</td>
                        <td>4만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>8만원</td>
                        <td>8만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>7만원</td>
                        <td>5만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>16만원</td>
                        <td>16만원</td>
                        <td>18만원</td>
                        <td>23만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          H, E, Q
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>6만원</td>
                        <td>7만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>9만원</td>
                        <td>8만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>9만원</td>
                        <td>10만원</td>
                        <td>12만원</td>
                        <td>15만원</td>
                        <td>12만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>22만원</td>
                        <td>22만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          K
                        </td>
                        <td>단거리</td>
                        <td>3만원</td>
                        <td>6만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>13만원</td>
                        <td>12만원</td>
                        <td>8만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>3만원</td>
                        <td>9만원</td>
                        <td>12만원</td>
                        <td>16만원</td>
                        <td>20만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>22만원</td>
                        <td>24만원</td>
                        <td>28만원</td>
                        <td>36만원</td>
                        <td>25만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          S, V
                        </td>
                        <td>단거리</td>
                        <td>6만원</td>
                        <td>14만원</td>
                        <td>14만원</td>
                        <td>18만원</td>
                        <td>22만원</td>
                        <td>16만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>6만원</td>
                        <td>20만원</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>24만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>22만원</td>
                        <td>24만원</td>
                        <td>28만원</td>
                        <td>36만원</td>
                        <td>25만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          W, T, L
                        </td>
                        <td>단거리</td>
                        <td>6만원</td>
                        <td>14만원</td>
                        <td>14만원</td>
                        <td>18만원</td>
                        <td>22만원</td>
                        <td>16만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>6만원</td>
                        <td>20만원</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>24만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>3만원</td>
                        <td>26만원</td>
                        <td>28만원</td>
                        <td>30만원</td>
                        <td>38만원</td>
                        <td>25만원</td>
                        <td>15만원</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div
                  v-show="selected['tab-10'] === 1"
                  class="tab_cate"
                  :class="{ on: selected['tab-10'] === 1 }"
                >
                  <table class="table_list">
                    <caption>
                      클래스별 마일리지 적립 기준 표
                      <p>
                        예약 클래스,노선 구분 *,한국발 환불 위약금,재발행 수수료,전체 미사용 항공권
                        (출발일 기준 환불 접수일),부분사용 항공권,~91일
                        이전,90~61일,60~15일,14~4일,3일 이내~,시점 무관로 구성된 표입니다.
                      </p>
                    </caption>
                    <colgroup>
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 10%" />
                      <col style="width: 11%" />
                      <col style="width: 11%" />
                      <col style="width: 11%" />
                      <col style="width: 11%" />
                      <col style="width: 11%" />
                      <col />
                    </colgroup>
                    <thead>
                      <tr>
                        <th rowspan="3">예약 클래스</th>
                        <th rowspan="3">노선 구분 *</th>
                        <th colspan="6">한국발 환불 위약금</th>
                        <th rowspan="3">재발행 수수료</th>
                      </tr>
                      <tr>
                        <th colspan="5">
                          전체 미사용 항공권<br />
                          (출발일 기준 환불 접수일)
                        </th>
                        <th>
                          부분사용<br />
                          항공권
                        </th>
                      </tr>
                      <tr>
                        <th>~91일 이전</th>
                        <th>90~61일</th>
                        <th>60~15일</th>
                        <th>14~4일</th>
                        <th>3일 이내~</th>
                        <th>시점 무관</th>
                      </tr>
                    </thead>
                    <tbody class="tbody_cont">
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          J
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td
                          rowspan="3"
                          colspan="5"
                        >
                          없음 (단, 서비스 수수료 3만원 징수)
                        </td>
                        <td rowspan="3">없음</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          C
                        </td>
                        <td rowspan="3">
                          단거리<br />
                          중거리<br />
                          장거리
                        </td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>5만원</td>
                        <td>6만원</td>
                        <td>8만원</td>
                        <td>5만원</td>
                        <td>4만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">7만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>7만원</td>
                        <td>5만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">15만원</td>
                        <td>18만원</td>
                        <td>23만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          D
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>10만원</td>
                        <td>12만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                        <td>7만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>30만원</td>
                        <td>36만원</td>
                        <td>45만원</td>
                        <td>30만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          Z, U
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>10만원</td>
                        <td>12만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                        <td>7만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>30만원</td>
                        <td>36만원</td>
                        <td>45만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          Y
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td
                          rowspan="3"
                          colspan="5"
                        >
                          없음 (단, 서비스 수수료 3만원 징수)
                        </td>
                        <td rowspan="3">없음</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          B, M
                        </td>
                        <td rowspan="3">
                          단거리<br />
                          중거리<br />
                          장거리
                        </td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>5만원</td>
                        <td>6만원</td>
                        <td>8만원</td>
                        <td>5만원</td>
                        <td>4만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">7만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>7만원</td>
                        <td>5만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">15만원</td>
                        <td>18만원</td>
                        <td>23만원</td>
                        <td>15만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          H, E, Q, K
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>6만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>8만원</td>
                        <td>8만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>9만원</td>
                        <td>12만원</td>
                        <td>15만원</td>
                        <td>12만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>15만원</td>
                      </tr>
                      <tr>
                        <td
                          rowspan="3"
                          class="bg_gray"
                        >
                          S, V, T
                        </td>
                        <td>단거리</td>
                        <td rowspan="3">없음</td>
                        <td rowspan="3">3만원</td>
                        <td>7만원</td>
                        <td>9만원</td>
                        <td>11만원</td>
                        <td>8만원</td>
                        <td>8만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">중거리</td>
                        <td>10만원</td>
                        <td>12만원</td>
                        <td>15만원</td>
                        <td>12만원</td>
                        <td>10만원</td>
                      </tr>
                      <tr>
                        <td class="bor_left">장거리</td>
                        <td>20만원</td>
                        <td>24만원</td>
                        <td>30만원</td>
                        <td>20만원</td>
                        <td>15만원</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <p class="col_brown mar_to20">1) 노선 구분 :</p>
            <ul class="list_type3">
              <li class="no_bullet">단거리 : 일본, 중국, 홍콩, 타이베이, 가오슝, 울란바타르</li>
              <li class="no_bullet">
                중거리 : 동남아(홍콩, 타이베이, 가오슝 제외), 알마티, 타슈켄트, 사이판, 팔라우
              </li>
              <li class="no_bullet">장거리 : 미주, 유럽, 호주, 중동</li>
            </ul>
            <br />

            <p
              class="mar_to10"
              style="font-size: 18px"
            >
              <b>※ 이전 규정 </b>
              <button
                class="btn-link"
                title="new window"
                type="button"
                @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202410110002522566')"
              >
                [자세히 보기]
              </button>
            </p>
            <br />

            <ul class="list_type3 mar_to20">
              <li>
                출발 91일 이전에 접수되는 전체 미사용 항공권의 환불위약금 및 환불 서비스 수수료가
                면제됩니다.
              </li>
              <li>
                구매 후 24시간 이내 전체 미사용 항공권 환불 시, 환불 위약금 및 환불 서비스 수수료가
                면제됩니다.<br />
                (단, 당사 온라인플랫폼/모바일/직판 및 한국지역 대리점 발권 분 한정)
              </li>
              <li>
                부분 사용한 항공권의 경우 사용 구간의 운임과 부분사용 환불 위약금이
                공제됩니다.(부분환불 위약금 별도 확인)
              </li>
              <li>
                두 가지 이상의 운임종류가 결합된 항공권의 경우 적용된 항공운임 및 여정의 구성에 따라
                상이한 환불 위약금이 적용될 수 있습니다.
              </li>
              <li>
                전체 미사용 항공권의 환불시는 환불 접수 시점 별 환불 위약금이 차등 적용됩니다.<br />
                <span class="col_red"
                  >단, 2024년 5월 23일 이전 항공권 재발행된 경우는 최초 발행 항공권 및 재발행된
                  항공권의 부분환불 위약금 중 높은 위약금이 적용됩니다.</span
                >
              </li>
              <li>유/소아 운임에 할인이 적용된 경우 환불 위약금에 동일한 할인율이 적용됩니다.</li>
              <li>보너스항공권, 단체 항공권, 특가항공권은 자체의 별도 규정이 적용됩니다.</li>
            </ul>
          </div>
        </div>
        <b>
          <a
            class="dim_close"
            href="#"
            aria-label="닫기"
            @click.prevent="popup = ''"
            ><span class="hidden">닫기</span></a
          >
        </b>
      </div>
    </div>
    <div
      v-if="popup === 'refundmoneypopup'"
      id="refundmoneypopup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="국내선 환불 수수료 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1050px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>국내선 환불 수수료 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p style="text-align: right">[부과기준 : 편도]</p>
            <table class="table_list mar_to10">
              <caption>
                <strong>클래스별 마일리지 적립 기준 표</strong>
                <p>
                  구분,예약 클래스,환불 수수료,2024. 03. 31. 이전 발권 항공권,2024. 04. 01. 이후
                  발권 항공권로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 20%" />
                <col style="width: 20%" />
                <col style="width: 20%" />
                <col style="width: 20%" />
                <col style="width: 20%" />
              </colgroup>
              <thead>
                <tr>
                  <th
                    colspan="2"
                    rowspan="2"
                  >
                    구분
                  </th>
                  <th rowspan="2">예약 클래스</th>
                  <th colspan="2">환불 수수료</th>
                </tr>
                <tr>
                  <th>2024. 03. 31. 이전 발권 항공권</th>
                  <th>2024. 04. 01. 이후 발권 항공권</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colspan="2">비즈니스 클래스</td>
                  <td>C,U</td>
                  <td>3,000원</td>
                  <td>3,000원</td>
                </tr>
                <tr>
                  <td rowspan="3">이코노미 클래스</td>
                  <td>정상운임</td>
                  <td>Y</td>
                  <td>3,000원</td>
                  <td>3,000원</td>
                </tr>
                <tr>
                  <td class="bor_left">할인운임</td>
                  <td>A, B, M, H, E, Q, K, S, V</td>
                  <td>7,000원</td>
                  <td>8,000원</td>
                </tr>
                <tr>
                  <td class="bor_left">특가운임</td>
                  <td>L, W, T, G, F, J, D, Z, O</td>
                  <td>9,000원</td>
                  <td>12,000원</td>
                </tr>
              </tbody>
            </table>
            <ul class="list_type3 mar_to20">
              <li>
                구매 후 24시간 이내 미사용 항공권 전체를 항공기 출발 전 환불하는 경우 환불 수수료가
                면제됩니다.
              </li>
              <li>마일리지 항공권, 단체 항공권, 프로모션 항공권은 별도 규정이 적용됩니다.</li>
              <li>
                아시아나항공 홈페이지/모바일앱 및 예약센터를 제외한 여행사 등을 통해 구입하신
                항공권은 발권처별로 별도 규정이 적용될 수 있습니다.
              </li>
            </ul>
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
      v-if="popup === 'refundarrivalpopup'"
      id="refundarrivalpopup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="미주 출/도착편 비정상 운항시, 환불 절차 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1050px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>미주 출/도착편 비정상 운항시, 환불 절차 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p>
              미국 교통부(U.S DOT) "환불 및 기타 소비자 보호" 정책 강화에 따라<br />
              비정상 운항시 <b>항공권 및 유료 부가 서비스 요금</b>에 대한 환불 규정 및 절차를 아래와
              같이 안내드립니다.
            </p>
            <br />

            <ol class="list_type2">
              <li>적용 일자 : 2024년 10월 28일부</li>
              <li>적용 노선 : 미주 출발 및 도착편</li>
              <li>적용 대상 : 항공권 및 유료 부가 서비스 요금</li>
              <li>
                적용 기준
                <p>1) 결항</p>
                <p>2) 심각한 지연 또는 변경</p>
                <ul class="pop_list">
                  <li>6시간 이상 조발 또는 연착되는 경우</li>
                  <li>출발 또는 도착 공항이 변경된 경우</li>
                  <li>추가 연결 지점이 생기는 경우</li>
                  <li>하위 등급 좌석으로 변경되는 경우</li>
                  <li>장애가 있는 승객이 원래 일정과 다른 연결 공항을 통과하게 되는 경우</li>
                  <li>장애가 있는 승객에서 접근성이 줄어드는 대체 항공기가 제공되는 경우</li>
                </ul>
              </li>
              <li>
                환불 진행 절차
                <p class="list_box">
                  <span>1)</span>
                  <span>
                    환불 안내 : 비정상 운항 및 환불 권리에 대해 예약시 제공한 연락처(문자/e-mail)를
                    통해 안내 <br />
                    (고객 안내를 위해 예약시 반드시 정확한 본인 연락처 제공 요망)</span
                  >
                </p>
                <p>2) 환불 상세</p>
                <ul class="pop_list">
                  <li>환불 규정 : 환불 수수료 및 기타 수수료 면제하여 환불 (환불:구매처)</li>
                  <li>
                    환불 기한 : 환불 접수 후 신용카드 및 간편결제는 영업일 기준 7일 이내, 기타 결재
                    수단은 20일 이내 환불 제공 <br />
                    (단,신용카드/간편결제의 경우 카드사별로 환불일 상이)
                  </li>
                </ul>
              </li>
              <li>
                기타 : 환불의 대안으로 당사는 고객명의 Credit을 제안할 수 있음 (유효기간:
                발행일로부터 5년)
              </li>
            </ol>
          </div>
        </div>
        <b>
          <a
            class="dim_close"
            href="#"
            aria-label="닫기"
            @click.prevent="popup = ''"
            ><span class="hidden">닫기</span></a
          >
        </b>
      </div>
    </div>
    <div
      v-if="popup === 'browserNotipopup'"
      id="browserNotipopup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="브라우저별 팝업 설정 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>브라우저별 팝업 설정 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="tab_area pc_type01">
              <div class="tab_indicator">
                <ul class="col03">
                  <li
                    class=""
                    :class="{ on: selected['tab-11'] === 0 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-11'] === 0"
                      :title="selected['tab-11'] === 0 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-11'] = 0"
                      ><span>Chrome</span></a
                    >
                  </li>
                  <li
                    class=""
                    :class="{ on: selected['tab-11'] === 1 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-11'] === 1"
                      :title="selected['tab-11'] === 1 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-11'] = 1"
                      ><span>Firefox</span></a
                    >
                  </li>
                  <li
                    class=""
                    :class="{ on: selected['tab-11'] === 2 }"
                  >
                    <a
                      style="height: 63px"
                      href="#"
                      :aria-selected="selected['tab-11'] === 2"
                      :title="selected['tab-11'] === 2 ? '선택됨' : undefined"
                      @click.prevent="selected['tab-11'] = 2"
                      ><span>Safari</span></a
                    >
                  </li>
                </ul>
              </div>
              <div class="tab_container">
                <div
                  v-show="selected['tab-11'] === 0"
                  class="tab_cate"
                  :class="{ on: selected['tab-11'] === 0 }"
                >
                  <h4 class="hidden">Chrome</h4>
                  <section class="info_section">
                    <h5>1. 팝업 차단 안내 시 해제하기</h5>
                    <p class="txt_description">
                      검색창 우측 끝 팝업 차단 아이콘을 클릭,'사이트의 팝업을 항상 허용' 선택
                    </p>
                    <p class="img_description">
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/img_infoBrowser_set03.png')
                        "
                      />
                    </p>
                  </section>
                  <section class="info_section">
                    <h5>2. 팝업 차단 항상 해제하기</h5>
                    <p class="txt_description">
                      메뉴 &gt; 설정 &gt; 고급설정표시 &gt; 개인정보 &gt; 콘텐츠 설정 &gt; 팝업 &gt;
                      허용 사이트 추가
                    </p>
                    <p class="img_description">
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/img_infoBrowser_set04.png')
                        "
                      />
                    </p>
                  </section>
                </div>
                <div
                  v-show="selected['tab-11'] === 1"
                  class="tab_cate"
                  :class="{ on: selected['tab-11'] === 1 }"
                >
                  <h4 class="hidden">Firefox</h4>
                  <section class="info_section">
                    <h5>1. 팝업 차단 안내 시 해제하기</h5>
                    <p class="txt_description">
                      브라우저 상단 팝업 차단 안내 &gt; 설정 &gt; 팝업창 허가
                    </p>
                    <p class="img_description">
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/img_infoBrowser_set05.png')
                        "
                      />
                    </p>
                  </section>
                  <section class="info_section">
                    <h5>2. 팝업 차단 항상 해제하기</h5>
                    <p class="txt_description">
                      메뉴 &gt; 설정 &gt; 내용 &gt; 팝업창 차단 해제 또한 예외처리 등록
                    </p>
                    <p class="img_description">
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/img_infoBrowser_set06.png')
                        "
                      />
                    </p>
                  </section>
                </div>
                <div
                  v-show="selected['tab-11'] === 2"
                  class="tab_cate"
                  :class="{ on: selected['tab-11'] === 2 }"
                >
                  <h4 class="hidden">Safari</h4>
                  <section class="info_section">
                    <h5>1. 팝업 차단 안내 시 해제하기</h5>
                    <p class="txt_description">
                      환경설정 &gt; 보안 &gt; 팝업에서'윈도우 차단' 옵션 체크 해제
                    </p>
                    <p class="img_description">
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/img_infoBrowser_set07.png')
                        "
                      />
                    </p>
                  </section>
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
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
    <div
      v-if="popup === 'CardCenter'"
      id="CardCenter"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="카드사별 고객상담센터 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>카드사별 고객상담센터 안내</h4>
          <p class="pop_tit st3 mar_b20">
            신용카드 관련 상담은 해당 카드사의 고객상담센터를 이용해주시기 바랍니다.
          </p>
          <table class="table_list">
            <caption>
              <strong>카드사별 고객상담센터 표</strong>
              <p>카드사,홈페이지,전화번호로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 180px" />
              <col style="width: auto" />
              <col style="width: 180px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">카드사</th>
                <th scope="col">홈페이지</th>
                <th scope="col">전화번호</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>현대카드</td>
                <td>
                  <a
                    href="http://www.hyundaicard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.hyundaicard.com</a
                  >
                </td>
                <td>1577-6000</td>
              </tr>
              <tr>
                <td>하나카드</td>
                <td>
                  <a
                    href="http://www.hanaskcard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.hanaskcard.com</a
                  >
                </td>
                <td>1800-1111</td>
              </tr>
              <tr>
                <td>NH농협카드</td>
                <td>
                  <a
                    href="https://card.nonghyup.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >https://card.nonghyup.com</a
                  >
                </td>
                <td>1644-4000</td>
              </tr>
              <tr>
                <td>롯데카드</td>
                <td>
                  <a
                    href="http://www.lottecard.co.kr"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.lottecard.co.kr</a
                  >
                </td>
                <td>1588-8100</td>
              </tr>
              <tr>
                <td>삼성카드</td>
                <td>
                  <a
                    href="http://www.samsungcard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.samsungcard.com</a
                  >
                </td>
                <td>1588-8700</td>
              </tr>
              <tr>
                <td>비씨카드</td>
                <td>
                  <a
                    href="http://www.bccard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.bccard.com</a
                  >
                </td>
                <td>1588-4000</td>
              </tr>
              <tr>
                <td>씨티카드</td>
                <td>
                  <a
                    href="http://www.citibank.co.kr"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.citibank.co.kr</a
                  >
                </td>
                <td>1566-1000</td>
              </tr>
              <tr>
                <td>국민카드</td>
                <td>
                  <a
                    href="http://www.kbcard.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="새창으로 이동"
                    class="btn_arrow"
                    >http://www.kbcard.com</a
                  >
                </td>
                <td>1588-1688</td>
              </tr>
            </tbody>
          </table>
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
