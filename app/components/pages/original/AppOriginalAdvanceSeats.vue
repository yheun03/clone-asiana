<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'seat-step-0': 0,
  'seat-step-1': 0,
  'seat-step-2': 0,
  'tab-0': 0,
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
    <h3>사전 좌석 배정</h3>
    <div class="visual_banner advance">
      <div class="banner_cont">
        <p class="title">편안한 여행의 시작은 좌석 배정부터!</p>
        여행 전, 원하는 좌석을 미리 선택하고<br />
        여유롭고 편안한 여행을 경험하세요.
      </div>
    </div>
    <h4>사전 좌석 배정 신청 안내</h4>
    <div class="title_wrap_type3 mar_to0">
      <h5>사전 좌석 배정 신청 가능 시간</h5>
    </div>
    <table class="table_list">
      <caption>
        <strong>사전 좌석 배정 신청 가능 시간</strong>
        <p>국내선,국제선로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 400px" />
        <col />
      </colgroup>
      <tbody>
        <tr>
          <th
            scope="row"
            class="bg_gray NamoSE_border_show"
          >
            국내선
          </th>
          <td class="taL">출발 30일 전 ~ 24시간 전</td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray NamoSE_border_show"
          >
            국제선
          </th>
          <td class="taL">출발 360일 전 ~ 48시간 전</td>
        </tr>
      </tbody>
    </table>
    <div class="title_wrap_type3">
      <h5>사전 배정 좌석 유효 시간</h5>
    </div>
    <ul class="list_type2">
      <li>
        항공기 출발 시각 기준으로 아래 시간까지 탑승 수속이 완료되지 않을 경우, 신청하신 좌석이
        변경될 수 있습니다.
      </li>
    </ul>
    <table class="table_list">
      <caption>
        <strong>사전 배정 좌석 유효 시간 </strong>
        <p>국내선,국제선로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 400px" />
        <col />
      </colgroup>
      <tbody>
        <tr>
          <th
            scope="row"
            class="bg_gray NamoSE_border_show"
          >
            국내선
          </th>
          <td class="taL">출발 30분 전</td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray NamoSE_border_show"
          >
            국제선
          </th>
          <td class="taL">
            <ul class="list_type2">
              <li>국제선 (한국 출발 기준) : 출발 70분 전</li>
              <li>
                국제선 (해외 출발 기준) : 공항별로 상이함
                <a
                  data-cms-url="CM201802220000728292"
                  data-cms-target="_blank"
                  title="공항별 체크인 마감 시간"
                  class="btn_arrow"
                  href="#"
                  @click.prevent="go('CM201802220000728292')"
                  >공항별 체크인 마감 시간</a
                >
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <p style="margin-top: 10px">
      ※ 공항사정, 항공기 교체 등의 사유로 사전 예고없이 신청하신 좌석은 변경될 수 있습니다.
    </p>
    <div class="title_wrap_type3 mar_b20">
      <h5>사전 좌석 배정 신청 방법</h5>
    </div>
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
              >예매 단계</a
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
              >예약 완료 이후</a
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
              >온라인 체크인 단계</a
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
          <h4 class="hidden">예매 단계</h4>
          <p class="mar_b10 fsz_20">
            <b>홈페이지에서 항공권을 구매하면서 원하는 좌석을 미리 선택해보세요.</b>
          </p>
          <ul class="list_type2 mar_b20">
            <li>
              예매 단계에서 탑승자 정보를 입력하신 후 <b>유료좌석 구매/좌석 배정 버튼</b> 클릭하여
              좌석을 선택하세요.
            </li>
          </ul>
          <div>
            <div
              class="step_slide_wrap_new mar_to50 stepSlider_new1"
              data-stepnumber="1"
            >
              <ol class="step_slide_menu_new">
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-0'] === 0 }"
                    :aria-selected="selected['seat-step-0'] === 0"
                    :title="selected['seat-step-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-0'] = 0"
                    ><span>01</span></a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-0'] === 1 }"
                    :aria-selected="selected['seat-step-0'] === 1"
                    :title="selected['seat-step-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-0'] = 1"
                    ><span>02</span></a
                  >
                </li>
              </ol>
              <a
                class="btn_arr before"
                href="#"
                @click.prevent="selected['seat-step-0'] = (selected['seat-step-0']! + 1) % 2"
                ><span class="hidden">이전으로</span></a
              >
              <div class="step_slide_content_new">
                <div class="left">
                  <div class="left_inner">
                    <div
                      v-show="selected['seat-step-0'] === 0"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260324/8272ca57-9763-46bb-9f12-59ec0a41cca6.jpeg',
                          )
                        "
                      />
                    </div>
                    <div
                      v-show="selected['seat-step-0'] === 1"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260324/7b45176b-11f3-4826-8066-fa3f2c353d71.jpeg',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <a
                class="btn_arr next"
                href="#"
                @click.prevent="selected['seat-step-0'] = (selected['seat-step-0']! + 1) % 2"
                ><span class="hidden">다음으로</span></a
              >
            </div>
          </div>
          <div class="btn_wrap_ceType1 mar_to40">
            <button
              class="btn_L red"
              title="새 창 열림"
              type="button"
              @click.prevent="go('/I/KR/KO/RevenueRegistTravel.do')"
            >
              예약하기
            </button>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <h4 class="hidden">예약 완료 이후</h4>
          <p class="mar_b10 fsz_20">
            <b
              >항공권 구매 시 좌석 배정을 놓치셨다면, 예약 조회 메뉴에서 원하시는 좌석을
              선택해보세요.</b
            >
          </p>
          <ul class="list_type2 mar_b20">
            <li>
              예약 조회 페이지에서 <b>예약상세</b> 버튼을 클릭하여 좌석 배정 및 좌석 변경을
              진행해보세요.
            </li>
          </ul>
          <div>
            <div
              class="step_slide_wrap_new mar_to50 stepSlider_new2"
              data-stepnumber="1"
            >
              <ol class="step_slide_menu_new">
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-1'] === 0 }"
                    :aria-selected="selected['seat-step-1'] === 0"
                    :title="selected['seat-step-1'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-1'] = 0"
                    ><span>01</span></a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-1'] === 1 }"
                    :aria-selected="selected['seat-step-1'] === 1"
                    :title="selected['seat-step-1'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-1'] = 1"
                    ><span>02</span></a
                  >
                </li>
              </ol>
              <a
                class="btn_arr before"
                href="#"
                @click.prevent="selected['seat-step-1'] = (selected['seat-step-1']! + 1) % 2"
                ><span class="hidden">이전으로</span></a
              >
              <div class="step_slide_content_new">
                <div class="left">
                  <div class="left_inner">
                    <div
                      v-show="selected['seat-step-1'] === 0"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260330/8759243e-be5c-4ff7-9693-20ed1df29f4a.jpeg',
                          )
                        "
                      />
                    </div>
                    <div
                      v-show="selected['seat-step-1'] === 1"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250408/f6702d10-1a10-4807-9444-32471788026a.jpeg',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <a
                class="btn_arr next"
                href="#"
                @click.prevent="selected['seat-step-1'] = (selected['seat-step-1']! + 1) % 2"
                ><span class="hidden">다음으로</span></a
              >
            </div>
          </div>
          <div class="btn_wrap_ceType1 mar_to40">
            <button
              class="btn_L red"
              title="새 창 열림"
              type="button"
              @click.prevent="go('/I/KR/KO/RetrieveReservationList.do')"
            >
              예약 조회 및 사전 좌석 배정하기
            </button>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 2"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 2 }"
        >
          <h4 class="hidden">온라인 체크인 단계</h4>
          <p class="mar_b10 fsz_20">
            <b>사전 좌석 배정과 온라인 체크인을 완료하고, 여행 당일 여유를 즐겨보세요. </b>
          </p>
          <ul class="list_type2 mar_b20">
            <li>체크인 진행 시 좌석을 선택할 수 있고, 선택한 좌석을 변경할 수 있습니다.</li>
          </ul>
          <div>
            <div
              class="step_slide_wrap_new mar_to50 stepSlider_new3"
              data-stepnumber="2"
            >
              <ol class="step_slide_menu_new">
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-2'] === 0 }"
                    :aria-selected="selected['seat-step-2'] === 0"
                    :title="selected['seat-step-2'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-2'] = 0"
                    ><span>01</span></a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-2'] === 1 }"
                    :aria-selected="selected['seat-step-2'] === 1"
                    :title="selected['seat-step-2'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-2'] = 1"
                    ><span>02</span></a
                  >
                </li>
                <li>
                  <a
                    href="#"
                    :class="{ on: selected['seat-step-2'] === 2 }"
                    :aria-selected="selected['seat-step-2'] === 2"
                    :title="selected['seat-step-2'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['seat-step-2'] = 2"
                    ><span>03</span></a
                  >
                </li>
              </ol>
              <a
                class="btn_arr before"
                href="#"
                @click.prevent="selected['seat-step-2'] = (selected['seat-step-2']! + 2) % 3"
                ><span class="hidden">이전으로</span></a
              >
              <div class="step_slide_content_new">
                <div class="left">
                  <div class="left_inner">
                    <div
                      v-show="selected['seat-step-2'] === 0"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260330/5fa0d9ff-c9a0-44a5-a079-81aabc82f775.jpeg',
                          )
                        "
                      />
                    </div>
                    <div
                      v-show="selected['seat-step-2'] === 1"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260330/694e9160-69c4-4344-b413-972d64a8e972.jpeg',
                          )
                        "
                      />
                    </div>
                    <div
                      v-show="selected['seat-step-2'] === 2"
                      class="step_slide_cont"
                    >
                      <img
                        class="img_100"
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20260330/4250a449-9036-4085-918d-ca3de77466db.jpeg',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <a
                class="btn_arr next"
                href="#"
                @click.prevent="selected['seat-step-2'] = (selected['seat-step-2']! + 1) % 3"
                ><span class="hidden">다음으로</span></a
              >
            </div>
          </div>
          <div class="btn_wrap_ceType1 mar_to40">
            <button
              class="btn_L red"
              title="새 창 열림"
              type="button"
              @click.prevent="go('/I/KR/KO/CheckIn.do')"
            >
              사전 좌석 배정 및 온라인 체크인
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>홈페이지에서 안내 중인 좌석배치도와 실제 운항편의 좌석배치도는 상이할 수 있습니다.</li>
        <li>회원등급 및 구매한 항공권 종류에 따라 좌석 선택이 제한될 수 있습니다.</li>
        <li>
          일부 좌석은 사전 좌석 배정이 불가합니다.
          <button
            class="btn_arrow"
            type="button"
            @click.prevent="popup = 'advanceSeating'"
          >
            자세히보기
          </button>
        </li>
      </ul>
    </div>

    <div
      v-if="popup === 'advanceSeating'"
      id="advanceSeating"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="사전 좌석 배정 제한 유형"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 600px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>사전 좌석 배정 제한 유형</h4>
          <div>
            <ul class="list_type2">
              <li>공동 운항편 (BX 공동운항편 포함) 이용 승객</li>
              <li>단체 그룹 (예약 클래스 G) 승객</li>
              <li>전세편 이용 승객</li>
              <li>국제선 : 만 2세 미만의 유아를 동반한 승객, 애완동물 신청 승객</li>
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
  </AppOriginalGuide>
</template>
