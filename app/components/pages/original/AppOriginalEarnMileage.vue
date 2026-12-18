<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'controls-0': 0 })
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(3, Number(route.query.tab) || 0)))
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
        <ul class="col04">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/earn-mileage"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>마일리지 적립 안내</span></NuxtLink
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
              to="/guide/earn-mileage?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>구간별 적용 기준 마일리지</span></NuxtLink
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
              to="/guide/earn-mileage?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>클래스별 마일리지 적립 기준표</span></NuxtLink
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
              to="/guide/earn-mileage?tab=3"
              :title="activeTab === 3 ? '선택됨' : undefined"
              ><span>마일리지 유효기간 안내</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">마일리지 적립 안내</h4>
          <div
            class="secession_banner"
            style="padding: 20px 0px"
          >
            <button
              title="새창 열림"
              type="button"
              @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202610120002530836')"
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
          <ul class="list_type2">
            <li>
              아시아나항공, 스타얼라이언스, 제휴항공사 탑승 및 아시아나항공과 제휴를 맺은 신용카드,
              호텔, 렌터카, 인터넷 쇼핑몰 등을 이용하여 마일리지를 적립하실 수 있습니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">마일리지 적립 방법</h4>
          </div>
          <div class="icon_row type01">
            <ul>
              <li>
                <div class="ico_wrap">
                  <span class="num">01</span> <span class="icoset_m asianaclub ico_info_01"></span>
                </div>
                <div class="txt_wrap">
                  <dl>
                    <dt>아시아나항공 탑승</dt>
                    <dd>
                      아시아나항공 예약 및 발권 또는 탑승수속 시 아시아나클럽 회원번호를 알려주시면
                      탑승 완료(도착일 기준) 후<br />
                      익일 오전에 마일리지가 적립됩니다. 단, 당일 탑승 마일은 탑승권에 반영되지
                      않습니다.
                    </dd>
                    <dd>
                      <button
                        class="btn_XS white mar_to20"
                        data-cms-url="CM201802220000728413"
                        type="button"
                        @click.prevent="go('CM201802220000728413')"
                      >
                        구간별 적용기준 마일
                      </button>
                    </dd>
                  </dl>
                </div>
              </li>
              <li>
                <div class="ico_wrap">
                  <span class="num">02</span> <span class="icoset_m asianaclub ico_info_02"></span>
                </div>
                <div class="txt_wrap">
                  <dl>
                    <dt>스타얼라이언스 회원사 및 제휴항공사 탑승</dt>
                    <dd>
                      스타얼라이언스 항공사 정기편 탑승 시 탑승 항공사/클래스에 따라 아시아나클럽
                      마일리지가 적립되며<br />
                      아시아나클럽 회원등급 승격 대상 마일리지에도 포함됩니다. 또한 아시아나항공의
                      제휴항공사 탑승 시에도<br />
                      아시아나클럽 마일리지가 적립됩니다.
                    </dd>
                    <dd>
                      <button
                        class="btn_XS white mar_to20"
                        data-cms-url="CM201802220000728417"
                        type="button"
                        @click.prevent="go('CM201802220000728417')"
                      >
                        스타얼라이언스 적립기준표
                      </button>
                    </dd>
                  </dl>
                </div>
              </li>
              <li>
                <div class="ico_wrap">
                  <span class="num">03</span> <span class="icoset_m asianaclub ico_info_03"></span>
                </div>
                <div class="txt_wrap">
                  <dl>
                    <dt>적립 제휴사 이용</dt>
                    <dd>
                      아시아나항공은 호텔, 렌터카, 금융, 인터넷 쇼핑몰 등 다양한 서비스를 이용하여
                      마일리지를 적립할 수 있는<br />
                      프로그램을 운영하고 있습니다. 또한 타사 서비스를 이용하여 적립된 포인트를
                      아시아나항공 마일리지로 전환할 수 있습니다.
                    </dd>
                    <dd>
                      <button
                        class="btn_XS white mar_to20 m_com"
                        data-cms-url="CM201802220000728420"
                        style="display: none"
                        type="button"
                        @click.prevent="go('CM201802220000728420')"
                      >
                        적립 제휴사
                      </button>
                      <button
                        class="btn_XS white mar_to20 m_kr"
                        data-cms-url="CM201802220000728447"
                        style=""
                        type="button"
                        @click.prevent="go('CM201802220000728447')"
                      >
                        적립 제휴사
                      </button>
                    </dd>
                  </dl>
                </div>
              </li>
              <li>
                <div class="ico_wrap">
                  <span class="num">04</span> <span class="icoset_m asianaclub ico_info_04"></span>
                </div>
                <div class="txt_wrap">
                  <dl>
                    <dt>누락 마일리지 적립</dt>
                    <dd>
                      아시아나항공 회원가입 후 발생한 누락 마일리지는 우편 또는 FAX로 요청해
                      주시거나 홈페이지에서 적립이 가능합니다.<br />
                      단, 회원가입 이전에 탑승하신 내역은 적립되지 않습니다.
                    </dd>
                    <dd></dd>
                  </dl>
                </div>
              </li>
            </ul>
          </div>
          <ul class="list_type2 mar_to20">
            <li>
              탑승마일리지는 항공편 상황에 따라 3일 이내에 적립될 수 있습니다. 제휴 항공사는
              탑승일로부터 약 8일 정도 소요됩니다.
            </li>
            <li>
              여권상의 영문성명과 아시아나클럽 회원 정보상의 영문성명은 일치해야 하며 변경을
              위해서는 홈페이지 로그인 후 마이아시아나 내 회원정보변경 또는
              <span
                class="only_kr"
                style="display: inline"
                >아시아나클럽 서비스센터로 연락하여 주시기</span
              ><span
                class="except_kr"
                style="display: none"
                >각 지역 예약센터로 문의주시기</span
              >
              바랍니다.
              <a
                id="btn_faxLayer"
                class="link"
                href="#"
                @click.prevent="popup = 'faxLayer'"
                >[연락처 확인하기]</a
              >
            </li>
            <li>
              아시아나클럽 회원님께서 다른 항공사의 프로그램에 가입하신 경우 예약 시 어느 항공사
              마일리지를 적립할 것인지 선택하셔야 합니다. (한 번 적립된 마일리지는 다른 항공사로
              마일리지를 전환하실 수 없습니다.)
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">마일리지 적립 시 유의사항</h4>
          </div>
          <div class="title_wrap_type5">
            <h5>마일리지 적립 기준</h5>
            <p class="sub_txt">
              아시아나클럽 마일리지는 구입한 항공권을 기준으로 적립되며 배정 받은 좌석에 의해
              적립되지 않습니다.
            </p>
            <p class="sub_txt mar_to10">
              예) 차상급 좌석승급으로 비즈니스 클래스에 탑승하신 경우 비즈니스 클래스 탑승 기준 추가
              마일리지는 제공되지 않습니다.
            </p>
          </div>
          <div class="title_wrap_type5 mar_to30">
            <h5>적립 제한</h5>
            <p class="sub_txt">
              50% 초과 할인이 표시된 항공권, 마일리지 적립 불가조건으로 판매된 특별할인 항공권,
              마일리지 항공권 및 무료 항공권은 마일리지가 누적되지 않으며, 회원 등급 승급에 반영되는
              탑승 횟수에도 포함되지 않습니다.
            </p>
          </div>
          <div class="title_wrap_type5 mar_to30">
            <h5>공동운항편 마일리지 적립</h5>
            <button
              id="btn_FliMil"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'FliMil'"
            >
              자세히 보기
            </button>
          </div>
          <ul class="list_type2 mar_to30">
            <li>
              아시아나항공과 비 스타얼라이언스 항공사 간 공동운항 시 마일리지를 적립하실 수
              있습니다. 단, 적립되는 마일리지는 우수회원 승급을 위한 탑승 마일리지에는 반영되지
              않습니다. (2011년 01월 01일 부)
            </li>
            <li>
              인천/하얼빈 구간 아시아나(OZ) 중국남방항공(CZ) 공동운항편의 경우
              <ol>
                <li>
                  아시아나항공 운항편: 편명에 관계없이 아시아나클럽 마일리지 적립 가능,
                  회원자격조건에 반영
                </li>
                <li>
                  중국남방항공 운항편: 아시아나항공 편명으로 발권된 항공권에 한하여 아시아나클럽
                  마일리지 적립 가능, 회원승급 조건에 반영 불가
                </li>
              </ol>
            </li>
            <li>
              타 항공사가 운항하는 공동운항편의 경우 우수회원(골드 이상)에게 제공되는 추가 마일은
              제공되지 않습니다. 단, BX(에어부산), RS(에어서울)이 운항하는 아시아나항공 편명에 한해
              우수회원 승급을 위한 탑승 마일리지 및 탑승횟수에 반영됩니다.
            </li>
            <li>마일리지 제휴항공사가 아닌 공동운항편은 사후적립만 가능합니다.</li>
            <li>
              카타르(QR) 항공의 경우 인천<span class="icon_loop2"
                ><span class="hidden">왕복</span></span
              >도하 구간에 한하여 마일리지 적립이 가능합니다.
            </li>
          </ul>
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
      </div>
    </div>

    <div
      v-if="popup === 'FliMil'"
      id="FliMil"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="공동운항편 마일리지 적립"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 900px; top: 436.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>공동운항편 마일리지 적립</h4>
          <table class="table_list">
            <caption>
              <strong>공동운항편 마일리지 적립 표</strong>
              <p>
                운항항공사,판매항공사,마일리지 적립 및 승격조건 반영 여부,비 스타얼라이언스 항공사
                대한항공(KE) 중국남방항공(CZ) 에어아스타나(KC) 카타르항공(QR) 에티하드항공(EY)
                산둥항공(SC) 에어마카오(NX) 시베리아항공(S7) 홍콩항공(HX)
                준야오항공(HO),에어부산(BX) 에어서울(RS),아시아나항공(OZ)로 구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col
                style="width: 30%"
                span="2"
              />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">운항항공사</th>
                <th scope="col">판매항공사</th>
                <th scope="col">마일리지 적립 및 승격조건 반영 여부</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="taL"
                >
                  비 스타얼라이언스 항공사
                  <p class="text_type5">대한항공(KE)</p>
                  <p class="text_type5">중국남방항공(CZ)</p>
                  <p class="text_type5">에어아스타나(KC)</p>
                  <p class="text_type5">카타르항공(QR)</p>
                  <p class="text_type5">에티하드항공(EY)</p>
                  <p class="text_type5">산둥항공(SC)</p>
                  <p class="text_type5">에어마카오(NX)</p>
                  <p class="text_type5">시베리아항공(S7)</p>
                  <p class="text_type5">홍콩항공(HX)</p>
                  <p class="text_type5">준야오항공(HO)</p>
                </th>
                <td class="taL">아시아나항공(OZ)</td>
                <td class="taL">
                  <ul class="list_type8">
                    <li>마일리지 적립 가능</li>
                    <li>우수회원 승격조건 미반영</li>
                    <li>우수회원 추가 마일리지 미제공</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="taL"
                >
                  에어부산(BX)<br />
                  에어서울(RS)
                </th>
                <td class="taL">아시아나항공(OZ)</td>
                <td class="taL">
                  <ul class="list_type8">
                    <li>마일리지 적립 가능</li>
                    <li>우수회원 승격조건 반영</li>
                    <li>우수회원 추가 마일리지 미제공</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="taL"
                >
                  아시아나항공(OZ)
                </th>
                <td class="taL">
                  비 스타얼라이언스 항공사
                  <p class="text_type5">중국남방항공(CZ)</p>
                  <p class="text_type5">에어아스타나(KC)</p>
                  <p class="text_type5">에티하드항공(EY)</p>
                  <p class="text_type5">산둥항공(SC)</p>
                  <p class="text_type5">시베리아항공(S7)</p>
                  <p class="text_type5">홍콩항공(HX)</p>
                  <p class="text_type5">준야오항공(HO)</p>
                </td>
                <td class="taL">
                  <ul class="list_type8">
                    <li>마일리지 적립 가능</li>
                    <li>우수회원 승격조건 반영</li>
                    <li>우수회원 추가 마일리지 제공</li>
                  </ul>
                </td>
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
              <li :class="{ on: selected['controls-0'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 0"
                  :title="selected['controls-0'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 0"
                  ><span>한국 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 1"
                  :title="selected['controls-0'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 1"
                  ><span>미주 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 2 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 2"
                  :title="selected['controls-0'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 2"
                  ><span>일본 지역</span></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 3 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 3"
                  :title="selected['controls-0'] === 3 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 3"
                  ><span>중국 지역</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['controls-0'] === 0"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 0 }"
              >
                <div class="inner">
                  <h4 class="hidden">한국 지역&nbsp;(아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>한국 지역&nbsp;(아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span
                              class="txt_subj"
                              style="width: 110px"
                              >업무시간</span
                            >
                            <span
                              >평일 오전 9시 ~ 오후 6시, <br />
                              토 · 일요일 및 공휴일 휴무</span
                            >
                          </li>
                          <li class="multi_line">
                            <span
                              class="txt_subj"
                              style="width: 110px"
                              >전화번호</span
                            >
                            <span
                              >한국 내 전용 : 1588-8180<br />
                              해외에서 이용 시 : 82-2-2669-8180</span
                            >
                          </li>
                          <li class="multi_line">
                            <span
                              class="txt_subj"
                              style="width: 110px"
                              >팩스번호</span
                            >
                            <span
                              >한국에서 이용 시 : 02-2669-4275/4276<br />
                              해외에서 이용 시 : 82-2-2669-4275/4276</span
                            >
                          </li>
                          <li class="multi_line">
                            <span
                              class="txt_subj"
                              style="width: 110px"
                              >우편 접수처<br />
                              (방문접수불가)</span
                            >
                            <span
                              >(07505) 서울시 강서구 오정로 443-83<br />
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
                v-show="selected['controls-0'] === 1"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 1 }"
              >
                <div class="inner">
                  <h4 class="hidden">미주 지역&nbsp;(아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>미주 지역&nbsp;(아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span class="txt_subj">업무시간</span>
                            <span>
                              General Service : 08:00~17:00 (PST) <br />
                              Award Ticket Issuance : 14:30~18:00 (PST) <br />* Closed Weekends
                              &amp; Holidays
                            </span>
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span style="width: 330px">
                              1-800-227-4262 <br />* Mail and fax services are currently unavailable
                              in this region. Please apply online or contact us by phone for
                              assistance.
                            </span>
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
                  <h4 class="hidden">일본 지역&nbsp;(아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>일본 지역&nbsp;(아시아나클럽 서비스 센터)</dt>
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
                              >03-3836-2692<br />
                              （海外からかける場合）81-3-3836-2692</span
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
                v-show="selected['controls-0'] === 3"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 3 }"
              >
                <div class="inner">
                  <h4 class="hidden">중국 지역&nbsp;(아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>중국 지역&nbsp;(아시아나클럽 서비스 센터)</dt>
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
                            <span class="txt_subj">팩스번호</span>
                            <span>+86-10-8460-9588 (发送后请致电400-650-8000)</span>
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">주소</span>
                            <span
                              >中国北京市朝阳区东三环北路霞光里<br />
                              18号佳程广场 A座12层 邮编 : 100027</span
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
