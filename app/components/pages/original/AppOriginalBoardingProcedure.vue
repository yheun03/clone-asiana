<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
function selectTab(index: number) {
  navigateTo({ path: route.path, query: index ? { tab: index } : {} })
}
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
    <h3>탑승수속 절차</h3>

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
              :aria-selected="activeTab === 0"
              to="/guide/boarding-procedure"
              @click.prevent="selectTab(0)"
              ><span>국내선</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/boarding-procedure?tab=1"
              @click.prevent="selectTab(1)"
              ><span>국제선</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">국내선</h4>
          <div class="visual_banner boarding small_type">
            <div class="banner_cont">
              이용 당일 공항에서 필요한 수속을 마치고 항공기에 탑승하세요.<br />
              사전 체크인 또는 공항 키오스크 체크인으로 탑승권을 미리 발급 받으시기 바랍니다.
            </div>
          </div>
          <div class="tab_wrap5">
            <div class="icon_row type01 bor_gray">
              <ul>
                <li>
                  <div class="ico_wrap">
                    <span class="num">01</span> <span class="icoset_m tour ico_bdps_01"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>공항 도착</dt>
                      <dd>국내선은 항공기 출발 최소 1시간 전 공항에 도착하는 것을 권장합니다.</dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">02</span> <span class="icoset_m tour ico_bdps_02"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>탑승권 발급(택1)</dt>
                      <dd>
                        <p>선택1. 사전 체크인</p>
                      </dd>
                      <dd class="mar_to10">
                        온라인체크인 또는 오토체크인을 신청하여 홈/모바일 탑승권 발급
                      </dd>
                      <dd class="btn_wrap_leType1">
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728287"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728287')"
                        >
                          온라인체크인
                        </button>
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728288"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728288')"
                        >
                          오토 체크인
                        </button>
                      </dd>
                      <dd class="mar_to30">
                        <p>선택2. 공항 체크인</p>
                      </dd>
                      <dd class="mar_to10">
                        쉽고 빠른 키오스크(자동발급기)를 이용하여 탑승권 발급
                      </dd>
                      <dd class="btn_wrap_leType1">
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728290"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728290')"
                        >
                          키오스크체크인
                        </button>
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728292"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728292')"
                        >
                          공항 체크인
                        </button>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">03</span> <span class="icoset_m tour ico_bdps_03"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>수하물 위탁</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            아시아나항공 카운터에서 신분증과 탑승권을 제시하고, 수하물을 위탁하여
                            주십시오.
                          </li>
                          <li>
                            국내선은 1인당 20kg (비즈니스 클래스는 30kg) 까지 무료로 부치실 수
                            있습니다.
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">04</span> <span class="icoset_m tour ico_bdps_06"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>출발장 입장 및 보안 검색</dt>
                      <dd>
                        출발장 입구에서 보안 요원에게 탑승권과 신분증(주민등록증/운전면허증/여권
                        등)을 제시한 후<br />
                        보안 검색을 완료하고 탑승구로 이동합니다.
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">05</span> <span class="icoset_m tour ico_bdps_05"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>항공기 탑승</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            원활한 탑승 확인을 위하여, 탑승권을 개별 소지하여 주십시오. (모바일
                            탑승권은 가급적 본인 단말기에 저장)
                          </li>
                          <li>
                            정시운항을 위하여 탑승시각에 맞춰 해당 탑승구에서 대기하여 주시기
                            바랍니다.<br />(탑승 마감 시간 : 출발 10분 전)
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                국내선 탑승수속 시에는 사진이 부착된 신분증을 반드시 지참하여 주십시오. (유소아의
                경우 나이 확인 가능한 서류 지참)
              </li>
              <li>모바일 탑승권의 경우 화면밝기가 어두울 경우 탑승권 인식이 불가할 수 있습니다.</li>
              <li>
                공항사정, 항공기 교체 등의 부득이한 사유로 사전 예고 없이 예약하신 좌석이 변경될 수
                있습니다.
              </li>
              <li>다른 승객의 수하물을 대신 수속할 수 없습니다.</li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">국제선</h4>
          <div class="visual_banner boarding small_type">
            <div class="banner_cont">
              이용 당일 공항에서 필요한 수속을 마치고 항공기에 탑승하세요.<br />
              사전 체크인으로 탑승권을 미리 발급받으시면 공항 대기시간이 줄어듭니다.
            </div>
          </div>
          <div class="tab_wrap5">
            <div class="icon_row type01 bor_gray">
              <ul>
                <li>
                  <div class="ico_wrap">
                    <span class="num">01</span> <span class="icoset_m tour ico_bdps_01"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>공항 도착</dt>
                      <dd>
                        국제선은 항공기 출발 최소 2시간 전 공항에 도착하는 것을 권장합니다.
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728292"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728292')"
                        >
                          공항별 체크인 마감시간
                        </button>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">02</span> <span class="icoset_m tour ico_bdps_02"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>탑승권 발급(택1)</dt>
                      <dd>
                        <p>선택1. 사전 체크인</p>
                      </dd>
                      <dd class="mar_to10">
                        출발 48시간 전 온라인체크인 또는 오토체크인을 신청하여 홈/모바일 탑승권 발급
                      </dd>
                      <dd class="btn_wrap_leType1">
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728287"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728287')"
                        >
                          온라인체크인
                        </button>
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728288"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728288')"
                        >
                          오토 체크인
                        </button>
                      </dd>
                      <dd class="mar_to10">
                        *
                        <a
                          title="새 창 열림"
                          class="link_popup"
                          data-cms-url="CM201802220000728289"
                          data-cms-target="_blank"
                          href="#"
                          @click.prevent="go('CM201802220000728289')"
                          >홈/모바일 탑승권 허용 공항</a
                        >
                        이 아닌 경우, 공항의 전용 카운터에서 실물 탑승권으로 교환하여 주십시오.
                      </dd>
                      <dd class="mar_to20">
                        <p>선택2. 공항 체크인</p>
                      </dd>
                      <dd class="mar_to10">
                        쉽고 빠른 키오스크(자동발급기)를 이용하거나 일반 카운터에서 탑승권 발급
                      </dd>
                      <dd class="btn_wrap_leType1">
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728290"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728290')"
                        >
                          키오스크체크인
                        </button>
                        <button
                          class="btn_popup"
                          data-cms-url="CM201802220000728292"
                          data-cms-target="_blank"
                          title="새 창 열림"
                          type="button"
                          @click.prevent="go('CM201802220000728292')"
                        >
                          공항 체크인
                        </button>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">03</span> <span class="icoset_m tour ico_bdps_03"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>수하물 위탁</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            아시아나항공 카운터에서 수하물을 위탁하여 주시기 바랍니다.
                            <a
                              title="새 창 열림"
                              class="link_popup"
                              data-cms-url="CM201802220000728306"
                              data-cms-target="_blank"
                              href="#"
                              @click.prevent="go('CM201802220000728306')"
                              >나의 무료수하물 허용량 조회</a
                            >
                          </li>
                          <li>
                            각 공항 운영 사정에 따라 수하물 위탁 전용 카운터 및 온라인 체크인 전용
                            카운터를 운영하고 있습니다.
                          </li>
                        </ul>
                      </dd>
                      <dd class="mar_to10">
                        * 인천공항/김포공항
                        <a
                          title="새 창 열림"
                          class="link_popup"
                          data-cms-url="CM201802220000728291"
                          data-cms-target="_blank"
                          href="#"
                          @click.prevent="go('CM201802220000728291')"
                          >셀프백드랍(자동수하물위탁)</a
                        >
                        서비스를 이용해보세요.
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">04</span> <span class="icoset_m tour ico_bdps_04"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>보안 검색 및 출국 심사</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            여행자와 항공기의 안전을 위해 탑승객을 대상으로
                            <a
                              href="https://www.airport.kr/ap_ko/904/subview.do"
                              target="_blank"
                              title="새 창 열림"
                              class="link_popup"
                              >보안검색</a
                            >을 실시합니다.
                          </li>
                          <li>
                            유효한 여권과 출도착지에서 요구하는 여행서류(비자)를 지참하고
                            <a
                              href="https://www.airport.kr/ap_ko/910/subview.do"
                              target="_blank"
                              title="새 창 열림"
                              class="link_popup"
                              >출국심사</a
                            >
                            를 받습니다.
                          </li>
                        </ul>
                      </dd>
                      <dd class="mar_to10">
                        * 출국 전
                        <a
                          href="https://www.airport.kr/ap_ko/896/subview.do"
                          target="_blank"
                          title="새 창 열림"
                          class="link_popup"
                          >세관/병무/검역 신고</a
                        >
                        가 필요한 고객께서는 사전에 각 기관을 통해 신고하여 주시기 바랍니다.
                      </dd>
                    </dl>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                국제선 탑승 수속 시 필요서류를 준비해주시기 바랍니다.
                <ul>
                  <li>
                    여권 (대부분 출국일 기준 여권 유효기간이 6개월 이상 남아 있어야 하며, 서명란에
                    반드시 본인 자필 서명 필요)
                  </li>
                  <li>비자 (필요 유무는 대사관에 문의)</li>
                  <li>E-티켓 확인증</li>
                </ul>
              </li>
              <li>다른 승객의 수하물을 대신 수속할 수 없습니다.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
