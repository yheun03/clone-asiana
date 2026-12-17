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
      <h3>A350-900</h3>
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
              href="#"
              @click.prevent=""
              >311<span data-language="com_seat">석</span></a
            >
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div class="tab_cate on">
          <h4 class="hidden">311<span data-language="com_seat">석</span></h4>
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
                          alt="A350-900 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260220/d46e6ea6-2133-48a1-bfa0-994fefa6bf1e.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A350_900_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개가 있다.</li>
                            <li>화장실 9개로 전면 2개,중간 5개,후면 2개가 있다.</li>
                            <li>갤리 10개로 전면 3개, 중간 3개,후면 4개가 있다.</li>
                            <li>유아용 요람은7개로 전면 2개, 후면 4개, 후면 1개가 있다.</li>
                            <li>아기기저귀교환대는 4개로 전면 1개, 중간3개가 있다.</li>
                            <li>장애인 화장실은 1개로 중간1개가 있다.</li>
                            <li>
                              좌석수는 비즈니스 스마티움 클래스 28석,이코노미 스마티움
                              36석,이코노미,247석이 있다.
                            </li>
                            <li>날개는 10열부터 27열까지 있다.</li>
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
                            class="business_smartium_a"
                            data-language="com_business_smartium"
                          >
                            비즈니스 스마티움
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
                        data-language="com_flights_text2"
                      >
                        동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수
                        있습니다.
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="0"
                            href="#"
                            @click.prevent="popup = 'after_A311_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_smartium"
                              >비즈니스 스마티움</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred no_img">
                          <a
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A311_layerSeatMap3'"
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
                              data-language="com_extraLegroom"
                              >엑스트라 레그룸</span
                            >
                          </a>
                          <p
                            style="margin-top: 3px"
                            data-language="after_com_smartium_sub01"
                          >
                            ※ A350 기종 28~31열 좌석은 일반석보다 다리 공간이 4인치 더 넓습니다.
                            (가격은 엑스트라 레그룸 동일)
                          </p>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_layerSeatMap4"
                            class="thumb"
                            data-boxindex="1"
                            href="#"
                            @click.prevent="popup = 'after_A311_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'after_A311_layerSeatMap5'"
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
                              data-language="com_frontZone"
                              >프런트 존</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A311_layerSeatMap6'"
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
                    <ul data-language="A350_900_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>12,156 km</em></li>
                      <li><span class="title">최대운항고도</span><em>13,136 m</em></li>
                      <li><span class="title">높이</span><em>17.05 m</em></li>
                      <li><span class="title">경제운항속도</span><em>907 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>13:37 hr:mn</em></li>
                      <li><span class="title">길이</span><em>66.8 m</em></li>
                      <li><span class="title">날개 폭</span><em>64.75 m</em></li>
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
                          alt="A350-900 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/6bbc37cb-b254-43b6-a5ff-db45b492c4ba.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A350_900_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개가 있다.</li>
                            <li>화장실 9개로 전면 2개,중간 5개,후면 2개가 있다.</li>
                            <li>갤리 10개로 전면 3개, 중간 3개,후면 4개가 있다.</li>
                            <li>유아용 요람은7개로 전면 2개, 후면 4개, 후면 1개가 있다.</li>
                            <li>아기기저귀교환대는 4개로 전면 1개, 중간3개가 있다.</li>
                            <li>장애인 화장실은 1개로 중간1개가 있다.</li>
                            <li>
                              좌석수는 비즈니스 스마티움 클래스 28석,이코노미 스마티움
                              36석,이코노미,247석이 있다.
                            </li>
                            <li>날개는 10열부터 27열까지 있다.</li>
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
                            class="business_smartium_a"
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
                        data-language="com_flights_text2"
                      >
                        동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수
                        있습니다.
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="2"
                            href="#"
                            @click.prevent="popup = 'A311_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://ozimg.flyasiana.com/editor/image/20261123/78d33eac-90f1-48e7-aa0f-23bb2d96ecb4.jpeg',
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
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A311_layerSeatMap3'"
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
                              data-language="com_extraLegroom"
                              >엑스트라 레그룸</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_layerSeatMap4"
                            class="thumb"
                            data-boxindex="3"
                            href="#"
                            @click.prevent="popup = 'A311_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'A311_layerSeatMap5'"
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
                              data-language="com_frontZone"
                              >프런트 존</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A311_layerSeatMap6'"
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
                    <ul data-language="A350_900_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>12,156 km</em></li>
                      <li><span class="title">최대운항고도</span><em>13,136 m</em></li>
                      <li><span class="title">높이</span><em>17.05 m</em></li>
                      <li><span class="title">경제운항속도</span><em>907 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>13:37 hr:mn</em></li>
                      <li><span class="title">길이</span><em>66.8 m</em></li>
                      <li><span class="title">날개 폭</span><em>64.75 m</em></li>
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
      v-if="popup === 'after_A311_layerSeatMap1'"
      id="after_A311_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="비즈니스 스마티움"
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
          <h4 data-language="com_business_smartium">비즈니스 스마티움</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-1'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-1'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A350-900_Business_Smartium_Image_05.jpg',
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
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-1'] = (selected['slide-1']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-1'] = (selected['slide-1']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_smartium">
                비즈니스 스마티움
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
              <tbody data-language="A350_900_popup_businessSmartiumInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>28석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>77 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>22 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>180˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>비즈니스 스마티움</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>18.5 inch</td>
                </tr>
                <tr>
                  <th scope="row">발받침</th>
                  <td>있음</td>
                </tr>
                <tr>
                  <th scope="row">자동의자컨트롤</th>
                  <td>있음</td>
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
      v-if="popup === 'after_A311_layerSeatMap3'"
      id="after_A311_layerSeatMap3"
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
                <p>좌석번호,비상구열 좌석로 구성된 표입니다.</p>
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
                  <td class="alL">
                    28ABC/DEF/GHJ/29ABC/DEF/GHJ/30ABC/DEF/GHJ/31ABC/DEF/GHJ/46BC/GH/47A/J
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">46BC/GH/47A/J</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A350_900_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 30cm 넓은 다리 공간</li>
                      <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD</li>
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
      v-if="popup === 'after_A311_layerSeatMap4'"
      id="after_A311_layerSeatMap4"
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
                    alt="이코노미 클래스1"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_01.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_02.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_03.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_04.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-2'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_05.jpg')
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-2']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-2'] = (selected['slide-2']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-2'] = (selected['slide-2']! + 1) % 5"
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
              <tbody data-language="A350_900_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>283석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>32~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>122˚</td>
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
                  <td>11.1 inch</td>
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
      v-if="popup === 'after_A311_layerSeatMap5'"
      id="after_A311_layerSeatMap5"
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
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260220/c2a02970-0963-4e35-98dd-caa11dc8a892.png',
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
                  <td class="alL">32ABC/DEF/GHJ/33ABC/F/GHJ/34ABC/DE/GHJ</td>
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
      v-if="popup === 'after_A311_layerSeatMap6'"
      id="after_A311_layerSeatMap6"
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
                  <td class="alL">11H, 44J, 51J, 59J</td>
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
      v-if="popup === 'A311_layerSeatMap1'"
      id="A311_layerSeatMap1"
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
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20261123/78d33eac-90f1-48e7-aa0f-23bb2d96ecb4.jpeg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20261123/4722c22f-e67f-4799-b5c0-18f32286a214.jpeg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20261123/81d92b0c-b32c-48be-b76e-0c56b546e94a.jpeg',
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
              <tbody data-language="A350_900_popup_businessSmartiumInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>28석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>77 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>22 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>180˚</td>
                </tr>
                <tr>
                  <th scope="row">좌석타입</th>
                  <td>비즈니스 스마티움</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>18.5 inch</td>
                </tr>
                <tr>
                  <th scope="row">발받침</th>
                  <td>있음</td>
                </tr>
                <tr>
                  <th scope="row">자동의자컨트롤</th>
                  <td>있음</td>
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
      v-if="popup === 'A311_layerSeatMap3'"
      id="A311_layerSeatMap3"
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
          <div
            class="seat_infobox"
            style="max-height: 500px"
          >
            <div>
              <h5 class="mar_to0"><b data-language="A350_900_popup_frontExtraLegroom"></b></h5>
              <table class="table_list">
                <caption data-language="com_smartium">
                  이코노미 스마티움
                  <p>
                    좌석수,좌석간격,좌석넓이,좌석 기울기
                    각도,좌석타입,모니터타입,모니터사이즈,전원,USB로 구성된 표입니다.
                  </p>
                </caption>
                <colgroup>
                  <col style="width: 220px" />
                  <col style="width: auto" />
                </colgroup>
                <tbody data-language="A350_900_popup_economySmartiumInformation">
                  <tr>
                    <th scope="row">좌석수</th>
                    <td>36석</td>
                  </tr>
                  <tr>
                    <th scope="row">좌석간격</th>
                    <td>36 inch</td>
                  </tr>
                  <tr>
                    <th scope="row">좌석넓이</th>
                    <td>18 inch</td>
                  </tr>
                  <tr>
                    <th scope="row">좌석 기울기 각도</th>
                    <td>122˚</td>
                  </tr>
                  <tr>
                    <th scope="row">좌석타입</th>
                    <td>이코노미 스마티움</td>
                  </tr>
                  <tr>
                    <th scope="row">모니터타입</th>
                    <td>개인모니터</td>
                  </tr>
                  <tr>
                    <th scope="row">모니터사이즈</th>
                    <td>11.1 inch</td>
                  </tr>
                  <tr>
                    <th scope="row">전원</th>
                    <td>있음(3좌석 2개)</td>
                  </tr>
                  <tr>
                    <th scope="row">USB</th>
                    <td>있음</td>
                  </tr>
                </tbody>
              </table>
              <ul
                class="list_type3"
                data-language="A350_900_popup_economySmartiumNotice"
              >
                <li>
                  아시아나항공이 운항하는 A350-900 기종에 대하여 일반좌석 대비 더 여유로운 이코노미
                  스마티움을 미리 선택하여 구매하실 수 있습니다.
                </li>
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
            <div>
              <h5><b data-language="A350_900_popup_rearExtraLegroom"></b></h5>
              <table class="table_list">
                <caption data-language="com_extraLegroom">
                  엑스트라 레그룸
                  <p>좌석번호,비상구열 좌석로 구성된 표입니다.</p>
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
                    <td class="alL">46BC/GH/47A/J</td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      data-language="com_popup_exitSeat"
                    >
                      비상구열 좌석
                    </th>
                    <td class="alL">46BC/GH/47A/J</td>
                  </tr>
                  <tr>
                    <td
                      colspan="2"
                      class="alL"
                    >
                      <ul
                        class="char"
                        data-language="A350_900_popup_exclusiveSeatLegroomNotice"
                      >
                        <li>일반좌석 대비 30cm 넓은 다리 공간</li>
                        <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD</li>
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
      v-if="popup === 'A311_layerSeatMap4'"
      id="A311_layerSeatMap4"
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
                    alt="이코노미 클래스1"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_01.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_02.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_03.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_04.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A350-900_Economy_Image_05.jpg')
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-4']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 1) % 5"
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
              <tbody data-language="A350_900_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>283석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>32~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>122˚</td>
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
                  <td>11.1 inch</td>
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
      v-if="popup === 'A311_layerSeatMap5'"
      id="A311_layerSeatMap5"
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
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/217e4e8e-583a-4086-b996-1e0ab9b1e349.png',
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
                  <td class="alL">32ABC/DEF/GHJ/33ABC/DEF/GHJ/34ABC/DEF/GHJ</td>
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
      v-if="popup === 'A311_layerSeatMap6'"
      id="A311_layerSeatMap6"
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
                  <td class="alL">11H, 41J, 55AJ</td>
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
