<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'floor-1': 0,
  'floor-2': 0,
  'slide-3': 0,
  'slide-4': 0,
  'slide-5': 0,
  'slide-6': 0,
  'slide-7': 0,
  'slide-8': 0,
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
      <h3>A380-800</h3>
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
              >495<span data-language="com_seat">석</span></a
            >
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div class="tab_cate on">
          <h4 class="hidden">495<span data-language="com_seat">석</span></h4>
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
                    <div class="box_toggle_btn">
                      <button
                        type="button"
                        class="btn_toggle_square"
                        :aria-pressed="selected['floor-1'] === 1"
                        :class="{ on: selected['floor-1'] === 1 }"
                        @click.prevent="selected['floor-1'] = 1"
                      >
                        2F<span
                          v-if="selected['floor-1'] === 1"
                          class="hidden"
                          >선택됨</span
                        ></button
                      ><button
                        type="button"
                        class="btn_toggle_square"
                        :aria-pressed="selected['floor-1'] === 0"
                        :class="{ on: selected['floor-1'] === 0 }"
                        @click.prevent="selected['floor-1'] = 0"
                      >
                        1F<span
                          v-if="selected['floor-1'] === 0"
                          class="hidden"
                          >선택됨</span
                        >
                      </button>
                    </div>
                    <div class="airplane_seat_info">
                      <div
                        v-show="selected['floor-1'] === 0"
                        class="airplane_floor"
                        :class="{ on: selected['floor-1'] === 0 }"
                      >
                        <h5 class="hidden">1F</h5>
                        <img
                          alt="A380-800 1층 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260220/391a3f3e-2745-4143-835d-a45802c59fcf.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A380_800_F1_airplaneInformation">
                            <li>비상구 10개로 전면 2개,중간 4개,후면 4개가 있다.</li>
                            <li>화장실 10개로 전면 2개,중간 4개,후면 4개가 있다</li>
                            <li>갤리 8개로 중간4개,후면 4개가 있다.</li>
                            <li>유아용 요람은8개로 후면 6개, 후면 2개가 있다.</li>
                            <li>아기기저귀 교환대는 7개로 전면 1개, 중간3개, 후면 3개가 있다.</li>
                            <li>
                              좌석수는 퍼스트 스위트 클래스 12석,이코노미 클래스 417석이 있다.
                            </li>
                            <li>
                              이코노미 클래스 엑스트라 레그룸 좌석은 30열 ABC,HJK,31열 DEFG 48열이
                              있다.
                            </li>
                            <li>계단은 2개로 전면1개, 중간1개가 있다.</li>
                            <li>날개는1 30열부터 47열까지 있다</li>
                          </ul>
                        </div>
                      </div>
                      <div
                        v-show="selected['floor-1'] === 1"
                        class="airplane_floor"
                        :class="{ on: selected['floor-1'] === 1 }"
                      >
                        <h5 class="hidden">2F</h5>
                        <img
                          alt="A380-800 2층 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260402/adf704e9-7912-4e58-bce7-29c303e53a23.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A380_800_F2_airplaneInformation">
                            <li>비상구 6개로 전면 2개,중간 2개,후면 2개가 있다.</li>
                            <li>화장실 7개로 전면 2개,중간 4개,후면 1개가 있다</li>
                            <li>갤리 8개로 중간6개,후면 2개가 있다.</li>
                            <li>유아용 요람은2개로 후면 2개가 있다.</li>
                            <li>아기기저귀 교환대는 8개로 전면 3개, 중간4개, 후면 1개가 있다.</li>
                            <li>좌석수는 비즈니스 스마티움 클래스 66석이 있다.</li>
                            <li>이코노미 클래스 엑스트라 레그룸 좌석은 70열 DEFG석이 있다.</li>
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
                          <li
                            class="stairs"
                            data-language="com_stairs"
                          >
                            계단
                          </li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_sweet"
                            data-language="com_business_suite"
                          >
                            비즈니스 스위트
                          </li>
                          <li
                            class="business_smartium"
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
                            class="duo_a"
                            data-language="com_duo_a"
                          >
                            듀오 좌석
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
                        <div class="box_seat_class firstsuite">
                          <a
                            id="btn_layerSeatMap1"
                            class="thumb"
                            data-boxindex="0"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_suite"
                              >비즈니스 스위트</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class business_smartium">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="1"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_01.jpg',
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
                            id="btn_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap3'"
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
                            data-boxindex="2"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap5'"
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
                        <div class="box_seat_class duo">
                          <a
                            id="btn_layerSeatMap6"
                            class="thumb"
                            data-boxindex="3"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap6'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_airplane_economy_duo.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_duo_a"
                              >듀오 좌석</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A495_layerSeatMap7'"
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
                    <ul data-language="A380_800_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>12,949 km</em></li>
                      <li><span class="title">최대운항고도</span><em>13,136 m</em></li>
                      <li><span class="title">높이</span><em>24.09 m</em></li>
                      <li><span class="title">경제운항속도</span><em>907 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>14:31 hr:mn</em></li>
                      <li><span class="title">길이</span><em>72.73 m</em></li>
                      <li><span class="title">날개 폭</span><em>79.68 m</em></li>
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
                    <div class="box_toggle_btn">
                      <button
                        type="button"
                        class="btn_toggle_square"
                        :aria-pressed="selected['floor-2'] === 1"
                        :class="{ on: selected['floor-2'] === 1 }"
                        @click.prevent="selected['floor-2'] = 1"
                      >
                        2F<span
                          v-if="selected['floor-2'] === 1"
                          class="hidden"
                          >선택됨</span
                        ></button
                      ><button
                        type="button"
                        class="btn_toggle_square"
                        :aria-pressed="selected['floor-2'] === 0"
                        :class="{ on: selected['floor-2'] === 0 }"
                        @click.prevent="selected['floor-2'] = 0"
                      >
                        1F<span
                          v-if="selected['floor-2'] === 0"
                          class="hidden"
                          >선택됨</span
                        >
                      </button>
                    </div>
                    <div class="airplane_seat_info">
                      <div
                        v-show="selected['floor-2'] === 0"
                        class="airplane_floor"
                        :class="{ on: selected['floor-2'] === 0 }"
                      >
                        <h5 class="hidden">1F</h5>
                        <img
                          alt="A380-800 1층 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20261123/11c677ba-22eb-48aa-a8fc-8ab7ec49097e.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A380_800_F1_airplaneInformation">
                            <li>비상구 10개로 전면 2개,중간 4개,후면 4개가 있다.</li>
                            <li>화장실 10개로 전면 2개,중간 4개,후면 4개가 있다</li>
                            <li>갤리 8개로 중간4개,후면 4개가 있다.</li>
                            <li>유아용 요람은8개로 후면 6개, 후면 2개가 있다.</li>
                            <li>아기기저귀 교환대는 7개로 전면 1개, 중간3개, 후면 3개가 있다.</li>
                            <li>
                              좌석수는 퍼스트 스위트 클래스 12석,이코노미 클래스 417석이 있다.
                            </li>
                            <li>
                              이코노미 클래스 엑스트라 레그룸 좌석은 30열 ABC,HJK,31열 DEFG 48열이
                              있다.
                            </li>
                            <li>계단은 2개로 전면1개, 중간1개가 있다.</li>
                            <li>날개는1 30열부터 47열까지 있다</li>
                          </ul>
                        </div>
                      </div>
                      <div
                        v-show="selected['floor-2'] === 1"
                        class="airplane_floor"
                        :class="{ on: selected['floor-2'] === 1 }"
                      >
                        <h5 class="hidden">2F</h5>
                        <img
                          alt="A380-800 2층 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260917/c7459411-e2c3-4817-a73e-338c47da93b1.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A380_800_F2_airplaneInformation">
                            <li>비상구 6개로 전면 2개,중간 2개,후면 2개가 있다.</li>
                            <li>화장실 7개로 전면 2개,중간 4개,후면 1개가 있다</li>
                            <li>갤리 8개로 중간6개,후면 2개가 있다.</li>
                            <li>유아용 요람은2개로 후면 2개가 있다.</li>
                            <li>아기기저귀 교환대는 8개로 전면 3개, 중간4개, 후면 1개가 있다.</li>
                            <li>좌석수는 비즈니스 스마티움 클래스 66석이 있다.</li>
                            <li>이코노미 클래스 엑스트라 레그룸 좌석은 70열 DEFG석이 있다.</li>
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
                          <li
                            class="stairs"
                            data-language="com_stairs"
                          >
                            계단
                          </li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="first"
                            data-language="com_firstke"
                          >
                            일등석
                          </li>
                          <li
                            class="business_smartium"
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
                      <div
                        class="airplane_seat_class"
                        style="display: none"
                      >
                        <div class="box_seat_class firstsuite">
                          <a
                            id="btn_layerSeatMap1"
                            class="thumb"
                            data-boxindex="4"
                            href="#"
                            @click.prevent="popup = 'A495_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_suite"
                              >비즈니스 스위트</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class business_smartium">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="5"
                            href="#"
                            @click.prevent="popup = 'A495_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_01.jpg',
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
                            id="btn_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A495_layerSeatMap3'"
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
                            data-boxindex="6"
                            href="#"
                            @click.prevent="popup = 'A495_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A495_layerSeatMap5'"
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
                            @click.prevent="popup = 'A495_layerSeatMap7'"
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
                    <ul data-language="A380_800_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>12,949 km</em></li>
                      <li><span class="title">최대운항고도</span><em>13,136 m</em></li>
                      <li><span class="title">높이</span><em>24.09 m</em></li>
                      <li><span class="title">경제운항속도</span><em>907 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>14:31 hr:mn</em></li>
                      <li><span class="title">길이</span><em>72.73 m</em></li>
                      <li><span class="title">날개 폭</span><em>79.68 m</em></li>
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
      v-if="popup === 'after_A495_layerSeatMap1'"
      id="after_A495_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="비즈니스 스위트"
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
          <h4 data-language="com_business_suite">비즈니스 스위트</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-3'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 05"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_05.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 06"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_06.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 5"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 07"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_07.jpg',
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
                <span class="swiper-pagination-total">6</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 5) % 6"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 1) % 6"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_suite">
                비즈니스 스위트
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
              <tbody data-language="A380_800_popup_businessSuiteInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>12석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>83 inch</td>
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
                  <td>비즈니스 스위트</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>32 inch</td>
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
      v-if="popup === 'after_A495_layerSeatMap2'"
      id="after_A495_layerSeatMap2"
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
                  v-show="selected['slide-4'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 05"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-4'] === 5"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 06"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_06.jpg',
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
                <span class="swiper-pagination-total">6</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 5) % 6"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-4'] = (selected['slide-4']! + 1) % 6"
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
              <tbody data-language="A380_800_popup_businessSmartiumInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>66석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>74.5 inch</td>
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
                  <td>15.6 inch</td>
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
      v-if="popup === 'after_A495_layerSeatMap3'"
      id="after_A495_layerSeatMap3"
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
                  <td
                    class="alL"
                    style="word-break: break-word"
                  >
                    28ABC/HJK/29DEFG/41ABC/HJK/46D/52BC/HJ/53A/K/70AB/GH/80AB/GH
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td
                    class="alL"
                    style="word-break: break-word"
                  >
                    41ABC/HJK/52BC/HJ/53A/K/70AB/GH/80AB/GH
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28BJ/29DF/70CE</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="after_A380_800_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 38cm 넓은 다리 공간</li>
                      <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD</li>
                      <li>※ AVOD 벽면에 고정: 29DEFG, 70CDEF, 80CDEF</li>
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
      v-if="popup === 'after_A495_layerSeatMap4'"
      id="after_A495_layerSeatMap4"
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
                  v-show="selected['slide-5'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 01"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_01.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 02"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_02.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 03"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_03.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 04"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_04.jpg')
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-5']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-5'] = (selected['slide-5']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-5'] = (selected['slide-5']! + 1) % 4"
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
              <tbody data-language="A380_800_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>417석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18.9 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>119˚</td>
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
                  <td>있음(4좌석 3개, 3좌석 2개, 2좌석 1개)</td>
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
      v-if="popup === 'after_A495_layerSeatMap5'"
      id="after_A495_layerSeatMap5"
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
                  'https://ozimg.flyasiana.com/editor/image/20260220/4aae5801-01ed-4667-b0f4-431c4699446c.png',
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
                  <td class="alL">29ABC/HJK/30ABC/DEF/HJK/31FG/HJK/32DEFG</td>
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
      v-if="popup === 'after_A495_layerSeatMap6'"
      id="after_A495_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="듀오 좌석"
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
          <h4 data-language="com_duo_a">듀오 좌석</h4>
          <div class="box_class_slider seat_map">
            <img
              alt="듀오좌석"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260220/06219746-e677-4ed2-948f-73d736dfcf18.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_duo_a">
                듀오 좌석
                <p>듀오좌석 좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_duoSeat"
                  >
                    듀오좌석 좌석번호
                  </th>
                  <td class="alL">
                    71AB/GH/72AB/GH/73AB/GH/74AB/GH/75AB/GH/76AB/GH/77AB/GH/78AB/81AB/GH/82AB/GH/83AB/GH
                  </td>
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
      v-if="popup === 'after_A495_layerSeatMap7'"
      id="after_A495_layerSeatMap7"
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
                  <td class="alL">
                    2F : 9H, 21J, 79F, 83H<br />
                    1F : 35K, 40K, 44K, 51K, 55K, 60K
                  </td>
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
      v-if="popup === 'A495_layerSeatMap1'"
      id="A495_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="비즈니스 스위트"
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
          <h4 data-language="com_business_suite">비즈니스 스위트</h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-6'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 05"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_05.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 06"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_06.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 5"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스위트 클래스 07"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_First_Suite_Image_07.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-6']! + 1 }}</span> /
                <span class="swiper-pagination-total">6</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-6'] = (selected['slide-6']! + 5) % 6"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-6'] = (selected['slide-6']! + 1) % 6"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_suite">
                비즈니스 스위트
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
              <tbody data-language="A380_800_popup_businessSuiteInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>12석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>83 inch</td>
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
                  <td>비즈니스 스위트</td>
                </tr>
                <tr>
                  <th scope="row">모니터타입</th>
                  <td>개인모니터</td>
                </tr>
                <tr>
                  <th scope="row">모니터사이즈</th>
                  <td>32 inch</td>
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
      v-if="popup === 'A495_layerSeatMap2'"
      id="A495_layerSeatMap2"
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
                  v-show="selected['slide-7'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 01"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 02"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 03"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 04"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 05"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 5"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스 06"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A380-800_Business_Smartium_Image_06.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-7']! + 1 }}</span> /
                <span class="swiper-pagination-total">6</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-7'] = (selected['slide-7']! + 5) % 6"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-7'] = (selected['slide-7']! + 1) % 6"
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
              <tbody data-language="A380_800_popup_businessSmartiumInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>66석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>74.5 inch</td>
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
                  <td>15.6 inch</td>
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
      v-if="popup === 'A495_layerSeatMap3'"
      id="A495_layerSeatMap3"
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
                  <td
                    class="alL"
                    style="word-break: break-word"
                  >
                    28ABC/HJK/41BC/HJ/52BC/HJ/53A/K/70AB/GH/80AB/GH
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td
                    class="alL"
                    style="word-break: break-word"
                  >
                    41ABC/HJK/52BC/HJ/53A/K/70AB/GH/80AB/GH
                  </td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28AK/29FG/41DG/53DG/11BH/24BH/70CF</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A380_800_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 38cm 넓은 다리 공간</li>
                      <li>수납형 테이블, 고정 팔걸이, 접이식 AVOD</li>
                      <li>※ AVOD 벽면에 고정: 31DEFG, 70DEFG, 80DEFG</li>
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
      v-if="popup === 'A495_layerSeatMap4'"
      id="A495_layerSeatMap4"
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
                  v-show="selected['slide-8'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 01"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_01.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 02"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_02.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 03"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_03.jpg')
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 04"
                    :src="
                      image('https://flyasiana.com/C/pc/image/sub/A380-800_Economy_Image_04.jpg')
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-8']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-8'] = (selected['slide-8']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-8'] = (selected['slide-8']! + 1) % 4"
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
              <tbody data-language="A380_800_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>417석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>18.9 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>119˚</td>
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
                  <td>있음(4좌석 3개, 3좌석 2개, 2좌석 1개)</td>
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
      v-if="popup === 'A495_layerSeatMap5'"
      id="A495_layerSeatMap5"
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
                  'https://ozimg.flyasiana.com/editor/image/20251218/52609f62-8a21-4e92-9bab-be06b1ba82d1.png',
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
                  <td class="alL">
                    29ABC/HJK/30ABC/EFG/HJK/31ABC/DEFG/HJK/32ABC/FG/HJK/33ABC/DEFG/HJK/34ABC/DEFG/HJK
                  </td>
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
      v-if="popup === 'A495_layerSeatMap6'"
      id="A495_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="듀오 좌석"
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
          <h4 data-language="com_duo_a">듀오 좌석</h4>
          <div class="box_class_slider seat_map">
            <img
              alt="듀오좌석"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/806f4d52-cb2f-459f-9ae3-8d1c5c2edb62.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_duo_a">
                듀오 좌석
                <p>듀오좌석 좌석번호로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_duoSeat"
                  >
                    듀오좌석 좌석번호
                  </th>
                  <td class="alL">
                    71AB/GH/72AB/GH/73AB/GH/74AB/GH/75AB/GH/76AB/GH/77AB/GH/78AB/81AB/GH/82AB/GH/83AB/GH
                  </td>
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
      v-if="popup === 'A495_layerSeatMap7'"
      id="A495_layerSeatMap7"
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
                  <td class="alL">23AJ, 38A, 38K, 51A, 51K, 77A, 77H, 83AH</td>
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
