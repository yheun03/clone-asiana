<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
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
const selected = ref<Record<string, number>>({ 'controls-0': 0 })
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
    <h3>공항안내</h3>
    <div class="visual_banner tour_info small_type">
      <div class="banner_cont">
        취항지 공항의 카운터 위치 및 시설 정보, 공항서비스를<br />
        확인하실 수 있습니다.
      </div>
    </div>
    <div class="total_search_input alC">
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
        >{{ airport.name }}</span>의 조회 결과입니다.
    </p>
    <div
      v-if="airport.code === 'ICN'"
      class="tab_wrap3"
    >
      <ul class="tab_head t4">
        <li :class="{ on: selected['controls-0'] === 0 }">
          <a
            style="height: 63px"
            href="#"
            :aria-selected="selected['controls-0'] === 0"
            :title="selected['controls-0'] === 0 ? '선택됨' : undefined"
            @click.prevent="selected['controls-0'] = 0"
            ><span>공항정보</span></a
          >
        </li>
        <li :class="{ on: selected['controls-0'] === 1 }">
          <a
            style="height: 63px"
            href="#"
            :aria-selected="selected['controls-0'] === 1"
            :title="selected['controls-0'] === 1 ? '선택됨' : undefined"
            @click.prevent="selected['controls-0'] = 1"
            ><span>체크인</span></a
          >
        </li>
        <li :class="{ on: selected['controls-0'] === 2 }">
          <a
            style="height: 63px"
            href="#"
            :aria-selected="selected['controls-0'] === 2"
            :title="selected['controls-0'] === 2 ? '선택됨' : undefined"
            @click.prevent="selected['controls-0'] = 2"
            ><span>라운지</span></a
          >
        </li>
        <li :class="{ on: selected['controls-0'] === 3 }">
          <a
            style="height: 63px"
            href="#"
            :aria-selected="selected['controls-0'] === 3"
            :title="selected['controls-0'] === 3 ? '선택됨' : undefined"
            @click.prevent="selected['controls-0'] = 3"
            ><span>환승절차</span></a
          >
        </li>
      </ul>
      <div class="tab_content pad_to15">
        <div
          v-show="selected['controls-0'] === 0"
          class="tab_cont"
          :class="{ on: selected['controls-0'] === 0 }"
        >
          <div class="inner">
            <h4 class="hidden">공항정보</h4>
            <div class="line_row_wrap bor_no">
              <dl class="line_row">
                <dt>
                  <span class="tit">공항명</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>인천국제공항 제 2 여객터미널</li>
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
                      서울 시청 기준 서쪽으로 약 60km&nbsp;

                      <a
                        id="btn_Map"
                        class="link_popup"
                        href="#"
                        @click.prevent="archiveDialog = '지도 보기'"
                        >지도 보기</a
                      >
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">웹사이트</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      <a
                        href="http://www.airport.kr/"
                        target="_blank"
                        rel="noopener noreferrer"
                        title="새창"
                        >http://www.airport.kr/</a
                      >
                    </li>
                  </ul>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div
          v-show="selected['controls-0'] === 1"
          class="tab_cont"
          :class="{ on: selected['controls-0'] === 1 }"
        >
          <div class="inner">
            <h4 class="hidden">체크인</h4>
            <div class="line_row_wrap bor_no">
              <dl class="line_row">
                <dt>
                  <span class="tit">체크인 카운터</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      ★ 제 2 여객터미널 3층
                      <br />
                      <br />□ G1 - G16, H1 - H16 <br />▷ 셀프 백드랍( Self Bag Drop)
                      <br />
                      <br />□ H21 - H35 , J2 - J10 <br />▷ 이코노미 클래스 체크인 승객 짐 부치는 곳
                      (Bag Drop Only) <br />▷ 연결 항공편 이용 승객(Connection Flight)
                      <br />
                      <br />□ J1 <br />▷ 교통약자 전용 카운터 (Special Assistance Only)
                      <br />
                      <br />□ J11 - J16 <br />▷ 아시아나 클럽 다이아몬드회원 <br />▷ 아시아나 클럽
                      골드 회원 <br />▷ 스타 얼라이언스 골드 회원 <br />▷ 기업 회원
                      <br />
                      <br />□ J17 - J18 <br />▷ 직원 전용 (Staff Only)
                      <br />
                      <br />□ J21 - J23 <br />▷ 발권카운터
                      <br />
                      <br />□ J24 - J35 <br />▷ 비즈니스 클래스 <br />▷ 아시아나 클럽 플래티늄 회원
                      <br />▷ 아시아나 클럽 다이아몬드 플러스 회원
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">카운터 운영시간</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      □ Open : 05시 이후 상시 운영 (셀프 백드랍 : 04시 40분 Open)
                      <br />
                      <br />□ Close : 마지막 항공편 출발시간 50분 전 까지
                      <br />
                      <br />※ 26년 10월 25일 부 OZ132(인천- 후쿠오카)편 전용카운터 운영 <br />
                      - 출발시간 : 06시 10분 <br />
                      - 전용카운터 Open : 04시 - 05시20분 <br />
                      - 비즈니스 클래스 및 아시아나 클럽 우수회원 : H35 - H37 <br />
                      - 일반석 수하물 전용 : H1- H16
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">키오스크 이용 가능 여부</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      <img
                        alt="사용 가능"
                        :src="image('https://flyasiana.com/C/pc/image/sub/ico_reissue.png')"
                      />&nbsp;<a
                        class="link_popup mar_le10"
                        title="새창열림"
                        href="#"
                        @click.prevent="go('CM201802220000728290')"
                        >키오스크 안내</a
                      >
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit"
                    >모바일 탑승권 사용<br />
                    가능 여부</span
                  >
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      <img
                        alt="사용 가능"
                        :src="image('https://flyasiana.com/C/pc/image/sub/ico_reissue.png')"
                      />&nbsp;<a
                        class="link_popup mar_le10"
                        title="새창열림"
                        href="#"
                        @click.prevent="go('CM201802220000728287')"
                        >온라인 체크인 안내</a
                      >
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">비자정보</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      <a
                        class="btn_arrow"
                        title="새창열림"
                        href="http://www.iatatravelcentre.com/passport-visa-health-travel-document-requirements.htm"
                        target="_blank"
                        rel="noopener noreferrer"
                        >비자정보 안내</a
                      >
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">지점연락처</span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      82-32-744-2135 <br />● 예약 및 티켓 문의 : 1588-8000 <br />● 수하물 사고 :
                      bag@flyasiana.com
                      <br />
                      <br />
                    </li>
                  </ul>
                </dd>
              </dl>
            </div>
          </div>
        </div>

        <div
          v-show="selected['controls-0'] === 2"
          class="tab_cont"
          :class="{ on: selected['controls-0'] === 2 }"
        >
          <div class="inner">
            <h4 class="hidden">라운지</h4>
            <div class="line_row_wrap bor_no">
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
          </div>
        </div>

        <div
          v-show="selected['controls-0'] === 3"
          class="tab_cont"
          :class="{ on: selected['controls-0'] === 3 }"
        >
          <div class="inner">
            <h4 class="hidden">환승절차</h4>
            <div class="line_row_wrap bor_no">
              <dl class="line_row">
                <dt>
                  <span class="tit">
                    국내선 <span class="icon_arrow"><span class="hidden">에서 </span></span> 국제선
                  </span>
                </dt>
                <dd>
                  <ul class="list_type2 no_bullet">
                    <li>
                      ★ 김포공항 국내선 → 인천공항 국제선 <br />도착(2층) - 수하물 수취(1층) -
                      인천공항(버스/공항철도 이용) - 탑승수속(3층 카운터) - 보안검색 - 출국심사 -
                      출발 게이트
                      <br />
                      <br />★ 최소 연결 시간 <br />□ 김포공항 국내선 → 인천공항 국제선(아시아나항공)
                      : 2시간 30분 <br />□ 김포공항 국내선 → 인천공항 국제선(타항공사) : 2시간 55분
                      <br />□ 인천공항 제 2 여객터미널 국내선 ↔ 인천공항 제 2 여객터미널 국제선 :
                      1시간 10분
                    </li>
                  </ul>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">
                    국제선 <span class="icon_arrow"><span class="hidden">에서 </span></span> 국제선
                  </span>
                </dt>
                <dd>
                  <dl>
                    <dt>절차</dt>
                    <dd>
                      ★ 제 1 여객터미널 : 제 2 여객터미널 제외 항공사 <br />★ 제 2 여객터미널 : OZ,
                      KE, LJ, BX, RS, AF, AM, CI, DL, GA, KL, MF, SK
                      <br />
                      <br />★ 제 2 여객터미널 → 제 2 여객터미널 <br />□ 도착 게이트 (2층) <br />□
                      녹색 환승 사인 따라 이동 <br />□ 환승 보안검색대 (2층) <br />□ 환승카운터로
                      이동 (2층→3층) <br />□ 출발게이트로 이동 (3층)
                      <br />
                      <br />★ 제 2 여객터미널 → 탑승동 <br />□ 도착 게이트 (2층) <br />□ 녹색 환승
                      사인 따라 이동 <br />□ 오렌지색 셔틀 트레인 탑승 (지하1층) <br />□ 환승
                      보안검색대 (2층) <br />□ 3층 환승 카운터로 이동 (2층 → 3층)
                      <br />
                      <br />★ 제 2 여객터미널 → 제 1 여객터미널 <br />□ 도착 게이트 (2층) <br />□
                      녹색 환승 사인 따라 이동 <br />□ 오렌지색 셔틀 트레인 탑승 (지하1층) <br />□
                      파란색 셔틀 트레인으로 환승 (지하1층) <br />□ 환승 보안검색대 (2층) <br />□
                      환승카운터로 이동 (2층) <br />□ 3층 출발게이트로 이동 (2층 → 3층) <br />□ 3층
                      출발 게이트로 이동 (3층)
                      <br />
                      <br />★ 탑승동 → 제 2 여객터미널 <br />□ 도착 게이트 (2층) <br />□ 녹색 환승
                      사인 따라 이동 <br />□ 파란색 셔틀 트레인 탑승 (지하1층) <br />□ 환승
                      보안검색대 (2층) <br />□ 환승카운터로 이동 (2층→3층) <br />□ 출발게이트로 이동
                      (3층)
                      <br />
                      <br />★ 제 1 여객터미널 → 제 2 여객터미널 <br />□ 도착 게이트 (2층) <br />□
                      녹색 환승 사인 따라 이동 <br />□ 환승 보안검색대 (2층 → 3층) <br />□ 파란색
                      셔틀 트레인 탑승 (지하1층) <br />□ AUTO 환승 게이트 통과 (지하1층) <br />□
                      오렌지색 셔틀 트레인 탑승 (지하1층) <br />□ 하차 후 3층 환승 카운터 이동 (3층)
                    </dd>
                  </dl>

                  <dl>
                    <dt>주의사항</dt>
                    <dd>터미널 간 이동 주의</dd>
                  </dl>

                  <dl>
                    <dt>최소 연결 시간</dt>
                    <dd>
                      ★ 제 2 여객터미널 ↔ 제 2 여객터미널 : 1 시간 10 분 <br />□ 아시아나항공 ↔
                      아시아나항공 : 60분 <br />★ 제 2 여객터미널 ↔ 제 1 여객터미널 : 1 시간 30 분
                      <br />★ 제 1 여객터미널 ↔ 제 1 여객터미널 : 1 시간 10 분
                      <br />
                      <br />★ 인천공항 국제선 ↔ 김포공항 국제선 <br />□ 아시아나항공 → 아시아나항공
                      : 3 시간 <br />□ 아시아나항공 → 타항공사 연결 : 4시간
                    </dd>
                  </dl>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">
                    국제선 <span class="icon_arrow"><span class="hidden">에서 </span></span> 국내선
                  </span>
                </dt>
                <dd>
                  <dl>
                    <dt>절차</dt>
                    <dd>
                      ★ 인천공항 국제선 → 김포공항 국내선 <br />도착(2층) - 입국심사 - 수하물
                      수취(1층) - 세관 검사 - 김포공항(버스/공항철도 이용) - 탑승수속(국내선 터미널
                      2층 카운터) - 보안검색(3층) - 출발 게이트
                    </dd>
                  </dl>

                  <dl>
                    <dt>주의사항</dt>
                    <dd>
                      <ul class="list_type2 no_bullet">
                        <li>★ 김포국제공항 승객은 입국 및 수하물 수취 후 김포국제공항으로 이동</li>
                      </ul>
                    </dd>
                  </dl>

                  <dl>
                    <dt>최소 연결 시간</dt>
                    <dd>
                      ★ 제 2 여객터미널 국제선 ↔ 제 2 여객터미널 국내선 : 1시간 10분
                      <br />
                      <br />★ 인천공항 국제선 → 김포공항 국내선 <br />□ 아시아나항공 → 아시아나항공
                      : 2시간 50분 <br />□ 아시아나항공 → 타항공사 연결 : 2시간 40분
                    </dd>
                  </dl>
                </dd>
              </dl>

              <dl class="line_row">
                <dt>
                  <span class="tit">환승 연결 수하물</span>
                </dt>
                <dd>
                  <dl>
                    <dd>
                      <ul class="list_type2 no_bullet">
                        <li>
                          ★ 24시간 이내 인 경우 국제선-국제선 연결 가능 <br />□ 최종 목적지까지 연결
                          <br />
                          <br />★ 국제선 - 국내선 연결 <br />□ 수하물 수취 후 국내선 카운터에서
                          재수속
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
    <p
      v-if="airport.code !== 'ICN'"
      class="original-guide__unavailable"
    >
      선택하신 공항의 상세 본문은 보존되지 않았습니다.
    </p>
    <AppOriginalAirportDialog
      :open="popup === 'allAirport'"
      :selected-code="airport.code"
      @close="popup = ''"
      @select="chooseAirport"
    />
  </AppOriginalGuide>
</template>
