<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'carousel-0': 0,
  'carousel-1': 0,
  'carousel-2': 0,
  'carousel-3': 0,
  'carousel-4': 0,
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
    <h3>인천공항 환승 프로그램</h3>
    <div class="visual_banner icn_airport">
      <div class="banner_cont">
        아시아나항공과 함께라면<br />
        다양하고 알찬 인천공항 환승 프로그램을 이용하실 수 있습니다.
      </div>
    </div>
    <div class="tab_area pc_type01">
      <div class="tab_indicator">
        <ul class="col05 slick_refresh">
          <li
            data-tabid="tab_01"
            class=""
            :class="{ on: selected['tab-0'] === 0 }"
          >
            <a
              class="slick_refresh_htn"
              href="#"
              :aria-selected="selected['tab-0'] === 0"
              :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 0"
            >
              환승 라운지
            </a>
          </li>
          <li
            data-tabid="tab_02"
            class=""
            :class="{ on: selected['tab-0'] === 1 }"
          >
            <a
              class="slick_refresh_htn"
              href="#"
              :aria-selected="selected['tab-0'] === 1"
              :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 1"
            >
              환승 투어
            </a>
          </li>
          <li
            data-tabid="tab_03"
            class=""
            :class="{ on: selected['tab-0'] === 2 }"
          >
            <a
              class="slick_refresh_htn"
              href="#"
              :aria-selected="selected['tab-0'] === 2"
              :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 2"
            >
              K-Stopover
            </a>
          </li>
          <li
            data-tabid="tab_04"
            class=""
            :class="{ on: selected['tab-0'] === 3 }"
          >
            <a
              class="slick_refresh_htn"
              href="#"
              :aria-selected="selected['tab-0'] === 3"
              :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 3"
            >
              교통 요금 할인
            </a>
          </li>
          <li
            data-tabid="tab_05"
            class=""
            :class="{ on: selected['tab-0'] === 4 }"
          >
            <a
              class="slick_refresh_htn"
              href="#"
              :aria-selected="selected['tab-0'] === 4"
              :title="selected['tab-0'] === 4 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 4"
            >
              환승 편의 시설
            </a>
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div
          v-show="selected['tab-0'] === 0"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 0 }"
        >
          <h4 class="hidden">환승 라운지</h4>
          <h4 class="mar_to0 mar_b20">환승 라운지</h4>
          <p class="">
            아시아나항공으로 인천공항에서 24시간 내 환승하시는 고객은 인천공항 환승 라운지를 40%
            할인된 가격으로 이용하실 수 있습니다.
          </p>
          <div class="mar_to20">
            <button
              title="새 창 열림"
              class="btn_popup"
              type="button"
              @click.prevent="go('/C/KR/KO/travel/mbp/main?keyId=MBP_0000000000000053')"
            >
              자세히 보기
            </button>
          </div>
          <div class="mz_common_slick_frame img_all mar_to30">
            <ul class="mz_slick1 mz_slick_common slick-initialized slick-slider slick-dotted">
              <div class="slick-list draggable">
                <div class="slick-track">
                  <li
                    v-show="selected['carousel-0'] === 0"
                    id="slick-slide00"
                    class="slick-slide"
                    data-slick-index="0"
                    role="tabpanel"
                    aria-describedby="slick-slide-control00"
                    :class="{
                      'slick-current': selected['carousel-0'] === 0,
                      'slick-active': selected['carousel-0'] === 0,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 0"
                    :tabindex="selected['carousel-0'] === 0 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge1.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-0'] === 1"
                    id="slick-slide01"
                    class="slick-slide"
                    data-slick-index="1"
                    role="tabpanel"
                    aria-describedby="slick-slide-control01"
                    :class="{
                      'slick-current': selected['carousel-0'] === 1,
                      'slick-active': selected['carousel-0'] === 1,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 1"
                    :tabindex="selected['carousel-0'] === 1 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge2.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-0'] === 2"
                    id="slick-slide02"
                    class="slick-slide"
                    data-slick-index="2"
                    role="tabpanel"
                    aria-describedby="slick-slide-control02"
                    :class="{
                      'slick-current': selected['carousel-0'] === 2,
                      'slick-active': selected['carousel-0'] === 2,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 2"
                    :tabindex="selected['carousel-0'] === 2 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge3.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-0'] === 3"
                    id="slick-slide03"
                    class="slick-slide"
                    data-slick-index="3"
                    role="tabpanel"
                    aria-describedby="slick-slide-control03"
                    :class="{
                      'slick-current': selected['carousel-0'] === 3,
                      'slick-active': selected['carousel-0'] === 3,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 3"
                    :tabindex="selected['carousel-0'] === 3 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge4.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-0'] === 4"
                    id="slick-slide04"
                    class="slick-slide"
                    data-slick-index="4"
                    role="tabpanel"
                    aria-describedby="slick-slide-control04"
                    :class="{
                      'slick-current': selected['carousel-0'] === 4,
                      'slick-active': selected['carousel-0'] === 4,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 4"
                    :tabindex="selected['carousel-0'] === 4 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge5.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-0'] === 5"
                    id="slick-slide05"
                    class="slick-slide"
                    data-slick-index="5"
                    role="tabpanel"
                    aria-describedby="slick-slide-control05"
                    :class="{
                      'slick-current': selected['carousel-0'] === 5,
                      'slick-active': selected['carousel-0'] === 5,
                    }"
                    :aria-hidden="selected['carousel-0'] !== 5"
                    :tabindex="selected['carousel-0'] === 5 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_lounge6.jpg')"
                      />
                    </div>
                  </li>
                </div>
              </div>
            </ul>
            <div class="mz_slick_button">
              <a
                class="mz_slick_button-prev slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-0'] === 0 }"
                :aria-disabled="selected['carousel-0'] === 0"
                @click.prevent="selected['carousel-0'] = Math.max(0, selected['carousel-0']! - 1)"
                ><span class="hidden">이전 슬라이드</span></a
              >
              <a
                class="mz_slick_button-next slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-0'] === 5 }"
                :aria-disabled="selected['carousel-0'] === 5"
                @click.prevent="selected['carousel-0'] = Math.min(5, selected['carousel-0']! + 1)"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
            <div class="mz_slick_dots">
              <ul
                class="slick-dots"
                style=""
                role="tablist"
              >
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 0 }"
                >
                  <button
                    id="slick-slide-control00"
                    role="tab"
                    aria-controls="slick-slide00"
                    aria-label="1 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 0"
                    :tabindex="selected['carousel-0'] === 0 ? 0 : -1"
                    @click="selected['carousel-0'] = 0"
                  >
                    <span class="hidden">총 6개 중 1번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 1 }"
                >
                  <button
                    id="slick-slide-control01"
                    role="tab"
                    aria-controls="slick-slide01"
                    aria-label="2 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 1"
                    :tabindex="selected['carousel-0'] === 1 ? 0 : -1"
                    @click="selected['carousel-0'] = 1"
                  >
                    <span class="hidden">총 6개 중 2번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 2 }"
                >
                  <button
                    id="slick-slide-control02"
                    role="tab"
                    aria-controls="slick-slide02"
                    aria-label="3 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 2"
                    :tabindex="selected['carousel-0'] === 2 ? 0 : -1"
                    @click="selected['carousel-0'] = 2"
                  >
                    <span class="hidden">총 6개 중 3번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 3 }"
                >
                  <button
                    id="slick-slide-control03"
                    role="tab"
                    aria-controls="slick-slide03"
                    aria-label="4 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 3"
                    :tabindex="selected['carousel-0'] === 3 ? 0 : -1"
                    @click="selected['carousel-0'] = 3"
                  >
                    <span class="hidden">총 6개 중 4번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 4 }"
                >
                  <button
                    id="slick-slide-control04"
                    role="tab"
                    aria-controls="slick-slide04"
                    aria-label="5 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 4"
                    :tabindex="selected['carousel-0'] === 4 ? 0 : -1"
                    @click="selected['carousel-0'] = 4"
                  >
                    <span class="hidden">총 6개 중 5번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-0'] === 5 }"
                >
                  <button
                    id="slick-slide-control05"
                    role="tab"
                    aria-controls="slick-slide05"
                    aria-label="6 of 6"
                    type="button"
                    :aria-selected="selected['carousel-0'] === 5"
                    :tabindex="selected['carousel-0'] === 5 ? 0 : -1"
                    @click="selected['carousel-0'] = 5"
                  >
                    <span class="hidden">총 6개 중 6번째 슬라이드</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <dl class="line_row">
              <dt><span class="tit">이용 가능 라운지</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    스카이 허브 라운지
                    <div class="flex_area">
                      <span class="text_type5 dis_block pad_le10 mar_ri30"
                        >- 위치 : 인천국제공항 제2여객터미널 면세구역 4층 출국장_ GATE 268</span
                      >
                      <span class="text_type5 dis_block pad_le10">- 연락처 : +82-32-743-4818</span>
                    </div>
                    <div class="flex_area">
                      <span class="text_type5 dis_block pad_le10 mar_ri30"
                        >- 위치 : 인천국제공항 제2여객터미널 면세구역 4층 출국장_ GATE 231</span
                      >
                      <span class="text_type5 dis_block pad_le10">- 연락처 : +82-32-743-4795</span>
                    </div>
                  </li>
                  <li>
                    마티나 라운지
                    <div class="flex_area">
                      <span class="text_type5 dis_block pad_le10 mar_ri30"
                        >- 위치 : 인천국제공항 제2여객터미널 면세구역 4층 출국장_ GATE 252</span
                      >
                      <span class="text_type5 dis_block pad_le10">- 연락처 : +82-32-743-5000</span>
                    </div>
                    <p class="text_type5 pad_le16">
                      ※ 유의사항 : 마티나 골드 라운지(면세구역 4층 GATE 249)는 환승 라운지에
                      해당되지 않습니다. 이용에 유의 부탁 드립니다.
                    </p>
                  </li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">이용 안내</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    아시아나항공으로 인천공항 도착 후 출국 시 이용하실 수 있습니다.
                    <span class="text_type5 dis_block pad_le16"
                      >(국제선 24시간 내 환승 당일에 한하여 제공)</span
                    >
                  </li>
                  <li>
                    환승 라운지 입장 시 아시아나항공 탑승권을 제시해 주시기 바랍니다.
                    <span class="text_type5 dis_block pad_le16"
                      >(인천공항 도착 편 및 출국 편 모두)</span
                    >
                  </li>
                  <li>운영 시간 등 상세 내용은 라운지 사정에 따라 변경될 수 있습니다.</li>
                </ul>
              </dd>
            </dl>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <h4 class="hidden">환승 투어</h4>
          <h4 class="mar_to0 mar_b20">환승 투어</h4>
          <p class="">
            인천공항 환승 대기시간이 4시간 이상 ~ 24시간 이내의 경우 서울과 인천 인근 지역 무료 환승
            투어를 이용하실 수 있습니다.
          </p>
          <div class="mar_to20">
            <a
              title="새 창 열림"
              class="btn_popup"
              href="https://www.airport.kr/ap_ko/943/subview.do"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기
            </a>
          </div>
          <div class="mz_common_slick_frame img_all mar_to30">
            <ul class="mz_slick2 mz_slick_common slick-initialized slick-slider slick-dotted">
              <div class="slick-list draggable">
                <div class="slick-track">
                  <li
                    v-show="selected['carousel-1'] === 0"
                    id="slick-slide10"
                    class="slick-slide"
                    data-slick-index="0"
                    role="tabpanel"
                    aria-describedby="slick-slide-control10"
                    :class="{
                      'slick-current': selected['carousel-1'] === 0,
                      'slick-active': selected['carousel-1'] === 0,
                    }"
                    :aria-hidden="selected['carousel-1'] !== 0"
                    :tabindex="selected['carousel-1'] === 0 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_tour1.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-1'] === 1"
                    id="slick-slide11"
                    class="slick-slide"
                    data-slick-index="1"
                    role="tabpanel"
                    aria-describedby="slick-slide-control11"
                    :class="{
                      'slick-current': selected['carousel-1'] === 1,
                      'slick-active': selected['carousel-1'] === 1,
                    }"
                    :aria-hidden="selected['carousel-1'] !== 1"
                    :tabindex="selected['carousel-1'] === 1 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_tour2.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-1'] === 2"
                    id="slick-slide12"
                    class="slick-slide"
                    data-slick-index="2"
                    role="tabpanel"
                    aria-describedby="slick-slide-control12"
                    :class="{
                      'slick-current': selected['carousel-1'] === 2,
                      'slick-active': selected['carousel-1'] === 2,
                    }"
                    :aria-hidden="selected['carousel-1'] !== 2"
                    :tabindex="selected['carousel-1'] === 2 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/transit_tour3.jpg')"
                      />
                    </div>
                  </li>
                </div>
              </div>
            </ul>
            <div class="mz_slick_button">
              <a
                class="mz_slick_button-prev slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-1'] === 0 }"
                :aria-disabled="selected['carousel-1'] === 0"
                @click.prevent="selected['carousel-1'] = Math.max(0, selected['carousel-1']! - 1)"
                ><span class="hidden">이전 슬라이드</span></a
              >
              <a
                class="mz_slick_button-next slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-1'] === 2 }"
                :aria-disabled="selected['carousel-1'] === 2"
                @click.prevent="selected['carousel-1'] = Math.min(2, selected['carousel-1']! + 1)"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
            <div class="mz_slick_dots">
              <ul
                class="slick-dots"
                style=""
                role="tablist"
              >
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-1'] === 0 }"
                >
                  <button
                    id="slick-slide-control10"
                    role="tab"
                    aria-controls="slick-slide10"
                    aria-label="1 of 3"
                    type="button"
                    :aria-selected="selected['carousel-1'] === 0"
                    :tabindex="selected['carousel-1'] === 0 ? 0 : -1"
                    @click="selected['carousel-1'] = 0"
                  >
                    <span class="hidden">총 3개 중 1번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-1'] === 1 }"
                >
                  <button
                    id="slick-slide-control11"
                    role="tab"
                    aria-controls="slick-slide11"
                    aria-label="2 of 3"
                    type="button"
                    :aria-selected="selected['carousel-1'] === 1"
                    :tabindex="selected['carousel-1'] === 1 ? 0 : -1"
                    @click="selected['carousel-1'] = 1"
                  >
                    <span class="hidden">총 3개 중 2번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-1'] === 2 }"
                >
                  <button
                    id="slick-slide-control12"
                    role="tab"
                    aria-controls="slick-slide12"
                    aria-label="3 of 3"
                    type="button"
                    :aria-selected="selected['carousel-1'] === 2"
                    :tabindex="selected['carousel-1'] === 2 ? 0 : -1"
                    @click="selected['carousel-1'] = 2"
                  >
                    <span class="hidden">총 3개 중 3번째 슬라이드</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <dl class="line_row">
              <dt><span class="tit">이용 위치</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    인천국제공항 제2여객터미널 1층 등록 데스크
                    <span class="text_type5 dis_block pad_le10"
                      >- 위치 : 입국 수속 후 일반 구역 1층 Gate 5번 게이트 인근, 데스크번호 12</span
                    >
                  </li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">이용 안내</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    모든 프로그램은 선착순으로 제공되며 사전 예약을 권장합니다.
                    <span class="text_type5 dis_block pad_le16"
                      >(잔여석이 있을 경우 당일 신청 가능)</span
                    >
                  </li>
                  <li>대한민국 입국을 위한 K-ETA 허가 또는 대한민국 비자 발급 필요합니다.</li>
                  <li>
                    관광버스 이용, 전문 가이드 서비스를 제외한 입장료, 식사 등의 지출 비용은 본인
                    부담입니다.
                  </li>
                  <li>한국 법무부는 1회 한국 방문 시 2회의 입국을 허용하지 않습니다.</li>
                  <li>이용 가능 시간 : 07:00~18:00 (한국시간 기준)</li>
                  <li>환승 투어 운영사 사정에 따라 일부 내용이 변경될 수 있습니다.</li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">문의</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>+82-32-741-3140 (문의 가능 시간 07:00~18:00)</li>
                  <li>transferinfodesk@gmail.com</li>
                </ul>
              </dd>
            </dl>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 2"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 2 }"
        >
          <h4 class="hidden">K-Stopover</h4>
          <h4 class="mar_to0 mar_b20">K-Stopover</h4>
          <p class="">
            인천공항에서 환승하시는 동안 아름다운 한국을 경험하실 수 있습니다.<br />
            72시간 이내 인천공항 환승객께서는 숙박을 포함한 교통, 투어, 환승 라운지, 쇼핑 바우처,
            여행자 보험 등이 포함된 특별한 단기 체류(Stopover) 상품을 합리적인 가격으로 이용하실 수
            있습니다.
          </p>
          <div class="mar_to20">
            <a
              title="새 창 열림"
              class="btn_popup"
              href="https://www.k-stopover.com/#/main"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기
            </a>
          </div>
          <div class="mz_common_slick_frame img_all mar_to30">
            <ul class="mz_slick3 mz_slick_common slick-initialized slick-slider slick-dotted">
              <div class="slick-list draggable">
                <div class="slick-track">
                  <li
                    v-show="selected['carousel-2'] === 0"
                    id="slick-slide20"
                    class="slick-slide"
                    data-slick-index="0"
                    role="tabpanel"
                    aria-describedby="slick-slide-control20"
                    :class="{
                      'slick-current': selected['carousel-2'] === 0,
                      'slick-active': selected['carousel-2'] === 0,
                    }"
                    :aria-hidden="selected['carousel-2'] !== 0"
                    :tabindex="selected['carousel-2'] === 0 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/k_Stopover1.jpg')"
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-2'] === 1"
                    id="slick-slide21"
                    class="slick-slide"
                    data-slick-index="1"
                    role="tabpanel"
                    aria-describedby="slick-slide-control21"
                    :class="{
                      'slick-current': selected['carousel-2'] === 1,
                      'slick-active': selected['carousel-2'] === 1,
                    }"
                    :aria-hidden="selected['carousel-2'] !== 1"
                    :tabindex="selected['carousel-2'] === 1 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/k_Stopover2.jpg')"
                      />
                    </div>
                  </li>
                </div>
              </div>
            </ul>
            <div class="mz_slick_button">
              <a
                class="mz_slick_button-prev slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-2'] === 0 }"
                :aria-disabled="selected['carousel-2'] === 0"
                @click.prevent="selected['carousel-2'] = Math.max(0, selected['carousel-2']! - 1)"
                ><span class="hidden">이전 슬라이드</span></a
              >
              <a
                class="mz_slick_button-next slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-2'] === 1 }"
                :aria-disabled="selected['carousel-2'] === 1"
                @click.prevent="selected['carousel-2'] = Math.min(1, selected['carousel-2']! + 1)"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
            <div class="mz_slick_dots">
              <ul
                class="slick-dots"
                style=""
                role="tablist"
              >
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-2'] === 0 }"
                >
                  <button
                    id="slick-slide-control20"
                    role="tab"
                    aria-controls="slick-slide20"
                    aria-label="1 of 2"
                    type="button"
                    :aria-selected="selected['carousel-2'] === 0"
                    :tabindex="selected['carousel-2'] === 0 ? 0 : -1"
                    @click="selected['carousel-2'] = 0"
                  >
                    <span class="hidden">총 2개 중 1번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-2'] === 1 }"
                >
                  <button
                    id="slick-slide-control21"
                    role="tab"
                    aria-controls="slick-slide21"
                    aria-label="2 of 2"
                    type="button"
                    :aria-selected="selected['carousel-2'] === 1"
                    :tabindex="selected['carousel-2'] === 1 ? 0 : -1"
                    @click="selected['carousel-2'] = 1"
                  >
                    <span class="hidden">총 2개 중 2번째 슬라이드</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <dl class="line_row">
              <dt><span class="tit">이용 위치</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    인천국제공항 제2여객터미널 1층 등록 데스크
                    <span class="text_type5 dis_block pad_le10"
                      >- 위치 : 입국 수속 후 일반 구역 1층 Gate 5번 게이트 인근, 데스크번호 12</span
                    >
                  </li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">이용 안내</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    72시간 이내 인천공항을 환승하시는 경우 D-3일 전 예약 후 이용하실 수 있습니다.
                  </li>
                  <li>대한민국 입국을 위한 K-ETA 허가 또는 비자 발급 필요합니다.</li>
                  <li>
                    숙박을 포함한 유료 상품으로 서울, 인천, 경기 및 지방 관광지를 체험할 수 있는
                    다양한 상품들이 준비되어있습니다.
                  </li>
                  <li>한국 법무부는 1회 한국 방문 시 2회의 입국을 허용하지 않습니다.</li>
                  <li>이용 가능 시간 : 07:00~18:00 (한국시간 기준)</li>
                  <li>K-Stopover 운영사 사정에 따라 일부 내용이 변경될 수 있습니다.</li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">문의</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>+82-32-743-5236 (문의 가능 시간 07:00~18:00)</li>
                  <li>transferinfodesk@gmail.com</li>
                </ul>
              </dd>
            </dl>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 3"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 3 }"
        >
          <h4 class="hidden">교통 요금 할인</h4>
          <h4 class="mar_to0 mar_b20">교통 요금 할인</h4>
          <p class="">
            아시아나항공을 이용하시는 고객께서는 인천공항과 서울 시내 간 교통 요금을 할인된 가격으로
            이용하실 수 있습니다.
          </p>
          <div class="mar_to20">
            <button
              title="새 창 열림"
              class="btn_popup"
              type="button"
              @click.prevent="go('/C/KR/KO/travel/mbp/main?keyId=MBP_0000000000000121')"
            >
              자세히 보기
            </button>
          </div>
          <div class="mz_common_slick_frame img_all mar_to30">
            <ul class="mz_slick4 mz_slick_common slick-initialized slick-slider slick-dotted">
              <div class="slick-list draggable">
                <div class="slick-track">
                  <li
                    v-show="selected['carousel-3'] === 0"
                    id="slick-slide30"
                    class="slick-slide"
                    data-slick-index="0"
                    role="tabpanel"
                    aria-describedby="slick-slide-control30"
                    :class="{
                      'slick-current': selected['carousel-3'] === 0,
                      'slick-active': selected['carousel-3'] === 0,
                    }"
                    :aria-hidden="selected['carousel-3'] !== 0"
                    :tabindex="selected['carousel-3'] === 0 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image('https://flyasiana.com/C/pc/image/sub/traffic_fare_discount1.jpg')
                        "
                      />
                    </div>
                  </li>
                </div>
              </div>
            </ul>
            <div class="mz_slick_button">
              <a
                class="mz_slick_button-prev slick-arrow slick-hidden"
                role="button"
                tabindex="-1"
                href="#"
                :class="{ 'slick-disabled': selected['carousel-3'] === 0 }"
                :aria-disabled="selected['carousel-3'] === 0"
                @click.prevent="selected['carousel-3'] = Math.max(0, selected['carousel-3']! - 1)"
                ><span class="hidden">이전 슬라이드</span></a
              >
              <a
                class="mz_slick_button-next slick-arrow slick-hidden"
                role="button"
                tabindex="-1"
                href="#"
                :class="{ 'slick-disabled': selected['carousel-3'] === 0 }"
                :aria-disabled="selected['carousel-3'] === 0"
                @click.prevent="selected['carousel-3'] = Math.min(0, selected['carousel-3']! + 1)"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div>
            <dl class="line_row">
              <dt><span class="tit">이용 가능 교통</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>공항철도 AREX (연락처 : +82-2-1599-7788)</li>
                </ul>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">이용 안내</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    공항철도(AREX) 직통 열차 요금 9,500원 → 8,000원으로 할인되며, 홈페이지를 통한
                    사전 예약이 필요합니다.
                    <a
                      title="새 창 열림"
                      class="btn_arrow"
                      href="https://www.airportrailroad.com/rt/mrktnDisc.do?param1=JhnWYZF97sstVf0rtTjc50JOYsbZg2imM5KskP5iqS8%3D"
                      target="_blank"
                      >바로가기</a
                    >
                  </li>
                  <li>타 할인과의 중복 적용은 불가능합니다.</li>
                </ul>
              </dd>
            </dl>
          </div>
        </div>
        <div
          v-show="selected['tab-0'] === 4"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 4 }"
        >
          <h4 class="hidden">환승 편의 시설</h4>
          <h4 class="mar_to0 mar_b20">환승 편의 시설</h4>
          <p class="">
            인천국제공항에는 전시, 체험, 휴식을 위한 다양한 환승 편의 시설이 준비되어 있습니다.
            <br />
            또한 인천공항 환승 고객을 위한 시설 할인 쿠폰 및 쇼핑 바우처를 이용하시면 할인된
            가격으로 안락한 휴식의 시간을 누리실 수 있습니다.
          </p>
          <div class="mar_to20">
            <a
              title="새 창 열림"
              class="btn_popup"
              href="https://www.airport.kr/ap_ko/1008/subview.do?enc=Zm5jdDF8QEB8JTJGZmFjaWxpdHlJbmZvJTJGYXBfa28lMkYyNSUyRmxpc3QuZG8lM0ZzcmNoVGVybWluYWxJZCUzRFAwMSUyNnNyY2hDb2x1bW4lM0R1c2VyJTI2c3JjaFRyZnN0blluJTNEWSUyNnNyY2hMY2xhcyUzRDElMjZzcmNoTWxzZmMlM0QlMjZzcmNoU2NsYXMlM0QlMjZzcmNoV3JkJTNEJTI2"
              target="_blank"
              rel="noopener noreferrer"
            >
              자세히 보기
            </a>
          </div>
          <div class="mz_common_slick_frame img_all mar_to30">
            <ul class="mz_slick5 mz_slick_common slick-initialized slick-slider slick-dotted">
              <div class="slick-list draggable">
                <div class="slick-track">
                  <li
                    v-show="selected['carousel-4'] === 0"
                    id="slick-slide40"
                    class="slick-slide"
                    data-slick-index="0"
                    role="tabpanel"
                    aria-describedby="slick-slide-control40"
                    :class="{
                      'slick-current': selected['carousel-4'] === 0,
                      'slick-active': selected['carousel-4'] === 0,
                    }"
                    :aria-hidden="selected['carousel-4'] !== 0"
                    :tabindex="selected['carousel-4'] === 0 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://flyasiana.com/C/pc/image/sub/transfer_convenience_facilities1.jpg',
                          )
                        "
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-4'] === 1"
                    id="slick-slide41"
                    class="slick-slide"
                    data-slick-index="1"
                    role="tabpanel"
                    aria-describedby="slick-slide-control41"
                    :class="{
                      'slick-current': selected['carousel-4'] === 1,
                      'slick-active': selected['carousel-4'] === 1,
                    }"
                    :aria-hidden="selected['carousel-4'] !== 1"
                    :tabindex="selected['carousel-4'] === 1 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://flyasiana.com/C/pc/image/sub/transfer_convenience_facilities2.jpg',
                          )
                        "
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-4'] === 2"
                    id="slick-slide42"
                    class="slick-slide"
                    data-slick-index="2"
                    role="tabpanel"
                    aria-describedby="slick-slide-control42"
                    :class="{
                      'slick-current': selected['carousel-4'] === 2,
                      'slick-active': selected['carousel-4'] === 2,
                    }"
                    :aria-hidden="selected['carousel-4'] !== 2"
                    :tabindex="selected['carousel-4'] === 2 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://flyasiana.com/C/pc/image/sub/transfer_convenience_facilities3.jpg',
                          )
                        "
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-4'] === 3"
                    id="slick-slide43"
                    class="slick-slide"
                    data-slick-index="3"
                    role="tabpanel"
                    aria-describedby="slick-slide-control43"
                    :class="{
                      'slick-current': selected['carousel-4'] === 3,
                      'slick-active': selected['carousel-4'] === 3,
                    }"
                    :aria-hidden="selected['carousel-4'] !== 3"
                    :tabindex="selected['carousel-4'] === 3 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://flyasiana.com/C/pc/image/sub/transfer_convenience_facilities4.jpg',
                          )
                        "
                      />
                    </div>
                  </li>
                  <li
                    v-show="selected['carousel-4'] === 4"
                    id="slick-slide44"
                    class="slick-slide"
                    data-slick-index="4"
                    role="tabpanel"
                    aria-describedby="slick-slide-control44"
                    :class="{
                      'slick-current': selected['carousel-4'] === 4,
                      'slick-active': selected['carousel-4'] === 4,
                    }"
                    :aria-hidden="selected['carousel-4'] !== 4"
                    :tabindex="selected['carousel-4'] === 4 ? 0 : -1"
                  >
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://flyasiana.com/C/pc/image/sub/transfer_convenience_facilities5.jpg',
                          )
                        "
                      />
                    </div>
                  </li>
                </div>
              </div>
            </ul>
            <div class="mz_slick_button">
              <a
                class="mz_slick_button-prev slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-4'] === 0 }"
                :aria-disabled="selected['carousel-4'] === 0"
                @click.prevent="selected['carousel-4'] = Math.max(0, selected['carousel-4']! - 1)"
                ><span class="hidden">이전 슬라이드</span></a
              >
              <a
                class="mz_slick_button-next slick-arrow"
                role="button"
                style=""
                href="#"
                :class="{ 'slick-disabled': selected['carousel-4'] === 4 }"
                :aria-disabled="selected['carousel-4'] === 4"
                @click.prevent="selected['carousel-4'] = Math.min(4, selected['carousel-4']! + 1)"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
            <div class="mz_slick_dots">
              <ul
                class="slick-dots"
                style=""
                role="tablist"
              >
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-4'] === 0 }"
                >
                  <button
                    id="slick-slide-control40"
                    role="tab"
                    aria-controls="slick-slide40"
                    aria-label="1 of 5"
                    type="button"
                    :aria-selected="selected['carousel-4'] === 0"
                    :tabindex="selected['carousel-4'] === 0 ? 0 : -1"
                    @click="selected['carousel-4'] = 0"
                  >
                    <span class="hidden">총 5개 중 1번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-4'] === 1 }"
                >
                  <button
                    id="slick-slide-control41"
                    role="tab"
                    aria-controls="slick-slide41"
                    aria-label="2 of 5"
                    type="button"
                    :aria-selected="selected['carousel-4'] === 1"
                    :tabindex="selected['carousel-4'] === 1 ? 0 : -1"
                    @click="selected['carousel-4'] = 1"
                  >
                    <span class="hidden">총 5개 중 2번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-4'] === 2 }"
                >
                  <button
                    id="slick-slide-control42"
                    role="tab"
                    aria-controls="slick-slide42"
                    aria-label="3 of 5"
                    type="button"
                    :aria-selected="selected['carousel-4'] === 2"
                    :tabindex="selected['carousel-4'] === 2 ? 0 : -1"
                    @click="selected['carousel-4'] = 2"
                  >
                    <span class="hidden">총 5개 중 3번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-4'] === 3 }"
                >
                  <button
                    id="slick-slide-control43"
                    role="tab"
                    aria-controls="slick-slide43"
                    aria-label="4 of 5"
                    type="button"
                    :aria-selected="selected['carousel-4'] === 3"
                    :tabindex="selected['carousel-4'] === 3 ? 0 : -1"
                    @click="selected['carousel-4'] = 3"
                  >
                    <span class="hidden">총 5개 중 4번째 슬라이드</span>
                  </button>
                </li>
                <li
                  role="presentation"
                  :class="{ 'slick-active': selected['carousel-4'] === 4 }"
                >
                  <button
                    id="slick-slide-control44"
                    role="tab"
                    aria-controls="slick-slide44"
                    aria-label="5 of 5"
                    type="button"
                    :aria-selected="selected['carousel-4'] === 4"
                    :tabindex="selected['carousel-4'] === 4 ? 0 : -1"
                    @click="selected['carousel-4'] = 4"
                  >
                    <span class="hidden">총 5개 중 5번째 슬라이드</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
          <div>
            <dl class="line_row">
              <dt><span class="tit">이용 안내</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    환승 편의 시설
                    <span class="text_type5 dis_block pad_le10"
                      >- 케이컬쳐존, 전시 및 체험, 환승 호텔, 액티비티, 면세점, 스낵, 휴게 공간,
                      샤워룸, 스킨케어, 키즈존, 인터넷존 등</span
                    >
                  </li>
                  <li>
                    시설 할인 쿠폰 및 쇼핑 바우처
                    <span class="text_type5 dis_block pad_le10"
                      >- 인천국제공항 제2여객터미널 면세 구역 내 안내데스크에서 수령 가능</span
                    >
                  </li>
                </ul>
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
