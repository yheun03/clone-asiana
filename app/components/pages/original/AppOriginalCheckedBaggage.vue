<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(4, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({ 'tab-0': 0, 'tab-1': 0, 'tab-2': 0 })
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
    <h3>위탁 수하물</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col05">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 0"
              to="/guide/checked-baggage"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>무료 수하물</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/checked-baggage?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>초과 수하물</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 2 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 2"
              to="/guide/checked-baggage?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>공동운항 수하물</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 3 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 3"
              to="/guide/checked-baggage?tab=3"
              :title="activeTab === 3 ? '선택됨' : undefined"
              ><span>특수 수하물</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 4 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 4"
              to="/guide/checked-baggage?tab=4"
              :title="activeTab === 4 ? '선택됨' : undefined"
              ><span>환승 수하물</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">무료 수하물</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul style="right: initial; left: 10px">
                <li
                  data-tabid="tab_01"
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 0"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 0"
                    >국제선</a
                  >
                </li>
                <li
                  data-tabid="tab_02"
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >국내선</a
                  >
                </li>
                <li
                  data-tabid="tab_03"
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    data-tabid="tab_03"
                    style="height: 23px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >회원등급별 허용량</a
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
                <h4 class="hidden">국제선</h4>
                <div class="visual_banner baggage_free small_type">
                  <div class="banner_cont">
                    고객님의 편안한 여행을 위해 꼭 필요한 수하물 관련 정보를 안내해드립니다. <br />
                    보조배터리, 전자담배는 위탁수하물 운송이 불가하니 반드시 기내로 휴대해 주십시오.
                    <br />
                    <br />
                    아래에서 무료 수하물 허용량을 확인할 수 있습니다.&nbsp;
                  </div>
                </div>
                <h4>국제선 이용 시 무료수하물 허용기준</h4>
                <div class="title_wrap_type3 mar_to0">
                  <div class="fl">
                    <p class="txt_sub mar_b20">
                      타 항공사로 연결 시
                      <span class="col_brown2"
                        >해당 항공사의 무료수하물 허용량 기준이 당사와 상이</span
                      >할 수 있습니다.<br />
                      수하물 위탁은 출국장 입장 전 체크인(수속) 카운터 또는 자동 수하물 위탁
                      기기에서만 가능합니다.
                    </p>
                  </div>
                  <div class="fr">
                    <button
                      data-cms-url="CM201802220000728306"
                      data-cms-target="_blank"
                      class="btn_XS white"
                      title="새 창 열림"
                      type="button"
                      @click.prevent="go('CM201802220000728306')"
                    >
                      수하물 계산기
                    </button>
                  </div>
                </div>
                <div class="bag_standard_box free">
                  <dl>
                    <dt>허용 규격</dt>
                    <dd>
                      <p class="col_red">
                        크기(삼변의 길이의 합) : A+B+C= 158cm 이내 (손잡이와 바퀴 포함)
                      </p>
                      <p>이용하시는 클래스에 상관없이 한 개의 최대 사이즈 158cm입니다.</p>
                    </dd>
                  </dl>
                </div>
                <h4>구간별 무료수하물 허용량</h4>
                <div class="title_wrap_type3 mar_to0">
                  <h5>미주 구간</h5>
                </div>
                <table class="table_list table_bag">
                  <caption>
                    <strong>미주 구간 무료수하물 허용량 표</strong>
                    <p>
                      비즈니스 클래스 (성인,소아*),이코노미 클래스 (성인,소아*),Infant (유아)로
                      구성된 표입니다.
                    </p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 25%"
                      span="3"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">
                        비즈니스 클래스<br />
                        (성인,소아*)
                      </th>
                      <th scope="col">
                        이코노미 클래스<br />
                        (성인,소아*)
                      </th>
                      <th scope="col">
                        Infant<br />
                        (유아)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">32kg</span>(70lbs) 이내<br />
                            허용 개수 : <span class="col_red">2개</span>
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">23kg</span>(50lbs) 이내<br />
                            허용 개수 : <span class="col_red">2개</span>
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span
                          ><span class="wt_stroller">유모차</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">23kg</span>(50lbs) 이내<br />
                            허용 개수 : <span class="col_red">1개</span>
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ul class="list_type2 mar_to10">
                  <li>소아/유아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li>
                  <li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li>
                  <li>사이판 등 미국령은 미주 외 구간 규정 적용</li>
                </ul>
                <div class="title_wrap_type3">
                  <h5>미주 외 구간</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>미주 외 구간 무료수하물 허용량 표</strong>
                    <p>
                      비즈니스 클래스 (성인,소아*),이코노미 클래스 (성인,소아*),Infant (유아)로
                      구성된 표입니다.
                    </p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 25%"
                      span="3"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">
                        비즈니스 클래스<br />
                        (성인,소아*)
                      </th>
                      <th scope="col">
                        이코노미 클래스<br />
                        (성인,소아*)
                      </th>
                      <th scope="col">
                        Infant<br />
                        (유아)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">32kg</span>(70lbs) 이내<br />
                            허용 개수 : <span class="col_red">2개</span>
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">23kg</span>(50lbs) 이내<br />
                            허용 개수 : <span class="col_red">1개</span>
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt10_type">10kg(22lbs)</span
                          ><span class="wt_stroller">유모차</span>
                          <p class="wt_txt">
                            무게 : <span class="col_red">10kg</span>(22lbs) 이내<br />
                            허용 개수 : <span class="col_red">1개</span>
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ul class="list_type2 mar_to10">
                  <li>소아/유아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li>
                  <li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li>
                </ul>
                <div class="gray_box">
                  <h5>유의사항</h5>
                  <ul class="list_type2">
                    <li>
                      공항의 보안 검색 감독자 또는 항공운송사업자는 고객님의 위탁 수하물 내 항공기
                      안전 및 승객 승무원에게 위해를 줄 수 있는 물품이 있다고 판단되는 경우 <br />
                      수하물의 운송을 불허할 수 있습니다.
                    </li>
                    <li>
                      아래는 위탁수하물로의 운송이 금지되는 품목으로, 반드시 기내 반입 휴대수하물로
                      운송되어야 합니다.
                      <ul>
                        <li>파손되기 쉬운 물품, 부패하기 쉬운 물품</li>
                        <li>건강과 관련된 의약품</li>
                        <li>
                          노트북, 컴퓨터, 휴대폰, 카메라, 촬영 장비 등 고가의 개인 전자제품 또는
                          데이터
                        </li>
                        <li>
                          현금, 보석이나 귀금속 등의 고가/귀중품, 유가증권, 계약서, 논문과 같은
                          서류, 여권, 신분증, 샘플(견본), 골동품, 미술품, 기타 가치를 따지기 어려운
                          물품 등
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">국내선</h4>
                <div class="visual_banner baggage_free small_type">
                  <div class="banner_cont">
                    고객님의 편안한 여행을 위해 꼭 필요한 수하물 관련 정보를 안내해드립니다. <br />
                    보조배터리, 전자담배는 위탁수하물 운송이 불가하니 반드시 기내로 휴대해 주십시오.
                    <br />
                    <br />
                    아래에서 무료 수하물 허용량을 확인할 수 있습니다.&nbsp;
                  </div>
                </div>
                <h4>국내선 이용 시</h4>
                <ul class="list_type2">
                  <li>국내선 대형수하물 처리 시 수수료 1만원이 부과됩니다.</li>
                  <li>국내선 무료수하물은 무게를 기준으로 하고 있습니다.</li>
                  <li>
                    수하물 1개당 삼면의 합이 158cm를 초과할 시 운송이 거절될 수 있습니다. <br />
                    (삼면의 합 159~203cm의 수하물은 항공사와 사전 협의 부탁 드립니다.)
                  </li>
                  <li>
                    당사 국제선과 연결된 국내선 구간에는 국제선 구간의 무료수하물 허용 규정을
                    적용합니다.
                  </li>
                  <li>
                    에어부산 공동운항 노선의 국내선 무료수하물 규정은 에어부산의 무료수하물 허용
                    규정을 적용합니다.
                  </li>
                  <li>
                    파손 및 수하물 작업자의 상해 방지를 위하여 모든 짐은 개 당 32kg 미만으로 준비해
                    주십시오. 32kg 초과 시 운송이 거절될 수 있습니다.
                  </li>
                  <li>
                    수하물 포장용 비닐은 유상 제공하며, 구매 후 환불은 불가합니다. 금액 KRW 2,000
                    (73cm X 110cm)
                  </li>
                  <li>
                    출발지 공항 사정에 따라, 탑승구 앞에서 수하물 (유모차 등) 운송이 거절될 수
                    있습니다.
                  </li>
                  <li>초과 수하물의 경우 kg 당 KRW 2,000원이 부과됩니다.</li>
                </ul>
                <h4>국내선 무료수하물 허용량</h4>
                <table class="table_list table_bag">
                  <caption>
                    <strong>국내선 무료수하물 허용량 표</strong>
                    <p>비즈니스 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 50%"
                      span="2"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">비즈니스 클래스 (성인,소아*)</th>
                      <th scope="col">Infant (유아)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt20 new_wt20">30kg(66lbs)</span>
                          <p class="wt_txt">무게 : <span class="col_red">30kg</span>(66lbs) 이내</p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt_stroller">유모차</span>
                          <p class="wt_txt">
                            접을 수 있는 유모차<br />
                            유아 운반용 요람, 유아용 카시트 중 <span class="col_red">1개 가능</span>
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <table class="table_list table_bag">
                  <caption>
                    <strong>국내선 무료수하물 허용량 표</strong>
                    <p>이코노미 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 50%"
                      span="2"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">이코노미 클래스 (성인,소아*)</th>
                      <th scope="col">Infant (유아)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt20">20kg(44lbs)</span>
                          <p class="wt_txt">무게 : <span class="col_red">20kg</span>(44lbs) 이내</p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt_stroller">유모차</span>
                          <p class="wt_txt">
                            접을 수 있는 유모차<br />
                            유아 운반용 요람, 유아용 카시트 중 <span class="col_red">1개 가능</span>
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ul class="list_type2 mar_to10">
                  <li>소아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li>
                </ul>
                <h4>우수회원등급별 무료 수하물 허용량</h4>
                <table class="table_list table_bag">
                  <caption>
                    <strong>우수회원등급별 무료 수하물 허용량</strong>
                    <p>Cabin Class,골드,다이아몬드,다이아몬드 플러스,플래티늄로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col width="*" />
                    <col width="230px" />
                    <col width="230px" />
                    <col width="230px" />
                    <col width="230px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">Cabin Class</th>
                      <th scope="col">골드</th>
                      <th scope="col">다이아몬드</th>
                      <th scope="col">다이아몬드 플러스</th>
                      <th scope="col">플래티늄</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>비즈니스</td>
                      <td>40Kg</td>
                      <td>50Kg</td>
                      <td>60Kg</td>
                      <td>60Kg</td>
                    </tr>
                    <tr>
                      <td>이코노미</td>
                      <td>30Kg</td>
                      <td>40Kg</td>
                      <td>50Kg</td>
                      <td>50Kg</td>
                    </tr>
                  </tbody>
                </table>
                <h4>국내선 스포츠 장비 대형 수하물 구분</h4>
                <table class="table_list table_bag">
                  <caption>
                    <strong>국내선 스포츠 장비 대형 수하물 구분</strong>
                    <p>구분,품목 / 부피,부과 여부로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col width="" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">구분</th>
                      <th scope="col">품목 / 부피</th>
                      <th scope="col">부과 여부</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>중/소형</td>
                      <td>
                        <ul class="list_type2">
                          <li>품목 : 무관</li>
                          <li>부피 : 삼변의 합 158cm 이하</li>
                        </ul>
                      </td>
                      <td>
                        <ul class="list_type2">
                          <li>취급 수수료 미부과</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td>대형</td>
                      <td>
                        <ul class="list_type2">
                          <li>품목 : 스키, 스노보드, 서핑, 자전거, 대형 악기 등</li>
                          <li>부피 : 삼변의 합 158cm 초과</li>
                        </ul>
                      </td>
                      <td>
                        <ul class="list_type2">
                          <li>취급 수수료 1만원 부과</li>
                          <li>무료수하물 허용량 초과 시, 초과요금 별도 발생</li>
                        </ul>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">회원등급별 허용량</h4>
                <div class="visual_banner baggage_free small_type">
                  <div class="banner_cont">
                    탑승 클래스 및 아시아나클럽 회원등급에 따라 무료수하물 혜택을 제공하고
                    있습니다.<br />
                    혜택은 탑승 구간이나 노선별로 상이합니다.<br />
                    <button
                      class="btn_popup"
                      data-cms-url="CM201803210000730425"
                      data-cms-target="_blank"
                      title="새 창 열림"
                      type="button"
                      @click.prevent="go('CM201803210000730425')"
                    >
                      회원등급 확인하기
                    </button>
                  </div>
                </div>
                <h4>비즈니스 클래스</h4>
                <div class="title_wrap_type3 mar_to0">
                  <h5>국제선 (미주 구간 / 미주 외 구간)</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong
                      >비즈니스 클래스 국제선(미주 구간 / 미주 외 구간) 무료수하물 허용량 표</strong
                    >
                    <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 33.3%"
                      span="3"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th>
                      <th scope="col">골드</th>
                      <th scope="col">실버</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span
                          ><span class="wt32">32kg(70lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">3개</span> (개당 최대
                            <span class="col_red">32kg</span>)
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span
                          ><span class="wt9">9kg(19lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">3개</span> (<span class="col_red">32kg</span> 이하
                            2개 + <span class="col_red">9kg</span> 이하 1개)
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">2개</span> (개당 최대
                            <span class="col_red">32kg</span>)
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <ul class="list_type2 mar_to10">
                  <li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li>
                </ul>
                <div class="title_wrap_type3">
                  <h5>국내선</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>이코노미 클래스 국내선 무료수하물 허용량 표</strong>
                    <p>플래티늄 / 다이아몬드 플러스,다이아몬드,골드,실버로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 25%"
                      span="4"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">플래티늄 / 다이아몬드 플러스</th>
                      <th scope="col">다이아몬드</th>
                      <th scope="col">골드</th>
                      <th scope="col">실버</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale60m">60kg(132lbs)</span>
                          <p class="wt_txt"><span class="col_red">60kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale50m">50kg(110lbs)</span>
                          <p class="wt_txt"><span class="col_red">50kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale40m">40kg(88lbs)</span>
                          <p class="wt_txt"><span class="col_red">40kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale30m">30kg(66lbs)</span>
                          <p class="wt_txt"><span class="col_red">30kg</span></p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <h4>이코노미 클래스</h4>
                <div class="title_wrap_type3 mar_to0">
                  <h5>국제선 (미주 구간)</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>이코노미 클래스 국제선 (미주 구간) 무료수하물 허용량 표</strong>
                    <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 33.3%"
                      span="3"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th>
                      <th scope="col">골드</th>
                      <th scope="col">실버</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span
                          ><span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">3개</span> (개당 최대
                            <span class="col_red">23kg</span>)<br />
                            * 골드 혜택과 선택 가능. 단, 중복 선택 불가
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span><span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">2개</span> (<span class="col_red">32kg</span> 이하
                            1개 + <span class="col_red">23kg</span> 이하 1개)
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">2개</span> (개당 최대
                            <span class="col_red">23kg</span>)
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="title_wrap_type3">
                  <h5>국제선 (미주 외 구간)</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>이코노미 클래스 국제선 (미주 외 구간) 무료수하물 허용량 표</strong>
                    <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 33.3%"
                      span="3"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th>
                      <th scope="col">골드</th>
                      <th scope="col">실버</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">2개</span> (개당 최대
                            <span class="col_red">23kg</span>)<br />
                            * 골드 혜택과 선택 가능. 단, 중복 선택 불가
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt32">32kg(70lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">1개</span> (개당 최대
                            <span class="col_red">32kg</span>)
                          </p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="wt23">23kg(50lbs)</span>
                          <p class="wt_txt">
                            <span class="col_red">1개</span> (개당 최대
                            <span class="col_red">23kg</span>)
                          </p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="title_wrap_type3">
                  <h5>국내선</h5>
                </div>
                <table class="table_list">
                  <caption>
                    <strong>이코노미 클래스 국내선 무료수하물 허용량 표</strong>
                    <p>플래티늄 / 다이아몬드 플러스,다이아몬드,골드,실버로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 25%"
                      span="4"
                    />
                  </colgroup>
                  <thead>
                    <tr>
                      <th scope="col">플래티늄 / 다이아몬드 플러스</th>
                      <th scope="col">다이아몬드</th>
                      <th scope="col">골드</th>
                      <th scope="col">실버</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale50">50kg(110lbs)</span>
                          <p class="wt_txt"><span class="col_red">50kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale40">40kg(88lbs)</span>
                          <p class="wt_txt"><span class="col_red">40kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale30">30kg(66lbs)</span>
                          <p class="wt_txt"><span class="col_red">30kg</span></p>
                        </div>
                      </td>
                      <td>
                        <div class="bag_permit_box">
                          <span class="scale20">20kg(44lbs)</span>
                          <p class="wt_txt"><span class="col_red">20kg</span></p>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div class="gray_box">
                  <h5>유의사항</h5>
                  <ul class="list_type2">
                    <li>
                      타 항공사로 연결 시 해당 항공사의 무료 수하물 허용량 기준이 당사와 상이할 수
                      있습니다.
                    </li>
                    <li>
                      다이아몬드, 다이아몬드플러스, 플래티늄 회원께서 스타얼라이언스 항공편 탑승 시
                      스타얼라이언스 골드 회원 혜택이 적용되며 1개 무료 추가 수하물의 최대 중량은
                      회원사의 규정에 따라 다를 수 있습니다.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">초과 수하물</h4>
          <div class="visual_banner baggage_excess small_type">
            <div class="banner_cont">
              허용 개수나 무게, 크기를 초과하는 수하물을 가지고 여행하신다면,<br />
              이용 구간에 따라 부과되는 초과 요금을 확인할 수 있습니다.
              <p>
                <button
                  class="btn_popup2 red"
                  data-cms-url="CM201802220000728271"
                  data-cms-target="_blank"
                  title="새 창 열림"
                  type="button"
                  @click.prevent="go('CM201802220000728271')"
                >
                  수하물 사전 구매하기
                </button>
              </p>
            </div>
          </div>
          <h4>국제선 초과 수하물 안내</h4>
          <ul class="list_type2">
            <li>
              삼변의 합이 292cm 이내일 경우라도, 운항 당일 항공기 적재 공간에 따라 운송이 거절될 수
              있습니다.
            </li>
            <li>
              무료로 부치실 수 있는 수하물 허용량을 초과할 경우 초과 수하물 요금이 부과됩니다.
            </li>
            <li>
              초과 수하물 요금은 수하물의 개수, 무게 및 부피에 따라 부과되며, 노선별 비행시간에 따라
              차이가 있습니다.
            </li>
            <li>현지 통화 사정에 따라, 해외 출발편의 초과 수하물 요금이 달라질 수 있습니다.</li>
            <li>
              위탁 가능한 수하물 최대 무게 및 부피는 출/도착지 국가에 따라 제한될 수 있습니다.
            </li>
            <li>
              작업자의 안전사고 예방을 위하여, 개당 최대 무게는 32kg 이내로 준비해 주시기 바라며,
              초과할 경우, 운송이 거절될수 있습니다.
            </li>
            <li>
              초과 수하물 요금 적용 기준
              <ul class="list_none">
                <li>* 한국 출발 : 원화(KRW)</li>
                <li>* 미국 출발 : 미국 달러 (USD)</li>
                <li>
                  * 그외 국가 출발 : USD 기준 금액을 당일 은행 대고객 매도율 적용한 현지 통화로 환산
                  적용
                </li>
              </ul>
            </li>
            <li>
              연결편 이용 고객 및 타사항공기로 운항하는 공동 운항편 이용 고객은 수하물 사전구매가
              불가능 합니다.
            </li>
          </ul>
          <h4>국제선 구간별 초과요금</h4>
          <div class="title_wrap_type3 mar_to0">
            <h5>미주 구간</h5>
          </div>
          <ul class="list_type2">
            <li>국제선 미주노선에 부과되는 초과 수하물 요금 안내입니다.</li>
            <li>
              개수 초과이면서 동시에 무게/규격 초과 시 각각의 초과 수하물 요금이 합산되어
              부과됩니다.
            </li>
          </ul>
          <div class="btn_area">
            <button
              id="btn_rtbRule"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'baggageRefund'"
            >
              미주 출/도착편 수하물 지연 환불 규정 보기
            </button>
          </div>
          <table class="table_list">
            <caption>
              <strong>2022년 3월 27일부 신규 요금 표</strong>
              <p>
                항목,요금 기준,구간,아시아 (대양주 포함) – 미주구간,개수 초과 요금,1개 (23kg, 삼면
                158cm이내),무게 초과 요금,24kg ~ 32kg,33kg ~ 45kg * 사전 협의 필요,부피 초과
                요금,가방 길이 삼면의 합 159 ~ 203cm,가방 길이 삼면의 합 204cm ~ 292cm * 사전 협의
                필요로 구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 170px" />
              <col style="width: 210px" />
              <col style="width: 420px" />
            </colgroup>
            <thead>
              <tr>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  항목
                </th>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  요금 기준
                </th>
                <th
                  scope="col"
                  class="NamoSE_border_show"
                >
                  구간
                </th>
              </tr>
              <tr>
                <th
                  scope="col"
                  class="NamoSE_border_show"
                >
                  아시아 (대양주 포함) – 미주구간
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                >
                  개수 초과 요금
                </th>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                >
                  1개<br />
                  (23kg, 삼면 158cm이내)
                </th>
                <td class="taL">
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                  (단, 브라질 출도착 KRW 175,000/USD 175/CAD 175)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray NamoSE_border_show"
                >
                  무게 초과 요금
                </th>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                >
                  24kg ~ 32kg
                </th>
                <td class="taL">
                  KRW 100,000<br />
                  USD 100<br />
                  CAD 100<br />
                  (단, 브라질 출도착은 무료)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  33kg ~ 45kg<br />
                  * 사전 협의 필요
                </th>
                <td class="taL">
                  KRW 400,000<br />
                  USD 400<br />
                  CAD 400<br />
                  (단, 브라질 출도착 KRW 350,000/USD 350/CAD 350)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="4"
                  class="bg_gray NamoSE_border_show"
                >
                  부피 초과 요금
                </th>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray NamoSE_border_show"
                >
                  가방 길이 삼면의 합 <br />
                  159 ~ 203cm
                </th>
                <td class="taL">
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                  (단, 브라질 출도착 KRW 175,000/USD 175/CAD 175)
                </td>
              </tr>
              <tr>
                <td
                  colspan="2"
                  class="bor_left taL"
                >
                  <ul class="list_type2">
                    <li>적용 가능한 초과 수하물 요금의 1배액 징수</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  가방 길이 삼면의 합<br />
                  204cm ~ 292cm<br />
                  * 사전 협의 필요
                </th>
                <td class="taL">
                  KRW 400,000<br />
                  USD 400<br />
                  CAD 400<br />
                  (단, 브라질 출도착 KRW 350,000/USD 350/CAD 350)
                </td>
              </tr>
              <tr>
                <td
                  colspan="2"
                  class="bor_left taL"
                >
                  <ul class="list_type2">
                    <li>적용 가능한 초과 수하물 요금의 2배액 징수</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <div class="title_wrap_type3">
            <h5>미주 외 구간</h5>
          </div>
          <ul class="list_type2">
            <li>국제선 미주 외 노선에 부과되는 초과 수하물 요금 안내입니다.</li>
            <li>
              개수 초과이면서 동시에 무게/규격 초과 시 각각의 초과 수하물 요금이 합산되어
              부과됩니다.
            </li>
          </ul>
          <br />

          <table class="table_list">
            <caption>
              <strong>국제선 미주 외 구간 초과요금 표</strong>
              <p>
                항목,요금 기준,구간,한국과 비행시간 1시간 30분내 단거리 노선
                *,한국-일본/중국/대만/홍콩/ 마카오/몽골,아시아 내 여정 *,아시아-유럽/중동/아프리카/
                대양주,괌, 사이판,유럽, 대양주 – 괌/사이판,아시아 – 괌/사이판,개수 초과 요금 (23kg,
                삼면158cm이내),1개,2개 초과부터 (개당),무게 초과 요금,24kg ~ 28kg,29kg ~ 32kg,33kg ~
                45kg * 사전 협의 필요,부피 초과 요금,가방 길이 삼면의 합 159cm ~ 203cm,가방 길이
                삼면의 합 204cm ~ 292cm * 사전 협의 필요로 구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: auto" />
              <col
                style="width: 12.5%"
                span="7"
              />
            </colgroup>
            <thead>
              <tr>
                <th
                  scope="col"
                  rowspan="3"
                  class="NamoSE_border_show"
                >
                  항목
                </th>
                <th
                  scope="col"
                  rowspan="3"
                  class="NamoSE_border_show"
                >
                  요금 기준
                </th>
                <th
                  scope="col"
                  colspan="6"
                  class="NamoSE_border_show"
                >
                  구간
                </th>
              </tr>
              <tr>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  한국과 비행시간 1시간 30분내<br />
                  단거리 노선 *
                </th>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  한국-일본/중국/대만/홍콩/<br />
                  마카오/몽골
                </th>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  아시아 내 여정 *
                </th>
                <th
                  scope="col"
                  rowspan="2"
                  class="NamoSE_border_show"
                >
                  아시아-유럽/중동/아프리카/<br />
                  대양주
                </th>
                <th
                  colspan="2"
                  class="NamoSE_border_show"
                >
                  괌, 사이판
                </th>
              </tr>
              <tr>
                <th class="NamoSE_border_show">유럽, 대양주 – 괌/사이판</th>
                <th class="NamoSE_border_show">아시아 – 괌/사이판</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray NamoSE_border_show"
                >
                  개수 초과 요금<br />
                  (23kg, 삼면158cm이내)
                </th>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                >
                  1개
                </th>
                <td class="taL">
                  KRW 60,000<br />
                  USD 60
                </td>
                <td class="taL">
                  KRW 80,000<br />
                  USD 80
                </td>
                <td class="taL">
                  KRW 110,000<br />
                  USD 110
                </td>
                <td class="taL">
                  KRW 140,000<br />
                  USD 140
                </td>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                  (단, 브라질 출도착 KRW 175,000/USD175/CAD 175)
                </td>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 100,000<br />
                  USD 100<br />
                  CAD 100<br />
                  (단, 브라질 출도착은 무료)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                  style="border-left: 1px solid rgb(221, 221, 221)"
                >
                  2개 초과부터 (개당)
                </th>
                <td class="taL">
                  KRW 90,000<br />
                  USD 90
                </td>
                <td class="taL">
                  KRW 110,000<br />
                  USD 110
                </td>
                <td class="taL">
                  KRW 160,000<br />
                  USD 160
                </td>
                <td class="taL">
                  KRW 210,000<br />
                  USD 210
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="3"
                  class="bg_gray NamoSE_border_show"
                >
                  무게 초과 요금
                </th>
                <th
                  scope="row"
                  class="bg_gray NamoSE_border_show"
                >
                  24kg ~ 28kg
                </th>
                <td class="taL">
                  KRW 35,000<br />
                  USD 35
                </td>
                <td class="taL">
                  KRW 40,000<br />
                  USD 40
                </td>
                <td class="taL">
                  KRW 60,000<br />
                  USD 60
                </td>
                <td class="taL">
                  KRW 90,000<br />
                  USD 90
                </td>
                <td
                  class="taL"
                  rowspan="2"
                  colspan="2"
                >
                  KRW 100,000<br />
                  USD 100<br />
                  CAD 100<br />
                  (단, 브라질 출도착은 무료)
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  29kg ~ 32kg
                </th>
                <td class="taL">
                  KRW 50,000<br />
                  USD 50
                </td>
                <td class="taL">
                  KRW 60,000<br />
                  USD 60
                </td>
                <td class="taL">
                  KRW 90,000<br />
                  USD 90
                </td>
                <td class="taL">
                  KRW 110,000<br />
                  USD 110
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  33kg ~ 45kg<br />
                  * 사전 협의 필요
                </th>
                <td class="taL">
                  KRW 90,000<br />
                  USD 90
                </td>
                <td class="taL">
                  KRW 110,000<br />
                  USD 110
                </td>
                <td class="taL">
                  KRW 170,000<br />
                  USD 170
                </td>
                <td class="taL">
                  KRW 210,000<br />
                  USD 210
                </td>
                <td class="taL">
                  KRW 400,000<br />
                  USD 400<br />
                  CAD 400<br />
                  (단, 브라질 출도착 KRW 350,000/USD350/CAD350)
                </td>
                <td class="taL">
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="4"
                  class="bg_gray NamoSE_border_show"
                >
                  부피 초과 요금
                </th>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  가방 길이 삼면의 합 159cm ~ 203cm
                </th>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 90,000<br />
                  USD 90
                </td>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 110,000<br />
                  USD 110
                </td>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 170,000<br />
                  USD 170
                </td>
                <td
                  class="taL"
                  rowspan="2"
                >
                  KRW 210,000<br />
                  USD 210
                </td>
                <td class="taL">
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                  (단, 브라질 출도착 KRW 175,000/USD175/CAD 175)
                </td>
                <td class="taL">
                  KRW 100,000<br />
                  USD 100<br />
                  CAD 100<br />
                </td>
              </tr>
              <tr>
                <td
                  class="taL first"
                  colspan="2"
                >
                  <ul class="point-list">
                    <li>적용 가능한 초과 수하물 요금의 1배액 징수</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray bor_left NamoSE_border_show"
                >
                  가방 길이 삼면의 합 204cm ~ 292cm<br />
                  * 사전 협의 필요
                </th>
                <td
                  rowspan="2"
                  class="taL"
                >
                  KRW 160,000<br />
                  USD 160
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  KRW 200,000<br />
                  USD 200
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  KRW 320,000<br />
                  USD 320
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  KRW 400,000<br />
                  USD 400
                </td>
                <td class="taL">
                  KRW 400,000<br />
                  USD 400<br />
                  CAD 400<br />
                  (단, 브라질 출도착 KRW 350,000/USD350/CAD 350)
                </td>
                <td class="taL">
                  KRW 200,000<br />
                  USD 200<br />
                  CAD 200<br />
                </td>
              </tr>
              <tr>
                <td
                  class="taL first"
                  colspan="2"
                >
                  <ul class="point-list">
                    <li>적용 가능한 초과 수하물 요금의 2배액 징수</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
          <ul class="list_type3 mar_to20">
            <li>
              한국과 비행시간 1시간 30분 내 단거리 노선 : 후쿠오카, 구마모토, 웨이하이, 옌타이,
              다롄, 칭다오
            </li>
            <li>
              아시아 내 여정은 한국과 비행시간 1시간 30분 내의 단거리 노선 및
              일본/중국/대만/홍콩/마카오/몽골 노선을 제외한 노선을 뜻합니다.
            </li>
          </ul>
          <h4>국내선 초과 수하물 안내</h4>
          <ul class="list_type2">
            <li>
              무료로 부치실 수 있는 수하물 허용량을 초과할 경우 초과 수하물 요금이 부과됩니다.
            </li>
          </ul>
          <h4>국내선 이용요금</h4>
          <ul class="list_type2">
            <li>초과수하물 kg당 2천원 (예. 10kg일 경우 20,000원)</li>
          </ul>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <h4 class="hidden">공동운항 수하물</h4>
          <div class="visual_banner baggage_public small_type">
            <div class="banner_cont">
              공동운항(codeshare)편이란 아시아나항공이 다른 항공사의 좌석을 일정 부분<br />
              임차하고, 아시아나항공의 편명을 부여하여 고객들에게 판매하는 항공편을 말합니다.<br />
              공동운항 예매는 아시아나항공 편명으로 이루어지며, 항공기 이용 및 서비스는 실제 운항
              항공사로 이루어집니다.
            </div>
          </div>
          <h4>공동운항 수하물 규정</h4>
          <ul class="list_type2">
            <li>
              공동운항에 참여하는 항공사간의 계약 또는 IATA Resolutions에 따라 수하물 규정이
              결정되기 때문에 운항 항공사의 수하물 규정이 반드시 적용되지는 않습니다.
            </li>
            <li>
              공동운항편을 예약하는 경우, 운항 항공사와 판매 항공사 중 어떤 항공사의 수하물 규정이
              적용되는지 사전에 확인하시기 바랍니다.
            </li>
          </ul>
          <h4>수하물 규정 적용 항공사</h4>
          <ul class="list_type2">
            <li>
              공동운항편 수하물은 공동운항 협정에 따라 운항 항공사 또는 판매 항공사의 규정이
              적용되므로 사전에 확인하시기 바랍니다.
            </li>
            <li>
              수하물에 대한 최종안내는 항공권 구매 후 전자항공권 여정안내서 (e-Ticket) 를 통해
              확인이 가능합니다.
            </li>
          </ul>
          <div class="line_row_wrap bor_gray mar_to20">
            <dl class="line_row">
              <dt><span class="tit">판매 항공사 규정 적용</span></dt>
              <dd>
                <p>
                  대한항공<sup style="font-size: 12px">1)</sup>, 에어서울, 에어캐나다, 코파항공,
                  에티하드항공, 전일본공수(ANA), 에어뉴질랜드, 싱가포르항공, 카타르항공,
                  유나이티드항공, 터키항공
                </p>
                <div class="btn_wrap_leriType2">
                  <button
                    data-cms-url="CM201802220000728299"
                    data-cms-target="_blank"
                    title="새 창 열림"
                    class="btn_popup"
                    type="button"
                    @click.prevent="go('CM201802220000728299')"
                  >
                    아시아나항공 규정
                  </button>
                  <button
                    data-cms-url="CM201802220000728499"
                    data-cms-target="_blank"
                    title="새 창 열림"
                    class="btn_popup"
                    style="margin-left: 10px"
                    type="button"
                    @click.prevent="go('CM201802220000728499')"
                  >
                    그 외 항공사
                  </button>
                </div>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">운항 항공사 규정 적용</span></dt>
              <dd>
                <p>
                  에어인디아, 에바항공, 에어부산, 에어차이나, 중국남방항공, 에티오피아항공,
                  에어아스타나, 폴란드항공, 이집트에어, <br />에어마카오, 사우스아프리카항공,
                  산동항공, 심천항공, 오스트리아항공, 타이항공, 홍콩항공, 크로아티아항공, 길상항공,
                  우즈베키스탄항공
                </p>
                <div class="btn_wrap_leriType2">
                  <button
                    data-cms-url="CM201802220000728499"
                    data-cms-target="_blank"
                    title="새 창 열림"
                    class="btn_popup"
                    type="button"
                    @click.prevent="go('CM201802220000728499')"
                  >
                    운항 항공사
                  </button>
                </div>
              </dd>
            </dl>
          </div>
          <ul class="list_type8 mar_to20">
            <li>
              <b
                >대한항공<sup style="font-size: 12px">1)</sup> : 위탁 수하물 규정 외 기내 휴대 반입
                수하물 및 특수 수하물 규정은 운항 항공사로 확인 부탁드립니다.</b
              >
            </li>
            <li>추가 문의사항은 예약센터로 확인 하시기 바랍니다.</li>
          </ul>
        </div>
        <div
          v-if="activeTab === 3"
          class="tab_cate on"
        >
          <h4 class="hidden">특수 수하물</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 0 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-1'] === 0"
                    :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 0"
                    >고가품</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 1 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-1'] === 1"
                    :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 1"
                    >악기류</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-1'] === 2 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-1'] === 2"
                    :title="selected['tab-1'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-1'] = 2"
                    >스포츠 장비</a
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
                <h4 class="hidden">고가품</h4>
                <div class="visual_banner baggage_special small_type">
                  <div class="banner_cont">
                    특수 수하물은 모양과 크기가 일반 수하물과 달라 운송 도중 내용물이 휘거나 <br />
                    파손될 가능성이 높으니 전용케이스 포장이 있어야 접수가 가능합니다. <br />
                    하드케이스(전용포장용기)에 포장되지 않은 스포츠 장비는 <br />
                    파손 시 보상에서 제외 되오니 주의하여 주시기 바랍니다.
                  </div>
                </div>
                <h4>고가품 신고 제도 안내</h4>
                <ul class="list_type2">
                  <li>
                    위탁수하물로 부치신 물품이 분실, 파손된 경우 운송약관 또는 몬트리올 협약이
                    정하는 범위 외의 일체의 책임을 부담하지 않습니다.
                  </li>
                  <li>
                    고객님께서 특별한 물품을 부치시는 경우 소정의 추가 요금을 지불하시면 손해 배상
                    시 신고하신 금액까지 보장받으실 수 있습니다.
                  </li>
                </ul>
                <h4>제도(종가 요금 제도)의 대상</h4>
                <ul class="list_type2">
                  <li>
                    물품의 신고금액은 증명할 만한 근거가 있어야 하며, 최대 신고액은 미화 2,500달러로
                    한정됩니다.
                  </li>
                </ul>
                <h4>고가품 신고 시 부과되는 요금</h4>
                <ul class="list_type2">
                  <li>신고금액 미화 100달러당 0.5달러로 계산됩니다.</li>
                  <li>기타 자세한 사항은 수하물 접수 시 직원에게 문의하여 주시기 바랍니다.</li>
                </ul>
              </div>
              <div
                v-show="selected['tab-1'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 1 }"
              >
                <h4 class="hidden">악기류</h4>
                <div class="visual_banner baggage_special small_type">
                  <div class="banner_cont">
                    특수 수하물은 모양과 크기가 일반 수하물과 달라 운송 도중 내용물이 휘거나 <br />
                    파손될 가능성이 높으니 전용케이스 포장이 있어야 접수가 가능합니다. <br />
                    하드케이스(전용포장용기)에 포장되지 않은 스포츠 장비는 <br />
                    파손 시 보상에서 제외 되오니 주의하여 주시기 바랍니다.
                  </div>
                </div>
                <h4>기내 반입이 가능한 악기</h4>
                <ul class="list_type2">
                  <li>
                    바이올린과 같이 세변의 합 (가로 + 세로 + 높이)이 115cm 이하 악기는 기내 반입이
                    가능합니다.
                  </li>
                  <li>
                    첼로 , 기타 등 세변의 합이 115cm를 초과하는 악기는 별도의 좌석 구매가 필요하며,
                    최대 높이 155cm 까지 휴대가 가능합니다. (사전에
                    <button
                      title="new window"
                      style="vertical-align: baseline; color: blue; text-decoration: underline"
                      type="button"
                      @click.prevent="
                        go(
                          '/C/KR/KO/contents/domestic-overseas-branches?/cms/contents/menu/CM201802220000728520',
                        )
                      "
                    >
                      예약센터</button
                    >를 통한 예약 필요)
                  </li>
                </ul>
                <h4>위탁 수하물로 보내는 악기</h4>
                <ul class="list_type2">
                  <li>
                    악기류는 파손 가능성이 크기 때문에 기내 휴대 또는 별도 좌석 구매 후 운송을
                    권장합니다.
                  </li>
                  <li>
                    파손 위험을 최소화 할 수 있는 완충제가 내장된 악기 운송용 하드케이스에 포장해야
                    하며, 공항 탑승 수속 카운터에서 '악기류 면책 서약서'를 작성해야 합니다.
                  </li>
                  <li>
                    총 수하물 개수 (악기류 +기타 위탁수하물), 크기, 무게가 무료 수하물 허용량을
                    초과하는 경우에는 초과 수하물 요금이 부과됩니다.
                  </li>
                  <li>
                    세 변 합 203 cm를 초과할 경우 별도 좌석을 구매하여 기내로 반입하거나 화물 업체를
                    통해 운송해야 합니다.
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-1'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 2 }"
              >
                <h4 class="hidden">스포츠 장비</h4>
                <div class="visual_banner baggage_special small_type">
                  <div class="banner_cont">
                    특수 수하물은 모양과 크기가 일반 수하물과 달라 운송 도중 내용물이 휘거나 <br />
                    파손될 가능성이 높으니 전용케이스 포장이 있어야 접수가 가능합니다. <br />
                    하드케이스(전용포장용기)에 포장되지 않은 스포츠 장비는 <br />
                    파손 시 보상에서 제외 되오니 주의하여 주시기 바랍니다.
                  </div>
                </div>
                <h4>이용 방법</h4>
                <ul class="list_type8">
                  <li>
                    스포츠 용품은 그 모양과 크기가 일반 수하물과 달라 운송 도중 내용물이 파손될
                    가능성이 많으므로 포장에 각별히 주의해주시기 바랍니다.
                  </li>
                  <li>
                    하드케이스 (전용 포장 용기)에 포장되지 않은 스포츠 장비는 파손 시 보상에서
                    제외되오니 유의하여 주시기 바랍니다.
                  </li>
                  <li>
                    아시아나항공은 스포츠를 사랑하시는 분들의 스포츠 장비를 저렴하게 운송해드리기
                    위하여 아래와 같은 수하물 요금 규정을 마련하고 있습니다.
                  </li>
                  <li>
                    아래에 명시되지 않은 스포츠 장비는 일반 수하물과 동일한 무료수하물 허용량이
                    적용되며, 초과할 경우 정상 초과 수하물 요금을 부과합니다.
                  </li>
                  <li>
                    2020년 11월1일부 국내선에 한하여, 대형 수하물 처리 수수료 1만원이 부과되며
                    스포츠 장비 추가 혜택은 중단됩니다.
                  </li>
                </ul>
                <div class="mar_to20">
                  <div class="icon_row type01">
                    <ul>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_01"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>골프장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  (골프백 1개 + 일반가방 1개) 무게의 합이 32kg 이하 : 1개의
                                  위탁수하물로 간주합니다.
                                </li>
                                <li>
                                  (골프백 1개 + 일반가방 1개) 무게의 합이 32kg 초과 45kg 이하 :
                                  2개의 위탁수하물로 간주합니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_02"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>스노우 / 수상 스키, 스노우보드 장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  (스키/스노우보드 가방 1개 + 일반가방 1개) 무게의 합이 32kg 이하 :
                                  1개의 위탁수하물로 간주합니다.
                                </li>
                                <li>
                                  (스키/스노우보드 가방 1개 + 일반가방 1개) 무게의 합이 32kg 초과
                                  45kg 이하 : 2개의 위탁수하물로 간주합니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_03"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>서핑보드, 윈드서핑, 웨이크보드 장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  서프보드 장비는 전용 가방에 안전하게 포장해 주시기 바랍니다.
                                </li>
                                <li>
                                  서프보드 장비 가방이 무료수하물 허용량을 초과할 경우 개수 초과
                                  또는 무게 초과 요금이 부과됩니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_04"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>스쿠버다이빙 장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  스쿠버다이빙 장비는 전용 가방에 안전하게 포장해 주시기 바랍니다.
                                </li>
                                <li>
                                  스쿠버다이빙 장비 가방이 무료수하물 허용량을 초과할 경우 개수 초과
                                  또는 무게 초과 요금이 부과됩니다.
                                </li>
                                <li>
                                  "빈 스쿠버 탱크 1개 + 스쿠버다이빙 가방 1개"는 1개의 위탁수하물로
                                  간주합니다.
                                </li>
                                <li>
                                  밸브는 탱크에서 완전히 분리, 탱크는 육안으로 내부검사가 가능하도록
                                  개방된 상태여야 하며, 완전히 비어 있어야 합니다.
                                </li>
                                <li>
                                  수중랜턴 (수중다이빙용 라이트)은 위탁수하물로 운송이 불가하므로
                                  기내에 가지고 탑승하셔야 합니다. 이때 배터리는 반드시 분리된
                                  상태이어야 하며, 분리된 배터리의 운송가능 여부는 당사 운송기준에
                                  따릅니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                          <div class="btn_area">
                            <button
                              id="btn_rtbRule"
                              class="btn_popup"
                              type="button"
                              @click.prevent="popup = 'rtbRule'"
                            >
                              운송기준
                            </button>
                          </div>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_05"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>자전거</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  자전거는 핸들을 고정하고 페달을 제거한 후 충격 방지용 완충제가
                                  내장된 전용 하드케이스에 포장하여야 합니다.
                                </li>
                                <li>
                                  엔진이 장착된 동력 자전거나 오토바이, 제트스키 등의 경우 수하물로
                                  운송이 불가능합니다.
                                </li>
                                <li>
                                  자전거가 무료수하물 허용량을 초과할 경우 개수 초과 또는 무게 초과
                                  요금이 부과됩니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_06"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>낚시장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  (낚시 가방 1개 + Tackle Box 1개) 는 1개의 위탁수하물로 간주합니다.
                                </li>
                                <li>
                                  낚시용품이 각각 포장된 경우는 (낚시 가방 1개 + Tackle Box 1개)를
                                  제외하고는 그 각각을 위탁수하물 개수로 간주합니다.
                                </li>
                                <li>
                                  낚시 장비가 무료수하물 허용량을 초과 할 경우 개수 초과 또는 무게
                                  초과 요금이 부과됩니다.
                                </li>
                              </ul>
                            </dd>
                          </dl>
                        </div>
                      </li>
                      <li>
                        <div class="ico_wrap">
                          <span class="icoset_m tourprepare ico_bagg_15"></span>
                        </div>
                        <div class="txt_wrap">
                          <dl>
                            <dt>하키/라크로스 장비</dt>
                            <dd>
                              <ul class="list_type2">
                                <li>
                                  (장비 가방 1개 + 스틱 1개) 는 1개의 위탁 수하물로 간주합니다.
                                </li>
                                <li>스틱 1개만 위탁하실 경우에도 위탁 수하물 1개로 간주합니다.</li>
                                <li>
                                  단, 스틱에 부속되는 장비 가방 1개의 무게는 23kg을 초과할 수
                                  없으며, 초과할 경우 2개로 간주되어 초과 수하물 요금이 부과됩니다.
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
                    <li>삼면의 합이 292cm 초과인 경우 운송이 불가합니다.</li>
                    <li>
                      골프 및 스키, 스노우보드 장비와 부속되는 일반 가방 1개의 각각 무게가 23kg 를
                      초과할 경우, 스포츠 혜택이 적용되지 않으며 초과 요금이 부과됩니다.<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;예시 : 골프장비 7kg + 일반 가방 25kg = 32kg 이하 →
                      일반 가방 개별 무게 23kg 초과로 요금 부과<br />
                      &nbsp;&nbsp;&nbsp;&nbsp;스키장비 10kg + 일반 가방 22kg = 32kg 이하 → 일반 가방
                      개별 무게&nbsp;23kg 이내로 스포츠 혜택 적용
                    </li>
                    <li>
                      골프 및 스키, 스노우보드 장비에 대하여, 아시아나클럽 우수회원에게 주어지는
                      무게 혜택은 적용되지 않습니다. (중복 적용 불가)
                    </li>
                    <li>
                      골프백에 골프채가 아닌 다른 내용물이 지입되어 있는 경우에는 골프장비 혜택이
                      적용되지 않습니다.
                    </li>
                    <li>전용 하드케이스에 넣지 않은 골프채는 파손 시 보상하지 않습니다.</li>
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
          <h4 class="hidden">환승 수하물</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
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
                    >국제선
                    <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 국내선
                    환승</a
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
                    >국내선
                    <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 국제선
                    환승</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-2'] === 2 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-2'] === 2"
                    :title="selected['tab-2'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-2'] = 2"
                    >타 항공사 환승</a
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
                <h4 class="hidden">
                  국제선 <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 국내선
                  환승
                </h4>
                <div class="visual_banner baggage_transfer small_type">
                  <div class="banner_cont">
                    아시아나항공의 환승을 이용하시는 고객님의 체크인과 수하물 검색 등 원활한 환승에
                    필요한 정보를 안내해 드립니다.
                  </div>
                </div>
                <h4>
                  국제선 <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 국내선
                  환승
                </h4>
                <ul class="list_type2">
                  <li>
                    인천공항(국제선)도착
                    <span class="icon_arrow2"> <span class="hidden">에서 </span> </span>
                    인천공항(국내선)으로 환승
                  </li>
                  <li>
                    인천공항(국제선)도착
                    <span class="icon_arrow2"> <span class="hidden">에서 </span> </span>
                    김포공항(국내선)으로 환승
                  </li>
                  <li>
                    김포공항(국제선)도착
                    <span class="icon_arrow2"> <span class="hidden">에서 </span> </span>
                    김포공항(국내선)으로 환승
                  </li>
                </ul>
                <h4>이용방법</h4>
                <div class="icon_wrap type01 col4 mar_to20">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="icoset_m tourprepare ico_bagg_07"></span>
                      <p class="txt">공항도착</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="icoset_m tourprepare ico_bagg_08"></span>
                      <p class="txt">수하물 수취</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="icoset_m tourprepare ico_bagg_09"></span>
                      <p class="txt">세관 검사</p>
                    </li>
                    <li>
                      <span class="label">04</span>
                      <span class="icoset_m tourprepare ico_bagg_10"></span>
                      <p class="txt">국내선 수속 카운터 수속</p>
                    </li>
                  </ol>
                </div>
                <div class="gray_box">
                  <h5>유의사항</h5>
                  <ul class="list_type2">
                    <li>
                      대한민국 세관의 규정상 국제선으로 입국하시는 고객은 반드시 수하물(짐)을
                      대한민국 첫 도착지에서 찾으신 후 세관 검사를 받도록 되어 있습니다.
                    </li>
                    <li>
                      세관 신고를 마치시고 도착장(입국장)으로 나오신 후 국내선 수속 카운터로 직접
                      가지고 가서 수속하셔야 합니다.
                    </li>
                    <li class="col_brown">
                      단, 인천공항 국제선 도착 후 부산으로 환승하시는 환승 내항기 고객은 최종
                      목적지인 부산에서 수하물(짐)을 찾으신 후 세관 검사를 받으십시오.
                    </li>
                  </ul>
                </div>
              </div>
              <div
                v-show="selected['tab-2'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-2'] === 1 }"
              >
                <h4 class="hidden">
                  국내선 <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 국제선
                  환승
                </h4>
                <div class="visual_banner baggage_transfer small_type">
                  <div class="banner_cont">
                    아시아나항공의 환승을 이용하시는 고객님의 체크인과 수하물 검색 등 원활한 환승에
                    필요한 정보를 안내해 드립니다.
                  </div>
                </div>
                <h4>
                  인천공항 (국내선) 도착
                  <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 인천공항
                  (국제선)으로 환승하는 경우
                </h4>
                <div class="title_wrap_type3">
                  <h5>모든 여정이 아시아나항공인 경우</h5>
                </div>
                <ul class="list_type2">
                  <li>
                    인천 공항에서 수하물을 찾으실 필요 없이 국제선 수하물 수속을 같이 해 드리고
                    있습니다.
                  </li>
                  <li>
                    단, 국내선 항공권과 국제선 항공권을 따로 구입하신 경우 반드시 수속 직원에게
                    말씀해 주시기 바랍니다.
                  </li>
                </ul>
                <div class="title_wrap_type3">
                  <h5>국제선을 타 항공사로 환승하는 경우</h5>
                </div>
                <ul class="list_type2">
                  <li>
                    갈아타시는 항공사의 방침에 따라 도착 시 수하물을 찾으신 후 해당 항공사
                    카운터에서 다시 부치시거나 수하물을 찾으실 필요 없이 자동 연결되는 경우도
                    있습니다. 국내선 출발 시 직원의 안내를 받으시기 바랍니다.<br />
                    (대상 항공사의 사정에 따라 예정 없이 변경될 수 있습니다.)
                  </li>
                </ul>
                <h4>
                  김포공항 (국내선) 도착
                  <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 인천공항
                  (국제선)으로 환승하는 경우
                </h4>
                <ul class="list_type2">
                  <li>
                    수하물 자동 연결이 불가하며, 김포공항 도착 시 수하물을 반드시 찾으신 후
                    인천공항으로 이동하여 다시 수속하셔야 합니다.
                  </li>
                </ul>
                <h4>
                  김포공항 (국내선) 도착
                  <span class="icon_arrow"> <span class="hidden">에서 </span> </span> 김포공항
                  (국제선)으로 환승하는 경우
                </h4>
                <ul class="list_type2">
                  <li>
                    당일 국내 공항을 출발하시어 당일 김포공항 국제선 마지막 편까지의 예약이 확약된
                    여정의 국내-국제선 모두 아시아나항공 편을 이용하는 고객이 이용하실 수 있습니다.
                  </li>
                  <li>
                    김포공항 국내선 도착 후 수하물은 김포공항 국제선으로 자동 연결되므로 수하물을
                    따로 찾을 필요가 없습니다.
                  </li>
                  <li>
                    공항내 셔틀 버스를 이용하여 김포공항 국제선 터미널로 이동 후 국제선 출국장으로
                    입장하십시오.
                  </li>
                  <li>
                    수하물은 최종 목적지에서 수취 하실 수 있으며, 수하물 재검색이 필요한 경우 직원이
                    안내해 드립니다.
                  </li>
                </ul>
              </div>
              <div
                v-show="selected['tab-2'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-2'] === 2 }"
              >
                <h4 class="hidden">타 항공사 환승</h4>
                <div class="visual_banner baggage_transfer small_type">
                  <div class="banner_cont">
                    아시아나항공의 환승을 이용하시는 고객님의 체크인과 수하물 등 원활한 환승에
                    필요한 정보를 안내해 드립니다.
                  </div>
                </div>
                <h4>미주 공항에서 국내선으로 연결</h4>
                <ul class="list_type2">
                  <li>
                    미국 내 첫 도착지에서 수하물(짐)을 찾으신 후 세관 검사를 받게 됩니다. 세관
                    검사가 완료되면 Transit Desk로 수하물을 이동하셔서 X-Ray 재 검색 후 위탁하시면
                    됩니다.
                  </li>
                </ul>
                <h4>일본 등을 경유하며 미주로 가실 때의 무료수하물</h4>
                <ul class="list_type2">
                  <li>
                    미주 구간의 수하물 허용 규정이 고객님께 유리하므로 미주 구간의 규정을 적용해
                    드리고 있습니다.
                  </li>
                </ul>
                <h4>저가 항공을 이용하시는 경우</h4>
                <ul class="list_type2">
                  <li>저가 항공사의 사정상 대부분 수하물을 자신의 구간만 수속할 수 있습니다.</li>
                  <li>저가 항공사를 이용하시는 경우 반드시 수하물(짐)을 찾으셔야 합니다.</li>
                </ul>
                <ul class="list_type2 border mar_to50">
                  <li class="one_line">
                    각 공항별 환승절차는 ‘국제선 환승절차’ 안내에서 확인하십시오.
                    <a
                      data-cms-url="CM201802220000728333"
                      data-cms-target="_blank"
                      title="국제선 환승절차 안내 페이지 새창 열림"
                      class="btn_arrow"
                      href="#"
                      @click.prevent="go('CM201802220000728333')"
                      >바로가기</a
                    >
                  </li>
                </ul>
              </div>
            </div>
          </div>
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
          aria-label="닫기"
          @click.prevent="popup = ''"
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
    <div
      v-if="popup === 'rtbRule'"
      id="rtbRule"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="한국 출발 시 리튬 배터리 운송 규정 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1180px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>한국 출발 시 리튬 배터리 운송 규정 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <table class="table_list">
              <caption>
                <strong>한국 출발 시 리튬 배터리 운송 규정 안내</strong>
                <p>
                  배터리의 종류,배터리의 용량,허용량,리튬 메탈 배터리,리튬 이온 배터리,배터리의
                  종류로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 160px" />
                <col style="width: 180px" />
                <col style="width: 670px" />
              </colgroup>
              <thead>
                <tr>
                  <th scope="col">배터리의 종류</th>
                  <th scope="col">배터리의 용량</th>
                  <th scope="col">허용량</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    class="bg_gray"
                    rowspan="2"
                  >
                    리튬 메탈 배터리
                  </th>
                  <td class="taL">리튬의 양이 2g 미만</td>
                  <td>
                    <ul class="list_type2">
                      <li>
                        리튬 메탈 배터리가 장착된 전자장비 + 보조 배터리로 타당한 양
                        <ul>
                          <li>보조 배터리(여분의 배터리)는 기내 휴대(Carry-on)만 가능</li>
                          <li>
                            여행 중 해당 전자장비를 개인 목적으로 사용하는데 필요하다고 상식적으로
                            납득할 만한 양으로 일인당 최대 5개까지만 기내 반입이 허용됨
                          </li>
                          <li class="col_brown">
                            개인소지, 개인 사용 목적이 아닌 판매나 샘플 목적의 리튬 메탈 배터리는
                            기내 반입이 금지됨
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td class="unfirst taL">리튬의 양이 2g 이상</td>
                  <td class="taL">Carry-on / Check-in Baggage 모두 운송 금지</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    class="bg_gray"
                    rowspan="3"
                  >
                    리튬 이온 배터리
                  </th>
                  <td class="taL">100 Wh 미만</td>
                  <td>
                    <ul class="list_type2">
                      <li>
                        리튬 메탈 배터리가 장착된 전자장비 + 보조 배터리로 타당한 양
                        <ul>
                          <li>보조 배터리(여분의 배터리)는 기내 휴대(Carry-on)만 가능</li>
                          <li>
                            여행 중 해당 전자장비를 개인 목적으로 사용하는데 필요하다고 상식적으로
                            납득할 만한 양으로 일인당 최대 5개까지만 기내 반입이 허용됨
                          </li>
                          <li class="col_brown">
                            개인소지, 개인 사용 목적이 아닌 판매나 샘플 목적의 리튬 이온 배터리는
                            기내 반입이 금지됨
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td class="unfirst taL">
                    100 Wh 이상 ~ <br />
                    160 Wh 미만 <br />
                    (운송을 위해 항공사의 <br />
                    승인이 필요함)
                  </td>
                  <td>
                    <ul class="list_type2">
                      <li>
                        리튬 이온 배터리가 장착된 전자장비 1개 + 보조 배터리 최대 2개
                        <ul>
                          <li>보조 배터리(여분의 배터리)는 기내 휴대(Carry-on)만 가능</li>
                        </ul>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td class="unfirst taL">160 Wh 이상</td>
                  <td class="taL">Carry-on / Check-in Baggage 모두 운송 금지</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    class="bg_gray"
                  >
                    배터리의 종류
                  </th>
                  <td class="taL">배터리의 용량</td>
                  <td class="taL">허용량</td>
                </tr>
              </tbody>
            </table>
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
  </AppOriginalGuide>
</template>
