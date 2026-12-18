<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'tab-0': 0,
  'tab-1': 0,
  'tab-2': 0,
  'tab-3': 0,
  'tab-4': 0,
  'slide-5': 0,
  'slide-6': 0,
  'slide-7': 0,
  'slide-8': 0,
  'slide-9': 0,
  'slide-10': 0,
  'slide-11': 0,
  'slide-12': 0,
  'slide-13': 0,
  'slide-14': 0,
  'slide-15': 0,
  'slide-16': 0,
  'slide-17': 0,
  'slide-18': 0,
  'slide-19': 0,
  'slide-20': 0,
  'slide-21': 0,
  'slide-22': 0,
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
      <h3>B777-200ER</h3>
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
            :selected="true"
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
    <div class="tab_area pc_type04 seatsMap">
      <div class="tab_indicator">
        <ul class="">
          <li
            data-tabid="tab_01"
            class=""
            :class="{ on: selected['tab-0'] === 0 }"
          >
            <a
              href="#"
              :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
              :aria-selected="selected['tab-0'] === 0"
              @click.prevent="selected['tab-0'] = 0"
              >300<span data-language="com_seat"></span
            ></a>
          </li>
          <li
            data-tabid="tab_02"
            class=""
            :class="{ on: selected['tab-0'] === 1 }"
          >
            <a
              href="#"
              :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
              :aria-selected="selected['tab-0'] === 1"
              @click.prevent="selected['tab-0'] = 1"
              >301<span data-language="com_seat"></span
            ></a>
          </li>
          <li
            data-tabid="tab_03"
            class=""
            :class="{ on: selected['tab-0'] === 2 }"
          >
            <a
              href="#"
              :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
              :aria-selected="selected['tab-0'] === 2"
              @click.prevent="selected['tab-0'] = 2"
              >302<span data-language="com_seat_01"></span
            ></a>
          </li>
          <li
            data-tabid="tab_04"
            class=""
            :class="{ on: selected['tab-0'] === 3 }"
          >
            <a
              href="#"
              :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
              :aria-selected="selected['tab-0'] === 3"
              @click.prevent="selected['tab-0'] = 3"
              >302<span data-language="com_seat_02"></span
            ></a>
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div
          v-show="selected['tab-0'] === 0"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 0 }"
        >
          <h4 class="hidden">300<span data-language="com_seat"></span></h4>
          <div class="tab_area pc_type02 mar_to40">
            <div class="tab_indicator">
              <ul class="col02">
                <li
                  data-tabid="tab_01_01"
                  class=""
                  :class="{ on: selected['tab-1'] === 0 }"
                >
                  <a
                    data-language="big_tab_area_title1"
                    href="#"
                    :title="selected['tab-1'] === 0 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-1'] === 0"
                    @click.prevent="selected['tab-1'] = 0"
                  ></a>
                </li>
                <li
                  data-tabid="tab_01_02"
                  class=""
                  :class="{ on: selected['tab-1'] === 1 }"
                >
                  <a
                    data-language="big_tab_area_title2"
                    href="#"
                    :title="selected['tab-1'] === 1 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-1'] === 1"
                    @click.prevent="selected['tab-1'] = 1"
                  ></a>
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-1'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 0 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 300석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260223/7fbf5b01-38aa-41db-a387-7584081899ca.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_300_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business_smartium"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="0"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_smartium"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_layerSeatMap3"
                            class="thumb"
                            data-boxindex="1"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_layerSeatMap4"
                            class="thumb"
                            data-boxindex="2"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A300_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-1'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-1'] === 1 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 300석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/f5921c61-c9bd-4361-8f0a-c775298ecd90.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_300_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_layerSeatMap2"
                            class="thumb"
                            data-boxindex="3"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_layerSeatMap3"
                            class="thumb"
                            data-boxindex="4"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_layerSeatMap4"
                            class="thumb"
                            data-boxindex="5"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap5"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A300_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul
            class="list_type3 mar_to20"
            data-language="com_notice"
          ></ul>
        </div>
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <h4 class="hidden">301<span data-language="com_seat"></span></h4>
          <div class="tab_area pc_type02 mar_to40">
            <div class="tab_indicator">
              <ul class="col02">
                <li
                  data-tabid="tab_01_01"
                  class=""
                  :class="{ on: selected['tab-2'] === 0 }"
                >
                  <a
                    data-language="big_tab_area_title1"
                    href="#"
                    :title="selected['tab-2'] === 0 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-2'] === 0"
                    @click.prevent="selected['tab-2'] = 0"
                  ></a>
                </li>
                <li
                  data-tabid="tab_01_02"
                  class=""
                  :class="{ on: selected['tab-2'] === 1 }"
                >
                  <a
                    data-language="big_tab_area_title2"
                    href="#"
                    :title="selected['tab-2'] === 1 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-2'] === 1"
                    @click.prevent="selected['tab-2'] = 1"
                  ></a>
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-2'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-2'] === 0 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 301석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260223/e82c7836-f2b3-4d55-b43d-7de1b0a76f57.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_301_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business_smartium"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t3_layerSeatMap2"
                            class="thumb"
                            data-boxindex="6"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_smartium"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred no_img">
                          <a
                            id="btn_t3_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap2'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t3_layerSeatMap4"
                            class="thumb"
                            data-boxindex="7"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap6"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap8"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A301_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-2'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-2'] === 1 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 301석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/93df3e75-0c05-4689-bc9c-090ff6b34ded.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_301_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t3_layerSeatMap2"
                            class="thumb"
                            data-boxindex="8"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred no_img">
                          <a
                            id="btn_t3_layerSeatMap3"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap2'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t3_layerSeatMap4"
                            class="thumb"
                            data-boxindex="9"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap6"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap8"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A301_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul
            class="list_type3 mar_to20"
            data-language="com_notice"
          ></ul>
        </div>
        <div
          v-show="selected['tab-0'] === 2"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 2 }"
        >
          <h4 class="hidden">302<span data-language="com_seat_01"></span></h4>
          <div class="tab_area pc_type02 mar_to40">
            <div class="tab_indicator">
              <ul class="col02">
                <li
                  data-tabid="tab_01_01"
                  class=""
                  :class="{ on: selected['tab-3'] === 0 }"
                >
                  <a
                    data-language="big_tab_area_title1"
                    href="#"
                    :title="selected['tab-3'] === 0 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-3'] === 0"
                    @click.prevent="selected['tab-3'] = 0"
                  ></a>
                </li>
                <li
                  data-tabid="tab_01_02"
                  class=""
                  :class="{ on: selected['tab-3'] === 1 }"
                >
                  <a
                    data-language="big_tab_area_title2"
                    href="#"
                    :title="selected['tab-3'] === 1 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-3'] === 1"
                    @click.prevent="selected['tab-3'] = 1"
                  ></a>
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-3'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-3'] === 0 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 302석-I형 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260223/d2187767-22b3-4944-91c9-bea53f34455d.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_302I_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business_smartium"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t4_layerSeatMap2"
                            class="thumb"
                            data-boxindex="10"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_smartium"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t4_layerSeatMap3"
                            class="thumb"
                            data-boxindex="11"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t4_layerSeatMap4"
                            class="thumb"
                            data-boxindex="12"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302I_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-3'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-3'] === 1 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 302석-I형 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/9547d0d5-619d-4a44-ad9f-7840d7c78d2e.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_302I_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t4_layerSeatMap2"
                            class="thumb"
                            data-boxindex="13"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t4_layerSeatMap3"
                            class="thumb"
                            data-boxindex="14"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t4_layerSeatMap4"
                            class="thumb"
                            data-boxindex="15"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302I_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul
            class="list_type3 mar_to20"
            data-language="com_notice"
          ></ul>
        </div>
        <div
          v-show="selected['tab-0'] === 3"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 3 }"
        >
          <h4 class="hidden">302<span data-language="com_seat_02"></span></h4>
          <div class="tab_area pc_type02 mar_to40">
            <div class="tab_indicator">
              <ul class="col02">
                <li
                  data-tabid="tab_01_01"
                  class=""
                  :class="{ on: selected['tab-4'] === 0 }"
                >
                  <a
                    data-language="big_tab_area_title1"
                    href="#"
                    :title="selected['tab-4'] === 0 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-4'] === 0"
                    @click.prevent="selected['tab-4'] = 0"
                  ></a>
                </li>
                <li
                  data-tabid="tab_01_02"
                  class=""
                  :class="{ on: selected['tab-4'] === 1 }"
                >
                  <a
                    data-language="big_tab_area_title2"
                    href="#"
                    :title="selected['tab-4'] === 1 ? '선택됨' : undefined"
                    :aria-selected="selected['tab-4'] === 1"
                    @click.prevent="selected['tab-4'] = 1"
                  ></a>
                </li>
              </ul>
            </div>
            <div class="tab_container">
              <div
                v-show="selected['tab-4'] === 0"
                class="tab_cate"
                :class="{ on: selected['tab-4'] === 0 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 302석-Ⅱ형 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260223/2f6bd90b-5c0e-4dd2-b5cc-977f3bdacdbc.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_302II_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business_smartium"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t5_layerSeatMap2"
                            class="thumb"
                            data-boxindex="16"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business_smartium"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t5_layerSeatMap3"
                            class="thumb"
                            data-boxindex="17"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t5_layerSeatMap4"
                            class="thumb"
                            data-boxindex="18"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap10"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A302II_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-4'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-4'] === 1 }"
              >
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="B777-200 302석-Ⅱ형 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20251218/9a96e572-dda3-4071-9070-ed8c056c931a.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="B777_200ER_302II_airplaneInformation"></ul>
                        </div>
                      </div>
                    </div>
                    <div class="box_airplane_legend">
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="exit"
                            data-language="com_exit"
                          ></li>
                          <li
                            class="baby"
                            data-language="com_baby"
                          ></li>
                          <li
                            class="toilet"
                            data-language="com_toilet"
                          ></li>
                          <li
                            class="disabled_person_toilet"
                            data-language="com_disabled_person_toilet"
                          ></li>
                          <li
                            class="gall"
                            data-language="com_gall"
                          ></li>
                          <li
                            class="diaper"
                            data-language="com_diaper"
                          ></li>
                        </ul>
                      </div>
                      <div class="airplane_seat_legend">
                        <ul>
                          <li
                            class="business_smartium_a"
                            data-language="com_business"
                          ></li>
                          <li
                            class="preferred"
                            data-language="com_extraLegroom"
                          ></li>
                          <li
                            class="economy"
                            data-language="com_economy"
                          ></li>
                          <li
                            class="front_a"
                            data-language="com_frontZone"
                          ></li>
                          <li
                            class="disabled_person"
                            data-language="com_disabled_person"
                          ></li>
                          <li
                            class="pet_a"
                            data-language="com_pet_a"
                          ></li>
                        </ul>
                      </div>
                      <p
                        class="text_type2 gray col_gray55"
                        data-language="com_flights_text2"
                      >
                        <br />
                      </p>
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business_smartium yellow">
                          <a
                            id="btn_t5_layerSeatMap2"
                            class="thumb"
                            data-boxindex="19"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t5_layerSeatMap3"
                            class="thumb"
                            data-boxindex="20"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_EconomyP_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_extraLegroom"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class economy">
                          <a
                            id="btn_t5_layerSeatMap4"
                            class="thumb"
                            data-boxindex="21"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_economy"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class front_zone no_img">
                          <a
                            id="btn_layerSeatMap10"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_frontZone"
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class exmark no_img">
                          <a
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap5'"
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
                            ></span>
                          </a>
                        </div>
                        <div class="box_seat_class pet no_img">
                          <a
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A302II_layerSeatMap6'"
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
                            ></span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="airplane_info">
                    <ul data-language="B777_200ER_information"></ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <ul
            class="list_type3 mar_to20"
            data-language="com_notice"
          ></ul>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'after_A300_layerSeatMap1'"
      id="after_A300_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business_smartium"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-5'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-5'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-5']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-5'] = (selected['slide-5']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-5'] = (selected['slide-5']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_smartium">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_300_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A300_layerSeatMap2'"
      id="after_A300_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div class="swiper-pagination">1 / 1</div>
              <a
                class="swiper-button-prev"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28G/29C/47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A300_layerSeatMap3'"
      id="after_A300_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-6'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-6'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_05.jpg',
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
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-6'] = (selected['slide-6']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-6'] = (selected['slide-6']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_300_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A300_layerSeatMap4'"
      id="after_A300_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/5377e606-6c64-45f9-9a21-7fd6ae071d65.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29AB/DEF/GHJ/30ABC/F/HJ/31ABC/DEF/GHJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A300_layerSeatMap5'"
      id="after_A300_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="after_B777_200ER_300_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7B/EF/H/8A/DG/J/9B/EF/H/10A/DG/J/11B/EF/H/12DG</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  ></th>
                  <td class="alL">28AB/DEF/GHJ/29ABC/DEF/GHJ/30AB/F/HJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A300_layerSeatMap6'"
      id="after_A300_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 35G, 45G, 50G, 58H</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap1'"
      id="A300_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-7'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-7'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Business_Image_05.jpg',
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
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-7'] = (selected['slide-7']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-7'] = (selected['slide-7']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_300_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap2'"
      id="A300_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div class="swiper-pagination">1 / 1</div>
              <a
                class="swiper-button-prev"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28AB/DEF/47BC/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  ></th>
                  <td class="alL">28A</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap3'"
      id="A300_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-8'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-8'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-300seat_Economy_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-8']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-8'] = (selected['slide-8']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-8'] = (selected['slide-8']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_300_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap4'"
      id="A300_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/d8238fe7-9232-4294-a900-aea025290ef5.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29ABC/D/GHJ/30ABC/DEF/GHJ/31ABC/D/GHJ/32ABC/DEF/GHJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap5'"
      id="A300_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="B777_200ER_300_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7BEFH/8ADGJ/9BEFH/10ADGJ/11BEFH/12DG</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="domesticFlightsSeatNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A300_layerSeatMap6'"
      id="A300_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">10J, 44C, 44G, 55C, 55G</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap1'"
      id="after_A301_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business_smartium"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-9'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-9']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-9'] = (selected['slide-9']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-9'] = (selected['slide-9']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_smartium">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_301_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap2'"
      id="after_A301_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28C/G/47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap3'"
      id="after_A301_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-10'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-10'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-10'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-10'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-10']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-10'] = (selected['slide-10']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-10'] = (selected['slide-10']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_301_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap4'"
      id="after_A301_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/d16004e1-6bba-4963-af51-8afa45252aea.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29ABC/DEF/GHJ/30ABC/F/HJ/31ABC/DEF/GHJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap5'"
      id="after_A301_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="after_B777_200ER_301_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7B/EF/H/8A/DG/J/9B/EF/H/10A/DG/J/11B/EF/H/12A/DG/J</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  ></th>
                  <td class="alL">28ABC/DEF/GHJ/29ABC/DEF/GHJ/30AB/F/HJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A301_layerSeatMap6'"
      id="after_A301_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 35J, 43J, 50J, 58J</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap1'"
      id="A301_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-11'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-11'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-11'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-11'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-11'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-11']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-11'] = (selected['slide-11']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-11'] = (selected['slide-11']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_301_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap2'"
      id="A301_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28ABC/GHJ/47BC/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  ></th>
                  <td class="alL">28AJ</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap3'"
      id="A301_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-12'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-12'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-12'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-12'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-301seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-12']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-12'] = (selected['slide-12']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-12'] = (selected['slide-12']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_301_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap4'"
      id="A301_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/f23a00a9-eb40-4513-9595-13eda3f80d79.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29ABC/DEF/GHJ/30ABC/DEF/GHJ/31ABC/DEF/GHJ/32BC/DEF/GH</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap5'"
      id="A301_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="B777_200ER_301_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7BEFH/8ADGJ/9BEFH/10ADGJ/11BEFH/12ADGJ</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="domesticFlightsSeatNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A301_layerSeatMap6'"
      id="A301_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 44A, 44J, 55A, 55J</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap1'"
      id="after_A302I_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business_smartium"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-13'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-13'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-13'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-13'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-13'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-13']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-13'] = (selected['slide-13']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-13'] = (selected['slide-13']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_smartium">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302I_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap2'"
      id="after_A302I_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-14'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-14'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 선호좌석2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_02.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-14']! + 1 }}</span> /
                <span class="swiper-pagination-total">2</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-14'] = (selected['slide-14']! + 1) % 2"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-14'] = (selected['slide-14']! + 1) % 2"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28G/29C/47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap3'"
      id="after_A302I_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-15'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-15'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-15'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-15'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-15']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-15'] = (selected['slide-15']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-15'] = (selected['slide-15']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302I_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap4'"
      id="after_A302I_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/c1ab323a-0653-4840-b084-58b0bcb7a273.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29AB/DEF/GHJ/30ABC/F/HJ/31ABC/DEF/GHJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap5'"
      id="after_A302I_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="after_B777_200ER_302I_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7B/EF/H/8A/DG/J/9B/EF/H/10A/DG/J/11B/EF/H/12A/DG/J</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  ></th>
                  <td class="alL">28AB/DEF/GHJ/29ABC/DEF/GHJ/30AB/F/HJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302I_layerSeatMap6'"
      id="after_A302I_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 35G, 45G, 50G, 58H</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap1'"
      id="A302I_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-16'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-16'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-16'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-16'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-16'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-16']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-16'] = (selected['slide-16']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-16'] = (selected['slide-16']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302I_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap2'"
      id="A302I_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-17'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-17'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스 선호좌석2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_EconomyP_Image_02.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-17']! + 1 }}</span> /
                <span class="swiper-pagination-total">2</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-17'] = (selected['slide-17']! + 1) % 2"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-17'] = (selected['slide-17']! + 1) % 2"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28AB/DEF/47BC/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  ></th>
                  <td class="alL">28A</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap3'"
      id="A302I_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-18'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-18'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-18'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-18'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_1_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-18']! + 1 }}</span> /
                <span class="swiper-pagination-total">4</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-18'] = (selected['slide-18']! + 3) % 4"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-18'] = (selected['slide-18']! + 1) % 4"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302I_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap4'"
      id="A302I_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/d250f439-2d86-4b24-a9ec-f54d3ca8773d.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29ABC/D/GHJ/30ABC/DEF/GHJ/31ABC/D/GHJ/32BC/DEF/GH</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap5'"
      id="A302I_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="B777_200ER_302I_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7BEFH/8ADGJ/9BEFH/10ADGJ/11BEFH/12ADGJ</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="domesticFlightsSeatNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302I_layerSeatMap6'"
      id="A302I_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 44C, 44G, 55C, 55G</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap1'"
      id="after_A302II_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business_smartium"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-19'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-19'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-19'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-19'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-19'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-19']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-19'] = (selected['slide-19']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-19'] = (selected['slide-19']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business_smartium">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302II_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap2'"
      id="after_A302II_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div class="swiper-pagination">1 / 1</div>
              <a
                class="swiper-button-prev"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">29C/G/47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap3'"
      id="after_A302II_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-20'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-20'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-20'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-20'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-20'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-20']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-20'] = (selected['slide-20']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-20'] = (selected['slide-20']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302II_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap4'"
      id="after_A302II_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/a00e819e-c194-4191-bd1f-fdfdddf06a0e.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29AB/DEF/HJ/30ABC/F/HJ/31ABC/DEF/GHJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap5'"
      id="after_A302II_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="after_B777_200ER_302II_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7B/EF/H/8A/DG/J/9B/EF/H/10A/DG/J/11B/EF/H/12A/DG/J</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  ></th>
                  <td class="alL">28AB/DEF/HJ/29ABC/DEF/GHJ/30AB/F/HJ</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'after_A302II_layerSeatMap6'"
      id="after_A302II_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 35G, 46G, 50G, 58H</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap1'"
      id="A302II_layerSeatMap1"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_business"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-21'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-21'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-21'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-21'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-21'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 스마티움 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Business_Smartium_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-21']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-21'] = (selected['slide-21']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-21'] = (selected['slide-21']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_business">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302II_popup_businessSmartiumInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap2'"
      id="A302II_layerSeatMap2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_extraLegroom"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="이코노미 클래스 선호좌석1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_EconomyP_Image_01.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div class="swiper-pagination">1 / 1</div>
              <a
                class="swiper-button-prev"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                aria-disabled="true"
                tabindex="-1"
                @click.prevent=""
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_extraLegroom">
                <p></p>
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
                  ></th>
                  <td class="alL">28DEF/47BC/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  ></th>
                  <td class="alL">47ABC/GHJ</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  ></th>
                  <td class="alL">28F</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="B777_200ER_popup_exclusiveSeatLegroomNotice"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_extraLegroomNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap3'"
      id="A302II_layerSeatMap3"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_economy"></h4>
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div
                  v-show="selected['slide-22'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-22'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-22'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-22'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-22'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/B777-302seat_2_Economy_Image_05.jpg',
                      )
                    "
                  />
                </div>
              </div>
              <div
                class="swiper-pagination"
                aria-live="polite"
              >
                <span class="swiper-pagination-current">{{ selected['slide-22']! + 1 }}</span> /
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-22'] = (selected['slide-22']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-22'] = (selected['slide-22']! + 1) % 5"
                ><span class="hidden">다음 슬라이드</span></a
              >
            </div>
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_economy">
                <p></p>
              </caption>
              <colgroup>
                <col style="width: 220px" />
                <col style="width: auto" />
              </colgroup>
              <tbody data-language="B777_200ER_302II_popup_economyInformation"></tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_commonNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap4'"
      id="A302II_layerSeatMap4"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_frontZone"></h4>
          <div class="box_class_slider seat_map">
            <img
              alt="프런트 존"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20251218/b846a860-95b3-4c15-8cd0-c90eee2bc41b.png',
                )
              "
            />
          </div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_frontZone">
                <p></p>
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
                  ></th>
                  <td class="alL">29ABC/DEF/GHJ/30ABC/DEF/GHJ/31ABC/DEF/GHJ/32BC/DEF/GH</td>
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
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap5'"
      id="A302II_layerSeatMap5"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_domesticFlightsSeat"></h4>
          <div
            class="box_class_slider seat_map"
            data-language="B777_200ER_302II_popup_domesticFlights_img"
          ></div>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_domesticFlightsSeat">
                <p></p>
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
                  ></th>
                  <td class="alL">7BEFH/8ADGJ/9BEFH/10ADGJ/11BEFH/12ADGJ</td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="domesticFlightsSeatNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
    <div
      v-if="popup === 'A302II_layerSeatMap6'"
      id="A302II_layerSeatMap6"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label=""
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
          <h4 data-language="com_pet_a"></h4>
          <div class="seat_infobox">
            <table class="table_list">
              <caption data-language="com_pet_a">
                <p></p>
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
                  ></th>
                  <td class="alL">11H, 44C, 44G, 55C, 55G</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="com_popup_exclusiveSeatPet"
                    ></ul>
                  </td>
                </tr>
              </tbody>
            </table>
            <ul
              class="list_type3"
              data-language="com_popup_seatClassPetNotice"
            ></ul>
          </div>
          <a
            class="dim_close"
            aria-label="닫기"
            href="#"
            @click.prevent="popup = ''"
            ><span
              class="hidden"
              data-language="com_popup_btn_closeText"
            ></span
          ></a>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
