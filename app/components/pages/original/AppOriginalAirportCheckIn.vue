<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(5, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'tab-1': 0,
  'faq-2': 0,
  'faq-3': 0,
  'faq-4': 0,
  'faq-5': 0,
  'faq-6': 0,
  'faq-7': 0,
  'faq-8': 0,
  'faq-9': 0,
  'faq-10': 1,
  'page-11': 0,
  'step-12': 0,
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
    <h3>공항 체크인</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col06">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/airport-check-in"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>키오스크 셀프 체크인</span></NuxtLink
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
              to="/guide/airport-check-in?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>셀프백드랍</span></NuxtLink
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
              to="/guide/airport-check-in?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>공항 카운터 체크인</span></NuxtLink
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
              to="/guide/airport-check-in?tab=3"
              :title="activeTab === 3 ? '선택됨' : undefined"
              ><span>도심 공항 체크인</span></NuxtLink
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
              to="/guide/airport-check-in?tab=4"
              :title="activeTab === 4 ? '선택됨' : undefined"
              ><span>국내/국제 연계</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 5 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 5"
              to="/guide/airport-check-in?tab=5"
              :title="activeTab === 5 ? '선택됨' : undefined"
              ><span>공동운항편 안내</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">키오스크</h4>
          <div class="visual_banner type1">
            <div class="banner_cont">
              <p class="title">키오스크 셀프 체크인이란?</p>
              공항 무인탑승수속기기(Kiosk)에서
              <span class="col_brown">직접 좌석을 지정하고 탑승권을 받으세요!</span> <br />
              부치실 짐이 있는 경우에는 수하물 전용 카운터에서 간편하고 빠르게 위탁하실 수 있습니다.
            </div>
          </div>
          <h4>이용 안내</h4>
          <table class="table_list tb_left">
            <caption>
              <strong>이용 안내 표로 국내선/국제선별 상세 정보를 확인할 수 있습니다.</strong>
              <p>
                구분,이용시간(마감시간),이용가능 공항(출발공항 기준),국내선,국제선로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 238px" />
              <col style="width: 213px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">이용시간(마감시간)</th>
                <th scope="col">이용가능 공항(출발공항 기준)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  국내선
                </th>
                <td>출발 30분 전까지</td>
                <td>김포(GMP), 제주(CJU), 광주(KWJ), 여수(RSU), 청주(CJJ), 대구(TAE)</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  국제선
                </th>
                <td>출발 60분 전까지</td>
                <td>
                  인천(ICN), 김포(GMP), 도쿄나리타(NRT), 런던히드로(LHR), 프랑크푸르트(FRA), <br />
                  오사카간사이(KIX), 후쿠오카(FUK), 삿포로치토세(CTS), 도쿄하네다(HND),
                  상하이/푸동(PVG), 나고야(NGO), 베이징(PEK), 마닐라(MNL)
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type2 mar_to10">
            <li>키오스크 운영 시간은 항공기 운항 상황 및 공항 사정에 따라 달라질 수 있습니다.</li>
          </ul>
          <h4>FAQ</h4>
          <div class="tab_page_wrap">
            <div
              v-show="selected['page-11'] === 0"
              class="page_cont"
              :class="{ on: selected['page-11'] === 0 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-2']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-2'])"
                      @click.prevent="selected['faq-2'] = selected['faq-2'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont">공항 키오스크에서 체크인하려면 무엇이 필요한가요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        국제선의 경우 여권이 필요하며, 6자리 예약번호 또는 13자리 전자항공권 번호가
                        필요합니다.
                      </p>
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
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont">공항 키오스크에서는 무엇을 할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-3'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-3'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        체크인과 탑승권 출력, 좌석 변경, 마일리지번호 입력 및 변경이 가능합니다.
                        일부 공항에서는 수하물 택을 직접 출력할 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-4']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-4'])"
                      @click.prevent="selected['faq-4'] = selected['faq-4'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont">부칠 짐이 있는데 셀프로 체크인할 수 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-4'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-4'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 그렇습니다. 키오스크에서 탑승권을 발급받으신 뒤, 각 공항별로 지정된
                        수하물 위탁 전용 카운터에서 빠르게 짐을 부칠 수 있습니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-11'] === 1"
              class="page_cont"
              :class="{ on: selected['page-11'] === 1 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-5']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-5'])"
                      @click.prevent="selected['faq-5'] = selected['faq-5'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont">공항 키오스크에서 체크인 할 수 없는 여정이 있나요?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-5'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-5'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        공항 키오스크는 대부분의 여정에 이용이 가능합니다만 다음과 같은 경우 이용이
                        제한됩니다.
                      </p>
                      <ul>
                        <li>- 운항항공사가 아시아나항공이 아닌 여정</li>
                        <li>- 공항에서 추가 요금 납부 및 재발행이 필요한 여정</li>
                        <li>- 혼자 여행하는 어린이 (UM)</li>
                        <li>
                          - 미주행 항공편 스티커 비자 소지자 혹은 TSA(미교통안전국)에서 선정한
                          2차보안검색 대상자(Selectee)
                        </li>
                        <li>- 전자항공권(e-Ticket)이 아닌 종이항공권(paper ticket) 소지자</li>
                      </ul>
                      <p class="mar_to10">
                        위와 같은 경우, 공동운항편은 실제 운항하는 항공사 카운터를 이용해주시고,
                        아시아나항공 운항 항공기의 경우 각 공항 아시아나항공 수속 카운터에서
                        직원에게 탑승권을 받아주시기 바랍니다.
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
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont">공항 키오스크에서 지원하는 언어는 무엇입니까?</span>
                      <span class="btn_faq_toggle">{{
                        selected['faq-6'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-6'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>현재 한국어, 영어, 중국어, 일본어로 키오스크를 이용할 수 있습니다.</p>
                    </div>
                  </div>
                </div>
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-7']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-7'])"
                      @click.prevent="selected['faq-7'] = selected['faq-7'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont"
                        >단체로 여행하는데 공항 키오스크에서 탑승권을 받을 수 있나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-7'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-7'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 단, 단체예약의 경우 개인정보 보호를 위해 예약번호와 함께
                        개인의 추가 정보를 입력해야 수속이 가능합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              v-show="selected['page-11'] === 2"
              class="page_cont"
              :class="{ on: selected['page-11'] === 2 }"
            >
              <div class="faq_acco_wrap">
                <div
                  class="faq_wrap"
                  :class="{ on: Boolean(selected['faq-8']) }"
                >
                  <p class="acco_tit">
                    <a
                      href="#"
                      :aria-expanded="Boolean(selected['faq-8'])"
                      @click.prevent="selected['faq-8'] = selected['faq-8'] ? 0 : 1"
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont"
                        >소셜커머스에서 티켓을 구매했는데 공항 키오스크에서 수속할 수 있나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-8'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-8'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네, 가능합니다. 영문/숫자 6자리 이루어진 예약번호나 숫자 13자리의
                        항공권번호를 지참하고, 국제선의 경우 여권을 반드시 준비해주세요.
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
                    >
                      <span class="txt_ques">Q</span>
                      <span class="cont"
                        >18개월 된 아이와 함께 가는데 공항 키오스크를 사용할 수 있나요?</span
                      >
                      <span class="btn_faq_toggle">{{
                        selected['faq-9'] ? '내용 접기' : '내용 펼치기'
                      }}</span>
                    </a>
                  </p>
                  <div
                    class="acco_cont"
                    :style="{ display: selected['faq-9'] ? 'block' : 'none' }"
                  >
                    <span class="txt_answ">A</span>
                    <div>
                      <p>
                        네 가능합니다. 만 24개월 미만의 유아(infant) 혹은 12세 미만의 소아(child)와
                        함께 여행하시더라도, 모두 공항 키오스크를 통해 빠르게 체크인 할 수 있습니다.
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
                @click.prevent="selected['page-11'] = Math.max(0, selected['page-11']! - 1)"
              >
                <span class="hidden">이전</span></button
              ><a
                href="#"
                class=""
                :class="{ on: selected['page-11'] === 0 }"
                :title="selected['page-11'] === 0 ? '선택됨' : undefined"
                @click.prevent="selected['page-11'] = 0"
                >1<span class="hidden">선택됨</span></a
              >
              <a
                href="#"
                class=""
                :class="{ on: selected['page-11'] === 1 }"
                :title="selected['page-11'] === 1 ? '선택됨' : undefined"
                @click.prevent="selected['page-11'] = 1"
                >2</a
              >
              <a
                href="#"
                class=""
                :class="{ on: selected['page-11'] === 2 }"
                :title="selected['page-11'] === 2 ? '선택됨' : undefined"
                @click.prevent="selected['page-11'] = 2"
                >3</a
              >
              <button
                class="btn_next"
                type="button"
                @click.prevent="selected['page-11'] = Math.min(2, selected['page-11']! + 1)"
              >
                <span class="hidden">다음</span>
              </button>
            </div>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>타사 항공기로 운항하는 공동운항편(Codeshare)은 이용이 불가합니다.</li>
              <li>비자가 필요한 일부 국가/지역은 이용이 제한될 수 있습니다.</li>
              <li>전자항공권(E-티켓)에 예약된 여정과 실제 탑승 여정이 일치해야 합니다</li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">셀프백드랍</h4>
          <div class="visual_banner type2">
            <div class="banner_cont">
              <p class="title">셀프백드랍(자동수하물위탁) 이란?</p>
              탑승객이 직접 수하물을 위탁하는 셀프서비스로 빠르고 간편하게 이용 가능합니다. <br />
              탑승권과 여권을 읽히고, 수하물 택을 붙여 짐을 보내면, 출국을 위한 모든 준비가
              완료됩니다
            </div>
          </div>
          <h4>이용 안내</h4>
          <table class="table_list">
            <caption>
              <strong>셀프백드랍 이용안내 표</strong>
              <p>구분,이용공항 및 위치,이용시간,인천공항,김포공항,해외공항로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col />
              <col style="width: 40%" />
              <col style="width: 40%" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">이용공항 및 위치</th>
                <th scope="col">이용시간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th class="bg_gray">인천공항</th>
                <td class="alL">
                  * 인천국제공항 제2터미널 3층 G1~G16, H1~H16<br />(예약률에 따라 탄력 운영되므로
                  운영 위치 당일 재확인 필수)
                </td>
                <td class="alL">04:40 ~ 19:30</td>
              </tr>
              <tr>
                <th class="bg_gray">김포공항</th>
                <td class="alL">김포공항 (국제선 2층) A, B 카운터 사이</td>
                <td class="alL">06:05~07:30 / 13:00~18:40 (항공기 출발 1시간 전 까지)</td>
              </tr>
              <tr>
                <th class="bg_gray">해외공항</th>
                <td class="alL">
                  런던 (LHR) – ZONE A<br />
                  오사카 (KIX) – D ISLAND<br />
                  후쿠오카 (FUK) – G 카운터 인근<br />나고야 (NGO) – Ｈ・I 카운터
                </td>
                <td class="alL">
                  <a
                    title="새창"
                    class="btn_arrow"
                    href="#"
                    @click.prevent="go('/C/KR/KO/travel/airport')"
                    >체크인 안내</a
                  >
                </td>
              </tr>
            </tbody>
          </table>
          <br />

          <table class="table_list tb_left">
            <caption>
              <strong>셀프백드랍 이용안내 표</strong>
              <p>이용대상,이용 안내사항로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 20%" />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  이용대상
                </th>
                <td>
                  <p>아시아나항공 탑승권을 발급받은 승객,</p>
                  <p>무료수하물 허용량 이내에서 수하물을 위탁하는 승객</p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  이용 안내사항
                </th>
                <td>
                  <ul class="list_type2">
                    <li>
                      본인의 수하물만 위탁 가능하며, 한 번에 수하물 한 개씩 눕혀서 이용하여
                      주십시오.
                    </li>
                    <li>
                      끈이 긴 가방, 가벼운 수하물은 준비된 바구니를 사용하여 보내 주십시오.<br />
                      (단, 김포공항은 바구니 사용이 제한 되오니 해당 수하물은&nbsp;기내 반입해
                      주시기 바랍니다)
                    </li>
                    <li>
                      폭발물이나 라이터, 리튬배터리, 전자담배 등 반입금지물품을 미리 확인하여
                      주십시오.
                    </li>
                    <li>
                      미주행, 유아동반, 연결편이 있는 승객, 초과수하물 요금이 발생하는 승객은 이용이
                      제한 됩니다.
                    </li>
                    <li>
                      우수 회원의 무게 추가 (9kg) 혜택 적용이 불가합니다. <br />
                      (예시:일반석을 탑승하는 골드 이상 회원이 32kg 수하물 1개를 위탁하는 경우 이용
                      불가)
                    </li>
                    <li>길이가 90cm 이하인 수하물만 이용 가능합니다.</li>
                    <li>수하물 위탁 후 주변에서 5분간 대기하여 주십시오.</li>
                    <li>반려동물 및 특수수하물은 일반 카운터를 이용하여 주십시오.</li>
                    <li>
                      여행 전 여행지 국가 입국에 필요한 출입국 규정 및 국가별 입국 관련 서류(비자
                      등)를 확인하여 주십시오.
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <p><br /></p>
          <h4>인천공항 셀프백드랍 영상보기</h4>
          <div class="youtube_wrap">
            <div
              class="youtube_container"
              data-id="Vh609u3zj4M"
            >
              <div class="youtube_iframe"></div>
            </div>
          </div>
          <h4>이용 방법</h4>
          <div class="step_slide_wrap mar_to50 stepSlider1">
            <ol class="step_slide_menu">
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-12'] === 0 }"
                  :title="selected['step-12'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['step-12'] = 0"
                  ><span>01</span>탑승권/여권스캔</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-12'] === 1 }"
                  :title="selected['step-12'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['step-12'] = 1"
                  ><span>02</span>수하물 투입</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-12'] === 2 }"
                  :title="selected['step-12'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['step-12'] = 2"
                  ><span>03</span>수하물 택 부착</a
                >
              </li>
              <li>
                <a
                  href="#"
                  class=""
                  :class="{ on: selected['step-12'] === 3 }"
                  :title="selected['step-12'] === 3 ? '선택됨' : undefined"
                  @click.prevent="selected['step-12'] = 3"
                  ><span>04</span>확인증 수령</a
                >
              </li>
            </ol>
            <a
              class="btn_arr before"
              href="#"
              @click.prevent="selected['step-12'] = (selected['step-12']! + 3) % 4"
              ><span class="hidden">이전으로</span></a
            >
            <div class="step_slide_content self">
              <div class="left">
                <div class="left_inner">
                  <div
                    v-show="selected['step-12'] === 0"
                    class="step_slide_cont"
                  >
                    <dl class="list_type7">
                      <dt><span>01</span>셀프백드랍 기기에 탑승권과 여권을 인식하여 주세요.</dt>
                      <dd>
                        셀프백드랍 기기는 탑승권 발급 완료 후에 이용할 수 있습니다.<br />
                        탑승권의 바코드(또는 QR코드)와 여권의 사진면을 기기에 인식시켜 주세요.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-12'] === 1"
                    class="step_slide_cont"
                  >
                    <dl class="list_type7">
                      <dt><span>02</span>위탁할 수하물을 수하물 벨트 위에 올려놓습니다.</dt>
                      <dd>
                        수하물 투입구의 문이 열리면, 위탁할 수하물을 벨트 위에 올려놓습니다.<br />
                        무료 위탁 가능한 수하물 규정과 휴대 금지물품, 위탁 운송제한 물품을 미리
                        확인하여 주세요.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-12'] === 2"
                    class="step_slide_cont"
                  >
                    <dl class="list_type7">
                      <dt>
                        <span>03</span>수하물 택이 발행되면,<br />
                        바코드가 잘 보이도록 수하물에 부착합니다.
                      </dt>
                      <dd>
                        기기에서 수하물 택이 출력됩니다.<br />
                        택 뒷면의 필름을 떼고 바코드가 잘 보이도록 수하물에 부착합니다.<br />
                        택의 작은 스티커도 떼어서 붙여주세요.
                      </dd>
                    </dl>
                  </div>
                  <div
                    v-show="selected['step-12'] === 3"
                    class="step_slide_cont"
                  >
                    <dl class="list_type7">
                      <dt><span>04</span>투입구의 문이 닫히고, 확인증이 발급됩니다.</dt>
                      <dd>
                        확인이 완료되면, 투입구의 문이 닫힙니다.<br />
                        발급된 확인증을 수령하고, 수하물의 보안검색이 완료될 때까지<br />
                        5분간 주변에서 대기 후 출국장으로 이동합니다.
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
              <div class="right">
                <div class="right_inner">
                  <div
                    v-show="selected['step-12'] === 0"
                    class="step_slide_cont"
                  >
                    <img
                      alt="01 탑승권/여권스캔 이미지"
                      :src="image('https://flyasiana.com/C/pc/image/sub/img_chkin_self01.png')"
                    />
                  </div>
                  <div
                    v-show="selected['step-12'] === 1"
                    class="step_slide_cont"
                  >
                    <img
                      alt="02 수하물 투입 이미지"
                      :src="image('https://flyasiana.com/C/pc/image/sub/img_chkin_self02.png')"
                    />
                  </div>
                  <div
                    v-show="selected['step-12'] === 2"
                    class="step_slide_cont"
                  >
                    <img
                      alt="03 수하물 택 부착 이미지"
                      :src="image('https://flyasiana.com/C/pc/image/sub/img_chkin_self03.png')"
                    />
                  </div>
                  <div
                    v-show="selected['step-12'] === 3"
                    class="step_slide_cont"
                  >
                    <img
                      alt="04 확인증 수령 이미지"
                      :src="image('https://flyasiana.com/C/pc/image/sub/img_chkin_self04.png')"
                    />
                  </div>
                </div>
              </div>
            </div>
            <a
              class="btn_arr next"
              href="#"
              @click.prevent="selected['step-12'] = (selected['step-12']! + 1) % 4"
              ><span class="hidden">다음으로</span></a
            >
          </div>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <h4 class="hidden">공항 카운터</h4>
          <div class="visual_banner type3">
            <div class="banner_cont">
              <p class="title">공항 카운터 체크인이란?</p>
              카운터에서 여권과 여행에 필요한 서류를 제시하고 좌석을 배정받습니다.<br />
              아시아나항공 카운터에서 탑승권을 받고 수하물을 위탁합니다. <br />
              <br />
              ※ 국내선 이용 시 사전 체크인 또는 공항 키오스크 체크인으로 탑승권을 발급받고 <br />
              카운터에서 수하물을 위탁하실 수 있습니다.
            </div>
          </div>
          <h4>필요한 서류</h4>
          <div class="icon_wrap type01 col3">
            <ol>
              <li>
                <span class="label">01</span> <span class="icoset_m tourprepare ico_ckin_05"></span>
                <p class="txt">
                  예약 및 결제 완료된 전자항공권<br />
                  <em>(여정안내서)</em>
                </p>
              </li>
              <li>
                <span class="label">02</span> <span class="icoset_m tourprepare ico_ckin_06"></span>
                <p class="txt">
                  여권<br />
                  <em>(국내선은 신분증)</em>
                </p>
              </li>
              <li>
                <span class="label">03</span> <span class="icoset_m tourprepare ico_ckin_07"></span>
                <p class="txt">
                  비자<br />
                  <em>(비자가 필요한 경우에 한함)</em>
                </p>
              </li>
            </ol>
          </div>
          <h4>공항별 체크인 마감시간 안내</h4>
          <table class="table_list tb_left">
            <caption>
              <strong>공항별 체크인 마감시간 안내표</strong>
              <p>이용 노선,체크인 마감시간,공항,국제선,국내선로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 238px" />
              <col style="width: 200px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">이용 노선</th>
                <th scope="col">체크인 마감시간</th>
                <th scope="col">공항</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  rowspan="5"
                  class="bg_gray"
                >
                  국제선
                </th>
                <td>출발 60분 전</td>
                <td>
                  광저우(CAN), 베이징(PEK), 프랑크푸르트(FRA), 이스탄불(IST), 로스앤젤레스(LAX),
                  뉴욕(JFK), 샌프란시스코(SFO), 시애틀(SEA), 호놀룰루(HNL), 마닐라(MNL), 청두(TFU),
                  항저우(HGH), 상하이푸동(PVG), 타이베이(TPE), 충칭(CKG), 푸껫(HKT), 프놈펜(KTI),
                  부다페스트(BUD), 고베(UKB)
                </td>
              </tr>
              <tr>
                <td class="bor_left">출발 50분 전</td>
                <td>
                  인천(ICN), 김포 국제선(GMP), 오키나와(OKA), 방콕(BKK), 하노이(HAN), 런던(LHR),
                  로마 (FCO), 시드니(SYD), 파리(CDG), 홍콩(HKG), 자카르타(CGK), 울란바타르(UBN),
                  도쿄/나리타(NRT), 도쿄/하네다(HND), 삿포로(CTS), 바르셀로나(BCN), 호찌민(SGN),
                  다낭(DAD), 클락(CRK), 프라하(PRG), 싱가포르(SIN), 밀라노(MXP)
                </td>
              </tr>
              <tr>
                <td class="bor_left">출발 45분 전</td>
                <td>선전(SZX), 하얼빈(HRB), 옌청(YNZ), 치앙마이(CNX)</td>
              </tr>
              <tr>
                <td class="bor_left">출발 40분 전</td>
                <td>그 외 공항</td>
              </tr>
              <tr>
                <td class="bor_left">출발 30분 전</td>
                <td>옌지(YNJ)</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  국내선
                </th>
                <td>출발 30분 전</td>
                <td>전 공항</td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type2 mar_to10">
            <li>
              체크인 카운터 운영 시간은 항공기 운항 상황 및 공항 사정에 따라 달라질 수 있습니다.
            </li>
            <li>
              탑승수속 마감 이후 도착하신 손님은 탑승이 불가할 수 있으니, 여유 있는 탑승수속을 위해
              항공기 출발 최소 2시간 전까지 공항에 도착하실 것을 권장합니다.
            </li>
          </ul>
          <h4>체크인 카운터 위치</h4>
          <h5>인천국제공항</h5>
          <div class="title_wrap_type2">
            <h6 class="fl">제2여객터미널 3층 중앙 G, H, J 구역</h6>
          </div>
          <div class="explain_gray">
            <strong>찾아오시는 법</strong>
            <ul>
              <li>
                - 버스 이용 시 : 제2여객터미널 3층 버스 하차장에서 하차하신 후 7~9번 출입구로 진입
              </li>
              <li>
                - 자가용 이용 시 : 제2여객터미널 3층 승용차 전용도로 진입 후 7~9번 출입구 앞 하차
              </li>
              <li>
                - 공항철도 이용 시 : 교통센터에서 무빙워크(Moving Walk)로 여객터미널 방면 이동 후
                3층 출국장 중앙 G, H, J 구역으로 이동
              </li>
            </ul>
          </div>
          <div class="title_wrap_type1">
            <h5>해외 공항</h5>
          </div>
          <p>
            취항지 공항정보에서 아시아나항공 탑승수속 카운터를 확인하실 수 있습니다.
            <a
              data-cms-url="CM201802220000728333"
              data-cms-target="_blank"
              title="새 창 열림"
              class="btn_arrow"
              href="#"
              @click.prevent="go('CM201802220000728333')"
              >취항지 공항안내</a
            >
          </p>
          <p>카운터 위치 및 용도는 사전고지 없이 변경 가능하오니 공항도착 후 최종확인 바랍니다.</p>
          <h4>탑승권 읽는 법</h4>
          <div class="inflight_wrap type2 ticket border">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt="탑승권 읽는 법  : - 1번 탑승시각 : BOARDING TIME 탑승시간 16:00 - 2번 탑승게이트 : GATE 탑승구 17 - 3번 출발시각 : DEP.TIME 16:30 - 4번 좌석번호 : SEAT NO. 좌석번호 24D - 5번 마일리지 번호 : MEMBERSHIP CARD NO. OZS894426422"
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_ticket.png')"
                />
              </div>
              <div class="txt_desc_box">
                <ul>
                  <li><span class="num">1</span> <span class="txt">탑승시각</span></li>
                  <li><span class="num">2</span> <span class="txt">탑승 게이트</span></li>
                  <li><span class="num">3</span> <span class="txt">출발시각</span></li>
                  <li><span class="num">4</span> <span class="txt">좌석번호</span></li>
                  <li><span class="num">5</span> <span class="txt">마일리지 번호</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 3"
          class="tab_cate on"
        >
          <h4 class="hidden">도심공항</h4>
          <div class="visual_banner type4">
            <div class="banner_cont">
              <p class="title">도심공항 체크인이란?</p>
              인천공항을 출발하는 아시아나항공 당일 탑승 고객들은 <br />
              도심공항 카운터에서 탑승수속과 출국심사를 받을 수 있습니다.
            </div>
          </div>
          <div class="mar_to20">
            <p style="color: blue; font-size: 18px">
              ※ 서울역 / 광명역 도심공항 이용 가능 (삼성동 운영 중단)
            </p>
          </div>
          <h4>이용 대상</h4>
          <p class="txt_sub">
            <span class="col_brown">인천공항</span>에서 당일 출발하는 아시아나항공 운항편 국제선
            탑승고객
          </p>
          <p class="text_type7 mar_to20">※유의 사항</p>
          <ul class="list_type2 mar_to10">
            <li>전세기/부정기편 수속이 불가합니다.</li>
            <li>김포공항 출발 국내/국제선 및 인천공항 출발 국내선은 수속이 불가합니다.</li>
            <li>
              공동 운항편 수속<br />
              - 아시아나항공기로 운항하는 공동운항편(타사편명) : 탑승수속 가능<br />
              - 타 항공사 항공기로 운항하는 공동운항편(아시아나편명) : 탑승수속 불가
            </li>
            <li>
              패밀리 서비스, 휠체어, 비동반 소아 등 도움이 필요한 승객은 탑승수속이
              불가합니다.(인천공항에서 가능)
            </li>
            <li>대형 수하물 및 악기, 반려동물은 위탁이 불가합니다.</li>
            <li>항공권 구매나 변경은 불가합니다.</li>
          </ul>
          <div class="mar_to10">
            더 자세한 사항은 각 도심공항 홈페이지 참고 바랍니다.<br />
            <a
              href="https://www.airport.kr/ap_ko/893/subview.do"
              target="_blank"
              title="새 창 열림"
              class="btn_arrow"
              >서울역 도심공항</a
            ><br />
            <a
              href="https://www.korail.com/ticket/train/stationGuide/terminal/notice"
              target="_blank"
              title="새 창 열림"
              class="btn_arrow"
              >광명역 도심공항</a
            >
          </div>
          <h4>이용 시간</h4>
          <table class="table_list">
            <caption>
              <strong>도심공항 체크인 이용시간 표</strong>
              <p>도심지역,카운터 운영시간,수속 마감시간로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 33.333%" />
              <col style="width: 33.333%" />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th
                  scope="col"
                  class="NamoSE_border_show"
                >
                  도심지역
                </th>
                <th
                  scope="col"
                  class="NamoSE_border_show"
                >
                  카운터 운영시간
                </th>
                <th
                  scope="col"
                  class="NamoSE_border_show"
                >
                  수속 마감시간
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>서울역</td>
                <td>05:20 – 19:00 (18:50 접수 마감)</td>
                <td>항공기 출발 3시간 20분전 마감</td>
              </tr>
              <tr>
                <td>광명역</td>
                <td>06:30 – 17:00</td>
                <td>항공기 출발 3시간 20분전 마감</td>
              </tr>
            </tbody>
          </table>
          <h4>이용 방법</h4>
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
                    >서울역 도심공항</a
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
                    >광명역 도심공항</a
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
                <h4 class="hidden">서울역 도심공항</h4>
                <div class="icon_row type01 bor_gray">
                  <ul>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">01</span>
                        <span class="icoset_m tourprepare ico_ckin_12"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>직통열차 승차권 구입 (지하 2층)</dt>
                          <dd>
                            공항철도 서울역 지하 2층에서 인천공항행 직통열차 표를 구입합니다.
                            (자동발매기 또는 고객센터)
                          </dd>
                          <dd>
                            서울역 도심공항터미널 서비스는 직통열차 이용객들에 한하여 제공됩니다.
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">02</span>
                        <span class="icoset_m tourprepare ico_ckin_08"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>체크인 및 수하물 위탁 (지하 2층)</dt>
                          <dd>
                            지하 2층 아시아나항공 카운터에서 좌석배정, 수하물 위탁 후 탑승권을
                            받습니다.
                          </dd>
                          <dd>
                            ( ※ 단체 수속, 초과수하물 결제, 유료좌석 구매, 좌석승급이 불가합니다.)
                          </dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">03</span>
                        <span class="icoset_m tourprepare ico_ckin_09"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>출국 심사 (지하 2층)</dt>
                          <dd>
                            체크인 카운터 옆 법무부 출입국관리사무소에서 탑승권과 여권을 제시하고,
                            출국심사를 받습니다.
                          </dd>
                          <dd>서울역 도심공항 법무부 출국심사 이용 시간 (05:30 ~ 19:00)</dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">04</span>
                        <span class="icoset_m tourprepare ico_ckin_13"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>직통열차 탑승 (지하 7층)</dt>
                          <dd>
                            지하2층에서 직통열차 이용객을 위한 전용 엘리베이터를 타고 지하7층
                            승강장까지 빠르게 이동할 수 있습니다.
                          </dd>
                          <dd>
                            <p class="text_type7 mar_to20">직통열차 운행시간</p>
                          </dd>
                          <dd>- 소요시간 : 43분 (서울역~인천공항역 논스톱 운행)</dd>
                          <dd>- 운행간격 : 40분</dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">05</span>
                        <span class="icoset_m tourprepare ico_ckin_11"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>전용 출국 통로 (인천공항 3층)</dt>
                          <dd>
                            도심공항에서 출국심사를 마친 이용객은 인천공항 도착 후 3층 출국장의
                            전용출국통로로 빠르고 편리하게 출국할 수 있습니다.
                          </dd>
                          <dd>보안 검색을 마치신 후 각 항공편의 탑승구에서 항공기에 탑승합니다.</dd>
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
                <h4 class="hidden">광명역 도심공항</h4>
                <div class="icon_row type01 bor_gray">
                  <ul>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">01</span>
                        <span class="icoset_m tourprepare ico_ckin_08"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>체크인 및 수하물 위탁 (지하 1층)</dt>
                          <dd>
                            광명역 도심공항터미널 지하 1층 아시아나항공 카운터에서 좌석배정, 수하물
                            위탁 후 탑승권을 받습니다.
                          </dd>
                          <dd>(초과수하물 결제, 유료좌석 구매, 좌석승급이 불가합니다.)</dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">02</span>
                        <span class="icoset_m tourprepare ico_ckin_10"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>직행 리무진 탑승 (지상)</dt>
                          <dd>티켓 구입 후 인천공항행 직통 리무진(6770번)에 탑승합니다.</dd>
                        </dl>
                      </div>
                    </li>
                    <li>
                      <div class="ico_wrap">
                        <span class="num">03</span>
                        <span class="icoset_m tourprepare ico_ckin_11"></span>
                      </div>
                      <div class="txt_wrap">
                        <dl>
                          <dt>전용 출국 통로 (인천공항)</dt>
                          <dd>
                            도심공항에서 출국심사를 마친 이용객은 인천공항 도착 후 출국장의
                            전용출국통로로 빠르게 출국할 수 있습니다.
                          </dd>
                          <dd>보안 검색을 마치신 후 각 항공편의 탑승구에서 항공기에 탑승합니다.</dd>
                        </dl>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 4"
          class="tab_cate on"
        >
          <h4 class="hidden">연결수속</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 0 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 0"
                    :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 0"
                    >국내선 - 국제선 연결</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 1 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-1'] === 1"
                    :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 1"
                    >스타얼라이언스 회원사간 국제선 연결</a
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
                <h4 class="hidden">국내선 - 국제선 연결</h4>
                <div class="visual_banner type5">
                  <div class="banner_cont">
                    <p class="title">국내선-국제선 연결서비스란?</p>
                    국내선에서 출발하여&nbsp;국제선으로 갈아타실 때, <br />
                    연결편을 동시에&nbsp;수속할 수 있습니다.
                  </div>
                </div>
                <h4>이용 대상</h4>
                <ul class="list_type8">
                  <li>
                    국내 공항을 출발하여 당일 인천/김포공항 국제선까지의 확약된 여정으로 국내 -
                    국제선 모두 아시아나항공편을 이용하는 고객
                    <ol class="mar_to20">
                      <li>
                        예) 광주공항(아시아나)
                        <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                        김포공항 도착
                        <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                        인천공항 출발 국제선 연결
                      </li>
                    </ol>
                  </li>
                </ul>
                <div class="checkin_list">
                  <p>* 타 항공사가 운항하는 공동운항편에 대한 연결수속은 불가합니다.</p>
                  <p>* 단, 수하물의 연결 수속은 불가합니다.</p>
                </div>
                <h4>이용 방법</h4>
                <h5>
                  국내선
                  <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 인천공항
                  국제선
                </h5>
                <div class="icon_wrap type01 col4 mar_to20">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m tourprepare ico_ckin_14"></span>
                      <p class="txt">국내선 탑승</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m tourprepare ico_ckin_15"></span>
                      <p class="txt">
                        김포공항 국내선 청사 도착 후 <br />
                        맡기신 수하물 수취
                      </p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m tourprepare ico_ckin_16"></span>
                      <p class="txt">
                        인천공항 개별 이동<br />
                        (인천국제공항 제2여객터미널)
                      </p>
                    </li>
                    <li>
                      <span class="label">04</span>
                      <span class="icoset_m tourprepare ico_ckin_17"></span>
                      <p class="txt">인천공항에서 수하물 재 수속 후 출국장 입장</p>
                    </li>
                  </ol>
                </div>
                <h5 class="mar_to50">
                  국내선
                  <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 김포공항
                  국제선
                </h5>
                <div class="icon_wrap type01 col4 mar_to20">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m tourprepare ico_ckin_18"></span>
                      <p class="txt">
                        국내선 탑승 후<br />
                        김포공항 국내선 도착
                      </p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m tourprepare ico_ckin_19"></span>
                      <p class="txt">
                        공항 내 순환셔틀로<br />
                        국제선 청사 이동
                      </p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m tourprepare ico_ckin_20"></span>
                      <p class="txt">수하물은 국내선에서 <br />국제선으로 자동 연결</p>
                    </li>
                    <li>
                      <span class="label">04</span>
                      <span class="icoset_m tourprepare ico_ckin_21"></span>
                      <p class="txt">김포공항 출국장 입장</p>
                    </li>
                  </ol>
                </div>
                <ul class="list_type2 mar_to20">
                  <li>
                    수하물은 최종 목적지에서 수취 하실 수 있으며, 수하물 재검색이 필요한 경우 직원이
                    안내해 드립니다.
                  </li>
                </ul>
                <div class="gray_box mar_to50">
                  <h5>유의사항</h5>
                  <ul class="list_type3">
                    <li>
                      국내/국제 연결 수속 서비스를 받으실 경우 국내선 수속 시에 국제선까지 연결
                      수속해드립니다. 따라서 국제선 탑승 안내를 충분히 받으실 수 있도록 국내 공항에
                      여유 있게 도착하여 주십시오.
                      <ul>
                        <li>
                          김포공항 국내선 도착
                          <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                          인천공항 국제선 출발까지 (최소 2시간 30분)
                        </li>
                        <li>
                          김포공항 국내선 도착
                          <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                          김포공항 국제선 출발까지 (최소 1시간 20분)
                        </li>
                      </ul>
                    </li>
                    <li>
                      인천공항 국제선 도착 후 김포공항 국제선/국내선 연결 서비스는 제공되지
                      않습니다. 인천공항 도착 후 김포공항 국제선/국내선으로 이동하시는 고객님께서는
                      수하물을 직접 수취하시어 김포공항으로 이동 후 탑승수속을 받아주십시오.
                    </li>
                  </ul>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 1 }"
              >
                <h4 class="hidden">스타얼라이언스 회원사간 국제선 연결</h4>
                <div class="visual_banner type5">
                  <div class="banner_cont">
                    <p class="title">스타얼라이언스 회원사간 국제선 연결 수속이란?</p>
                    스타얼라이언스 회원사의 항공편으로&nbsp;갈아타는 여정이 있을 경우, <br />
                    출발 공항에서 한꺼번에 탑승수속이 가능합니다
                  </div>
                </div>
                <h4>이용 대상</h4>
                <p class="txt_sub">
                  <a
                    data-cms-url="CM201802220000728416"
                    data-cms-target="_blank"
                    title="새 창 열림"
                    class="btn_arrow"
                    href="#"
                    @click.prevent="go('CM201802220000728416')"
                    >Star Alliance(스타얼라이언스)</a
                  >
                  회원사의 항공편으로 연결되는 여정이 있는 고객
                </p>
                <h4>이용 방법</h4>
                <h5>출발지 공항에서</h5>
                <div class="icon_wrap type01 col3 mar_to20">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m tourprepare ico_ckin_22"></span>
                      <p class="txt">연결편까지 한꺼번에 체크인 및 탑승권 발급</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m tourprepare ico_ckin_23"></span>
                      <p class="txt">수하물 최종목적지까지 수속</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m tourprepare ico_ckin_24"></span>
                      <p class="txt">수하물표 발급 확인</p>
                    </li>
                  </ol>
                </div>
                <h5 class="mar_to30">연결편 공항에서</h5>
                <div class="icon_wrap type01 col3 mar_to20">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m tourprepare ico_ckin_25"></span>
                      <p class="txt">연결편 탑승구로 이동</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m tourprepare ico_ckin_26"></span>
                      <p class="txt">수하물표 제시하고 수하물 연결 재확인</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m tourprepare ico_ckin_27"></span>
                      <p class="txt">연결편 탑승</p>
                    </li>
                  </ol>
                </div>
                <div class="gray_box">
                  <h5>유의사항</h5>
                  <ul class="list_type3">
                    <li>
                      연결편 항공사의 사정으로 연결 수속이 불가할 경우에는 해당편의 이전 여정까지만
                      체크인 됩니다.
                    </li>
                    <li>
                      제주, 김포에서 출발하여 부산 국제선으로 연결되는 손님은 연결편 여정까지 수속을
                      받으실 수 있습니다. (단, 수하물은 별도 수취 후 재위탁 필요)
                    </li>
                    <li>
                      위탁수하물에 세관신고대상 물품이 있으면 최종 목적지까지 수속이 되지 않으니
                      유의하시기 바랍니다.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 5"
          class="tab_cate on"
        >
          <h4 class="hidden">공동운항편 안내</h4>
          <div class="visual_banner type6">
            <div class="banner_cont">
              <p class="title">공동운항편이란?</p>
              아시아나항공이 다른 항공사의 좌석을 일정부분 임차하고, <br />
              아시아나항공의 편명을 부여하여 고객들에게 판매하는 항공편입니다. <br />
              편명은 아시아나항공으로 표기되나, <br />
              실제 항공기 이용 및 서비스는 타 항공사에서 이루어집니다.
            </div>
          </div>
          <h4>체크인 카운터 이용</h4>
          <p class="txt_sub">
            공동운항편의 체크인은 실제 운항항공사의 체크인 카운터에서 이용 가능합니다.
          </p>
          <h5 class="mar_to50">체크인 카운터 이용 예</h5>
          <div class="faq_acco_wrap mar_to30">
            <div
              class="faq_wrap"
              :class="{ on: Boolean(selected['faq-10']) }"
            >
              <p class="acco_tit">
                <a
                  href="#"
                  :aria-expanded="Boolean(selected['faq-10'])"
                  @click.prevent="selected['faq-10'] = selected['faq-10'] ? 0 : 1"
                >
                  <span class="txt_ques">Q</span>
                  <span class="cont"
                    >OZ6808항공편을 이용하여 베이징
                    <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 인천으로
                    여행합니다. 이 항공편은 중국국제항공 CA123편&nbsp;공동운항을 한다고 들었습니다.
                    <br />
                    이 경우 어느 항공사의 카운터에서 수속을 받아야 하나요?</span
                  >
                  <span class="btn_faq_toggle">{{
                    selected['faq-10'] ? '내용 접기' : '내용 펼치기'
                  }}</span>
                </a>
              </p>
              <div
                class="acco_cont"
                style="
                  display: block;
                  overflow: hidden;
                  height: 6.30707px;
                  padding-top: 2.25252px;
                  margin-top: 0px;
                  padding-bottom: 2.25252px;
                  margin-bottom: 0px;
                "
                :style="{ display: selected['faq-10'] ? 'block' : 'none' }"
              >
                <span class="txt_answ">A</span>
                <div>
                  OZ6808편은 중국국제항공 CA123편으로 공동운항하는 항공편입니다. 이 경우는 항공편
                  편명은 아시아나항공으로 되어 있으나,&nbsp;<br />
                  실제 운항항공사는 중국국제항공입니다. 공항에서 운항항공사인 중국국제항공의
                  탑승수속카운터를 이용하시면 됩니다.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
