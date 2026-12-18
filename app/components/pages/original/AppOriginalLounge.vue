<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const airport = ref({
  code: typeof route.query.airportCd === 'string' ? route.query.airportCd : 'ICN',
  name:
    typeof route.query.airportCd === 'string' && route.query.airportCd !== 'ICN'
      ? route.query.airportCd
      : '인천 공항',
})
function chooseAirport(value: { code: string; name: string }) {
  airport.value = value
  popup.value = ''
}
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
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <form
      id="frmSearch"
      name="search"
      @submit.prevent="showNotice()"
    ></form>
    <h3>라운지 이용</h3>
    <div
      v-if="airport.code === 'ICN'"
      class="tab_wrap3"
      data-tabtype="link"
    >
      <ul class="tab_head t3">
        <li class="on">
          <a
            title="선택됨"
            style="height: 63px"
            href="#"
            @click.prevent=""
            ><span>국내외 라운지 안내</span></a
          >
        </li>
        <li>
          <a
            style="height: 63px"
            href="#"
            @click.prevent="
              go(
                'https://flyasiana.com/C/KR/KO/travel/airport/asiana-first?menuId=CM201804090000731958',
              )
            "
            ><span>인천공항 제2여객터미널</span></a
          >
        </li>
        <li>
          <a
            style="height: 63px"
            href="#"
            @click.prevent="
              go(
                'https://flyasiana.com/C/KR/KO/travel/airport/asiana-business?menuId=CM201804090000731958',
              )
            "
            ><span>인천공항 제1여객터미널</span></a
          >
        </li>
      </ul>
      <div class="tab_content">
        <div class="tab_cont on">
          <div class="inner">
            <h4 class="hidden">국내외 라운지 안내</h4>

            <h4 class="mar_to0">아시아나 라운지 이용 대상</h4>
            <p class="fsz_18">
              <strong>아시아나항공/스타얼라이언스 정기 운항편으로 출발하시는</strong>
            </p>
            <ul class="list_type2 mar_to10">
              <li>비즈니스 클래스 탑승객</li>
              <li>아시아나클럽 플래티늄 / 다이아몬드플러스 / 다이아몬드 회원 및 동반 1인</li>
              <li>스타얼라이언스 골드 등급 회원 및 동반 1인</li>
            </ul>
            <h4>해외 제휴 라운지 이용 대상</h4>
            <p class="fsz_18"><strong>아시아나항공 정기 운항편으로 출발하시는</strong></p>
            <ul class="list_type2 mar_to10">
              <li>비즈니스 클래스 탑승객</li>
              <li>아시아나클럽 플래티늄 / 다이아몬드플러스 / 다이아몬드 회원 및 동반 1인</li>
              <li>
                스타얼라이언스 골드 등급 회원 및 동반 1인
                <ul>
                  <li>
                    전세계 스타얼라이언스 라운지를 확인하시기 바랍니다. &nbsp;<a
                      title="새창"
                      class="link_popup"
                      href="http://www.staralliance.com/en/web/staralliance/lounge-finder"
                      target="_blank"
                      rel="noopener noreferrer"
                      >스타얼라이언스 라운지</a
                    >
                  </li>
                  <li>
                    제휴 라운지는 해외 공항 사정에 따라 아시아나 라운지와 다른 서비스 조건이 적용될
                    수 있습니다.
                  </li>
                </ul>
              </li>
              <li
                class="no_bullet"
                style="text-indent: -13px"
              >
                ※ 부정기편의 경우, 비즈니스 클래스와 우수회원에게 제공되는 라운지 혜택이
                미제공됩니다.
              </li>
            </ul>

            <h4>라운지 조회</h4>
            <p class="txt_sub">출발 공항의 라운지 위치 및 정보를 확인하세요.</p>
            <div class="total_search_input alC mar_to20">
              <button
                id="btn_allAirport"
                class="btn_inquiry"
                title="공항 선택 레이어팝업 열기"
                type="button"
                @click.prevent="popup = 'allAirport'"
              >
                <span
                  id="airportNm1"
                  class="placeholder"
                >
                  {{ airport.name }}
                </span>
              </button>

              <button
                id="search"
                class="btn_M red"
                type="button"
                @click="popup = 'allAirport'"
              >
                조회
              </button>
            </div>

            <p
              id="cntnntNm"
              class="total_search"
            >
              <span
                id="airportNm2"
                class="col_red"
                >{{ airport.name }}</span
              >
              라운지에 대한 조회 결과입니다.
            </p>
            <div class="line_row_wrap">
              <dl class="line_row">
                <dt>
                  <span class="tit">라운지명</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>대한항공 라운지(2터미널), 아시아나 라운지(1터미널)</li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">위치</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      제 2 여객터미널(대한항공 라운지 / 아시아나항공 정기 운항편 이용 고객) <br />□
                      프레스티지 라운지 서편 : 248번 탑승구 맞은 편 위층(4F) <br />□ 프레스티지
                      라운지 동편 좌측 : 253번 탑승구 맞은 편 위층(4F) <br />□ 프레스티지 라운지
                      동편 우측 : 253번 탑승구 맞은 편 위층(4F) <br />□ 프레스티지 라운지 서편 가든
                      : 218번 탑승구 맞은 편 위층(4F) <br />□ 프레스티지 라운지 동편 가든 : 281번
                      탑승구 맞은 편 위층(4F)
                      <br />
                      <br />제 1 여객터미널(아시아나 라운지 / 스타얼라이언스 정기 운항편 이용 고객)
                      <br />□ 비즈니스 스위트 라운지 : 11번 탑승구 근처 <br />□ 비즈니스 라운지
                      센트럴 : 26번 탑승구 근처 <br />□ 비즈니스 라운지 웨스트 : 42번 탑승구 근처
                      <br />※ 비즈니스 라운지 이스트 운영 종료(2026년 10월 1일부)
                      <br />
                      <br />
                      <br />
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">운영시간</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      제 2 여객터미널(대한항공 라운지) <br />□ 프레스티지 라운지 서편 : 04:00 ~
                      23:30 <br />□ 프레스티지 라운지 동편 좌측 : 06:00 ~ 22:00 <br />□ 프레스티지
                      라운지 동편 우측 : 06:00 ~ 22:00 <br />□ 프레스티지 라운지 서편 가든 : 04:00 ~
                      22:00 <br />□ 프레스티지 라운지 동편 가든 : 06:00 ~ 22:00
                      <br />
                      <br />제 1 여객터미널(아시아나 라운지) <br />□ 비즈니스 스위트 라운지 <br />
                      -수요일/금요일/일요일 : 14:00 ~ 익일 01:00 <br />
                      -월요일/화요일/목요일/토요일 : 14:00 ~ 18:00 <br />□ 비즈니스 라운지 센트럴 :
                      06:00 ~ 23:30 <br />□ 비즈니스 라운지 웨스트 : 06:00 ~ 23:30
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">운영주체</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>대한항공(2터미널), 아시아나항공(1터미널)</li>
                  </ul>
                </dd>
              </dl>
            </div>

            <div class="gray_box">
              <h5>유의사항</h5>
              <ul class="list_type2">
                <li>
                  공동운항인 경우, 구매 항공사가 아닌 운항하는 항공사의 라운지 입장 규정을 따릅니다.
                  다만, 아시아나클럽 회원 우대 차원에서 다이아몬드 등급 이상의 회원께서
                  아시아나항공에서 발권한 티켓으로
                  <b class="col_red"
                    >에어부산/에어서울 공동운항편을 탑승하는 경우, 한국 출발 시 아시아나 운영
                    비즈니스 라운지에 한하여 라운지 서비스를 제공</b
                  >
                  드립니다. 동일 탑승편의 1인을 동반하실 수 있습니다.
                </li>
                <li>
                  공동운항편 탑승시 탑승항공사가 아시아나항공일 경우에만 탑승 클래스 및 당사
                  우수회원 등급(스타 골드 이상)에 의해 라운지 입장 자격이 주어집니다.
                </li>
                <li>모든 라운지 이용 손님은 2세 미만의 유아만 무료 동반 가능합니다.</li>
                <li>
                  라운지 제휴카드는 아시아나항공 운항편 탑승시 아시아나 운영 비즈니스 라운지에
                  한하여 사용 가능합니다. 라운지 제휴 카드 이용 고객께서는
                  <b class="col_red"
                    >사전에 해당카드사를 통해 입장 조건 및 서비스 비용을 미리 확인하여 주시기
                    바랍니다</b
                  >. 모든 제휴 카드는 양도 사용이 불가하며 반드시 당일 출발의 탑승권 및 실물 카드
                  혹은 카드사에서 발급된 모바일 카드 (캡처된 이미지나 카드번호 만으로 불가) 를
                  소지하여 라운지 입장이 가능합니다. 카드사에서 추후 고객에게 청구 하는 서비스
                  비용은 아시아나항공에서 환불 불가합니다.
                </li>
                <li>
                  모든 라운지는 출발 운항편을 기준하며 반드시 당일 출발 예정의 탑승권을 소지하여
                  고객이 출국하는 터미널의 라운지만을 사용하실 수 있습니다.
                </li>
                <li>
                  외부 음식물은 라운지로 반입할 수 없으며, 라운지에서의 흡연 (전자담배 포함)은
                  엄격히 금지됩니다.
                </li>
                <li>
                  <b
                    >반려동물 동반시 모두가 함께 편안한 시간이 되도록 다음과 같은 유의사항에 협조
                    부탁드립니다.</b
                  >&nbsp; <br />
                  1) 예방접종을 완료한 반려동물만 출입 가능하며, 입장시 접종 확인을 요청드릴 수
                  있습니다.<br />
                  2) 반려동물은 반드시 운송 용기 안에 있어야 하고, 라운지 내에서 지정된 공간에서만
                  머물러야 합니다.<br />
                  3) 반려동물과 함께 취식하는 것은 제한되므로 식사는 홀을 이용해 주시기 바랍니다.<br />
                  4) 다른 승객이나 반려동물끼리 서로 접촉하지 않도록 충분한 거리를 유지해주시기
                  바랍니다.
                </li>
                <li>
                  모든 입장 자격은 중복 적용이 불가하며 라운지 이용권 또한 양도 사용이 불가합니다.
                </li>
                <li>
                  동반자는 초대 손님과 함께 라운지에 입장/재입장해야 하며 재입장 시 최초 입장한
                  동일인으로 제한합니다.
                </li>
                <li>라운지 좌석 사정에 따라 이용이 제한될 수 있습니다.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p
      v-if="airport.code !== 'ICN'"
      class="original-guide__unavailable"
    >
      선택하신 공항의 상세 본문은 보존되지 않았습니다.<button
        class="btn_M white mar_le15"
        @click="popup = 'allAirport'"
      >
        공항 다시 선택
      </button>
    </p>
    <AppOriginalAirportDialog
      :open="popup === 'allAirport'"
      :selected-code="airport.code"
      @close="popup = ''"
      @select="chooseAirport"
    />
  </AppOriginalGuide>
</template>
