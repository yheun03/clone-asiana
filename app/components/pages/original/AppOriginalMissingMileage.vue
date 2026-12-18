<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'controls-0': 0 })
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(2, Number(route.query.tab) || 0)))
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
    <h3>누락 마일리지 적립</h3>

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
              to="/guide/missing-mileage"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>아시아나항공</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/missing-mileage?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>대한항공 공동운항</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 2 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 2"
              to="/guide/missing-mileage?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>스타얼라이언스/제휴항공사</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">아시아나항공</h4>
          <ul class="list_type2">
            <li>
              아시아나항공 탑승완료 후 마일리지 적립이 누락된 경우 아래와 같이 요청하여 주시기
              바랍니다.단, 누락된 마일리지는 탑승일로부터 1년 이내 신청 시에만 적립 가능합니다.
            </li>
          </ul>
          <h4>아시아나항공편 누락 마일리지 적립 안내</h4>
          <h5>필요 서류 (선택 제출)</h5>
          <div class="icon_wrap type04 col3 mar_to20">
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_07"></span>
                <p class="tit">1년 이내 탑승권 원본</p>
              </div>
            </div>
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_08"></span>
                <p class="tit">항공권</p>
                <p class="desc">(원본 또는 사본)</p>
              </div>
            </div>
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_09"></span>
                <p class="tit">여정 안내서</p>
                <p class="desc">(전자항공권의 경우)</p>
              </div>
            </div>
          </div>
          <h5 class="mar_to30">제출방법</h5>
          <div class="icon_wrap type04 col3 mar_to20">
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_12"></span>
                <p class="tit">홈페이지 적립</p>
              </div>
              <div class="txt_area">
                <p>
                  아시아나항공 직접 운항 정기편의 경우<br />
                  별도의 증빙서류 없이 누락 마일리지 적립 신청가능
                </p>
                <button
                  class="btn_XS white common_hideen1618"
                  data-cms-url="CM201803210000730446"
                  type="button"
                  @click.prevent="go('CM201803210000730446')"
                >
                  아시아나항공 누락 마일리지 적립
                </button>
              </div>
            </div>
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_11"></span>
                <p class="tit">우편 또는 FAX</p>
              </div>
              <div class="txt_area common_hideen1618">
                <dl>
                  <dt>주소/FAX</dt>
                  <dd>
                    <a
                      id="btn_faxLayer"
                      class="link"
                      href="#"
                      @click.prevent="popup = 'faxLayer'"
                      >[연락처 확인하기]</a
                    >
                  </dd>
                </dl>
              </div>
            </div>
            <div class="group">
              <div class="box_area">
                <span class="icoset_m asianaclub ico_info_10"></span>
                <p class="tit">아시아나항공 여객지점 제출</p>
                <p class="desc">(공항지점 접수 불가)</p>
              </div>
            </div>
          </div>
          <ul class="list_type3 mar_to30">
            <li>아시아나 정기 운항편은 홈페이지를 통해 간편하게 적립 하실 수 있습니다.</li>
            <li>
              탑승일로부터 1년 이내에 탑승권(원본) 또는 항공권(원본 또는 사본, 전자항공권의 경우
              여정 안내서)을 아시아나클럽 서비스센터로 우편/FAX 접수<br />(회원번호 및 연락처
              기재하여 등기우편 발송)
            </li>
            <li>회원가입 이전에 탑승하신 내역은 적립되지 않습니다.</li>
          </ul>
          <h4>기타 비제휴항공사 누락 마일리지 적립 안내</h4>
          <table class="table_list tb_type2">
            <caption>
              <strong>기타 비제휴항공사 누락 마일리지 적립 안내 표</strong>
              <p>적립 대상 항공사,적립 방법,유의사항로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 215px" />
              <col style="width: auto" />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row">적립 대상 항공사</th>
                <td>
                  중국남방항공(CZ), 산둥항공(SC), 에어부산(BX), 에어서울(RS), 시베리아항공(S7),
                  에어마카오(NX), 홍콩항공(HX)
                </td>
              </tr>
              <tr>
                <th scope="row">적립 방법</th>
                <td>
                  <ul class="list_type8 mar_to10">
                    <li>
                      탑승일로부터 1년 이내에 탑승권(원본) 또는 항공권(원본 또는 사본, 전자항공권의
                      경우 여정 안내서)을 아시아나클럽 서비스센터로 우편/FAX 접수(회원번호 및 연락처
                      기재하여 등기우편 발송)
                    </li>
                    <li
                      class="common_hideen1618"
                      style="margin-top: 5px"
                    >
                      주소/FAX
                      <a
                        id="btn_faxLayer"
                        class="link"
                        href="#"
                        @click.prevent="popup = 'faxLayer'"
                        >[연락처 확인하기]</a
                      >
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">유의사항</th>
                <td>
                  <ul class="list_type8">
                    <li>홈페이지를 통한 적립은 불가합니다.</li>
                    <li>
                      비제휴항공사 마일리지 적립의 경우 운항항공사가 아시아나항공 편명이거나
                      판매항공사가 아시아나항공인 경우에만 가능합니다.
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <h4>일반 제휴사 누락 마일리지 적립 안내</h4>
          <p class="txt_sub">
            무료, 할인, 단체요금 또는 특별 프로모션 요금으로 호텔 또는 렌터카를 이용하실 때는
            아시아나클럽 마일리지가 제공되지 않을 수 있습니다.<br />
            누락된 마일리지가 있을 경우 해당 제휴사로 문의하시기 바랍니다.
          </p>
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
                  <p style="padding: 2% 0px">* 2026년 12월 16일(수) 18시 접수 완료 건까지</p>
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
                  <p style="padding: 2% 0px">
                    * 2026년 12월 15일(화) 18시 접수 완료 건까지 (미주 서부 시간 기준)
                  </p>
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
                  <p style="padding: 2% 0px">* 2026년 12월 16일(수) 17시 접수 완료 건까지</p>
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
                v-show="selected['controls-0'] === 3"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 3 }"
              >
                <div class="inner">
                  <p style="padding: 2% 0px">
                    * 2026년 12월 16일(수) 17시 접수 완료 건까지 (중국 베이징 시간 기준)
                  </p>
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
