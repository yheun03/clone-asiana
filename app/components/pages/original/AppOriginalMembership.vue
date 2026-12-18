<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(5, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({ 'controls-0': 0, 'tab-0': 0 })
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
    <h3>회원안내</h3>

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
              to="/guide/membership"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>회원제도/가입</span></NuxtLink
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
              to="/guide/membership?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>우수회원 승급/자격 유지 기준</span></NuxtLink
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
              to="/guide/membership?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>우수회원 등급별 혜택</span></NuxtLink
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
              to="/guide/membership?tab=3"
              :title="activeTab === 3 ? '선택됨' : undefined"
              ><span>우수회원 자격 유지기간</span></NuxtLink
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
              to="/guide/membership?tab=4"
              :title="activeTab === 4 ? '선택됨' : undefined"
              ><span>스타얼라이언스 회원안내</span></NuxtLink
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
              to="/guide/membership?tab=5"
              :title="activeTab === 5 ? '선택됨' : undefined"
              ><span>가족 마일리지 합산 및 마일리지 양도</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">회원제도/가입</h4>
          <ul class="list_type2">
            <li>
              아시아나클럽은 아시아나항공의 상용 고객 우대 프로그램(Frequent Flyer Program)으로
              아시아나클럽 회원이 되시면 아시아나항공 및 제휴사를 이용하실 때마다 마일리지를
              적립하실 수 있으며 적립된 마일리지로 마일리지 항공권 이용 등이 가능합니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">아시아나클럽 회원제도</h4>
          </div>
          <ul class="list_type2">
            <li>
              아시아나클럽에 신규 가입하시면 실버회원(일반회원)이 되며, 항공 탑승 및 아시아나
              제휴카드 이용 실적에 따라 골드, 다이아몬드, 다이아몬드 플러스, 플래티늄 회원으로
              승급됩니다.
            </li>
          </ul>
          <div class="mar_to20 mar_b50">
            <a
              class="btn_down"
              href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/club/membership_system/member_information/membership_system_subscription/KO/pdf/ACguide_kr"
              target="_blank"
              rel="noopener noreferrer"
            >
              회원안내서 다운로드
            </a>
            <button
              id="btn_asiana_rule"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'asiana_rule'"
            >
              아시아나클럽 일반규정
            </button>
          </div>
          <div class="tab_area pc_type02">
            <div class="tab_indicator">
              <ul class="col05">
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
                    >실버</a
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
                    >골드</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >다이아몬드</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >다이아몬드 플러스</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 4 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 4"
                    :title="selected['tab-0'] === 4 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 4"
                    >플래티늄</a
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
                <h4 class="hidden">실버</h4>
                <dl class="line_row bg_gray">
                  <dt><span class="ico_clubgrade_big silver">실버</span></dt>
                  <dd>
                    <ul class="list_type2">
                      <li class="no_bullet">
                        아시아나클럽 회원으로 신규 가입하시게 되면 실버회원 자격을 드립니다. <br />
                        아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나 신용카드, 호텔, 렌터카
                        등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및
                        스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내
                        면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.
                      </li>
                      <li class="no_bullet">
                        <a
                          class="btn_arrow class_benefit"
                          data-cms-url="CM201802220000728399"
                          href="#"
                          @click.prevent="go('CM201802220000728399')"
                          >등급별 혜택 자세히보기</a
                        >
                      </li>
                    </ul>
                  </dd>
                </dl>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt><span class="tit">회원 조건</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li class="no_bullet">
                          연령제한 없이 누구나 가입 가능합니다. <br />
                          만 12세 미만 어린이는 매직마일즈 회원으로 가입되며, 만 12세가 되면
                          아시아나클럽 회원으로 자동전환됩니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">혜택</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>적립된 마일리지로 마일리지 항공권 이용 및 좌석승급이 가능합니다.</li>
                        <li>제휴사의 다양한 할인 혜택과 마일리지 적립이 가능합니다.</li>
                        <li>
                          아시아나클럽 e-newsletter를 통해 회원님의 마일리지 실적, 아시아나 뉴스 및
                          이벤트 소식 등을 정기적으로 보내드립니다.
                        </li>
                        <li>
                          홈페이지 또는 아시아나클럽 서비스센터를 통해 이메일을 등록해 주시기
                          바랍니다.
                        </li>
                        <li>마일리지 유효기간은 탑승일 또는 적립일로부터 10년입니다.</li>
                      </ul>
                    </dd>
                  </dl>
                </div>
                <div class="title_wrap_type3">
                  <h4 class="fl">매직마일즈</h4>
                </div>
                <p class="txt_sub">
                  만 12세 미만의 어린이를 위한 프로그램으로 아시아나항공 및 제휴항공사를 탑승하여
                  마일리지를 적립할 수 있으며 적립된 마일리지로 항공권을 발급하실 수 있습니다.
                </p>
                <h5 class="title_type1">회원안내</h5>
                <p class="txt_sub">
                  매직마일즈 회원이 만 12세가 되면 아시아나클럽 회원으로 자동 전환됩니다.
                </p>
                <p class="txt_sub">
                  매직마일즈 회원의 탑승실적은 우수회원승격에 반영되지 않으며 실버회원(만 12세)으로
                  전환 후 우수회원승격 대상에 포함됩니다.
                </p>
                <p class="txt_sub">
                  소아할인 항공권으로 항공 탑승 시, 성인의 75%에 해당하는 마일리지가 적립되며,
                  마일리지 사용 시에도 성인의 75%에 해당하는 마일리지가 공제됩니다. <br />
                  (단, 매직마일즈 회원이더라도 성인운임 항공권으로 탑승하는 경우, 구입한 항공권
                  기준으로 마일리지가 적립됩니다.)
                </p>
                <div class="title_wrap_type3">
                  <h4 class="fl">아시아나클럽 회원가입</h4>
                </div>
                <h5 class="title_type1">가입안내</h5>
                <p class="txt_sub">
                  아시아나클럽은 연령제한 없이 누구나 가입 가능하며 가입비 및 연회비가 없습니다. 만
                  12세미만 어린이는 매직마일즈 회원으로 가입됩니다.
                </p>
                <p class="txt_sub">
                  회원이 되시면 아시아나항공 및 제휴사를 이용하실 때마다 마일리지를 적립하실 수
                  있으며 적립된 마일리지로 마일리지 항공권 이용 등이 가능합니다.
                </p>
                <div class="join_info_wrap">
                  <div class="info_box">
                    <div class="txt_area">
                      <dl>
                        <dt></dt>
                        <dd>
                          아시아나항공 홈페이지(flyasiana.com), 모바일 홈페이지(m.flyasiana.com),
                          아시아나항공 어플리케이션을 통해 회원가입 시 디지털 회원카드가 발급됩니다.
                        </dd>
                        <dd>
                          <button
                            class="btn_XS white"
                            data-cms-url="CM201802220000728459"
                            type="button"
                            @click.prevent="go('CM201802220000728459')"
                          >
                            회원가입
                          </button>
                        </dd>
                      </dl>
                    </div>
                    <div class="cont_area">
                      <ul class="icon_cont_list col3">
                        <li>
                          <p class="icon homepage">홈페이지</p>
                        </li>
                        <li>
                          <p class="icon mweb">아시아나항공 모바일웹</p>
                        </li>
                        <li>
                          <p class="icon asiana_app">아시아나항공 App</p>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">골드</h4>
                <dl class="line_row bg_gray">
                  <dt><span class="ico_clubgrade_big gold">골드</span></dt>
                  <dd>
                    <ul class="list_type2 mar_ri30">
                      <li class="no_bullet">
                        아시아나클럽 골드회원이 되시면 스타얼라이언스 실버회원의 자격을 부여받으시게
                        되며, 전용 체크인 카운터 이용 등 특별한 혜택을 받으실 수 있습니다. 또한,
                        아시아나항공 및 스타얼라이언스 항공편을 탑승 하시거나 신용카드, 호텔, 렌터카
                        등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및
                        스타얼라이언스항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷
                        기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.
                      </li>
                      <li class="no_bullet">
                        <a
                          class="btn_arrow class_benefit"
                          data-cms-url="CM201802220000728399"
                          href="#"
                          @click.prevent="go('CM201802220000728399')"
                          >등급별 혜택 자세히보기</a
                        >
                      </li>
                    </ul>
                  </dd>
                </dl>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt><span class="tit">회원 조건</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>자격조건</li>
                        <li class="no_bullet">
                          <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을
                          충족할 경우
                          <ul class="mar_le5">
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              1) 아시아나항공편 및 스타얼라이언스 항공편 2만 탑승 마일 적립
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              2) 아시아나항공 30회 탑승
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 1만 5천 마일
                              이상이면서 아시아나 제휴카드 이용 실적과 합하여 2만 마일 적립
                            </li>
                          </ul>
                        </li>
                        <li class="mar_to20">자격 유지 조건</li>
                        <li class="no_bullet">
                          <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을
                          충족할 경우
                          <ul class="mar_le5">
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              1) 아시아나항공편 및 스타얼라이언스 항공편 1만 5천 탑승 마일 적립
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              2) 아시아나항공편 20회 탑승
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 1만 마일 이상
                              이면서 아시아나 제휴카드 이용 실적과 합하여 1만 5천 마일 적립
                            </li>
                          </ul>
                        </li>
                        <li class="no_bullet base_data">
                          * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원
                          자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다.
                        </li>
                        <li class="no_bullet base_data">
                          <dl>
                            <dt>* 기준일 :</dt>
                            <dd>
                              2008년 09월 30일까지 가입한 회원
                              <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                              매 짝수년 11월 1일 <br />
                              2008년 10월 01일 이후 가입한 회원
                              <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                              가입일
                            </dd>
                          </dl>
                        </li>
                        <li class="mar_to20">
                          자격유지 기간
                          <ul>
                            <li>
                              기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로
                              우수회원 자격을 부여합니다.
                            </li>
                            <li>
                              24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기
                              승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.
                            </li>
                            <li>
                              자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및
                              아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기 승급
                              기간 중의 탑승 및 아시아나 제휴카드 이용 실적은 회원 자격 평가에
                              반영되지 않습니다.
                            </li>
                            <li class="nobul">
                              * 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’ 기준으로
                              회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한
                              다음날부터 적용됩니다.
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">혜택</span></dt>
                    <dd>
                      <dl>
                        <dt class="fo_bol">여행 계획 시</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>대기 예약시 우선권 부여</li>
                            <li class="no_bullet">
                              좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면
                              우선적으로 예약을 확정해 드립니다.
                            </li>
                            <li>아시아나클럽 e-newsletter</li>
                            <li class="no_bullet">
                              회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로
                              e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽
                              서비스센터로 이메일을 등록해 주시기 바랍니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt class="fo_bol">공항서비스</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>체크인 카운터 이용</li>
                            <li class="no_bullet">
                              골드회원께서는 공항에서 골드회원 전용카운터를 이용하실 수 있습니다.
                              단, 골드회원 전용카운터가 있는 공항에 한합니다.
                            </li>
                            <li>수하물 우선처리</li>
                            <li class="no_bullet">
                              골드회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에
                              도착하셨을 때 수하물을 신속히 찾으실 수 있습니다. <br />
                              단, 골드회원 전용카운터가 있는 공항에 한합니다.
                            </li>
                            <li>수하물 무게 추가 허용(개수 추가 불가)</li>
                            <li class="no_bullet">
                              골드회원께서는 클래스별 수하물 허용량 외 9kg의 추가 수하물을 무료로
                              가지고 가실 수 있습니다. 단, 아시아나항공 탑승편에 한합니다. 자세한
                              사항은 예시 보기 란을 확인 부탁 드립니다.
                              <div class="mar_to20">
                                <button
                                  class="btn_XS white"
                                  type="button"
                                  @click.prevent="go('/C/KR/KO/contents/free-baggage?tabId=tab_03')"
                                >
                                  회원등급별 무료수하물 허용량
                                </button>
                              </div>
                            </li>
                            <li class="mar_to30">대기 탑승 시 우선권 부여</li>
                            <li class="no_bullet">
                              골드회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유 좌석이
                              생기면 우선적으로 좌석을 배정해 드립니다. 단, 국제선 마일리지
                              항공권에는 해당하지 않습니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">특별혜택</span></dt>
                    <dd>
                      <dl>
                        <dt>우수회원 탑승보너스 마일 제공 (5%)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지
                              않습니다.
                            </li>
                            <li>
                              아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는
                              마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사
                              이용 시에는 제공되지 않습니다.
                            </li>
                            <li>
                              일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로
                              추가제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라
                              적립되는 마일리지를 기준으로 제공됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt>라운지 쿠폰 (2매)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              본인만 사용가능하나, 쿠폰을 추가 사용하실 경우 아시아나항공 정기
                              운항편으로 본인과 함께 동반여행하시는 1인에 한하여 라운지를 이용하실
                              수 있습니다.
                            </li>
                            <li>라운지 쿠폰의 유효기간은 승급일로부터 1년입니다.</li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt><b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b></dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이
                              제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터
                              우수회원 고객님께서는 대한항공 프레스티지 라운지에서 쿠폰을 이용하실
                              수 있습니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">다이아몬드</h4>
                <dl class="line_row bg_gray">
                  <dt><span class="ico_clubgrade_big diamond">다이아몬드</span></dt>
                  <dd>
                    <ul class="list_type2 mar_ri30">
                      <li class="no_bullet">
                        아시아나클럽 다이아몬드 회원이 되시면 스타얼라이언스 골드회원의 자격을
                        부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전 세계
                        스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수
                        있습니다. 또한, 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나
                        신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여
                        아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트,
                        인터넷 기내 면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수
                        있습니다.
                      </li>
                      <li class="no_bullet">
                        <a
                          class="btn_arrow class_benefit"
                          data-cms-url="CM201802220000728399"
                          href="#"
                          @click.prevent="go('CM201802220000728399')"
                          >등급별 혜택 자세히보기</a
                        >
                      </li>
                    </ul>
                  </dd>
                </dl>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt><span class="tit">회원 조건</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>자격조건</li>
                        <li class="no_bullet">
                          <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을
                          충족할 경우
                          <ul class="mar_le5">
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              1) 아시아나항공편 및 스타얼라이언스 항공편 4만 탑승 마일 적립
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              2) 아시아나항공 50회 탑승
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 3만 마일
                              이상이면서 아시아나 제휴카드 이용 실적과 합하여 4만 마일 적립
                            </li>
                          </ul>
                        </li>
                        <li class="mar_to20">자격 유지 조건</li>
                        <li class="no_bullet">
                          <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을
                          충족할 경우
                          <ul class="mar_le5">
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              1) 아시아나항공편 및 스타얼라이언스 항공편 3만 탑승 마일 적립
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              2) 아시아나항공 30회 탑승
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 2만 마일
                              이상이면서 아시아나 제휴카드 이용 실적과 합하여 3만 마일 적립
                            </li>
                          </ul>
                        </li>
                        <li class="no_bullet base_data">
                          * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원
                          자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다.
                        </li>
                        <li class="no_bullet base_data">
                          <dl>
                            <dt>* 기준일 :</dt>
                            <dd>
                              2008년 09월 30일까지 가입한 회원
                              <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                              매 짝수년 11월 1일 <br />
                              2008년 10월 01일 이후 가입한 회원
                              <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span>
                              가입일
                            </dd>
                          </dl>
                        </li>
                        <li class="mar_to20">
                          자격유지 기간
                          <ul>
                            <li>
                              기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로
                              우수회원 자격을 부여합니다. 단, 탑승실적 미충족 시 차 하위 등급으로
                              변경됩니다. (2014년 1월 1일부)
                            </li>
                            <li>
                              24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기
                              승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.
                            </li>
                            <li>
                              자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및
                              아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기 승급
                              기간 중의 탑승 및 제휴카드 이용 실적은 회원 자격 평가에 반영되지
                              않습니다.
                            </li>
                            <li class="nobul">
                              * 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’ 기준으로
                              회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한
                              다음날부터 적용됩니다.
                            </li>
                          </ul>
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">혜택</span></dt>
                    <dd>
                      <dl>
                        <dt class="fo_bol">여행 계획 시</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>대기 예약시 우선권 부여</li>
                            <li class="no_bullet">
                              좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면
                              우선적으로 예약을 확정해 드립니다.
                            </li>
                            <li>아시아나클럽 e-newsletter</li>
                            <li class="no_bullet">
                              회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로
                              e-newsletter를 통해 보내드립니다. <br />
                              홈페이지 또는 아시아나클럽 서비스센터로 이메일을 등록해 주시기
                              바랍니다.
                            </li>
                            <li>
                              다이아몬드 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이
                              2014.11.07일부로 '양도 가능한 가족구성원 이내'로 그 범위가
                              변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서
                              적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및 해당 마일
                              소진시까지 타인명의 마일리지 양도 발급이 가능합니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt class="fo_bol">공항서비스</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>체크인 카운터 이용</li>
                            <li class="no_bullet">
                              회원님의 이용좌석에 관계없이 다이아몬드회원께서는 공항에서
                              다이아몬드회원 전용카운터(없는 경우 비즈니스 클래스 카운터)를 이용하실
                              수 있습니다. 일부 공항의 경우 현지 사정상 비즈니스 클래스 카운터
                              이용이 제한될 수 있음을 양해해 주시기 바랍니다.
                            </li>
                            <li>수하물 우선처리</li>
                            <li class="no_bullet">
                              다이아몬드 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로,
                              목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.
                            </li>
                            <li>무료 수하물 추가허용</li>
                            <li class="no_bullet">
                              다이아몬드 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은 탑승
                              클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수 있습니다.
                              단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편 탑승시에는
                              회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수 있습니다.
                            </li>
                            <li class="no_bullet">
                              * 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능
                              <button
                                class="btn_XS white"
                                type="button"
                                @click.prevent="go('/C/KR/KO/contents/free-baggage?tabId=tab_03')"
                              >
                                회원등급별 무료수하물 허용량
                              </button>
                            </li>
                            <li class="mar_to30">라운지 이용</li>
                            <li class="no_bullet">
                              국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외
                              스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해
                              이용하실 수 있습니다. 단, 회원 및 동반자 모두 아시아나항공&nbsp;동일
                              편명 또는 스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며
                              동반자 1인은 반드시 동행하셔야 합니다. 이용하실 때 다이아몬드 회원
                              카드와 아시아나항공 혹은 스타얼라이언스 회원사 탑승권을 제시해주시면
                              됩니다. 단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만
                              이용 가능하며 공항 사정에 따라 일부 공항에서는 라운지 서비스가
                              제공되지 않을 수 있습니다.
                            </li>
                            <li class="mar_to30">
                              <b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b>
                            </li>
                            <li class="no_bullet">
                              2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이
                              제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터
                              우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수
                              있습니다. (동일 편명 탑승 동반자 1인 포함)
                              <table class="table_list">
                                <colgroup>
                                  <col style="width: 32%" />
                                  <col style="width: 32%" />
                                  <col style="width: auto" />
                                </colgroup>
                                <thead>
                                  <tr>
                                    <th
                                      scope="col"
                                      class="alC"
                                    >
                                      국내 아시아나 라운지
                                    </th>
                                    <th
                                      scope="col"
                                      class="alC"
                                    >
                                      인천공항 제2여객터미널 대한항공 라운지
                                    </th>
                                    <th
                                      scope="col"
                                      class="alC"
                                    >
                                      해외 라운지
                                    </th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td scope="row">비즈니스 라운지</td>
                                    <td scope="row">프레스티지 라운지</td>
                                    <td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td>
                                  </tr>
                                </tbody>
                              </table>
                              <ul class="list_type3">
                                <li class="no_bullet">
                                  * 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스
                                  라운지 이용
                                </li>
                              </ul>
                            </li>
                            <li>대기 탑승 시 우선권 부여</li>
                            <li class="no_bullet">
                              다이아몬드회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유
                              좌석이 생기면 우선적으로 좌석을 배정해 드립니다. 단, 국제선 마일리지
                              항공권에는 해당하지 않습니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">특별혜택</span></dt>
                    <dd>
                      <dl>
                        <dt>우수회원 탑승보너스 마일 제공 (10%)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지
                              않습니다.
                            </li>
                            <li>
                              아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는
                              마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사
                              이용 시에는 제공되지 않습니다.
                            </li>
                            <li>
                              일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로
                              추가제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라
                              적립되는 마일리지를 기준으로 제공됩니다.
                            </li>
                            <li>적립마일리지 유효기간 (12년)</li>
                            <li class="no_bullet">
                              항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타
                              마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">다이아몬드 플러스</h4>
                <dl class="line_row bg_gray">
                  <dt><span class="ico_clubgrade_big diamondP">다이아몬드 플러스</span></dt>
                  <dd>
                    <ul class="list_type2 mar_ri30">
                      <li class="no_bullet">
                        아시아나클럽 다이아몬드플러스 회원이 되시면 스타얼라이언스 골드회원으로서의
                        자격을 부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전세계
                        스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수
                        있습니다. 또한 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나
                        신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여
                        아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트,
                        인터넷 기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수
                        있습니다.
                      </li>
                      <li class="no_bullet">
                        <a
                          class="btn_arrow class_benefit"
                          data-cms-url="CM201802220000728399"
                          href="#"
                          @click.prevent="go('CM201802220000728399')"
                          >등급별 혜택 자세히보기</a
                        >
                      </li>
                    </ul>
                  </dd>
                </dl>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt><span class="tit">회원 조건</span></dt>
                    <dd>
                      <dl>
                        <dt>자격유지기간 - 24개월</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>자격조건</li>
                            <li class="no_bullet">
                              <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한
                              조건을 충족할 경우
                              <ul class="mar_le5">
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  1) 아시아나항공편 및 스타얼라이언스 항공편 10만 탑승 마일 적립
                                </li>
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  2) 아시아나항공 100회 탑승
                                </li>
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 7만 5천
                                  마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 10만 마일
                                  적립
                                </li>
                              </ul>
                            </li>
                            <li class="mar_to20">자격 유지 조건</li>
                            <li class="no_bullet">
                              <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한
                              조건을 충족할 경우
                              <ul class="mar_le5">
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  1) 아시아나항공편 및 스타얼라이언스 항공편 7만 5천 탑승 마일 적립
                                </li>
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  2) 아시아나항공편 60회 탑승
                                </li>
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 5만 마일
                                  이상이면서 아시아나 제휴카드 이용 실적과 합하여 7만 5천 마일 적립
                                </li>
                              </ul>
                            </li>
                            <li class="no_bullet base_data">
                              <dl>
                                <dt>* 기준일 :</dt>
                                <dd>
                                  2008년 09월 30일까지 가입한 회원
                                  <span class="icon_arrow">
                                    <span class="hidden"> 에서 </span>
                                  </span>
                                  매 짝수년 11월 1일 <br />
                                  2008년 10월 01일 이후 가입한 회원
                                  <span class="icon_arrow">
                                    <span class="hidden"> 에서 </span>
                                  </span>
                                  가입일
                                </dd>
                              </dl>
                            </li>
                            <li class="mar_to20">
                              자격유지 기간
                              <ul>
                                <li>
                                  기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로
                                  우수회원 자격을 부여합니다.
                                </li>
                                <li>
                                  24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기
                                  승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.
                                </li>
                                <li>
                                  자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및
                                  아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기
                                  승급 기간 중의 탑승 및 제휴카드 이용 실적은 회원 자격 평가에
                                  반영되지 않습니다.
                                </li>
                                <li class="nobul">
                                  * 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’
                                  기준으로 회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급
                                  조건을 충족한 다음날부터 적용됩니다.
                                </li>
                              </ul>
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt>자격유지기간 - 평생</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>자격조건</li>
                            <li class="no_bullet">
                              <em class="col_brown">최초 가입일로부터</em> 다음의 어느 한 조건을
                              충족할 경우
                              <ul class="mar_le5">
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  1) 아시아나항공편 및 스타얼라이언스 항공편 50만 탑승 마일 적립
                                </li>
                                <li
                                  class="nobul"
                                  style="text-indent: -18px"
                                >
                                  2) 아시아나항공 500회 탑승
                                </li>
                              </ul>
                            </li>
                            <li>자격유지 기간</li>
                            <li class="no_bullet">평생</li>
                            <li class="no_bullet">
                              * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해,
                              우수회원 자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다.
                            </li>
                            <li class="no_bullet">
                              * 우수회원 승급은 탑승일 기준으로 우수회원 승격기준을 충족하신 다음
                              날에 반영됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">혜택</span></dt>
                    <dd>
                      <dl>
                        <dt class="fo_bol">여행 계획 시</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>대기 예약시 우선권 부여</li>
                            <li class="no_bullet">
                              좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면
                              우선적으로 예약을 확정해 드립니다.
                            </li>
                            <li>마일리지 성수기 추가 공제 면제</li>
                            <li class="no_bullet">
                              마일리지 성수기에 여행을 하실 경우에 별도의 추가 마일리지 공제 없이
                              여행하실 수 있습니다. 단, 다이아몬드플러스 회원 계좌에서 공제할
                              경우에만 적용됩니다.
                            </li>
                            <li>아시아나클럽 e-newsletter</li>
                            <li class="no_bullet">
                              회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로
                              e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽
                              서비스센터로 이메일을 등록해 주시기 바랍니다.
                            </li>
                            <li>
                              다이아몬드플러스 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이
                              2014.11.07일부로 '양도 가능한 가족구성원 이내로 그 범위가
                              변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서
                              적립하신 마일리지에 대해서는 다이아몬드 등급 이상 유지 및 해당 마일
                              소진시까지 타인명의 마일리지 양도 발급이 가능합니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt class="fo_bol">공항서비스</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>체크인 카운터 이용</li>
                            <li class="no_bullet">
                              <ul>
                                <li>
                                  차상위 체크인 카운터 이용<br />
                                  다이아몬드플러스 회원께서는 소지하신 항공권의&nbsp;차상위
                                  체크인&nbsp;카운터를 이용하실 수 있습니다.&nbsp;<br />
                                  일부 공항의 경우 현지 사정상&nbsp;비즈니스 클래스
                                  카운터&nbsp;이용이 제한될 수 있음을 양해해 주시기 바랍니다.<br />
                                </li>
                                <li>
                                  최상위 체크인 카운터 이용<br />
                                  다이아몬드플러스 회원 (유효기간 평생&nbsp;:&nbsp;가입일로부터 50만
                                  마일/ 500회 이상 탑승하신 회원)께서는 최상위
                                  카운터를&nbsp;이용하실 수 있습니다. 일부 공항의 경우 현지 사정상
                                  비즈니스 클래스 카운터 이용이 제한될 수 있음을 양해해
                                  주시기&nbsp;바랍니다.
                                </li>
                              </ul>
                            </li>
                            <li>수하물 우선처리</li>
                            <li class="no_bullet">
                              다이아몬드플러스 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로,
                              목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.
                            </li>
                            <li>무료 수하물 추가허용</li>
                            <li class="no_bullet">
                              다이아몬드플러스 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은
                              탑승 클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수
                              있습니다. 단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편
                              탑승시에는 회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수
                              있습니다.
                            </li>
                            <li class="no_bullet">
                              * 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능
                              <button
                                class="btn_XS white"
                                type="button"
                                @click.prevent="go('/C/KR/KO/contents/free-baggage?tabId=tab_03')"
                              >
                                회원등급별 무료수하물 허용량
                              </button>
                            </li>
                            <li class="mar_to30">라운지 이용</li>
                            <li class="no_bullet">
                              국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외
                              스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해
                              이용하실 수 있습니다. <br />
                              단, 회원 및 동반자 모두 아시아나항공&nbsp;동일 편명 또는
                              스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며 동반자 1인은
                              반드시 동행하셔야 합니다. <br />
                              이용하실 때 다이아몬드플러스 회원 카드와 아시아나항공 혹은
                              스타얼라이언스 회원사 탑승권을 제시해주시면 됩니다. <br />
                              단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만 이용
                              가능하며 공항 사정에 따라 일부 공항에서는라운지 서비스가 제공되지 않을
                              수 있습니다.
                            </li>
                            <li class="mar_to30">
                              <b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b>
                            </li>
                            <li class="no_bullet">
                              2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이
                              제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터
                              우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수
                              있습니다. (동일 편명 탑승 동반자 1인 포함)
                            </li>
                          </ul>
                          <table class="table_list">
                            <colgroup>
                              <col style="width: 32%" />
                              <col style="width: 32%" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  국내 아시아나 라운지
                                </th>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  인천공항 제2여객터미널 대한항공 라운지
                                </th>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  해외 라운지
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td scope="row">비즈니스 라운지</td>
                                <td scope="row">프레스티지 라운지</td>
                                <td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td>
                              </tr>
                            </tbody>
                          </table>
                          <ul class="list_type3">
                            <li class="no_bullet">
                              * 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스
                              라운지 이용
                            </li>
                          </ul>
                          <ul class="list_type2 mar_to30">
                            <li>대기 탑승 시 우선권 부여</li>
                            <li class="no_bullet">
                              다이아몬드 플러스회원께서 예약을 하지 않고 공항에서 대기하시는 경우,
                              여유 좌석이 생기면 우선적으로 좌석을 배정해 드립니다.<br />
                              단, 국제선 마일리지 항공권에는 해당하지 않습니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">특별혜택</span></dt>
                    <dd>
                      <dl>
                        <dt>우수회원 탑승보너스 마일 제공 (15%)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              아시아나항공이 운항하는 정기편 탑승 시 추가 제공되며, 회원자격
                              평가에는 반영되지 않습니다.
                            </li>
                            <li>
                              아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는
                              마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사
                              이용 시에는 제공되지 않습니다.
                            </li>
                            <li>
                              일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로
                              추가 제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라
                              적립되는 마일리지를 기준으로 제공 됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt>공제마일 할인쿠폰 제공 (2매)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              다이아몬드플러스 회원(유효기간 평생)은 승급일 이후 매 24개월간
                              아시아나항공 및 스타얼라이언스 항공편 10만 탑승 마일 적립 또는
                              아시아나항공 100회 탑승시 공제마일 할인쿠폰 2매가 제공됩니다.
                            </li>
                            <li>
                              아시아나항공이 운항하는 아시아나항공편의 마일리지 항공권 발권시
                              10,000마일 할인 또는 좌석 승급 시 50% 할인 중 선택하실 수 있으며
                              타인양도가 불가합니다.
                            </li>
                            <li>
                              본인 마일리지 사용 시 또는 가족마일리지 합산을 통해 본인계좌에서
                              마일리지 공제 시 사용이 가능합니다.
                            </li>
                            <li>할인쿠폰의 유효기간은 승급일로부터 1년입니다.</li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt>적립마일리지 유효기간 (12년)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li class="no_bullet">
                              항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타
                              마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 4"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 4 }"
              >
                <h4 class="hidden">플래티늄</h4>
                <dl class="line_row bg_gray">
                  <dt><span class="ico_clubgrade_big platinum">플래티늄</span></dt>
                  <dd>
                    <ul class="list_type2 mar_ri30">
                      <li class="no_bullet">
                        아시아나클럽 플래티늄 회원이 되시면 스타얼라이언스 골드회원으로서의 자격을
                        부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전세계
                        스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수
                        있습니다. 또한 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나
                        신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여
                        아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트,
                        인터넷 기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수
                        있습니다.
                      </li>
                      <li class="no_bullet">
                        <a
                          class="btn_arrow class_benefit"
                          data-cms-url="CM201802220000728399"
                          href="#"
                          @click.prevent="go('CM201802220000728399')"
                          >등급별 혜택 자세히보기</a
                        >
                      </li>
                    </ul>
                  </dd>
                </dl>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt><span class="tit">회원 조건</span></dt>
                    <dd>
                      <ul class="list_type2">
                        <li>자격조건</li>
                        <li class="no_bullet">
                          <em class="col_brown">최초 가입일로부터</em> 다음의 어느 한 조건을 충족할
                          경우
                          <ul class="mar_le5">
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              1) 아시아나항공편 및 스타얼라이언스 항공편 100만 탑승 마일 적립
                            </li>
                            <li
                              class="nobul"
                              style="text-indent: -18px"
                            >
                              2) 아시아나항공 1,000회 탑승
                            </li>
                          </ul>
                        </li>
                        <li class="no_bullet">
                          * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원
                          자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다.
                        </li>
                        <li>자격유지기간</li>
                        <li class="no_bullet">평생</li>
                        <li class="no_bullet">
                          * 우수회원 승급은 탑승일 기준으로 우수회원 승격기준을 충족하신 다음 날에
                          반영됩니다.
                        </li>
                      </ul>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">혜택</span></dt>
                    <dd>
                      <dl>
                        <dt class="fo_bol">여행 계획 시</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>개인용 안내 패키지</li>
                            <li class="no_bullet">
                              플래티늄회원이 되시면 스타얼라이언스 골드로고가 있는 플래티늄회원
                              카드와 수하물 우선 처리 서비스를 위한 백 태그 (Bag Tag)를 보내
                              드립니다.
                            </li>
                            <li>대기 예약시 우선권 부여</li>
                            <li class="no_bullet">
                              좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면
                              우선적으로 예약을 확정해 드립니다.
                            </li>
                            <li>마일리지 성수기 추가 공제 면제</li>
                            <li class="no_bullet">
                              마일리지 성수기에 여행을 하실 경우에 별도의 추가 마일리지 공제 없이
                              여행하실 수 있습니다. 단, 다이아몬드플러스 회원 계좌에서 공제할
                              경우에만 적용됩니다.
                            </li>
                            <li>아시아나클럽 e-newsletter</li>
                            <li class="no_bullet">
                              회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로
                              e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽
                              서비스센터로 이메일을 등록해 주시기 바랍니다.
                            </li>
                            <li>
                              플래티늄 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이
                              2014.11.07일부로 '양도 가능한 가족구성원 이내로 그 범위가
                              변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서
                              적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및 해당 마일
                              소진시까지 타인명의 마일리지 양도 발급이 가능합니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt class="fo_bol">공항서비스</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>최상위 체크인 카운터 이용</li>
                            <li class="no_bullet">
                              회원님의 이용좌석에 관계없이 플래티늄 회원께서는 공항에서 최상위
                              체크인 카운터를 이용하실 수 있습니다.
                            </li>
                            <li>수하물 우선처리</li>
                            <li class="no_bullet">
                              플래티늄 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에
                              도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.
                            </li>
                            <li>무료 수하물 추가허용</li>
                            <li class="no_bullet">
                              플래티늄 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은 탑승
                              클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수 있습니다.
                              단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편 탑승시에는
                              회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수 있습니다.
                            </li>
                            <li class="no_bullet">
                              * 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능
                              <button
                                class="btn_XS white"
                                type="button"
                                @click.prevent="go('/C/KR/KO/contents/free-baggage?tabId=tab_03')"
                              >
                                회원등급별 무료수하물 허용량
                              </button>
                            </li>
                            <li class="mar_to30">라운지 이용</li>
                            <li class="no_bullet">
                              국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외
                              스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해
                              이용하실 수 있습니다. 단, 회원 및 동반자 모두 아시아나항공&nbsp;동일
                              편명 또는 스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며
                              동반자 1인은 반드시 동행하셔야 합니다. 이용하실 때 플래티늄 회원
                              카드와 아시아나항공 혹은 스타얼라이언스 회원사 탑승권을 제시해주시면
                              됩니다. 단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만
                              이용 가능하며 공항 사정에 따라 일부 공항에서는 라운지 서비스가
                              제공되지 않을 수 있습니다.
                            </li>
                            <li class="mar_to30">
                              <b
                                >[아시아나항공 인천공항 제2여객터미널 이전에 따른 라운지 이용
                                안내]</b
                              >
                            </li>
                            <li class="no_bullet">
                              2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이
                              제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터
                              우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수
                              있습니다. (동일 편명 탑승 동반자 1인 포함)
                            </li>
                          </ul>
                          <table class="table_list">
                            <colgroup>
                              <col style="width: 32%" />
                              <col style="width: 32%" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  국내 아시아나 라운지
                                </th>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  인천공항 제2여객터미널 대한항공 라운지
                                </th>
                                <th
                                  scope="col"
                                  class="alC"
                                >
                                  해외 라운지
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td scope="row">비즈니스 라운지</td>
                                <td scope="row">프레스티지 라운지</td>
                                <td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td>
                              </tr>
                            </tbody>
                          </table>
                          <ul class="list_type3">
                            <li class="no_bullet">
                              * 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스
                              라운지 이용
                            </li>
                          </ul>
                          <ul class="list_type2 mar_to30">
                            <li>우선 탑승</li>
                            <li class="no_bullet">
                              플래티늄 회원께서는 아시아나항공 이용 좌석에 관계없이 우선 탑승의
                              혜택을 받으시게 됩니다.
                            </li>
                            <li>대기 탑승 시 우선권 부여</li>
                            <li class="no_bullet">
                              플래티늄회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유
                              좌석이 생기면 우선적으로 좌석을 배정해 드립니다.<br />
                              단, 국제선 마일리지 항공권에는 해당하지 않습니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt><span class="tit">특별혜택</span></dt>
                    <dd>
                      <dl>
                        <dt>우수회원 탑승보너스 마일 제공 (20%)</dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지
                              않습니다.
                            </li>
                            <li>
                              아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는
                              마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사
                              이용 시에는 제공되지않습니다.
                            </li>
                            <li>
                              일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로
                              추가제공되며, 일반석의 경우 항공권 예약 클래스에 따라 적립되는
                              마일리지를 기준으로 제공 됩니다.
                            </li>
                          </ul>
                        </dd>
                      </dl>
                      <dl>
                        <dt>
                          승급 후 아시아나항공 10만 마일 탑승시 마다 공제마일 할인쿠폰 제공(2매)
                        </dt>
                        <dd>
                          <ul class="list_type2">
                            <li>
                              아시아나항공이 운항하는 아시아나항공편의 마일리지 항공권 발권시
                              10,000마일 할인 또는 좌석 승급 시 50% 할인 중 선택하실 수 있으며
                              타인양도가 불가합니다.
                            </li>
                            <li>
                              본인 마일리지 사용 시 또는 가족마일리지 합산을 통해 본인계좌에서
                              마일리지 공제 시 사용이 가능합니다.
                            </li>
                            <li>할인쿠폰의 유효기간은 승급일로부터 1년입니다.</li>
                            <li>적립마일리지 유효기간 (12년)</li>
                            <li class="no_bullet">
                              항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타
                              마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.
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
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">우수회원 승급/자격 유지 기준</h4>
          <ul class="list_type2">
            <li>아시아나클럽 우수회원이란 골드 이상 회원을 뜻합니다.</li>
            <li>
              2018년 10월 1일부터는 ‘기준일’로부터 매 24개월간의 자격 조건 및 자격 유지 조건에
              아시아나 제휴카드 이용 실적이 반영되어 우수회원 자격을 보다 쉽게 획득하실 수 있도록
              하였습니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">승급기준</h4>
          </div>
          <table class="table_list mar_to10">
            <caption>
              <strong>승급기준 표</strong>
              <p>
                구분,자격조건,자격 유지 기간,플래티늄,다이아몬드플러스,다이아몬드,골드로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 330px" />
              <col style="width: auto" />
              <col style="width: 170px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">자격조건</th>
                <th scope="col">자격 유지 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 platinum"><span>플래티늄</span></p>
                </th>
                <td class="taL">
                  가입일로부터 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 100만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 1,000회 탑승
                    </li>
                  </ul>
                </td>
                <td rowspan="2">평생</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 diamond_plus"><span>다이아몬드플러스</span></p>
                </th>
                <td class="taL">
                  가입일로부터 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 50만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 500회 탑승
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 10만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 100회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 7만 5천 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여
                      10만 마일 적립
                    </li>
                  </ul>
                </td>
                <td rowspan="3">
                  조기 승급 기간<br />
                  + 24개월
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 diamond"><span>다이아몬드</span></p>
                </th>
                <td class="taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 4만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 50회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 3만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 4만
                      마일 적립
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 gold"><span>골드</span></p>
                </th>
                <td class="taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 2만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 30회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 1만 5천 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여
                      2만 마일 적립
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="title_wrap_type3">
            <h4 class="fl">자격 유지 기준</h4>
          </div>
          <table class="table_list mar_to10">
            <caption>
              <strong>자격 유지 기준 표</strong>
              <p>
                구분,자격 유지 조건,자격 유지 기간,다이아몬드플러스,다이아몬드,골드로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 330px" />
              <col style="width: auto" />
              <col style="width: 170px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">자격 유지 조건</th>
                <th scope="col">자격 유지 기간</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 diamond_plus"><span>다이아몬드플러스</span></p>
                </th>
                <td class="taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 7만 5천 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공편 60회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 5만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 7만
                      5천 마일 적립
                    </li>
                  </ul>
                </td>
                <td rowspan="3">
                  조기 승급 기간<br />
                  + 24개월
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 diamond"><span>다이아몬드</span></p>
                </th>
                <td class="taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 3만 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공 30회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 2만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 3만
                      마일 적립
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  <p class="bg_clubgrade2 gold"><span>골드</span></p>
                </th>
                <td class="taL">
                  ‘기준일*’로부터 매 24개월간 다음의 어느 한 조건을 충족할 경우
                  <ul style="margin-left: 18px">
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      1) 1만 5천 탑승 마일 적립
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      2) 아시아나항공편 20회 탑승
                    </li>
                    <li
                      class="nobul"
                      style="text-indent: -18px"
                    >
                      3) 탑승 마일이 1만 마일 이상 이면서 아시아나 제휴카드 이용 실적과 합하여 1만
                      5천 마일 적립
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="title_wrap_type3">
            <h5 class="fl">기준일</h5>
          </div>
          <ul class="list_type2">
            <li>2008년 09월 30일 까지 가입한 회원 : 매 짝수년 11월 1일</li>
            <li>
              2008년 10월 01일 이후 가입한 회원 : 가입일
              <p class="mar_to10">
                * 회원 등급이 유지 또는 변동되는 경우엔 자격 유지 기간이 재 설정된 날짜를 기준일로
                책정하여 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로 회원 등급을 결정합니다.
              </p>
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4>우수회원 실적 반영 기준</h4>
          </div>
          <table class="table_list">
            <caption>
              <strong>우수회원 실적 반영 기준 표</strong>
              <p>
                구분,실적 포함,실적 불포함,탑승 마일리지,탑승 횟수,제휴 마일리지,기타로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 236px" />
              <col style="width: 472px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">실적 포함</th>
                <th scope="col">실적 불포함</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">탑승 마일리지</th>
                <td class="taL">
                  <ul class="list_type2">
                    <li>아시아나 항공편</li>
                    <li>스타얼라이언스 항공편</li>
                    <li>에어부산(공동운항편)</li>
                    <li>에어서울(공동운항편)</li>
                  </ul>
                </td>
                <td class="taL">
                  <ul class="list_type2">
                    <li>50% 초과 할인이 표시된 항공권</li>
                    <li>마일리지 적립 불가 조건으로 판매된 특별할인 항공권</li>
                    <li>마일리지 항공권</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">탑승 횟수</th>
                <td class="taL">
                  <ul class="list_type2">
                    <li>아시아나 항공편</li>
                    <li>에어부산(공동운항편)</li>
                    <li>에어서울(공동운항편)</li>
                  </ul>
                </td>
                <td class="taL">
                  <ul class="list_type2">
                    <li>스타얼라이언스 항공사가 운항하는 아시아나 항공편</li>
                    <li>50% 초과 할인이 표시된 항공권</li>
                    <li>마일리지 적립 불가 조건으로 판매된 특별할인 항공권</li>
                    <li>마일리지 항공권</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">제휴 마일리지</th>
                <td class="taL">
                  <ul class="list_type2">
                    <li>아시아나 제휴 신용/체크 카드 이용</li>
                  </ul>
                </td>
                <td class="taL">
                  <ul class="list_type2">
                    <li>
                      아시아나 제휴 신용/체크 카드 이용으로 적립한 마일리지를 제외한 모든 제휴 마일
                      (호텔, 렌터카, 쇼핑 등)
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th scope="row">기타</th>
                <td class="taL"></td>
                <td class="taL">
                  <ul class="list_type2">
                    <li>각종 프로모션, 이벤트 등으로 적립된 마일리지</li>
                    <li>우수회원 탑승 보너스 마일</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type3">
            <li class="no_bullet">
              * 2018년 10월 1일부터 우수회원 승급 및 자격 유지 조건에 아시아나 제휴카드 이용 실적도
              포함됩니다. 회원 등급별 조건 상이하므로 우수회원 승급 및 자격 유지 기준을 참고
              부탁드립니다.
            </li>
            <li class="no_bullet">
              * 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴카드는 ‘적립일’ 기준으로 회원 자격 평가에
              반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한 다음날부터 적용됩니다.
            </li>
            <li class="no_bullet">
              * 아시아나 제휴카드는 카드 사용액에 따라 아시아나클럽 마일리지를 적립해주는
              신용/체크카드를 의미합니다. 통상 카드 앞 또는 뒷면에 아시아나항공 로고가 디자인되어
              있습니다.
            </li>
            <li class="no_bullet">
              * 카드사의 포인트를 아시아나클럽 마일리지로 전환하여 적립하는 경우는 제외됩니다.
            </li>
            <li class="no_bullet">
              * 현재의 등급에 관계없이 기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용
              실적에 따라 새로운 등급이 부여됩니다.
            </li>
            <li class="no_bullet">
              * 2018년 10월 1일 이후 자격 유지 조건을 충족하지 못하여 등급이 조정된 경우 매 24개월간
              자격 유지 조건을 충족하게 되면 해당 우수회원 등급으로 재승급 하실 수 있습니다.
            </li>
            <li class="no_bullet">
              * 마일리지 적립이 불가한 항공권으로 탑승하신 경우에는 탑승 횟수에도 포함되지 않습니다.
            </li>
          </ul>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <h4 class="hidden">우수회원 등급별 혜택</h4>
          <ul class="list_type2">
            <li>아시아나클럽 우수회원이란 골드 이상 회원을 뜻합니다.</li>
            <li>아시아나클럽 우수회원에게 제공되는 다양한 우대서비스를 확인하세요.</li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">우수회원 공통 혜택</h4>
          </div>
          <div class="icon_wrap type02 col4 mar_to50">
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_bene_01"></span></div>
                <p class="tit">대기예약 시 우선권</p>
              </dt>
              <dd class="hidden">-</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_bene_02"></span></div>
                <p class="tit">대기탑승 시 우선권</p>
              </dt>
              <dd class="desc">(아시아나항공 탑승편에 한함)</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_bene_03"></span></div>
                <p class="tit">수하물 우선처리</p>
              </dt>
              <dd class="desc">(아시아나항공 탑승편에 한함)</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_bene_04"></span></div>
                <p class="tit">마일리지 항공권 양도*</p>
              </dt>
              <dd class="desc">(좌석 승급 포함)</dd>
              <dd class="desc mar_to15">
                * 양도 범위 : 배우자, 자녀, 부모,<br />
                친/외조부모, 친/외손자녀, 형제,<br />
                자매, 사위, 며느리, 배우자의 부모
              </dd>
            </dl>
          </div>
          <div class="title_wrap_type3">
            <h4 class="fl">등급별 혜택</h4>
          </div>
          <table class="table_list">
            <caption>
              <strong>등급별 혜택</strong>
              <p>
                구분,골드,다이아몬드,다이아몬드 플러스,플래티늄,회원자격 유지기간,공제 마일리지
                할인쿠폰 (승급 후),국내 아시아나 라운지,인천공항 제2여객터미널대한항공 라운지,해외
                라운지,탑승 전용 수속카운터 이용,우수회원 탑승 보너스 마일리지,무료 추가 수하물
                (아시아나항공),무료 추가 수하물 (스타얼라이언스),성수기 마일리지 적용,우선
                탑승,마일리지 유효기간,스타얼라이언스 우수회원자격로 구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: auto" />
              <col style="width: 188px" />
              <col style="width: 188px" />
              <col style="width: 188px" />
              <col style="width: 188px" />
              <col style="width: 188px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">골드</th>
                <th scope="col">다이아몬드</th>
                <th
                  scope="col"
                  colspan="2"
                >
                  다이아몬드 플러스
                </th>
                <th scope="col">플래티늄</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  회원자격 유지기간
                </th>
                <td>24개월</td>
                <td>24개월</td>
                <td>24개월</td>
                <td>평생</td>
                <td>평생</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  공제 마일리지 할인쿠폰<br />
                  (승급 후)
                </th>
                <td>-</td>
                <td>-</td>
                <td>-</td>
                <td>
                  매 24개월간 아시아나항공편 및 스타얼라이언스 항공편 10만 탑승마일 적립 또는
                  아시아나항공 100회 탑승시 2매 (좌석 승급 공제마일 50% 할인 또는 마일리지 항공권
                  1만 마일 할인)
                </td>
                <td>
                  아시아나항공편 10만 탑승마일 적립 시 마다 2매 (좌석 승급 공제마일 50% 할인 또는
                  마일리지 항공권 1만 마일 할인)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  국내 아시아나 라운지
                </th>
                <td rowspan="2">
                  비즈니스 또는 프레스티지<br />
                  라운지 쿠폰 2매&nbsp;<br />
                  (승급 및 자격 유지&nbsp;<br />
                  실적 충족 시)
                </td>
                <td colspan="4">
                  비즈니스 라운지<br />
                  (동일편명 탑승 동반자 1인 포함)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  인천공항 제2여객터미널<br />대한항공 라운지
                </th>
                <td colspan="4">프레스티지 라운지<br />(동일편명 탑승 동반자 1인 포함)</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  해외 라운지
                </th>
                <td>-</td>
                <td colspan="4">
                  스타얼라이언스 골드 비즈니스 라운지, 계약 비즈니스 라운지<br />(동일 편명 탑승
                  동반자 1인 포함)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  탑승 전용<br />
                  수속카운터 이용
                </th>
                <td>
                  전용 카운터<br />
                  (골드 전용 카운터가 있는 경우에 한함)
                </td>
                <td>
                  전용 카운터<br />
                  (없는 경우 비즈니스 카운터 이용)
                </td>
                <td>소지하신 항공권의 차상위 카운터</td>
                <td>최상위 카운터</td>
                <td>최상위 카운터</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  우수회원 탑승<br />
                  보너스 마일리지
                </th>
                <td>5%</td>
                <td>10%</td>
                <td>15%</td>
                <td>15%</td>
                <td>20%</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                  rowspan="4"
                >
                  무료 추가 수하물<br />
                  (아시아나항공)
                </th>
                <td
                  class="table_gray"
                  colspan="5"
                >
                  국제선
                </td>
              </tr>
              <tr>
                <td class="bor_left">1Piece 중 9kg 무료</td>
                <td colspan="4">
                  1Piece(개당 무게는 탑승 클래스 기준)<br />
                  * 이코노미 클래스 탑승 시 골드 혜택(1Piece 중 9kg 무료) 선택 가능
                </td>
              </tr>
              <tr>
                <td
                  class="table_gray bor_left"
                  colspan="5"
                >
                  국내선
                </td>
              </tr>
              <tr>
                <td class="bor_left">10kg</td>
                <td>20kg</td>
                <td>30kg</td>
                <td>30kg</td>
                <td>30kg</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  무료 추가 수하물<br />
                  (스타얼라이언스)
                </th>
                <td>-</td>
                <td colspan="4">1Piece(개당 무게는 탑승 클래스 기준)</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  성수기 마일리지 적용
                </th>
                <td>50% 추가공제</td>
                <td>50% 추가공제</td>
                <td>미적용</td>
                <td>미적용</td>
                <td>미적용</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  우선 탑승
                </th>
                <td>-</td>
                <td>가능</td>
                <td>가능</td>
                <td>가능</td>
                <td>가능</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  마일리지 유효기간
                </th>
                <td>10년</td>
                <td>12년</td>
                <td>12년</td>
                <td>12년</td>
                <td>12년</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  스타얼라이언스<br />
                  우수회원자격
                </th>
                <td>
                  <p class="bg_staralliance silver">Star Alliance Silver</p>
                </td>
                <td>
                  <p class="bg_staralliance gold">Star Alliance Gold</p>
                </td>
                <td>
                  <p class="bg_staralliance gold">Star Alliance Gold</p>
                </td>
                <td>
                  <p class="bg_staralliance gold">Star Alliance Gold</p>
                </td>
                <td>
                  <p class="bg_staralliance gold">Star Alliance Gold</p>
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type3">
            <li class="no_bullet">
              * 아시아나항공은 '26년 1월 14일부터 인천공항 제2여객터미널로 이전합니다. 이에 따라,
              국내 라운지 중 인천공항 제1여객터미널 라운지는 스타얼라이언스 정기 운항편 탑승 시에
              이용 가능합니다.
            </li>
            <li class="no_bullet">
              * 다이아몬드 이상 우수회원의 라운지 이용 시 동반자 1인 포함하여 이용 가능합니다.<br />(단,
              회원 및 동반자 모두 아시아나항공&nbsp;동일 편명 또는 스타얼라이언스 동일 편명을
              탑승하시는 경우에만 가능하며 동반자 1인은 반드시 동행하셔야 합니다.)&nbsp;
            </li>
            <li class="no_bullet">* 우수회원의 혜택은 본인에 한하여 제공됩니다.</li>
            <li class="no_bullet">
              * 회원 가입 후 첫 실적 평가 기간은 2년 후 같은 달 말일까지로 계산됩니다.
              <p class="pad_le10">
                예) 회원 가입 일이 2016년 11월 25일 인 경우 실적 평가기간은 2016년 11월 25일 ~
                2018년 11월 30일
              </p>
            </li>
          </ul>
        </div>
        <div
          v-if="activeTab === 3"
          class="tab_cate on"
        >
          <h4 class="hidden">우수회원자격 유지기간</h4>
          <ul class="list_type2">
            <li>아시아나클럽 우수회원이란 골드 이상 회원을 뜻합니다.</li>
            <li>
              우수회원자격은 ‘기준일＇로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로
              결정되며 24개월이 되기 전 등급별 자격 기준 충족 시 조기 승급 혜택을 받아보실 수
              있습니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">우수회원 자격 부여</h4>
          </div>
          <div class="title_type1">
            <h5>기준일</h5>
          </div>
          <ul class="list_type2">
            <li>2008년 09월 30일 까지 가입한 회원 : 매 짝수년 11월 1일</li>
            <li>2008년 10월 01일 이후 가입한 회원 : 가입일</li>
          </ul>
          <div class="member_qua">
            <div class="box_member_qua">
              <div class="member_qua_top">
                <div class="member_qua_inner">
                  24개월간의<br />
                  탑승 및 아시아나 제휴카드 이용 실적 산정
                </div>
              </div>
              <ul>
                <li class="cicle one"><em>기준일</em></li>
                <li class="cicle two">
                  <em class="col_red">24개월</em>
                  <p>실적 충족 시 우수회원 자격 부여</p>
                </li>
              </ul>
            </div>
            <span class="hidden">
              기준일로부터 24개월 간의 탑승횟수 또는 탑승 마일리지 실적을 산정하여 자격 충족 시
              우수회원 자격 부여
            </span>
          </div>
          <div class="title_wrap_type3">
            <h4 class="fl">조기 승급 혜택</h4>
          </div>
          <p class="txt_sub">
            24개월이 되기 전 등급별 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기 승급 시에는
            ‘조기 승급 기간+24개월’간 우수회원자격이 유지됩니다.<br />
            자격 유지기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및 아시아나 제휴카드 이용
            실적으로 새로운 회원 등급을 부여하고 조기 승급 기간 중의 탑승 및 아시아나 제휴카드 이용
            실적은 회원자격 평가에 반영되지 않습니다.
          </p>
          <div class="member_qua">
            <div class="box_member_qua bar_brown">
              <div class="member_qua_top">
                <div class="member_qua_inner">
                  <em class="txt01"
                    ><span style="width: 173px"
                      >조기승급일부터 24개월까지 <br />
                      조기 승급 혜택 기간 <br />(탑승 및 제휴카드 이용 실적 산정 X)</span
                    ></em
                  >
                  <em class="txt02"
                    ><span style="width: 197px"
                      >24개월부터 48개월 우수회원 자격 만료 시점까지 <br />
                      실적 산정 기간 <br />
                      (탑승 및 제휴카드 이용 <br />실적 산정 O)</span
                    ></em
                  >
                </div>
              </div>
              <ul>
                <li class="cicle three"><em>기준일</em></li>
                <li class="cicle four"><em class="col_red">조기 승급일</em></li>
                <li class="cicle five"><em>24개월</em> <span>우수회원자격 부여</span></li>
                <li class="cicle six">
                  <em class="col_red">48개월</em>
                  <p>우수회원자격 만료 시점</p>
                </li>
              </ul>
            </div>
            <span class="hidden">
              기준일로부터 24개월이 되기 전 승급기준 충족 시 충족 시점부터 자격 만료시점까지
              조기승급 혜택 부여조기승급기간 혜택기간엔 탑승실적이 산정되지 않으며 자격유지기간
              만료시점으로부터 과거 24개월 간의 탑승실적으로 산정하여 새로운 회원등급 부여 또는 유지
            </span>
          </div>
        </div>
        <div
          v-if="activeTab === 4"
          class="tab_cate on"
        >
          <h4 class="hidden">
            <a
              href="http://www.staralliance.com/ko/web/staralliance/home"
              class="link_popup"
              target="_blank"
              title="새 창 열림"
              >스타얼라이언스 홈페이지</a
            >스타얼라이언스 회원안내
          </h4>
          <div
            class="secession_banner"
            style="padding-bottom: 20px"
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
              스타얼라이언스는 1997년 세계 최초로 형성된 항공사 동맹체로 서비스의 규모와 품격,
              안전도에서 세계 최고를 자랑하고 있습니다. 아시아나항공은 스타얼라이언스의 정규
              회원사로서 회원님께 최고의 서비스를 제공해 드릴 것을 약속드립니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">스타얼라이언스 회원제도</h4>
          </div>
          <ul class="list_type2">
            <li>
              아시아나클럽 회원님께서는 스타얼라이언스 항공사에 탑승하셔서 아시아나클럽 마일리지를
              적립하실 수 있으며 마일리지 항공권 및 좌석 승급 서비스를 이용하실 수 있습니다.
            </li>
            <li>
              스타얼라이언스 라운지 입장 등 스타얼라이언스 우수회원 혜택 이용 시 스타얼라이언스
              로고가 있는 디지털 회원카드를 제시하시면 등급에 맞는 혜택을 제공받으실 수 있습니다.
            </li>
            <li>
              아시아나클럽 플래티늄, 다이아몬드플러스 및 다이아몬드 회원은 스타얼라이언스 골드
              회원의 자격이, 아시아나클럽 골드 회원은 스타얼라이언스 실버 회원의 자격이 부여됩니다.
            </li>
          </ul>
          <table class="table_list tb_type2">
            <caption>
              <strong>스타얼라이언스 회원제도 표</strong>
              <p>아시아나클럽 회원 등급,스타얼라이언스 회원 등급로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 214px" />
              <col style="width: auto" />
              <col style="width: 214px" />
              <col style="width: auto" />
              <col style="width: 214px" />
            </colgroup>
            <tbody>
              <tr>
                <th scope="row">아시아나클럽 회원 등급</th>
                <td>
                  <p class="bg_clubgrade gold">골드</p>
                </td>
                <td>
                  <p class="bg_clubgrade diamond">다이아몬드</p>
                </td>
                <td>
                  <p class="bg_clubgrade diamond_plus">다이아몬드 플러스</p>
                </td>
                <td>
                  <p class="bg_clubgrade platinum">플래티늄</p>
                </td>
              </tr>
              <tr>
                <th scope="row">스타얼라이언스 회원 등급</th>
                <td>
                  <p class="bg_staralliance silver">Star Alliance Silver</p>
                </td>
                <td colspan="3">
                  <p class="bg_staralliance gold">Star Alliance Gold</p>
                </td>
              </tr>
            </tbody>
          </table>
          <p class="txt_sub mar_to30">
            * 스타얼라이언스에 대한 자세한 내용은 홈페이지를 통해 확인하실 수 있습니다.
          </p>
          <a
            href="http://www.staralliance.com/ko/web/staralliance/home"
            class="link_popup"
            target="_blank"
            title="새 창 열림"
            >스타얼라이언스 홈페이지</a
          >
          <div class="title_wrap_type3">
            <h4 class="fl">등급별 혜택</h4>
          </div>
          <table class="table_list">
            <caption>
              <strong>등급별 혜택 표</strong>
              <p>
                구분,혜택,상세내용,Star Alliance Silver,Star Alliance Gold (실버혜택 포함)로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 214px" />
              <col style="width: 276px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">구분</th>
                <th scope="col">혜택</th>
                <th scope="col">상세내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="col"
                  rowspan="2"
                  class="bg_gray"
                >
                  <p class="bg_staralliance silver">Star Alliance Silver</p>
                </th>
                <td class="taL">
                  스타얼라이언스 항공편 이용<br />
                  대기 예약 우선권 부여
                </td>
                <td class="taL">
                  대기 예약 시 여유 좌석이 생기면 우선적으로 예약을 확정해드립니다.
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">
                  스타얼라이언스 항공편 이용<br />
                  대기 탑승 우선권 부여
                </td>
                <td class="taL">
                  갑작스럽게 여정 변경 시 예약을 하지 않고 공항에서 대기하시는 경우 여유 좌석이
                  생기면 우선적으로 좌석을 배정해드립니다. (본 혜택은 마일리지 항공권에는 해당되지
                  않습니다.)
                </td>
              </tr>
              <tr>
                <th
                  scope="col"
                  rowspan="6"
                  class="bg_gray"
                >
                  <p class="bg_staralliance gold">
                    Star Alliance Gold<br />
                    (실버혜택 포함)
                  </p>
                </th>
                <td class="taL">전용 체크인 카운터 이용</td>
                <td class="taL">
                  스타얼라이언스 골드 회원께서는 지불하신 항공 요금이나 좌석 등급에 관계없이 미리
                  지정된 스타얼라이언스 골드 체크인 카운터를 이용하실 수 있습니다. 스타얼라이언스의
                  골드 로고가 부착되어있는 카운터를 찾으시기 바랍니다.
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">수하물 우선 처리</td>
                <td class="taL">
                  스타얼라이언스 골드회원의 수하물에는 체크인하실 때 스타얼라이언스 로고가 있는
                  수하물 우선 태그(tag)를 붙여드리며 최우선으로 처리해 드립니다.
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">우선탑승</td>
                <td class="taL">
                  스타얼라이언스 골드 회원께서는 비즈니스 클래스 승객과 함께 우선적으로 탑승하실 수
                  있습니다. (우선 탑승이 가능한 공항에 한합니다.)
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">무료 추가 수하물 허용</td>
                <td class="taL">1Piece 추가 혜택 (Piece당 무게는 탑승 클래스 기준)</td>
              </tr>
              <tr>
                <td class="bor_left taL">
                  전 세계 스타얼라이언스 항공사의<br />
                  공항 라운지 이용
                </td>
                <td>
                  <ul class="list_type2">
                    <li class="col_black">
                      라운지 입구에 있는 스타얼라이언스 골드로고를 찾으신 후 항공권 및 당일 탑승권,
                      그리고 스타얼라이언스 골드로고가 있는 아시아나클럽 카드(유효기간 내)를 제시해
                      주십시오.
                    </li>
                    <li class="col_black">
                      회원님과 동일 편명을 탑승하시는 동반자 (1명)께서 함께 이용하실 수 있습니다.
                    </li>
                    <li class="col_black">
                      아시아나클럽 다이아몬드플러스 회원 라운지 승급 혜택은 인천공항에서
                      제공됩니다.<br />
                      (해외 스타얼라이언스 라운지에서는 제공되지 않습니다.)
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td class="bor_left taL">
                  커넥팅 파트너(Connecting Partner) 항공사 이용 시 우수회원 혜택 제공
                </td>
                <td class="taL">
                  스타얼라이언스 항공사와 커넥팅 파트너사가 포함되어 있는 여정 여행 시 커넥팅
                  파트너사에서 제공하는 혜택을 누리실수 있습니다. (단, 반드시 스타얼라이언스
                  항공사와 커넥팅 파트너사의 여정이 연결되어 있으며 동일 예약상에 포함 되어 있어야
                  합니다. 마일리지 적립의 경우 스타얼라이언스 회원사와의 계약에 따라 회원사간
                  마일리지 적립 및 소진 가능여부가 상이할 수 있습니다.)
                  <p class="txt_sub">
                    * Connecting Partner란 네트워크 확대를 통한 스타얼라이언스 회원 혜택 강화를 위해
                    도입한
                  </p>
                  <p class="txt_sub pad_le10">
                    준회원 제도로 스타얼라이언스 회원사가 취항하지 않는 도시를 운항하는 항공사와
                    스타얼라이 언스가 별도의 파트너십을 체결하는 개념입니다.
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                라운지는 스타얼라이언스 항공사의 항공편을 탑승하시는 경우에만 이용 가능합니다. 공동
                운항편(비 스타얼라이언스 항공사 운항) 탑승 시 라운지 이용이 제한될 수 있습니다.
              </li>
              <li>
                동반자는 스타얼라이언스 골드 회원님과 함께 라운지에 입장하셔야 하며 스타얼라이언스
                동일편명을 탑승하시는 경우에만 이용 가능합니다.
              </li>
              <li>
                아시아나클럽 카드는 아시아나항공 모바일웹과 어플리케이션을 통해 확인이 가능합니다.
              </li>
              <li>
                스타얼라이언스 회원 등급 변경 시 회원사간 회원 정보 업데이트에 소요되는 기간인 약
                2~3주 동안에는 해당 서비스가 제공되지 않을 수 있습니다.
              </li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 5"
          class="tab_cate on"
        >
          <h4 class="hidden">가족 마일리지 합산 및 마일리지 양도</h4>
          <ul class="list_type2">
            <li>
              <b style="color: red"
                >12월 17일 이후 가족 마일리지 합산 이용 시 대한항공 규정에 따른 재등록이
                필요합니다.</b
              >
            </li>
            <li>
              마일리지 항공권 예약(좌석승급 포함) 시 보유 마일리지가 부족한 경우 가족 회원의
              마일리지를 합산하여 항공권 예약에 사용하실 수 있습니다.
            </li>
            <li>
              마일리지 사용몰 이용 시 기내면세점 및 로고샵에서 가족 마일리지 합산 가능하며, 기타
              제휴사의 경우 본인의 마일리지로만 이용하실 수 있습니다.
            </li>
          </ul>
          <h4>가족 마일리지 합산(Family Mileage Plan)</h4>
          <div class="family_plan">
            <div class="fami_inner">
              <em>대표회원</em>
              <div class="fami lf">
                <ul>
                  <li>친/외조부</li>
                  <li>부모</li>
                  <li>형제/자매</li>
                  <li>사위/며느리</li>
                </ul>
              </div>
              <div class="fami ri">
                <ul>
                  <li>배우자 부모</li>
                  <li>배우자</li>
                  <li>자녀</li>
                  <li>친/외손자녀</li>
                </ul>
              </div>
            </div>
            <span class="hidden"
              >가족 대표회원의 배우자, 자녀, 부모, 친/외조부모, 친/외손자녀, 형제, 자매, 사위,
              며느리, 배우자의 부모까지 가족 마일리지 합산 가능</span
            >
          </div>
          <div class="title_type1">
            <h5>등록범위</h5>
          </div>
          <ul class="list_type2">
            <li class="no_bullet">
              가족 대표회원의 배우자, 자녀, 부모, 친/외조부모, 친/외손자녀, 형제, 자매, 사위,
              며느리, 배우자의 부모
            </li>
            <li class="no_bullet">* 가족회원 등록 필수</li>
            <li class="no_bullet">
              * 가족 대표 포함 최대 8인까지 등록 가능(가족회원으로 등록 시 이중 등록 불가)
            </li>
          </ul>
          <div class="title_type1">
            <h5>제출서류</h5>
          </div>
          <ul class="list_type10">
            <li class="li_btn_type">
              <span class="num">1)</span> <span>가족 마일리지 합산 제도 등록 신청서</span>
              <a
                class="btn_down common_hideen1618 white mar_le15"
                href="https://flyasiana.com/C/KR/KO/common/file/download-url/9f86728b995649a2a41863bb0d380d80/1"
                target="_blank"
                rel="noopener noreferrer"
              >
                양식 다운로드
              </a>
            </li>
            <li><span class="num">2)</span> <span>가족관계 증빙서류</span></li>
          </ul>
          <table class="table_list mar_to20">
            <caption>
              <strong>가족마일리지 가족관계 증빙서류 표</strong>
              <p>한국,한국 외 지역로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 164px" />
              <col style="width: auto" />
            </colgroup>
            <tbody>
              <tr>
                <th
                  class="taL"
                  scope="row"
                >
                  한국
                </th>
                <td class="taL">
                  6개월 이내 발급한 주민등록등본, 가족관계증명서 등 가족관계 및 가족대표와 등록할
                  가족의 생년월일이 명시된 법적 서류<br />
                  (건강보험증, 청첩장, 열람용 주민등록등본 등 가족관계 불명 또는 법적 효력이 없는
                  사적 문서는 인정되지 않습니다.)
                </td>
              </tr>
              <tr>
                <th
                  class="taL"
                  scope="row"
                >
                  한국 외 지역
                </th>
                <td class="taL">
                  <p>
                    6개월 이내 발급한 결혼증명서, 출생증명서, 호구본, 세금증명서 등 가족관계 및
                    가족대표와 등록할 가족의 생년월일이 명시된 법적 서류<br />
                    (거주국가에 따라 추가서류가 발생될 수 있습니다.)
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type3">
            <li>
              가족관계가 명시되어있어야 하며 주민등록번호 뒷자리는 보이지 않도록 가려서(마스킹 처리)
              제출해주시기 바랍니다.
            </li>
            <li>
              서명은 반드시 가족회원 본인의 자필 서명이어야 하며 만 14세 미만 어린이는 부모님의
              서명으로 신청이 가능합니다.
            </li>
          </ul>
          <div class="title_type1">
            <h5>신청 방법</h5>
          </div>
          <p class="text_type7">홈페이지</p>
          <div class="icon_wrap type01 col4 mar_to20">
            <ol>
              <li>
                <span class="label">01</span> <span class="icoset_m asianaclub ico_appl_01"></span>
                <p class="txt">
                  가족 마일리지 합산 제도<br />
                  등록 신청서 작성
                </p>
                <a
                  class="btn_down common_hideen1618 mar_to15"
                  href="https://flyasiana.com/C/KR/KO/common/file/download-url/9f86728b995649a2a41863bb0d380d80/1"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  양식 다운로드
                </a>
              </li>
              <li>
                <span class="label">02</span> <span class="icoset_m asianaclub ico_appl_02"></span>
                <p class="txt">제출서류 스캔</p>
              </li>
              <li>
                <span class="label">03</span> <span class="icoset_m asianaclub ico_appl_03"></span>
                <p class="txt">가족회원 등록신청</p>
                <button
                  class="btn_XS common_hideen1618 white mar_to15"
                  data-cms-url="CM201802220000728470"
                  type="button"
                  @click.prevent="go('CM201802220000728470')"
                >
                  가족회원 등록신청 바로가기
                </button>
                <p
                  style="
                    margin: 15px 5px 0px 13px;
                    padding-left: 10px;
                    text-indent: -10px;
                    text-align: left;
                    font-size: 13px;
                  "
                >
                  * 온라인 신청 가능 지역 : 한국, 미국, 일본, 중국, 홍콩, 유럽
                </p>
              </li>
              <li>
                <span class="label">04</span> <span class="icoset_m asianaclub ico_appl_04"></span>
                <p class="txt">신청완료 및 현황조회</p>
              </li>
            </ol>
          </div>
          <p class="text_type7 mar_to30">방문 제출</p>
          <p class="fsz_16 mar_to15">
            제출서류를 아시아나항공 여객지점에 직접 제출 (공항지점 접수 불가)
          </p>
          <p class="text_type7 mar_to30">FAX 전송</p>
          <p class="fsz_16 mar_to15">
            제출서류를 아시아나클럽 서비스센터에 FAX전송
            <a
              id="btn_faxLayer"
              class="link"
              href="#"
              @click.prevent="popup = 'faxLayer'"
              >[아시아나클럽 서비스 센터]</a
            >
          </p>
          <p class="text_type7 mar_to30">유의사항</p>
          <ul class="list_type3 mar_to15">
            <li>
              가족 마일리지를 합산하여 사용 시 본인의 마일리지가 우선적으로 사용되며 부족한
              마일리지만큼 가족 회원의 마일리지가 차감됩니다.
            </li>
            <li>
              탑승회원 본인의 잔여 마일리지가 0인 경우 탑승회원 계좌로 합산이 불가하며 가족에게 양도
              또는 잔여 마일리지가 있는 가족 구성원의 계좌로 합산 발급이 가능합니다.(여객 지점 방문
              발급 시 가능, 공항 지점 접수 불가)
            </li>
            <li>가족 마일리지 합산은 1일 1회로 제한됩니다.</li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">마일리지 양도</h4>
          </div>
          <p class="fsz_16">
            적립하신 마일리지는 회원 본인이 사용하는 것이 원칙이지만 아래와 같은 조건 하에 본인의
            마일리지를 사용하여 가족 명의로 마일리지 항공권(좌석 승급 포함) 발급이 가능합니다. 단,
            마일리지를 제공받는 분 또한 아시아나클럽 회원이셔야 합니다.
          </p>
          <div class="title_type1">
            <h5>제공범위</h5>
          </div>
          <p class="fsz_16">
            가족 대표회원의 배우자, 자녀, 부모, 친/외조부모, 친/외손자녀, 형제, 자매, 사위, 며느리,
            배우자의 부모
          </p>
          <div class="title_type1">
            <h5>제출서류</h5>
          </div>
          <ul class="list_type10">
            <li class="li_btn_type">
              <span class="num">1)</span> <span>마일리지 항공권 양도 위임장</span>
              <a
                class="btn_down common_hideen1618 white mar_le15"
                href="https://flyasiana.com/C/KR/KO/common/file/download-url/e4b40d17dae14596b1e11f684f5fd5a8/1"
                target="_blank"
                rel="noopener noreferrer"
              >
                양식 다운로드
              </a>
            </li>
            <li><span class="num">2)</span> <span>가족관계 증빙서류</span></li>
          </ul>
          <table class="table_list mar_to20">
            <caption>
              <strong>마일리지 양도 가족관계 증빙서류 표</strong>
              <p>한국,한국 외 지역로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 164px" />
              <col style="width: auto" />
            </colgroup>
            <tbody>
              <tr>
                <th
                  class="taL"
                  scope="row"
                >
                  한국
                </th>
                <td class="taL">
                  6개월 이내 발급한 주민등록등본, 가족관계증명서 등 가족관계 및 가족대표와 등록할
                  가족의 생년월일이 명시된 법적 서류<br />
                  (건강보험증, 청첩장, 열람용 주민등록등본 등 가족관계 불명 또는 법적 효력이 없는
                  사적 문서는 인정되지 않습니다.)
                </td>
              </tr>
              <tr>
                <th
                  class="taL"
                  scope="row"
                >
                  한국 외 지역
                </th>
                <td class="taL">
                  <p>
                    6개월 이내 발급한 결혼증명서, 출생증명서, 호구본, 세금증명서 등 가족관계 및
                    가족대표와 등록할 가족의 생년월일이 명시된 법적 서류<br />
                    (거주국가에 따라 추가서류가 발생될 수 있습니다.)
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type3">
            <li>가족 마일리지 합산(FMP) 등록된 경우 가족관계 증빙서류는 불필요합니다.</li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">예약 및 발권 안내</h4>
          </div>
          <p class="fsz_16">
            홈페이지에서도 가족합산 마일리지로 마일리지 항공권 예약 및 발권이 가능합니다. 또한, 회원
            본인의 마일리지를 사용하여 가족등록이 되어있는 가족 회원명의로 마일리지 항공권 발급이
            가능합니다. 예약과 동시에 마일리지를 공제하셔야 하며 발급된 항공권은 타인의 명의로
            변경이 불가능합니다.
          </p>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                플래티늄, 다이아몬드플러스, 다이아몬드 회원님께 제공되는 타인명의 마일리지 양도 발급
                혜택이 2014년 11월 07일 부로 '양도 가능한 가족 구성원 이내'로 그 범위가
                변경되었습니다. 단, 2014년 11월 06일 시점까지 플래티늄, 다이아몬드 플러스,
                다이아몬드 회원으로서 적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및 해당
                마일리지 소진 시까지 타인명의 마일리지 양도 발급이 가능합니다. 단, 홈페이지에서는
                타인명의 마일리지 양도 발급이 불가능합니다.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'asiana_rule'"
      id="asiana_rule"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="아시아나클럽 일반규정"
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
          <h4>아시아나클럽 일반규정</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p>
              1. 아시아나클럽 회원이 되기 위해서는 소정의 가입신청서를 작성 및 제출하셔야 합니다.
              <br />
              <br />
              2. 본 프로그램이 제한을 받지 않는 국가에 거주하시면 누구라도 가입 가능합니다. (단, 만
              12세 미만의 어린이는 매직마일즈 회원으로 가입됩니다.) <br />
              <br />
              3. 마일리지 적립은 회원 가입일 이후에 탑승 또는 이용하신 경우에만 가능합니다. <br />
              <br />
              4. 아시아나클럽 회원 자격은 개별 1인에게만 주어지며 양도할 수 없습니다. 또한, 마일리지
              적립, 마일리지 사용 등 회원 혜택은 회원 가입일로부터 회원 본인에게만 제공됩니다.
              <br />
              <br />
              5. 아시아나클럽 마일리지는 본인 사용 원칙입니다. 단, 아시아나항공이 정한 범위 내에서
              가족합산 제도를 이용하여 등록된 가족회원간에 양도 또는 부족한 마일리지만큼 합산하여
              사용하실 수 있습니다. <br />
              <br />
              6. ① 2008년 10월 1일부터 항공 탑승 또는 마일리지 적립 시점의 회원 자격에 따라,
              매직마일즈 및 실버, 골드 회원 자격으로 적립한 마일리지는10년째 되는 해의 12월
              31일까지, 다이아몬드 이상 우수회원 자격으로 적립한 마일리지는 12년째 되는 해의 12월
              31일까지 유효하며, 유효기간 내에 사용되지 않은 마일리지는 소멸됩니다. 단, 2008년 9월
              30일까지 적립된 마일리지는 유효기간이 적용되지 않습니다. 아시아나항공 또는 제휴
              항공사를 탑승한 마일리지는 탑승일로부터, 제휴사를 포함한 기타 마일리지는 회원 계좌에
              적립된 날로부터 유효기간이 적용됩니다. ② 제1항에도 불구하고 항공여객운송 공급의 중단,
              현저한 감소 등으로 전체 회원들의 마일리지 항공권 발급 또는 좌석 승급을 위한 마일리지
              사용이 불가능하거나 현저히 제한되는 경우 아시아나항공은 사전에 홈페이지에 공지하고
              회원님들에게 개별 고지 후 마일리지 유효기간을 연장할 수 있습니다. <br />
              <br />
              7. ① 아시아나클럽의 제반 규정은, 관련 법령의 제정, 개정 및 폐지, 다른 항공사와의
              국제적 업무 제휴 개시 또는 변경 등과 관련하여 업무 제휴 항공사의 규정과 균형을 맞추기
              위해 불가피한 경우, 일반 항공권 가격의 상당한 변동으로 인하여 발생한 마일리지 제도의
              불균형을 시정하기 위하여 필요한 경우, 예상치 못한 항공 수요의 급격한 변화, 기타
              항공산업의 중대한 위기를 초래할 우려가 있는 불가항력적인 사정이 상당 기간 지속되는
              경우, 국가 경제의 심각한 악화, 국가 신용도의 급격한 하락, 기타 이에 준하는 경제 상황의
              중대한 변동으로 인하여 불가피한 경우 등 상당한 이유가 있는 경우 3개월 사전 고지 후
              변경될 수 있습니다. 아시아나항공은 아시아나클럽의 제반 규정을 변경하는 경우 이를
              홈페이지에 공지하고, 회원의 등록 이메일 계정을 통해 별도 안내합니다. 다만 규정 변경
              발효일 이전까지 회원께서 취득한 마일리지의 경우에는 마일리지 공제로 지급되는 마일리지
              항공권 또는 좌석 승급에 대하여 발효일로부터 12개월까지는 변경 전의 공제 기준이
              적용됩니다. 이 경우 아시아나항공은 변경 전 제도가 적용되는 기간 동안 변경 전
              공제기준에 따라 마일리지가 원활히 사용될 수 있는 서비스를 시행할 수 있습니다.<br />
              ② 제1항 단서에도 불구하고 항공여객운송 공급의 중단, 현저한 감소 등으로 전체 회원들의
              마일리지 항공권 발급 또는 좌석 승급을 위한 마일리지 사용이 불가능하거나 현저히
              제한되는 경우 아시아나항공은 사전에 홈페이지에 공지하고 회원님들에게 개별 고지 후
              규정변경 발효일 이후부터 12개월 이상의 기간까지 변경 전 제도를 적용할 수 있습니다.
              <br />
              <br />
              8. 아시아나항공은 시스템오류에 의한 오적립, 부당한 방법에 따른 부정적립으로 인해
              회원의 제반실적이 잘못된 경우에는 사전안내후 이를 임의로 정정할 수 있습니다. 본 조항에
              따른 사전안내를 받은 회원은 사전안내를 받은 날로부터 12개월 내에 이의를 제기할 수
              있습니다. <br />
              <br />
              9. 아시아나항공은 회원께서&nbsp;① 각종 증빙서류의 위조 및 변조, 허위사실을
              기재한서류제출 등 부당한 방법으로 마일리지항공권 또는 좌석승급을 발급, 사용하는 경우,
              ② 아시아나클럽&nbsp;마일리지를 유상판매 및 교환하려는 의사를 밝히거나, 실제 유상판매
              또는 교환하는 행위를 한 경우, 또는&nbsp;③ 그 밖의 아시아나클럽 규정 위반 또는 악용의
              경우, 회원자격 박탈, 회원 계좌 폐쇄, 부당한 방법에 의해 적립한 마일리지 삭제 혹은 부정
              사용한 마일리지를 취소시킬 수 있으며, 해당 회원에 대해&nbsp; 재가입을 불허할 수
              있습니다.&nbsp;아시아나항공은 회원자격 박탈 사유에 해당할 수 있는 행위가 발견될 경우
              임시로 회원 계좌를 정지하고 박탈 사유에 관한 조사를 실시하며,&nbsp;부정사용 마일리지에
              대해서 유상 운임에 준하는 금액으로 배상 청구 및 필요한 법적 조치를 취할 수 있습니다.
              본조항에 따른 사전안내를 받은 회원은 사전안내를 받은 날로부터 12개월내에 이의를 제기할
              수 있습니다. <br />
              <br />
              10. 아시아나항공은 마일리지 적립 기록이 없는 회원에 대해 뉴스레터, 마일리지 현황 및
              각종 프로모션 홍보물 등을 발송하지 않을 수도 있습니다. 또한 마일리지 프로모션 등의
              안내는 회원의 정보, 등록된 지역에 따라 선별적으로 회원께 제공될 수 있습니다. 위의
              홍보물 또는 프로모션 등의 안내는 아시아나클럽의 데이터베이스에 있는 주소 또는 이메일로
              발송됩니다. <br />
              <br />
              11. 아시아나항공은 우편물 등의 분실 및 지연 등에 책임이 없습니다. 회원의 주소, 이메일
              및 전화번호 등 개인정보가 변경된 경우 아시아나항공에 이를 알려주셔야 하며, 부정확한
              정보로 인해 아시아나항공으로부터 연락을 받지 못하여 손해가 발생한 경우 아시아나항공은
              이에 대해 책임을 지지 않습니다. <br />
              <br />
              12. 아시아나클럽 마일리지는 금전적으로 환산되거나 환급되지 않으며 타인에게 양도되지
              않습니다. 회원 개인 신상에 변동(사망, 이혼 등의 경우)이 생겨도 적립된 마일리지 및 회원
              혜택 사항 등이 가족이나 타인에게 상속 또는 양도되지 않으며, 회원이 탈퇴하거나 사망한
              경우 회원 계좌 및 마일리지가 자동 소멸 됩니다. <br />
              <br />
              13. 아시아나클럽의 제휴사 프로그램은 제휴사와의 계약조건 또는 제휴사의 사정에 따라
              변경되거나 중단될 수 있습니다. 아시아나항공은 제휴사 프로그램의 변경 또는 중단이 있는
              경우 사전에 아시아나항공 홈페이지에 공지하고, 회원의 등록 이메일을 통해 이를
              고지합니다. 단, 제휴사의 갑작스러운 파산 또는 폐업, 제휴사의 일방적인 계약 해지 등
              사전에 예상할 수 없는 사정으로 인하여 사전 고지가 어려운 경우에는 변경 또는 중단을
              인지한 즉시 아시아나항공 홈페이지에 공지하고 회원의 등록 이메일 계정을 통해 이를
              고지합니다. <br />
              <br />
              14. 회원께서 등록하신 국가 및 주소지에 의해 지역별 혜택의 구분이 있을 수 있습니다.
              <br />
              <br />
              15. 아시아나항공에서 통제할 수 없는 상황, 즉 노동문제, 사회혼란, 정부명령, 천재지변,
              날씨, 전쟁 또는 본 프로그램을 유지함에 현저한 저해 요인이 발생할 경우 아시아나항공의
              자체 판단에 의해 프로그램을 연기 또는 중단할 수 있습니다. <br />
              <br />
              16. 아시아나항공 이용 실적 또는 마일리지와 관련된 제반 이의는 해당 항공편 탑승일 또는
              마일리지 항공권 발행일로부터 12개월내에 제기하셔야 합니다. 또한, 제휴사 이용 실적과
              관련된 제반 이의도 12개월내에 제기하셔야 합니다. <br />
              <br />
              17. 마일리지 항공권 또는 마일리지 좌석 승급의 사용시 공항세 등의 제세공과금 및
              유류할증료 등의 제반 수수료는 이용하시는 회원께서 지불하셔야 합니다. <br />
              <br />
              18. 마일리지 항공권 또는 마일리지 좌석 승급의 사용은 여유좌석 이용이 원칙이며,
              마일리지 예약 클래스는 별도로 지정되어 있습니다. 또한 마일리지 좌석수와 사용은 제한될
              수 있습니다. <br />
              <br />
              19. 아시아나항공은 잔여 마일리지 없이 10년 이상 장기간 활동이 없는 회원의 경우 탈퇴
              처리할 수 있습니다. <br />
              <br />
              (2024년 8월 1일부 시행) <br />
              <br />
            </p>
            <br />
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
                              토 ~ 일요일 및 공휴일 휴무</span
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
                v-show="selected['controls-0'] === 1"
                class="tab_cont"
                :class="{ on: selected['controls-0'] === 1 }"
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
                  <h4 class="hidden">일본 지역 (아시아나클럽 서비스 센터)</h4>
                  <div class="call_wrap type2">
                    <dl>
                      <dt>일본 지역 (아시아나클럽 서비스 센터)</dt>
                      <dd>
                        <ul class="list_type3">
                          <li class="multi_line">
                            <span class="txt_subj">업무시간</span>
                            <span
                              >09:00~17:30 <br />
                              (土日祝年末年始は休業)</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">전화번호</span>
                            <span
                              >03-3836-2692 <br />
                              (海外から掛ける場合：81-3-3836-2692)</span
                            >
                          </li>
                          <li class="multi_line">
                            <span class="txt_subj">팩스번호</span>
                            <span
                              >03-5807-2603<br />
                              (海外から掛ける場合：81-3-5807-2603)</span
                            >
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
