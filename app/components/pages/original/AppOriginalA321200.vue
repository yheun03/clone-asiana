<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'slide-1': 0,
  'slide-2': 0,
  'slide-3': 0,
  'slide-4': 0,
})
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
function changeAircraft(event: Event) {
  const value = (event.target as HTMLSelectElement).value
  if (value !== '0') go(value)
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <div class="title_wrap_type7">
      <h3>A321-200</h3>
      <div
        id="other_airplane_static"
        class="right"
      >
        <select
          title="다른 기종"
          class="white"
          style="width: 240px"
          @change="changeAircraft($event)"
        >
          <option
            value="0"
            data-language="com_selectModel"
          >
            다른 기종 선택
          </option>
          <option value="CM201802220000728377">A380-800</option>
          <option value="CM201802220000728378">A350-900</option>
          <option value="CM201802220000728380">B777-200ER</option>
          <option value="CM201802220000728382">A330-300</option>
          <option value="CM201906120001140983">A321-neo</option>
          <option value="CM201802220000728383">A321-200</option>
        </select>
      </div>
    </div>
    <div class="tab_area pc_type04 seatsMap seatsMap_ko">
      <div class="tab_indicator">
        <ul class="">
          <li
            data-tabid="tab_01"
            class="on"
          >
            <a
              title="선택됨"
              style="height: 33px"
              href="#"
              @click.prevent=""
              >174<span data-language="com_seat">석</span></a
            >
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div class="tab_cate on">
          <h4 class="hidden">174<span data-language="com_seat">석</span></h4>
          <div class="tab_area pc_type02 mar_to40">
            <div class="tab_indicator">
              <ul class="col02">
                <li
                  data-tabid="tab_01_01"
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    data-language="big_tab_area_title1"
                    style="height: 47px"
                    href="#"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-0'] === 0"
                    @click.prevent="selected['tab-0'] = 0"
                    >2026년 12월 16일 출발편까지</a
                  >
                </li>
                <li
                  data-tabid="tab_01_02"
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    data-language="big_tab_area_title2"
                    style="height: 47px"
                    href="#"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-0'] === 1"
                    @click.prevent="selected['tab-0'] = 1"
                    >2026년 12월 17일 이후 ~</a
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
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="A321-200 174석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260220/145d5199-9504-40b8-8ec5-a7f9595be301.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A321_200_174_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 4개 전면 1개, 중간 2개,후면 1개</li>
                            <li>장애인화장실은 2개 전면 1개,중간 1개</li>
                            <li>갤리 4개로 전면 2개, 후면2개</li>
                            <li>유아용 요람 4개 전면 2개, 중간 2개</li>
                            <li>아기기저귀 교환대는 4개이며, 전면1개로 중간2개,후면1개</li>
                            <li>좌석수는 비즈니스 클래스 12석, 이코노미 클래스 162석이 있다.</li>
                            <li>이코노미 엑스트라 레그룸 좌석은 10열 ABC석이 있다.</li>
                            <li>날개는 17열부터 25열까지 있다</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          >
                            비상구
                          </li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          >
                            유아용 요람
                          </li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          >
                            화장실
                          </li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          >
                            장애인용 화장실
                          </li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          >
                            갤리
                          </li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          >
                            아기 기저귀 교환대
                          </li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_b"
                            data-language="com_business"
                          >
                            비즈니스
                          </li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          >
                            엑스트라 레그룸
                          </li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          >
                            이코노미
                          </li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          >
                            프런트 존
                          </li>
                          <li
                            class="restricted_seat"
                            data-language="com_restricted_seat"
                          >
                            이용제한석
                          </li>
                          <li
                            class="priority_assignment"
                            data-language="com_priority_assignment"
                          >
                            소방관,경찰관,군인 우선 배정석
                          </li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          >
                            장애인 좌석
                          </li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          >
                            반려동물 지정좌석
                          </li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text4"
                      >
                        해당 좌석 배치도는 국제선 기준 입니다. 국내선 좌석 배치도는 아래 별도
                        안내문을 참고해 주시기 바랍니다.
                      </p>
                      <p
                        class="text_type2 gray col_gray55 mar_to10"
                        data-language="com_flights_text2"
                      >
                        동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수
                        있습니다.
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business yellow">
                          <a
                            id="btn_t3_layerSeatMap2"
                            class="thumb"
                            data-boxindex="0"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred no_img">
                          <a
                            id="btn_t3_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                              >엑스트라 레그룸</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t3_layerSeatMap4"
                            class="thumb"
                            data-boxindex="1"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                              >이코노미</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap6"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321neo_188seat_Economy_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                              >프런트 존</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap10"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B767-250seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_domesticFlightsSeat"
                              >국내선 좌석 안내</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap13"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A174_layerSeatMap6'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_airplane_economy01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_pet_a"
                              >반려동물 지정좌석</span
                            >
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="A321_200_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>5,415 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,131 m</em></li>
                      <li><span class="title">높이</span><em>11.76 m</em></li>
                      <li><span class="title">경제운항속도</span><em>841 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>6:41 hr:mn</em></li>
                      <li><span class="title">길이</span><em>44.51 m</em></li>
                      <li><span class="title">날개 폭</span><em>34.1/35.8 m</em></li>
                    </ul>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="A321-200 174석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/37678612-95e7-460c-839a-643a33f78c10.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A321_200_174_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 4개 전면 1개, 중간 2개,후면 1개</li>
                            <li>장애인화장실은 2개 전면 1개,중간 1개</li>
                            <li>갤리 4개로 전면 2개, 후면2개</li>
                            <li>유아용 요람 4개 전면 2개, 중간 2개</li>
                            <li>아기기저귀 교환대는 4개이며, 전면1개로 중간2개,후면1개</li>
                            <li>좌석수는 비즈니스 클래스 12석, 이코노미 클래스 162석이 있다.</li>
                            <li>이코노미 엑스트라 레그룸 좌석은 10열 ABC석이 있다.</li>
                            <li>날개는 17열부터 25열까지 있다</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          >
                            비상구
                          </li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          >
                            유아용 요람
                          </li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          >
                            화장실
                          </li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          >
                            장애인용 화장실
                          </li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          >
                            갤리
                          </li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          >
                            아기 기저귀 교환대
                          </li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_b"
                            data-language="com_business"
                          >
                            비즈니스
                          </li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          >
                            엑스트라 레그룸
                          </li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          >
                            이코노미
                          </li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          >
                            프런트 존
                          </li>
                          <li
                            class="restricted_seat"
                            data-language="com_restricted_seat"
                          >
                            이용제한석
                          </li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          >
                            장애인 좌석
                          </li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          >
                            반려동물 지정좌석
                          </li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text4"
                      >
                        해당 좌석 배치도는 국제선 기준 입니다. 국내선 좌석 배치도는 아래 별도
                        안내문을 참고해 주시기 바랍니다.
                      </p>
                      <p
                        class="text_type2 gray col_gray55 mar_to10"
                        data-language="com_flights_text2"
                      >
                        동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수
                        있습니다.
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business yellow">
                          <a
                            id="btn_t3_layerSeatMap2"
                            class="thumb"
                            data-boxindex="2"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred no_img">
                          <a
                            id="btn_t3_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                              >엑스트라 레그룸</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t3_layerSeatMap4"
                            class="thumb"
                            data-boxindex="3"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                              >이코노미</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap6"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A321neo_188seat_Economy_Image_02.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                              >프런트 존</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap10"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B767-250seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_domesticFlightsSeat"
                              >국내선 좌석 안내</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap13"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A174_layerSeatMap6'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_airplane_economy01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_pet_a"
                              >반려동물 지정좌석</span
                            >
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="A321_200_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>5,415 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,131 m</em></li>
                      <li><span class="title">높이</span><em>11.76 m</em></li>
                      <li><span class="title">경제운항속도</span><em>841 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>6:41 hr:mn</em></li>
                      <li><span class="title">길이</span><em>44.51 m</em></li>
                      <li><span class="title">날개 폭</span><em>34.1/35.8 m</em></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul
            class="list_type3 mar_to20"
            data-language="com_notice"
          >
            <li>
              최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질
              수 있습니다.
            </li>
            <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
            <li>
              일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'after_A174_layerSeatMap1'"
      id="after_A174_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="비즈니스"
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
          <h4 data-language="com_business">비즈니스</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-1'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-1']! + 1 }}</span> /
                <span class="swiper-pagination-total">3</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-1'] = (selected['slide-1']! + 2) % 3"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-1'] = (selected['slide-1']! + 1) % 3"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                비즈니스
                <p>
                  좌석수,좌석간격,좌석넓이,좌석 기울기
                  각도,좌석타입,모니터타입,모니터사이즈,발받침,자동의자컨트롤,전원,USB로 구성된
                  표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="A321_200_174_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>12석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>39~40 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>22 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>125~115˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>비즈니스</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>10.6 inch</td>
                </tr>
                <tr>
                  <th scope="row">발받침</th>
                  <td>있음</td>
                </tr>
                <tr>
                  <th scope="row">자동의자컨트롤</th>
                  <td>없음</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(115V)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>있음</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            >
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
              <li>
                비상구 열 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수
                있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A174_layerSeatMap2'"
      id="after_A174_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="엑스트라 레그룸"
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
          <h4 data-language="com_extraLegroom">엑스트라 레그룸</h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                엑스트라 레그룸
                <p>
                  좌석번호,비상구열 좌석,유아용 요람(Bassinet) 설치 가능 좌석로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_seatNumber"
                  >
                    좌석번호
                  </th>
                  <td class="alL">28ABC/32ABC/DEF/43ABC/DE/44F</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">32ABC/DEF/43BC/DE/44F</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28B,28E</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A321_200_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
                      <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD, Airbag Belt(ISB) 장착</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            >
              <li>
                아시아나항공이 운항하는 국제선 노선에 대하여 다리 공간이 더 여유로운 좌석을 미리
                선택하여 구매하실 수 있는 선호좌석 사전예매 서비스를 운영하고 있습니다.
              </li>
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A174_layerSeatMap3'"
      id="after_A174_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="이코노미"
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
          <h4 data-language="com_economy">이코노미</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-2'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-2']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-2'] = (selected['slide-2']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-2'] = (selected['slide-2']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                이코노미
                <p>
                  좌석수,좌석간격,좌석넓이,좌석 기울기
                  각도,좌석타입,모니터타입,모니터사이즈,전원,USB로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="A321_200_174_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>162석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>31~32 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>114˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>이코노미</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>9 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(3좌석 2개, 2좌석 1개)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>있음</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            >
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
              <li>
                비상구 열 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수
                있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A174_layerSeatMap4'"
      id="after_A174_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="프런트 존"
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
          <h4 data-language="com_frontZone">프런트 존</h4>
          <div class="box_class_slider seat_map">
            <img
              alt="174석 프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260220/772b8268-a0c7-436f-878b-223eaf6a63ea.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                프런트 존
                <p>프런트 존 좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_frontZoneSeat"
                  >
                    프런트 존 좌석번호
                  </th>
                  <td class="alL">29ABC/DEF/30A/EF/31BC/DE/33ABC/DEF</td>
                </tr>
              </tbody>
            </table>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A174_layerSeatMap5'"
      id="after_A174_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="국내선 좌석 안내"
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
          <h4 data-language="com_domesticFlightsSeat">국내선 좌석 안내</h4>
          <div
            class="box_class_slider seat_map"
            data-language="after_A321_200_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260220/4e38b6a4-8bfa-4002-b07e-e7033196c24a.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                국내선 좌석 안내
                <p>
                  비즈니스클래스 좌석번호,엑스트라 레그룸 좌석번호,프런트 존 A 좌석번호로 구성된
                  표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_business_seat"
                  >
                    비즈니스클래스 좌석번호
                  </th>
                  <td class="alL">7AB/DE/8AB/DE/9AB/DE</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_extraLegroom_seat"
                  >
                    엑스트라 레그룸 좌석번호
                  </th>
                  <td class="alL">28ABC/DEF</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  >
                    프런트 존 A 좌석번호
                  </th>
                  <td class="alL">29ABC/DEF/30A/EF</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div data-language="after_A321_200_popup_domesticFlightsNotice">
            <p class="text_type2 gray">
              비상구 열 중 32A석은 소방관,&nbsp;경찰관,&nbsp;군인, 항공사 직원 승객에게 우선
              배정됩니다.&nbsp;<a
                title="자세히 보기"
                class="btn_arrow"
                href="#"
                @click.prevent="go('/C/KR/KO/contents/exit-check-in')"
                >자세히 보기</a
              >
            </p>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A174_layerSeatMap6'"
      id="after_A174_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="반려동물 지정좌석"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 700px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4 data-language="com_pet_a">반려동물 지정좌석</h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                반려동물 지정좌석
                <p>좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_seatNumber"
                  >
                    좌석번호
                  </th>
                  <td class="alL">9D, 37D, 42D, 48D, 54D</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    >
                      <li>소중한 반려동물과 함께 안전하게 여행하실 수 있는 전용좌석</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            >
              <li>
                반려동물은 안전 운항을 위해 반드시 케이지 내에서 보관되어야하며, 꺼내는 행위는
                엄격히 금지되어 있습니다.
              </li>
              <li>기내 승무원의 안전 지시에 적극 협조하여주시기 바랍니다.</li>
              <li>반려동물 동반 시 전용좌석에 착석하여주시기 바랍니다.</li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap1'"
      id="A174_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="비즈니스"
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
          <h4 data-language="com_business">비즈니스</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-3'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-3']! + 1 }}</span> /
                <span class="swiper-pagination-total">3</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 2) % 3"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 1) % 3"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                비즈니스
                <p>
                  좌석수,좌석간격,좌석넓이,좌석 기울기
                  각도,좌석타입,모니터타입,모니터사이즈,발받침,자동의자컨트롤,전원,USB로 구성된
                  표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="A321_200_174_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>12석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>39~40 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>22 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>125~115˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>비즈니스</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>10.6 inch</td>
                </tr>
                <tr>
                  <th scope="row">발받침</th>
                  <td>있음</td>
                </tr>
                <tr>
                  <th scope="row">자동의자컨트롤</th>
                  <td>없음</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(115V)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>있음</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            >
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
              <li>
                비상구 열 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수
                있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap2'"
      id="A174_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="엑스트라 레그룸"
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
          <h4 data-language="com_extraLegroom">엑스트라 레그룸</h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                엑스트라 레그룸
                <p>
                  좌석번호,비상구열 좌석,유아용 요람(Bassinet) 설치 가능 좌석로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_seatNumber"
                  >
                    좌석번호
                  </th>
                  <td class="alL">28DEF</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">32ABC/DEF/43ABC/DE/44F</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28BF</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A321_200_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
                      <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD, Airbag Belt(ISB) 장착</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            >
              <li>
                아시아나항공이 운항하는 국제선 노선에 대하여 다리 공간이 더 여유로운 좌석을 미리
                선택하여 구매하실 수 있는 선호좌석 사전예매 서비스를 운영하고 있습니다.
              </li>
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap3'"
      id="A174_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="이코노미"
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
          <h4 data-language="com_economy">이코노미</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-4'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A321_174seat_Economy_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-4']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                이코노미
                <p>
                  좌석수,좌석간격,좌석넓이,좌석 기울기
                  각도,좌석타입,모니터타입,모니터사이즈,전원,USB로 구성된 표입니다.
                </p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="A321_200_174_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>162석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>31~32 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>114˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>이코노미</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>9 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(3좌석 2개, 2좌석 1개)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>있음</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            >
              <li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li>
              <li>
                동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.
              </li>
              <li>
                비상구 열 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수
                있습니다.
              </li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap4'"
      id="A174_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="프런트 존"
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
          <h4 data-language="com_frontZone">프런트 존</h4>
          <div class="box_class_slider seat_map">
            <img
              alt="174석 프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/a867d1ea-148c-4172-9146-1be08b3b7c35.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                프런트 존
                <p>프런트 존 좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_frontZoneSeat"
                  >
                    프런트 존 좌석번호
                  </th>
                  <td class="alL">29A/DEF/30ABC/DEF/31DE</td>
                </tr>
              </tbody>
            </table>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap5'"
      id="A174_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="국내선 좌석 안내"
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
          <h4 data-language="com_domesticFlightsSeat">국내선 좌석 안내</h4>
          <div
            class="box_class_slider seat_map"
            data-language="A321_200_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240223/23ece29f-b160-4072-bae5-a19a791ce092.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                국내선 좌석 안내
                <p>비즈니스클래스 좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_business_seat"
                  >
                    비즈니스클래스 좌석번호
                  </th>
                  <td class="alL">7ABDE/8ABDE/9ABDE</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="domesticFlightsSeatNotice"
            >
              <li class="no_bullet">*유료좌석 미운영</li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A174_layerSeatMap6'"
      id="A174_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="반려동물 지정좌석"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 700px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4 data-language="com_pet_a">반려동물 지정좌석</h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                반려동물 지정좌석
                <p>좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_seatNumber"
                  >
                    좌석번호
                  </th>
                  <td class="alL">9D, 39C, 47C, 53C, 55C</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    >
                      <li>소중한 반려동물과 함께 안전하게 여행하실 수 있는 전용좌석</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            >
              <li>
                반려동물은 안전 운항을 위해 반드시 케이지 내에서 보관되어야하며, 꺼내는 행위는
                엄격히 금지되어 있습니다.
              </li>
              <li>기내 승무원의 안전 지시에 적극 협조하여주시기 바랍니다.</li>
              <li>반려동물 동반 시 전용좌석에 착석하여주시기 바랍니다.</li>
            </ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
              >닫기</span
            ></a
          >
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
