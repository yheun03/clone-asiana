<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const tooltip = ref(-1)
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'faq-1': 0,
  'faq-2': 0,
  'faq-3': 0,
  'faq-4': 0,
  'faq-5': 0,
  'faq-6': 0,
  'faq-7': 0,
  'faq-8': 0,
  'faq-9': 0,
  'faq-10': 0,
  'faq-11': 0,
  'faq-12': 0,
  'faq-13': 0,
  'faq-14': 0,
  'faq-15': 0,
  'faq-16': 0,
  'faq-17': 0,
  'faq-18': 0,
  'faq-19': 0,
  'faq-20': 0,
  'faq-21': 0,
  'faq-22': 0,
  'faq-23': 0,
  'faq-24': 0,
  'faq-25': 0,
  'faq-26': 0,
  'faq-27': 0,
  'faq-28': 0,
  'faq-29': 0,
  'faq-30': 0,
  'faq-31': 0,
  'faq-32': 0,
  'faq-33': 0,
  'page-34': 0,
  'page-35': 0,
  'step-36': 0,
  'step-37': 0,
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
    <h3>사전 체크인</h3>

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
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/online-check-in"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>온라인 체크인</span></NuxtLink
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
              to="/guide/online-check-in?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>오토체크인</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">온라인 체크인</h4>
          <div class="visual_banner online">
            <div class="banner_cont">
              <p class="title">온라인 체크인이란?</p>
              홈페이지나 모바일 앱에서<br />
              빠른 사전 수속이 가능합니다. 홈/모바일 탑승권 허용 공항에서는,<br />
              사전에 발급받은 탑승권으로 바로 게이트로 가실 수 있습니다.
            </div>
          </div>
          <div class="gray_box info_box">
            <div class="left">
              <p class="txt">공항 도착 전 체크인을 마치고, 편안하고 여유롭게 떠나세요!</p>
            </div>
            <div class="right">
              <button
                title="새 창 열림"
                class="btn_popup2 red"
                data-cms-target="_blank"
                data-cms-url="CM201802220000728273"
                type="button"
                @click.prevent="go('CM201802220000728273')"
              >
                지금 체크인하기
              </button>
            </div>
          </div>
          <h4>이용 안내</h4>
          <table class="table_list tb_left">
            <caption>
              <strong>온라인 체크인 이용안내 표</strong>
              <p>구분,이용시간,이용노선,이용대상,국내선,전 노선,국제선로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 160px" />
              <col style="width: 440px" />
              <col style="width: 160px" />
              <col style="width: 420px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">이용시간</th>
                <th scope="col">이용노선</th>
                <th scope="col">이용대상</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  국내선
                </th>
                <td>출발 24시간 ~ 30분 전까지</td>
                <th
                  rowspan="2"
                  scope="row"
                >
                  전 노선
                </th>
                <td rowspan="2">항공권 결제가 완료된 전자항공권(E-Ticket)소지 고객</td>
              </tr>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  국제선
                </th>
                <td>
                  출발48시간 ~ 1시간 전까지<br />
                  * 미주노선(사이판 포함)은 출발24시간 전부터
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type2 mar_to10">
            <li>이용 제한 노선 : 부산 출발 국내선 및 일부 부정기편</li>
            <li>
              이용 제한 대상 : 타사 항공기로 운항하는 공동운항편 이용 고객, 국내선 이용 시 성인을
              동반하지 않는 만13세 이상~만19세 미만의 단독 미성년자 고객
            </li>
          </ul>
          <h4>모바일 탑승권 예시</h4>
          <div class="checkin_mobile_boardingpass">
            <p class="img1">모바일 탑승권 예시 화면</p>
            <p class="img2">모바일 탑승권으로 게이트 입장</p>
          </div>
          <h4 class="mar_bo0">체크인 이용 방법</h4>
          <div class="step_slide_wrap mar_to50 stepSlider1">
            <ol class="step_slide_menu">
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-36'] === 0 }"
                  :title="selected['step-36'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['step-36'] = 0"
                  ><span>01</span>탑승일 입력</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-36'] === 1 }"
                  :title="selected['step-36'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['step-36'] = 1"
                  ><span>02</span>좌석/마일리지</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-36'] === 2 }"
                  :title="selected['step-36'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['step-36'] = 2"
                  ><span>03</span>여행서류 입력(국제선)</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-36'] === 3 }"
                  :title="selected['step-36'] === 3 ? '선택됨' : undefined"
                  @click.prevent="selected['step-36'] = 3"
                  ><span>04</span>체크인 완료</a
                >
              </li>
            </ol>
            <a
              class="btn_arr before"
              href="#"
              @click.prevent="selected['step-36'] = (selected['step-36']! + 3) % 4"
              ><span class="hidden">이전으로</span></a
            >
            <div class="step_slide_content checkin">
              <div class="left">
                <div class="left_inner">
                  <div
                    v-show="selected['step-36'] === 0"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">01 탑승일 입력</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>01</span>홈페이지나 모바일의 “체크인” 메뉴에서<br />
                        예약번호
                        <div class="tooltip_wrap">
                          <a
                            class="btn_info"
                            href="#"
                            :aria-expanded="tooltip === 0"
                            @click.prevent="tooltip = tooltip === 0 ? -1 : 0"
                            >도움말</a
                          >
                          <div
                            class="layer_tooltip type2"
                            style="width: 280px"
                            :style="{ display: tooltip === 0 ? 'block' : 'none' }"
                          >
                            <div class="inner">
                              <p class="fsz_18">
                                6자리 영문/숫자<br />
                                (예: AA1B2C)
                              </p>
                            </div>
                            <a
                              class="tooltip_close"
                              href="#"
                              @click.prevent="tooltip = -1"
                            >
                              <span class="hidden">닫기</span>
                            </a>
                          </div>
                        </div>
                        또는 항공권번호
                        <div class="tooltip_wrap">
                          <a
                            class="btn_info"
                            href="#"
                            :aria-expanded="tooltip === 1"
                            @click.prevent="tooltip = tooltip === 1 ? -1 : 1"
                            >도움말</a
                          >
                          <div
                            class="layer_tooltip type2"
                            style="min-width: 190px"
                            :style="{ display: tooltip === 1 ? 'block' : 'none' }"
                          >
                            <div class="inner">
                              <p class="fsz_18">
                                13자리 숫자<br />
                                (예: 9881231231234)
                              </p>
                            </div>
                            <a
                              class="tooltip_close"
                              href="#"
                              @click.prevent="tooltip = -1"
                            >
                              <span class="hidden">닫기</span>
                            </a>
                          </div>
                        </div>
                        와 탑승일을 입력하세요
                      </dt>
                      <dd>로그인이나 회원가입 없이 이용 가능합니다.</dd>
                      <dd>
                        예약 시 마일리지 번호를 입력한 경우 ‘예약조회’에서도<br />
                        해당 예약의 체크인을 바로 시작할 수 있습니다.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-36'] === 1"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">02 좌석/마일리지</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>02</span> 원하는 좌석을 선택하거나 변경할 수 있습니다.<br />
                        마일리지 번호를 입력할 수 있습니다. (선택사항)
                      </dt>
                      <dd>
                        사전 예약 가능한 좌석이 이미 다른 승객에 의해 모두 배정된 경우는<br />
                        공항에서 좌석배정이 가능합니다.
                      </dd>
                      <dd>
                        공항 사정, 항공기 교체 등의 부득이한 사유로 사전 예고 없이 예약하신<br />
                        좌석이 변경될 수 있습니다.
                      </dd>
                      <dd>
                        출발 당일 탑승수속을 완료하지 않으시면 사전에 예약하신 무료 좌석이 취소될 수
                        있습니다.<br />
                        • 국내선 출발 30분 전까지<br />
                        • 국제선 출발 70분 전까지
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-36'] === 2"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">03 여행서류 입력(국제선)</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>03</span>정확한 여권정보와 필수 여행서류(체류지 주소 등)를<br />
                        입력하세요. (국제선)
                      </dt>
                      <dd>
                        정확한 여권정보를 입력하지 않으실 경우, 출도착지 사전 심사 결과에 따라<br />
                        체크인이 불가합니다.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-36'] === 3"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">04 체크인 완료</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>04</span>체크인을 마친 후, 탑승권 발급 또는<br />
                        체크인 변경/취소가 가능합니다.
                      </dt>
                      <dd>
                        온라인 체크인 마감시간 전까지 탑승권 재발급, 좌석 및 정보 변경,<br />
                        체크인 취소가 가능합니다.
                      </dd>
                      <dd>
                        홈/모바일 탑승권 발급 허용공항이 아닌 경우 공항의 전용 카운터에서<br />
                        실물 탑승권을 받아 주십시오.
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div class="right">
                <div class="right_inner">
                  <div
                    v-show="selected['step-36'] === 0"
                    class="step_slide_cont"
                  >
                    <img
                      alt="01 출발일 입력 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_online_step01_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-36'] === 1"
                    class="step_slide_cont"
                  >
                    <img
                      alt="02 좌석/마일리지 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_online_step02_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-36'] === 2"
                    class="step_slide_cont"
                  >
                    <img
                      alt="03 여행서류 입력(국제선) 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_online_step03_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-36'] === 3"
                    class="step_slide_cont"
                  >
                    <img
                      alt="04 체크인 완료 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_online_step04_ko.png')
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
            <a
              class="btn_arr next"
              href="#"
              @click.prevent="selected['step-36'] = (selected['step-36']! + 1) % 4"
              ><span class="hidden">다음으로</span></a
            >
          </div>
          <h4 class="mar_bo10">온라인 체크인 후 탑승권 발급 허용 공항</h4>
          <p class="txt_sub">
            다음 공항을 출발하는 항공편은
            <span class="col_brown2">홈/모바일탑승권만으로 바로 출국장 입장이 가능</span>합니다.
          </p>
          <table class="table_list tb_left mar_to30">
            <caption>
              <strong>온라인 체크인 후 탑승권 발급 허용 공항 표</strong>
              <p>지역,출발 공항,국내,유럽,일본,미주,기타지역로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 980px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">지역</th>
                <th scope="col">출발 공항</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  국내
                </th>
                <td>
                  전 공항 (인천공항, 김포공항, 제주공항, 광주공항, 여수공항, 대구공항, 청주공항)
                </td>
              </tr>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  유럽
                </th>
                <td>
                  런던(LHR), 프랑크푸르트(FRA), 바르셀로나(BCN), 파리(CDG), 로마(FCO),
                  이스탄불(IST), 프라하(PRG), 밀라노(MXP), 부다페스트(BUD)
                </td>
              </tr>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  일본
                </th>
                <td>
                  도쿄나리타(NRT), 도쿄하네다(HND), 오사카(KIX), 후쿠오카(FUK), 나고야(NGO),
                  삿포로치토세(CTS), 오키나와(OKA), 센다이(SDJ), 미야자키(KMI), 고베(UKB)
                </td>
              </tr>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  미주
                </th>
                <td>뉴욕(JFK), 로스앤젤레스(LAX)</td>
              </tr>
              <tr>
                <th
                  class="bg_gray"
                  scope="row"
                >
                  기타지역
                </th>
                <td>타이베이(TPE), 베이징(PEK), 시드니(SYD), 홍콩(HKG), 방콕(BKK)</td>
              </tr>
            </tbody>
          </table>
          <br />

          <p>※ 각국 정부 정책 및 공항 상황에 따라 탑승권 발급이 중단 될 수 있습니다.</p>
          <h4>온라인 체크인 후 공항 이용 방법</h4>
          <div class="tab_area pc_type02">
            <div class="tab_indicator">
              <ul>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 0"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 0"
                    >국내선</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >국제선</a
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
                <h4 class="hidden">국내선</h4>
                <div class="icon_row type01">
                  <ul>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">01</span
                        ><span class="icoset_m tourprepare ico_ckin_01"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>온라인 체크인 및 탑승권 발급</dt>
                          <dd>
                            체크인 최종 단계에서 편리한 발급 방법을 택하여 사전에 탑승권을
                            준비해주세요. (중복 및 재발급 가능)
                          </dd>
                        </dl>
                        <p class="text_type7 mar_to20">탑승권을 준비하는 방법 (택1)</p>
                        <ol>
                          <li>1. E-mail로 받은 홈탑승권(PDF) 출력하기</li>
                          <li>
                            2. 문자(SMS) 또는 카카오 알림톡으로 받은 링크 클릭하여 모바일 탑승권
                            보기
                          </li>
                          <li>
                            3. 앱에서 체크인 후, ‘탑승권 조회’ 클릭하여 모바일 탑승권 앱 저장하기
                          </li>
                        </ol>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">02</span
                        ><span class="icoset_m tourprepare ico_ckin_02"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>공항 도착</dt>
                          <dd>
                            부칠 짐이 없을 때 : 준비해온 탑승권을 가지고, 출발장으로 바로
                            이동합니다.
                          </dd>
                          <dd>
                            부칠 짐이 있을 때 : 온라인 체크인 전용 카운터에서 출발 30분 전까지 짐을
                            부치고, 출발장으로 이동합니다. <br />
                            <span class="col_red"
                              >*국내선 항공기 출발 20분 전까지 출발장에 입장하지 않을 경우, 탑승이
                              제한될 수 있습니다.</span
                            >
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">03</span
                        ><span class="icoset_m tourprepare ico_ckin_03"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>보안검색</dt>
                          <dd>
                            출발장 입구에서 보안 요원에게 탑승권과 신분증(주민등록증/운전면허증/여권
                            등)을 제시한 후, 게이트 안내 용지를 수령합니다.
                          </dd>
                          <dd>보안 검색 후 탑승구로 이동합니다.</dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">04</span
                        ><span class="icoset_m tourprepare ico_ckin_04"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>항공기 탑승</dt>
                          <dd>
                            원활한 탑승 확인을 위하여, 탑승권을 개별 소지하여 주십시오. (모바일
                            탑승권은 가급적 본인 단말기에 저장)
                          </dd>
                          <dd>출발 20분전 탑승이 시작되고, 출발 10분전에 탑승이 마감됩니다.</dd>
                          <dd>
                            정시운항을 위하여 탑승시각에 맞춰 해당 탑승구에서 대기하여 주시기
                            바랍니다.
                          </dd>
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
                <h4 class="hidden">국제선</h4>
                <div class="icon_row type01">
                  <ul>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">01</span
                        ><span class="icoset_m tourprepare ico_ckin_01"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>온라인 체크인 및 탑승권 발급</dt>
                          <dd>
                            체크인 최종 단계에서 편리한 발급 방법을 택하여 사전에 탑승권을
                            준비해주세요. (중복 및 재발급 가능)
                          </dd>
                        </dl>
                        <p class="text_type7 mar_to20">탑승권을 준비하는 방법 (택1)</p>
                        <ol>
                          <li>1. E-mail로 받은 홈탑승권(PDF) 출력하기</li>
                          <li>
                            2. 문자(SMS) 또는 카카오 알림톡으로 받은 링크 클릭하여 모바일 탑승권
                            보기
                          </li>
                          <li>
                            3. 앱에서 체크인 후, ‘탑승권 조회’ 클릭하여 모바일 탑승권 앱 저장하기
                          </li>
                        </ol>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">02</span
                        ><span class="icoset_m tourprepare ico_ckin_02"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>공항 도착</dt>
                          <dd>
                            <p>홈/모바일 탑승권 발급 공항</p>
                            준비해온 탑승권을 가지고, 카운터 방문 없이 출국장으로 바로 이동이
                            가능합니다. <br />
                            위탁할 가방이 있는 경우, 카운터를 방문하여 주십시오.
                          </dd>
                          <dd class="mar_to30">
                            <p>홈/모바일 탑승권 미발급 공항</p>
                            공항의 아시아나항공 온라인 체크인 전용 카운터에서 실물 탑승권으로 교환
                            및 수하물 위탁하여 주십시오.
                          </dd>
                        </dl>
                        <p class="fsz_13">* 전용카운터 운영 지점에 한함</p>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">03</span
                        ><span class="icoset_m tourprepare ico_ckin_03"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>보안검색 및 출국심사</dt>
                          <dd>
                            - 여행자와 항공기의 안전을 위해 탑승객 및 휴대품을 대상으로 보안검색을
                            실시합니다.
                          </dd>
                          <dd>
                            - 유효한 여권과 출도착국가에서 요구하는 여행서류(비자)를 지참하고
                            출국심사를 받습니다.
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">04</span
                        ><span class="icoset_m tourprepare ico_ckin_04"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>항공기 탑승</dt>
                          <dd>
                            원활한 탑승 확인을 위하여, 탑승권을 개별 소지하여 주십시오. (모바일
                            탑승권은 가급적 본인 단말기에 저장)
                          </dd>
                          <dd>출발 25-40분전 탑승이 시작되고, 출발 10분전에 탑승이 마감됩니다.</dd>
                          <dd>
                            정시운항을 위하여 탑승시각에 맞춰 해당 탑승구에서 대기하여 주시기
                            바랍니다.
                          </dd>
                        </dl>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <h4>FAQ</h4>
          <div class="tab_page_wrap">
            <div
              v-show="selected['page-34'] === 0"
              class="page_cont"
              :class="{ on: selected['page-34'] === 0 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-1']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-1'])"
                      @click.prevent="selected['faq-1'] = selected['faq-1'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>여행사에서 구입한 e-티켓도 온라인에서 체크인이 가능한가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-1'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-1'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        여행사에서 구입한 항공권이라도 체크인이 가능합니다. 하지만 타사 항공기로
                        운항하는 공동운항편을 이용하시는 경우에는 이용이 제한됩니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-2']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-2'])"
                      @click.prevent="selected['faq-2'] = selected['faq-2'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>온라인 체크인 이용가능시간은 언제인가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        예약하신 항공편 출발 48시간 전부터 홈페이지나 모바일 기기에서 이용할 수
                        있습니다.
                      </p>
                      <ul>
                        <li>
                          - 국제선 : 출발 48시간 전 ~ 1시간 전까지 (단, 미주노선은 24시간 전부터
                          이용 가능)
                        </li>
                        <li>- 국내선 : 출발 24시간 전 ~ 30분 전까지</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-3']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-3'])"
                      @click.prevent="selected['faq-3'] = selected['faq-3'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>온라인 체크인을 이용하려면 사전에 무엇을 준비해야 하나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-3'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-3'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>아래 정보를 입력하시면 됩니다.</p>
                      <ol>
                        <li>1. 항공편 출발일</li>
                        <li>
                          2. 예약번호(6자리) 혹은 전자항공권번호(13자리) <br />
                          온라인체크인은 로그인 없이, 위의 정보만 입력하면 쉽고 간편하게 이용하실 수
                          있습니다.
                        </li>
                      </ol>
                      <p class="mar_to20">
                        ※ 국제선 이용시 온라인 체크인을 통해 탑승권을 발급받기 위해서는 여권정보
                        입력이 필요하므로 사전에 여권정보를 준비하시기 바랍니다. (미국행의 경우
                        여권정보 외에 체류지 주소가 추가로 필요합니다.)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 1"
              class="page_cont"
              :class="{ on: selected['page-34'] === 1 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-4']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-4'])"
                      @click.prevent="selected['faq-4'] = selected['faq-4'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>혼자 여행하는 어린이도 온라인 체크인이 가능한가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-4'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-4'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        아니요, 불가합니다. 혼자 여행하는 어린이(비동반 소아)는 별도의 서비스 신청
                        및 확인 절차가 필요하므로 공항 카운터에서 체크인하여 주시기 바랍니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-5']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-5'])"
                      @click.prevent="selected['faq-5'] = selected['faq-5'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>24개월 미만 유아를 동반하는 경우에도 온라인 체크인이 가능한가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-5'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-5'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        유아 동반 손님께서도 홈페이지나 모바일을 통해 온라인 체크인이 가능합니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-6']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-6'])"
                      @click.prevent="selected['faq-6'] = selected['faq-6'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>온라인체크인을 이용할 수 없는 대상에 대해 알려주세요.</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-6'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-6'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <ul class="list_type2">
                        <li>타사 항공기로 운항하는 공동운항편 이용 고객</li>
                        <li>
                          공항 직원의 확인 및 준비가 필요한 특별 요청사항을 신청한 경우 (예) 혼자
                          여행하는 어린이(비동반 소아), 반려동물 동반, 휠체어 신청, 좌석승급 신청,
                          별도 좌석을 점유하는 기내수하물 반입 고객 등
                        </li>
                        <li>변경이 필요한 전자항공권(e-티켓) 소지 고객</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 2"
              class="page_cont"
              :class="{ on: selected['page-34'] === 2 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-7']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-7'])"
                      @click.prevent="selected['faq-7'] = selected['faq-7'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>로그인 했는데도 예약목록에 제 예약이 나오지 않습니다.</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-7'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-7'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        로그인 후 예약목록은 항공권 구입시 항공권 정보와 회원번호가 연동되어 있는
                        경우에만 표출됩니다. <br />
                        항공권 구입처에 아시아나클럽 회원번호의 연동 여부를 확인하셔야 합니다.
                        <br />
                        다만, 온라인 체크인은 예약목록에 표출이 되지 않더라도, 예약번호(or
                        항공권번호)와 출발일만 입력하시면 로그인 없이도 이용이 가능합니다. <br />
                        또한 온라인 체크인 시 마일리지 적립에 필요한 나의 회원번호를 입력할 수도
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-8']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-8'])"
                      @click.prevent="selected['faq-8'] = selected['faq-8'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >여권번호 입력 후 체크인이 불가하다는 안내가 표시되었습니다. 이유가
                        무엇입니까?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-8'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-8'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        사전 출입국 심사 제도로 인하여 법무부에서의 추가 확인이 필요한 손님의 경우,
                        탑승권 발급이 제한될 수 있습니다. <br />
                        여권 정보를 잘못 입력한 경우가 많기 때문에, 여권정보가 정확히 입력되었는지
                        체크인 메뉴에서 다시 한 번 확인 해주시기 바랍니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-9']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-9'])"
                      @click.prevent="selected['faq-9'] = selected['faq-9'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >온라인 체크인 이용 시 미국비자(ESTA) 관련 체크인 실패 메시지가 나오는데 왜
                        그런건가요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-9'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-9'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        사전입국심사제도(APIS) 시행으로 인하여 체크인 시 입력된 모든 여권정보는 미국
                        이민국(CBP)에 실시간 전송됩니다.
                      </p>
                      <p>
                        이 과정에서 전자비자허가제(ESTA)를 통하여 승인받지 않은 여권은 탑승권 발급이
                        제한되므로 온라인을 통한 탑승권 및 교환증 발급이 불가합니다.
                      </p>
                      <p>
                        방문 목적으로 비자 발급없이 미국을 방문하시는 손님(ESTA 이용객)께서는 ESTA
                        공식 홈페이지에서 승인 여부를 다시 한 번 확인해주시고, 방문 외 목적으로
                        미국을 여행하시는 손님께서는 비자 및 여행 서류의 유효성 확인을 위해 공항
                        카운터에서 탑승권을 받아주시기 바랍니다.
                      </p>
                      <p>다만, 온라인을 통해 배정받은 좌석은 정상적으로 예약 처리됩니다.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 3"
              class="page_cont"
              :class="{ on: selected['page-34'] === 3 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-10']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-10'])"
                      @click.prevent="selected['faq-10'] = selected['faq-10'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >좌석을 선택한 후 다음 단계로 진행하였으나 선택한 대로 반영이 되질
                        않았습니다. 이유가 무엇입니까?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-10'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-10'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        좌석배정 진행 도중에는, 선택한 자리가 다른 탑승수속 경유를 통한 고객들에
                        의해 먼저 점유될 수 있습니다. 비상구나 선호좌석(유료)은 온라인 체크인에서
                        선택이 불가합니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-11']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-11'])"
                      @click.prevent="selected['faq-11'] = selected['faq-11'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>일행 중 일부가 체크인을 완료할 수 없습니다.</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-11'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-11'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>다음과 같은 경우 온라인 체크인 이용이 제한될 수 있습니다.</p>
                      <ul>
                        <li>- 서비스 이용 제한 대상인 경우</li>
                        <li>- 해당 국가 전자시스템으로부터 확인이 필요할 경우</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-12']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-12'])"
                      @click.prevent="selected['faq-12'] = selected['faq-12'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>모바일 탑승권은 어디에 저장되어 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-12'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-12'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        아시아나항공 어플리케이션(APP)을 이용하여 체크인을 마친 고객께서는 [모바일
                        탑승권] 메뉴에서 저장된 탑승권을 확인할 수 있습니다.
                      </p>
                      <p>
                        온라인 체크인 후 알림톡이나 문자로 탑승권을 전송한 경우, 전송된 링크 열람을
                        통해 탑승권 확인이 가능합니다.
                      </p>
                      <p>
                        아이폰 사용자께서는 Apple 월렛 메뉴에서 간편하게 탑승권을 조회할 수
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 4"
              class="page_cont"
              :class="{ on: selected['page-34'] === 4 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-13']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-13'])"
                      @click.prevent="selected['faq-13'] = selected['faq-13'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>온라인 체크인 취소도 온라인으로 할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-13'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-13'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 온라인 체크인 서비스 이용 시간 내에 취소할 수 있습니다. 체크인 메뉴에
                        재접속 후 [체크인 취소] 메뉴에서 취소가 가능합니다.
                      </p>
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
                      ><span class="txt_ques">Q</span>
                      <span>온라인 체크인(좌석배정)을 취소하면 예약 취소도 함께 되나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-14'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-14'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        체크인을 취소한다고 해서 예약이 취소되지는 않습니다. 예약 취소 및 변경,
                        항공권의 환불 등은 구매처를 통하여 별도 조치를 받으셔야 합니다.
                      </p>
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
                      ><span class="txt_ques">Q</span>
                      <span>온라인 체크인(좌석배정)을 완료한 후에도 좌석을 변경할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-15'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-15'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 좌석 변경을 원하시는 경우, 체크인 메뉴에 다시 접속하셔서,
                        [체크인 변경]을 선택하여 이용하여 주시기 바랍니다. [체크인 변경] 메뉴에서는
                        좌석 변경 뿐 아니라, 마일리지 번호 입력, 탑승객 정보 수정도 가능합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 5"
              class="page_cont"
              :class="{ on: selected['page-34'] === 5 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-16']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-16'])"
                      @click.prevent="selected['faq-16'] = selected['faq-16'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>여권정보를 잘못 입력했는데, 문제 없을까요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-16'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-16'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        여권정보를 잘못 입력한 경우, 출입국 수속이 지연되거나, 예기치 못한 문제가
                        발생할 수 있습니다.
                      </p>
                      <p>
                        체크인 메뉴에 재 접속하여 정보를 수정하시거나 공항 카운터에서 정정하여
                        주시기 바랍니다.
                      </p>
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
                      ><span class="txt_ques">Q</span> <span>왜 여권정보를 입력해야 하나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-17'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-17'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        대부분의 국가/지역에서 항공 안전 및 보안, 세관상의 이유로 항공사에 해당
                        항공편 출발 전에 탑승객의 여권 정보를 제출할 것을 요구하고 있습니다.
                      </p>
                      <p>
                        입력된 여권 정보는 출/도착지 이민국으로 전송되오니, 정확한 여권정보를
                        입력하여 주시기 바랍니다. 미국행의 경우 여권정보 외에 체류지 주소 등 부가
                        정보의 입력이 추가로 요구됩니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-18']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-18'])"
                      @click.prevent="selected['faq-18'] = selected['faq-18'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >일행이 함께 예약했는데, 저만 탑승자 선택란이 비활성화되어 선택을 할 수
                        없습니다.</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-18'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-18'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        유효한 e-티켓 정보가 반영되어 있지 않거나, 공항 확인 및 준비가 필요한 특별
                        요청 사항이 신청된 경우입니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 6"
              class="page_cont"
              :class="{ on: selected['page-34'] === 6 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-19']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-19'])"
                      @click.prevent="selected['faq-19'] = selected['faq-19'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >온라인으로 탑승권을 출력했습니다. 공항에서 별도의 수속을 거쳐야
                        하나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-19'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-19'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        온라인에서 홈/모바일 탑승권을 발급받으실 경우, 공항에서 별도의 카운터 방문
                        없이 출발장 진입이 가능합니다. 맡기실 짐이 있으신 손님께서는 카운터에
                        탑승권을 제시하시고 수하물을 위탁하여 주십시오.
                      </p>
                      <dl class="mar_to10">
                        <dt>※이용절차</dt>
                        <dd>
                          1. 홈/모바일 탑승권과 여권(국내선의 경우 유효한 신분증)을 소지하고 출발장
                          입구로 이동
                        </dd>
                        <dd>
                          2. 출발장 입구 자동 게이트에 탑승권 바코드를 읽히고 탑승 게이트로 이동
                        </dd>
                        <dd>3. 탑승 게이트에서 인터넷/모바일 탑승권 제시 후 탑승</dd>
                      </dl>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-20']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-20'])"
                      @click.prevent="selected['faq-20'] = selected['faq-20'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >(국내선) 출발장 입구에서 모바일 탑승권으로 입장을 하지 못했습니다. 왜
                        그런가요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-20'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-20'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        다음과 같은 경우 출발장 진입이 불가능하오니,카운터에서 저희 직원에게 도움을
                        요청하시기 바랍니다.
                      </p>
                      <ul>
                        <li>- 바코드 인쇄상태가 불량하거나 훼손된 경우</li>
                        <li>- 체크인 취소 및 좌석 변경으로 인하여 탑승권이 유효하지 않은 경우</li>
                        <li>- 항공기 출발 20분 전까지 출발장에 입장하지 못한 경우</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-21']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-21'])"
                      @click.prevent="selected['faq-21'] = selected['faq-21'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >휴대수하물 이외에 맡겨야 할 수하물이 추가로 있습니다. 온라인 체크인 후
                        어떻게 해야 하나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-21'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-21'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <ul>
                        <li>
                          - 국제선 : 출발 60분 전까지 공항 전용 카운터에서 홈/모바일 탑승권을
                          제시하신 후 위탁수하물 수속을 완료하시기 바랍니다.
                        </li>
                        <li>
                          - 국내선 : 출발 30분 전까지 공항 전용 카운터에서 홈/모바일 탑승권을
                          제시하신 후 위탁수하물 수속을 완료하시기 바랍니다.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-34'] === 7"
              class="page_cont"
              :class="{ on: selected['page-34'] === 7 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-22']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-22'])"
                      @click.prevent="selected['faq-22'] = selected['faq-22'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span
                        >인터넷 탑승권 일부가 정상적으로 인쇄되지 않았습니다. 이용에 문제가
                        없을까요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-22'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-22'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        정상적으로 탑승권이 인쇄되지 않았더라도 배정 받으신 좌석은 유지되며, 출발
                        당일 공항 카운터에서 실물 탑승권을 받으실 수 있습니다.
                      </p>
                      <p>
                        모바일 탑승권 발급을 원하시는 손님께서는 체크인 서비스에 로그인하시면 SMS
                        문자 메세지를 통해 모바일 탑승권을 받으실 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-23']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-23'])"
                      @click.prevent="selected['faq-23'] = selected['faq-23'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>인터넷/모바일 탑승권을 분실했어요. 다시 인쇄할 수 있나요? </span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-23'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-23'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 인터넷/모바일 체크인에 재접속하시어 [탑승권발급] 메뉴를 통해
                        탑승권을 다시 받으실 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-24']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-24'])"
                      @click.prevent="selected['faq-24'] = selected['faq-24'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>교환증은 무엇이며 어떻게 이용하나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-24'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-24'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        교환증은 홈/모바일 탑승권 발급 제한 대상에 해당되는 분들께 제공됩니다.
                        교환증으로는 탑승이 불가하오니 공항에서 실물 탑승권을 받아 주십시오. <br />
                        아래의 경우 온라인 체크인 이용 시 탑승권 대신 교환증이 발급됩니다.
                      </p>
                      <ul>
                        <li>
                          -국내선 : 항공권 할인증빙 확인이 필요한 경우 (예: 소아 및 장애할인 등
                          공시할인)
                        </li>
                        <li>
                          -국제선 : 비자 필요 국가를 여행하거나 여행에 필요한 추가 서류 확인이
                          필요한 경우
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="paging">
              <button
                class="btn_prev"
                type="button"
                @click.prevent="selected['page-34'] = Math.max(0, selected['page-34']! - 1)"
              >
                <span class="hidden">이전</span></button
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 0 }"
                :title="selected['page-34'] === 0 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 0"
                >1 <span class="hidden">선택됨</span> </a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 1 }"
                :title="selected['page-34'] === 1 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 1"
                >2</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 2 }"
                :title="selected['page-34'] === 2 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 2"
                >3</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 3 }"
                :title="selected['page-34'] === 3 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 3"
                >4</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 4 }"
                :title="selected['page-34'] === 4 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 4"
                >5</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 5 }"
                :title="selected['page-34'] === 5 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 5"
                >6</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 6 }"
                :title="selected['page-34'] === 6 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 6"
                >7</a
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-34'] === 7 }"
                :title="selected['page-34'] === 7 ? '선택됨' : undefined"
                @click.prevent="selected['page-34'] = 7"
                >8</a
              ><button
                class="btn_next"
                type="button"
                @click.prevent="selected['page-34'] = Math.min(7, selected['page-34']! + 1)"
              >
                <span class="hidden">다음</span>
              </button>
            </div>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                공항사정, 항공기 교체 등의 부득이한 사유로 사전 예고 없이 예약하신 좌석이 변경될 수
                있습니다.
              </li>
              <li>
                원활한 탑승 확인을 위하여, 탑승권을 개별 소지하여 주십시오. (모바일 탑승권은 가급적
                본인 단말기에 저장)
              </li>
              <li>모바일 탑승권의 경우 화면밝기가 어두울 경우 탑승권 인식이 불가할 수 있습니다.</li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">오토체크인</h4>
          <div class="visual_banner autocheck">
            <div class="banner_cont">
              <p class="title">오토체크인(Auto Check-in)이란?</p>
              탑승수속 시간을 단축하고, 간편하게 여행 준비 하세요! <br />
              오토체크인 서비스를 신청하시면, 출발 24시간 전 자동으로 체크인이 완료되며, <br />
              모바일 탑승권 허용 공항인 경우 탑승권까지 전송해드립니다.
            </div>
          </div>
          <div class="gray_box info_box">
            <div class="left">
              <p class="txt4">탑승수속을 빠르고 간편하게, 편안하고 여유롭게 떠나세요!</p>
            </div>
            <div class="right">
              <button
                data-cms-url="CM201802220000728271"
                data-cms-target="_blank"
                title="새 창 열림"
                class="btn_popup2 red"
                type="button"
                @click.prevent="go('CM201802220000728271')"
              >
                오토체크인 신청하기
              </button>
            </div>
          </div>
          <h4>이용 안내</h4>
          <table class="table_list tb_left">
            <caption>
              <strong>오토체크인 이용안내 표</strong>
              <p>이용 시간,이용 대상로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 160px" />
              <col style="width: auto" />
            </colgroup>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  이용 시간
                </th>
                <td>
                  - 국제선: 항공권 결제 이후~출발 48시간 전까지<br />
                  - 국내선: 출발 30일 전~출발 24시간 전까지
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  이용 대상
                </th>
                <td>
                  - 항공권 결제가 완료된 모든 이용고객
                  <a
                    data-cms-url="CM201802220000728287"
                    data-cms-target="_blank"
                    title="새 창 열림"
                    class="btn_arrow"
                    href="#"
                    @click.prevent="go('CM201802220000728287')"
                    >모바일 탑승권 발급 가능한 노선</a
                  >
                  <br />
                  * 이용 제한 대상: 단체 예약 및 만 2세 미만 유아 동반 고객(국제선), 특별서비스 신청
                  고객(UM 등) 공동운항편 이용 고객, 국내선 이용 시 성인을 동반하지 않는 만13세
                  이상~만19세 미만의 단독 미성년자 고객, 비상구 좌석 고객
                </td>
              </tr>
            </tbody>
          </table>
          <h4>이용 방법</h4>
          <div class="step_slide_wrap mar_to50 stepSlider2">
            <ol class="step_slide_menu">
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-37'] === 0 }"
                  :title="selected['step-37'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['step-37'] = 0"
                >
                  <span>01</span>시작</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-37'] === 1 }"
                  :title="selected['step-37'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['step-37'] = 1"
                >
                  <span>02</span>좌석배정</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-37'] === 2 }"
                  :title="selected['step-37'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['step-37'] = 2"
                >
                  <span>03</span>연락처/여권정보</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-37'] === 3 }"
                  :title="selected['step-37'] === 3 ? '선택됨' : undefined"
                  @click.prevent="selected['step-37'] = 3"
                >
                  <span>04</span>신청 완료</a
                >
              </li>
            </ol>
            <a
              class="btn_arr before"
              href="#"
              @click.prevent="selected['step-37'] = (selected['step-37']! + 3) % 4"
            >
              <span class="hidden">이전으로</span>
            </a>
            <div class="step_slide_content checkin">
              <div class="left">
                <div class="left_inner">
                  <div
                    v-show="selected['step-37'] === 0"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">01 시작</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>01</span>오토체크인은 체크인/좌석배정 메뉴에서<br />
                        신청이 가능합니다.
                      </dt>
                      <dd>
                        로그인 : 마이아시아나의 예약상세 화면 하단의<br />
                        좌석배정/체크인 메뉴를 클릭하세요.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-37'] === 1"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">02 좌석배정</h5>
                    <dl class="list_type7 dash">
                      <dt><span>02</span>원하는 좌석을 선택하거나 변경하실 수 있습니다.</dt>
                      <dd>
                        좌석을 이미 지정한 경우에는, 바로 오토체크인 신청 버튼을 눌러 <br />
                        다음 페이지로 이동하세요.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-37'] === 2"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">03 연락처/여권정보</h5>
                    <dl class="list_type7">
                      <dt><span>03</span>연락처와 여권정보(국제선)를 입력해주세요.</dt>
                      <dd>
                        입력하신 e-mail 또는 휴대폰 번호로 탑승권을 전송해드리오니 <br />
                        정확한 연락처를 입력해주세요.국제선의 경우 유효한 여권정보를 <br />
                        입력하지 않았을 경우, 출도착지 사전 심사 결과에 따라 체크인이 불가합니다.
                      </dd>
                      <dd>
                        미주 도착편은 체류지(호텔) 주소 혹은 영주권 정보 입력이 추가로 필요합니다.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-37'] === 3"
                    class="step_slide_cont"
                  >
                    <h5 class="hidden">04 신청 완료</h5>
                    <dl class="list_type7 dash">
                      <dt>
                        <span>04</span>신청을 마치면, 출발 24시간 전 자동으로 <br />
                        체크인이 완료됩니다.
                      </dt>
                      <dd>
                        온라인 체크인 마감시간 전까지 탑승권 재발급, 좌석 및 정보 변경, <br />
                        체크인 취소가 가능합니다.
                      </dd>
                      <dd>
                        <span class="col_brown">모바일 탑승권 발급 허용공항</span> 이 아닌 경우
                        체크인 이후에 탑승권은 <br />
                        전송이 제한되오니, 전용 카운터에서 실물 탑승권을 받아주십시오.
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div class="right">
                <div class="right_inner">
                  <div
                    v-show="selected['step-37'] === 0"
                    class="step_slide_cont"
                  >
                    <img
                      alt="01 시작 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_auto_step01_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-37'] === 1"
                    class="step_slide_cont"
                  >
                    <img
                      alt="02 좌석배정 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_auto_step02_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-37'] === 2"
                    class="step_slide_cont"
                  >
                    <img
                      alt="03 연락처/여권정보 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_auto_step03_ko.png')
                      "
                    />
                  </div>
                  <div
                    v-show="selected['step-37'] === 3"
                    class="step_slide_cont"
                  >
                    <img
                      alt="04 신청 완료 이미지"
                      :src="
                        image('https://flyasiana.com/C/pc/image/sub/checkin_auto_step04_ko.png')
                      "
                    />
                  </div>
                </div>
              </div>
            </div>
            <a
              class="btn_arr next"
              href="#"
              @click.prevent="selected['step-37'] = (selected['step-37']! + 1) % 4"
            >
              <span class="hidden">다음으로</span>
            </a>
          </div>
          <h5 class="mar_to80">
            모바일 앱에서 신청하세요, 여권 스캔 기능으로 간편하게 여권정보를 입력할 수 있습니다.
          </h5>
          <div class="passport_scan">
            <strong>여권스캔이란?</strong>
            <p>
              휴대폰 카메라로 여권 사진면의 판독란을 인식시켜 터치 한번으로 손쉽게 정보를 <br />
              입력 할 수 있는 기능입니다.
            </p>
          </div>
          <h4>FAQ</h4>
          <div class="tab_page_wrap">
            <div
              v-show="selected['page-35'] === 0"
              class="page_cont"
              :class="{ on: selected['page-35'] === 0 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-25']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-25'])"
                      @click.prevent="selected['faq-25'] = selected['faq-25'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span>오토체크인은 좌석배정 후에만 신청할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-25'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-25'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>사전좌석 지정 후에 오토체크인 신청 하시면 됩니다.</p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-26']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-26'])"
                      @click.prevent="selected['faq-26'] = selected['faq-26'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>오토체크인은 언제까지 신청할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-26'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-26'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        국제선은 출발 48시간 전까지, 국내선은 출발 24시간 전까지 신청하실 수 있으며,
                        출발 24시간 전에 신청하신 연락처 (SMS 혹은 E-mail) 로 탑승권이 전송됩니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-27']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-27'])"
                      @click.prevent="selected['faq-27'] = selected['faq-27'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span>여권정보와 연락처를 잘못 입력했는데 어떻게 해야 할까요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-27'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-27'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        유효하지 않은 여권정보로는 체크인이 되지 않기 때문에 탑승권이 전송되지
                        않습니다.
                      </p>
                      <p>
                        또한 출발 48시간 이전까지는 해당 메뉴에서 여권정보 및 연락처를 수정하여 다시
                        신청하실 수 있습니다.
                      </p>
                      <p>(출발 48시간이 안남았을 경우에는 '체크인' 메뉴에 접속하여 수정 가능).</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-35'] === 1"
              class="page_cont"
              :class="{ on: selected['page-35'] === 1 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-28']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-28'])"
                      @click.prevent="selected['faq-28'] = selected['faq-28'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span
                        >여러 명과 같이 예약했는데 그 중 일부만 오토체크인을 신청할 수 있나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-28'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-28'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 여러 명이 같이 예약이 되어 있어도 여권정보, 연락처를
                        입력하신 분만 오토체크인이 신청됩니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-29']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-29'])"
                      @click.prevent="selected['faq-29'] = selected['faq-29'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span>여행사에서 예약한 단체 예약도 가능한가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-29'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-29'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        단체 예약은 현재 오토체크인이 불가합니다. 단체예약 사전 체크인을 원하실 경우
                        온라인 체크인을 이용하실 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-30']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-30'])"
                      @click.prevent="selected['faq-30'] = selected['faq-30'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span>24개월 미만 유아를 동반하는 경우에도 오토체크인을 할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-30'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-30'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        국제선의 경우, 24개월 미만 유아를 동반하신 고객께서는 오토체크인 신청이 되지
                        않습니다.<br />
                        다만, 출발 48시간 전부터 온라인 체크인을 통해 수속이 가능합니다. (미주노선은
                        출발 24시간전)<br />
                        국내선의 경우, 24개월 미만 유아 동반 고객께서는 오토체크인 이용이
                        가능합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-35'] === 2"
              class="page_cont"
              :class="{ on: selected['page-35'] === 2 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-31']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-31'])"
                      @click.prevent="selected['faq-31'] = selected['faq-31'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span
                        >예약센터를 통하여 사전에 좌석배정을 받았는데 따로 오토체크인을 신청 할 수
                        있나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-31'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-31'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 홈페이지나 모바일에서 동일하게 오토체크인을 신청하실 수
                        있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-32']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-32'])"
                      @click.prevent="selected['faq-32'] = selected['faq-32'] ? 0 : 1"
                      ><span class="txt_ques">Q</span>
                      <span>오토체크인을 이미 신청하였는데 온라인 체크인을 할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-32'] ? '내용 접기' : '내용 펼치기'
                      }}</span></a
                    >
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-32'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 사전에 오토체크인을 신청하셨더라도, 국제선은 출발 48시간
                        전부터, 국내선은 24시간 전부터 온라인 체크인을 하시고 바로 탑승권을 받으실
                        수 있습니다.
                      </p>
                      <p>
                        단, 체크인이 완료된 이후에는, 신청한 오토체크인에 대해 (출발 24시간 전)
                        탑승권은 전송되지 않습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-33']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-33'])"
                      @click.prevent="selected['faq-33'] = selected['faq-33'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span
                        >코드쉐어(공동운항) 항공편을 예약하여 다른 항공사를 탑승하는데 오토체크인이
                        가능한가요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-33'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-33'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        아시아나항공으로 운항하는 항공편에 대해서만 오토체크인 신청이 가능합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="paging">
              <button
                class="btn_prev"
                type="button"
                @click.prevent="selected['page-35'] = Math.max(0, selected['page-35']! - 1)"
              >
                <span class="hidden">이전</span>
              </button>
              <a
                href="#"
                class=""
                :class="{ on: selected['page-35'] === 0 }"
                :title="selected['page-35'] === 0 ? '선택됨' : undefined"
                @click.prevent="selected['page-35'] = 0"
                >1 <span class="hidden">선택됨</span>
              </a>
              <a
                href="#"
                class=""
                :class="{ on: selected['page-35'] === 1 }"
                :title="selected['page-35'] === 1 ? '선택됨' : undefined"
                @click.prevent="selected['page-35'] = 1"
                >2</a
              >
              <a
                href="#"
                class=""
                :class="{ on: selected['page-35'] === 2 }"
                :title="selected['page-35'] === 2 ? '선택됨' : undefined"
                @click.prevent="selected['page-35'] = 2"
                >3</a
              >
              <button
                class="btn_next"
                type="button"
                @click.prevent="selected['page-35'] = Math.min(2, selected['page-35']! + 1)"
              >
                <span class="hidden">다음</span>
              </button>
            </div>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                정확한 여권정보를 입력하지 않을 경우, 출발 24시간 전 체크인 실패로 탑승권이 전송되지
                않습니다.
              </li>
              <li>
                오토체크인을 신청하신 승객에게는 별도로 온라인 체크인 카카오 알림톡 또는 이메일이
                발송되지 않습니다.
              </li>
              <li>
                오토체크인을 신청하셨더라도, 국제선은 출발 48시간 전부터, 국내선은 출발 24시간
                전부터 ‘체크인’ 메뉴에서 체크인 및 탑승권 발급이 가능합니다.
              </li>
              <li>오토체크인은 로그인 및 사전 좌석 지정 완료 후 이용하실 수 있습니다.</li>
              <li>
                온라인 체크인 마감시간 전까지는 체크인 메뉴에 접속하시어 좌석 및 정보 변경, 체크인
                취소가 가능합니다.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
