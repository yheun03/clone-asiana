<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
function selectTab(index: number) {
  navigateTo({ path: route.path, query: index ? { tab: index } : {} })
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>수하물 보상</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col02">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              title="선택됨"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/baggage-compensation"
              @click.prevent="selectTab(0)"
              ><span>수하물 보상 책임</span></NuxtLink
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
              to="/guide/baggage-compensation?tab=1"
              @click.prevent="selectTab(1)"
              ><span>수하물 보상 기준</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">수하물 보상 책임</h4>
          <div class="visual_banner baggage_reward small_type">
            <div class="banner_cont">
              아시아나항공은 수하물을 운송, 보관 및 관리하는 과정에서 회사의 고의 또는 과실로
              수하물에 손해가 발생한 경우에 한하여 보상 책임을 집니다.
            </div>
          </div>
          <h4>수하물 보상 책임에 대한 안내</h4>
          <ul class="list_type2">
            <li>
              위탁수하물에 대한 아시아나항공의 책임한도는 바르샤바 협약이 적용되는 운송인 경우
              킬로그램당 250 프랑스 골드프랑 또는 그 상당액 (미화 약 20.00불)이며, 몬트리올 협약이
              적용되는 운송인 경우 1인당 SDR 1,519(특별인출권)로 합니다.
            </li>
            <li>
              예외적으로 사전에 보다 높은 가격을 신고하고 종가 요금을 지불한 경우에 아시아나항공의
              책임 한도는 신고 가격을 근거로 합니다.
            </li>
            <li class="col_brown">
              수하물에 손상이 있거나 내용품이 분실된 경우에는 수하물을 인도받으신 날로부터 7일 내에,
              수하물이 지연 또는 분실된 경우에는 항공사에 수하물을 위탁하신 날로부터 21일 내에 해당
              항공사에 서면으로 신고하셔야 합니다.
            </li>
          </ul>
          <h4>‘보상에서 제외, 약관에 의한 제한된 보상’</h4>
          <p class="txt_sub">
            다음의 경우에는 이용 구간에 따라 보상에서 제외 되거나, 운송약관 또는 몬트리올협약에 의한
            제한된 보상이 실시됩니다.
          </p>
          <ul class="list_type2 mar_to10">
            <li>
              회사가 손해 방지를 위하여 필요한 제반 조치를 취하였거나 또는 불가항력적인 사유로
              인하여 조치를 취할 수 없었음이 입증될 경우
            </li>
            <li>고객에 의한 사고 또는 과실로 손해가 발생한 경우</li>
            <li>
              너무 무겁거나 가방 용량에 비해 무리하게 내용품을 넣은 경우의 수하물 파손 (수하물
              파손에 동반한 내용품 파손 및 분실 포함)
            </li>
            <li>보안검색 과정에서 발생한 잠금 장치 파손이나 X-ray 통과로 인한 필름 손상</li>
            <li>
              정상적으로 수하물을 취급하는 과정에서 발생한 경미한 긁힘, 마모, 눌림, 흠집, 얼룩 등
            </li>
            <li>
              아래와 같이 위탁수하물로의 운송이 금지되는 물품으로 반드시 기내 반입 휴대수하물로
              운송되어야 할 물품
              <ul>
                <li>파손되기 쉬운 물품이거나 부패하기 쉬운 물품, 악기류 등</li>
                <li>건강과 관련된 의약품</li>
                <li>
                  노트북 컴퓨터, 휴대폰, 카메라, 캠코더, MP3플레이어 등 고가의 개인 전자제품 또는
                  데이터
                </li>
                <li>
                  현금, 보석이나 귀금속, 유가증권, 계약서, 논문과 같은 서류, 여권, 신분증, 열쇠,
                  견본(샘플), 골동품 등 가치를 따지기 어려운 물건
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">수하물 보상</h4>
          <div class="visual_banner baggage_reward small_type">
            <div class="banner_cont">
              아시아나항공은 수하물을 운송, 보관 및 관리하는 과정에서 회사의 고의 또는 과실로
              수하물에 손해가 발생한 경우에 한하여 보상 책임을 집니다.
            </div>
          </div>
          <h4>수하물 보상 기준</h4>
          <ul class="list_type2">
            <li>
              항공사에 위탁한 수하물의 분실, 파손 및 도난의 보상한도는 탑승하신 노선의 적용 협약에
              따라 kg당 USD 20 또는 손님당 1,519 SDR입니다.
            </li>
            <li>
              단, 사전에 고가품임을 신고하고 종가요금을 지불한 경우 신고가격으로 보상하고 초과
              수하물 요금을 지불하였을 경우에는 지불한 중량을 기준으로 보상하는 것을 원칙으로 하고
              있습니다.
            </li>
            <li>
              "SDR(SPECIAL DRAWING RIGHT)"이란 국제통화기금이 정한 특별 인출권을 말합니다. SDR로
              표시된 금액을 각국 통화로 환산하는 경우, 소송의 경우에는 법원의 최종 판결 일에 유효한
              해당 통화와의 환율을 적용하고 소송 이외의 경우에는 지불해야 할 보상금액이 합의된 날에
              유효한 해당 통화와의 환율을 적용합니다.
            </li>
          </ul>
          <div class="btn_area mar_to15">
            <button
              id="btn_rtbRule"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'baggageRefund'"
            >
              미주 출/도착편 수하물 지연 환불 규정 보기
            </button>
          </div>
          <h4>유형별 보상 기준</h4>
          <table class="table_list tb_type2">
            <caption>
              <strong>유형별 보상 기준 표</strong>
              <p>분실 및 도난,파손 및 손상,인도지연로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 214px" />
              <col style="width: auto" />
            </colgroup>
            <tbody>
              <tr>
                <th
                  class="NamoSE_border_show"
                  scope="row"
                >
                  분실 및 도난
                </th>
                <td>
                  <ul class="list_type2">
                    <li>
                      위탁수하물의 사고에 있어서 당사의 책임은 탑승하신 노선의 적용 협약에 따라 kg당
                      USD 20 또는 손님당 1,519 SDR로 합니다.<br />
                      단, 사전에 고가품임을 신고하고 종가요금을 지불한 경우 신고가격으로 배상하고
                      초과 수하물 요금을 지불하였을 경우에는 지불한 중량을 기준으로 보상하는 것을
                      원칙으로 합니다.
                    </li>
                    <li>
                      중량에 의한 배상 가능액(USD 20/kg)과 손님의 실제 손해액 중 낮은 액수를
                      보상합니다.
                    </li>
                    <li>
                      중량은 손님의 항공권 Bag Check난에 기재된 중량이나, Auto Bag Tag일 경우 Bag
                      Tag상에 기록된 중량을 근거로 합니다.
                    </li>
                    <li>
                      항공권에 중량이 기재되지 아니한 경우나 분실 수하물의 중량 산정 불가시 손님이
                      직접 작성한 분실 수하물 물품 명세서를 바탕으로 IATA가 제정한 Table of Weight를
                      참고하여 무게를 산정합니다.
                    </li>
                    <li>
                      일부 분실의 경우에는 손님의 항공권이나 Bag Tag상에 기재된 중량에서 실제 인도된
                      수하물의 중량을 공제하여 실제 도난 중량에 의한 배상 가능액과 손님 청구액 중
                      낮은 쪽으로 보상됩니다.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  class="NamoSE_border_show"
                  scope="row"
                >
                  파손 및 손상
                </th>
                <td>
                  <ul class="list_type2">
                    <li>
                      <span class="col_brown">수선(Repair)</span> : 수리비 영수증을 근거로 수리비를
                      보상합니다. Wet Damage의 경우도 세탁비 영수증을 근거로 보상합니다.
                    </li>
                    <li>
                      <span class="col_brown">현금배상 또는 현품구입 보상</span> : 수리 불가시
                      파손된 수하물의 원 구입가액에 연간 10%씩 감가상각액을 공제한 금액 내에서
                      신품을 구입하여 주거나, 현금으로 지급합니다. 단, 파손된 수하물은 회수를
                      원칙으로 합니다.
                    </li>
                    <li>
                      파손 및 손상에 관한 배상도 탑승하신 노선의 적용 협약의 보상 한도가 적용됩니다.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  class="NamoSE_border_show"
                  scope="row"
                >
                  인도지연
                </th>
                <td>
                  <ul class="list_type2">
                    <li>
                      수하물 지연&nbsp;도착 시 손님의 요구에 의거 1인당 1회에 한하여 일용품
                      구입비(Daily Necessity Fee)를 지급할 수 있습니다.<br />
                      단, 다른 손님에 의해 짐을 수령하지 못한 경우에는 제외됩니다.
                    </li>
                    <li>
                      지급된 일용품 구입비는 수하물이 분실, 도난으로 판명되어 보상 처리하여야 할
                      경우 총 보상금에서 공제됩니다.
                    </li>
                    <li>일용품 구입비 지급 시 도착지가 거주지인 손님의 경우는 제외됩니다.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'baggageRefund'"
      id="baggageRefund"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="미주 출/도착편 수하물 지연 도착시, 초과 수하물 요금 환불 규정"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 900px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>미주 출/도착편 수하물 지연 도착시, 초과 수하물 요금 환불 규정</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p class="mar_b10">
              아래와 같이 미국 교통부 (U.S DOT) 의 초과 수하물 요금 환불 규정이 적용됩니다.&nbsp;
            </p>
            <ul class="list_type_c">
              <li>
                <span class="num">1.</span
                ><span>적용 일자 : 2024년 10월 28일부 (미국 도착편 기준)</span>
              </li>
              <li><span class="num">2.</span><span>적용 노선 : 미주 출발 및 도착편</span></li>
              <li>
                <span class="num">3.</span
                ><span
                  >초과 수하물 요금을 결제한 수하물은 다음과 같은 환불 기준이 적용됩니다.
                </span>
                <ul>
                  <li>
                    <span class="num">1)</span
                    ><span
                      >기준 시간 이내에 수하물 인도가 되지 않을 경우, 지불하신 초과 수하물 요금이
                      환불됩니다.</span
                    ><br />

                    <p style="margin: 10px 0px">[기준 시간]</p>
                    <ul>
                      <li>
                        <span class="num">-</span
                        ><span>미주 노선 12시간 이하 운항편 : 15시간 이내 수하물 인도</span>
                      </li>
                      <li>
                        <span class="num">-</span
                        ><span>미주 노선 12시간 초과 운항편 : 30시간 이내 수하물 인도</span>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <span class="num">2)</span
                    ><span
                      >수하물 지연 도착 시, 도착지 수하물 직원에게 지연 신고 접수를 해주시기
                      바랍니다.
                    </span>
                  </li>
                  <li>
                    <span class="num">3)</span
                    ><span>자세한 내용은 도착지 수하물 직원의 안내를 받아 주시기 바랍니다.</span>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          @click.prevent="popup = ''"
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
  </AppOriginalGuide>
</template>
