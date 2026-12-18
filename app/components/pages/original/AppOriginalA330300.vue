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
  'slide-3': 0,
  'slide-4': 0,
  'slide-5': 0,
  'slide-6': 0,
  'slide-7': 0,
  'slide-8': 0,
  'slide-9': 0,
  'slide-10': 0,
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
      <h3>A330-300</h3>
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
          <option value="CM201672220000728377">A380-800</option>
          <option value="CM201672220000728378">A350-900</option>
          <option value="CM201672220000728380">B777-200ER</option>
          <option value="CM201802220000728382">A330-300</option>
          <option value="CM201906120001140983">A321-neo</option>
          <option value="CM201672220000728383">A321-200</option>
        </select>
      </div>
    </div>
    <div class="tab_area pc_type04 seatsMap seatsMap_ko">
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
              >290<span data-language="com_seat">석</span></a
            >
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
              >298<span data-language="com_seat">석</span></a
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
          <h4 class="hidden">290<span data-language="com_seat">석</span></h4>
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
                    >2026년 12월 16일 출발편까지</a
                  >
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
                    >2026년 12월 17일 이후 ~</a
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
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="A330-300 290석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260225/bcf69b8d-9725-444d-a032-c143d569d2d6.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A330_300_290_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 9개로 전면 2개, 중간 5개, 후면2개</li>
                            <li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li>
                            <li>갤리6개로 전면 2개, 중간 2개, 후면2개</li>
                            <li>유아용 요람 8개 전면 3개, 중간 3개, 후면2개</li>
                            <li>아기기저귀교환대는 5개로 중간2개,중간3개</li>
                            <li>좌석수는 비즈니스 클래스 30석, 이코노미 클래스 260석이 있다.</li>
                            <li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li>
                            <li>날개는 14열부터 28열까지 있다</li>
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
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business yellow">
                          <a
                            id="btn_t2_layerSeatMap2"
                            class="thumb"
                            data-boxindex="0"
                            href="#"
                            @click.prevent="popup = 'after_A290_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t2_layerSeatMap3"
                            class="thumb"
                            data-boxindex="1"
                            href="#"
                            @click.prevent="popup = 'after_A290_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                            id="btn_t2_layerSeatMap4"
                            class="thumb"
                            data-boxindex="2"
                            href="#"
                            @click.prevent="popup = 'after_A290_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'after_A290_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'after_A290_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_298seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A290_layerSeatMap6'"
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
                    <ul data-language="A330_300_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>9,445 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,634 m</em></li>
                      <li><span class="title">높이</span><em>16.83 m</em></li>
                      <li><span class="title">경제운항속도</span><em>876 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li>
                      <li><span class="title">길이</span><em>63.69 m</em></li>
                      <li><span class="title">날개 폭</span><em>60.3 m</em></li>
                    </ul>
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
                          alt="A330-300 290석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260225/dd6a4d19-9a3e-48e0-ac19-c60d54b2532c.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A330_300_290_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 9개로 전면 2개, 중간 5개, 후면2개</li>
                            <li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li>
                            <li>갤리6개로 전면 2개, 중간 2개, 후면2개</li>
                            <li>유아용 요람 8개 전면 3개, 중간 3개, 후면2개</li>
                            <li>아기기저귀교환대는 5개로 중간2개,중간3개</li>
                            <li>좌석수는 비즈니스 클래스 30석, 이코노미 클래스 260석이 있다.</li>
                            <li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li>
                            <li>날개는 14열부터 28열까지 있다</li>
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
                      <div class="airplane_seat_class">
                        <div class="box_seat_class business yellow">
                          <a
                            id="btn_t2_layerSeatMap2"
                            class="thumb"
                            data-boxindex="3"
                            href="#"
                            @click.prevent="popup = 'A290_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t2_layerSeatMap3"
                            class="thumb"
                            data-boxindex="4"
                            href="#"
                            @click.prevent="popup = 'A290_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                            id="btn_t2_layerSeatMap4"
                            class="thumb"
                            data-boxindex="5"
                            href="#"
                            @click.prevent="popup = 'A290_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'A290_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'A290_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_298seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap7"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A290_layerSeatMap6'"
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
                    <ul data-language="A330_300_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>9,445 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,634 m</em></li>
                      <li><span class="title">높이</span><em>16.83 m</em></li>
                      <li><span class="title">경제운항속도</span><em>876 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li>
                      <li><span class="title">길이</span><em>63.69 m</em></li>
                      <li><span class="title">날개 폭</span><em>60.3 m</em></li>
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
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <h4 class="hidden">298<span data-language="com_seat">석</span></h4>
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
                    >2026년 12월 16일 출발편까지</a
                  >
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
                    >2026년 12월 17일 이후 ~</a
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
                <div class="box_airplane_info">
                  <div class="airplane_view">
                    <div class="airplane_seat_info">
                      <div class="airplane_floor on">
                        <img
                          alt="A330-300 298석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260225/cecbba9a-4555-41c2-b918-4f04065f6794.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A330_300_298_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 9개 전면 4개,중간 3개,후면 2개</li>
                            <li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li>
                            <li>갤리 7개로 전면 3개, 중간 1개, 후면3개</li>
                            <li>유아용 요람 6개 전면3개 중간 1개, 후면2개</li>
                            <li>아기기저귀교환대는 5개로 전면 2개,중간3개</li>
                            <li>좌석수는 비즈니스 클래스 30석, 이코노미클래스 268석.</li>
                            <li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li>
                            <li>날개는 15열부터 29열</li>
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
                            id="btn_t2_layerSeatMap5"
                            class="thumb"
                            data-boxindex="6"
                            href="#"
                            @click.prevent="popup = 'after_A298_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t2_layerSeatMap6"
                            class="thumb"
                            data-boxindex="7"
                            href="#"
                            @click.prevent="popup = 'after_A298_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                            id="btn_t2_layerSeatMap7"
                            class="thumb"
                            data-boxindex="8"
                            href="#"
                            @click.prevent="popup = 'after_A298_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'after_A298_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A298_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_298seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap8"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'after_A298_layerSeatMap6'"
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
                    <ul data-language="A330_300_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>9,445 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,634 m</em></li>
                      <li><span class="title">높이</span><em>16.83 m</em></li>
                      <li><span class="title">경제운항속도</span><em>876 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li>
                      <li><span class="title">길이</span><em>63.69 m</em></li>
                      <li><span class="title">날개 폭</span><em>60.3 m</em></li>
                    </ul>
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
                          alt="A330-300 298석 정보 아래내용 참조"
                          :src="
                            image(
                              'https://ozimg.flyasiana.com/editor/image/20260225/7a6a2630-0d73-4f50-a197-01e8f3bdacb9.png',
                            )
                          "
                        />
                        <div class="hidden">
                          <ul data-language="A330_300_298_airplaneInformation">
                            <li>비상구 8개로 전면 2개,중간 4개,후면 2개</li>
                            <li>화장실 9개 전면 4개,중간 3개,후면 2개</li>
                            <li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li>
                            <li>갤리 7개로 전면 3개, 중간 1개, 후면3개</li>
                            <li>유아용 요람 6개 전면3개 중간 1개, 후면2개</li>
                            <li>아기기저귀교환대는 5개로 전면 2개,중간3개</li>
                            <li>좌석수는 비즈니스 클래스 30석, 이코노미클래스 268석.</li>
                            <li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li>
                            <li>날개는 15열부터 29열</li>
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
                            id="btn_t2_layerSeatMap5"
                            class="thumb"
                            data-boxindex="9"
                            href="#"
                            @click.prevent="popup = 'A298_layerSeatMap1'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                                )
                              "
                            /><span
                              class="txt"
                              data-language="com_business"
                              >비즈니스</span
                            >
                          </a>
                        </div>
                        <div class="box_seat_class economy_preferred">
                          <a
                            id="btn_t2_layerSeatMap6"
                            class="thumb"
                            data-boxindex="10"
                            href="#"
                            @click.prevent="popup = 'A298_layerSeatMap2'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                            id="btn_t2_layerSeatMap7"
                            class="thumb"
                            data-boxindex="11"
                            href="#"
                            @click.prevent="popup = 'A298_layerSeatMap3'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            @click.prevent="popup = 'A298_layerSeatMap4'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap9"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A298_layerSeatMap5'"
                          >
                            <img
                              alt=""
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/A330_298seat_Economy_Image_01.jpg',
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
                            id="btn_layerSeatMap8"
                            class="thumb"
                            href="#"
                            @click.prevent="popup = 'A298_layerSeatMap6'"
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
                    <ul data-language="A330_300_information">
                      <li><span class="title">제조사</span><em>에어버스</em></li>
                      <li><span class="title">최대운항거리</span><em>9,445 km</em></li>
                      <li><span class="title">최대운항고도</span><em>12,634 m</em></li>
                      <li><span class="title">높이</span><em>16.83 m</em></li>
                      <li><span class="title">경제운항속도</span><em>876 km/h</em></li>
                      <li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li>
                      <li><span class="title">길이</span><em>63.69 m</em></li>
                      <li><span class="title">날개 폭</span><em>60.3 m</em></li>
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
      v-if="popup === 'after_A290_layerSeatMap1'"
      id="after_A290_layerSeatMap1"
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
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-3'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_05.jpg',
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
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-3'] = (selected['slide-3']! + 1) % 5"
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
              <tbody data-language="A330_300_290_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>30석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>58 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>21 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>167˚</td>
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
                  <td>15 inch</td>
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
                  <td>없음</td>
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
      v-if="popup === 'after_A290_layerSeatMap2'"
      id="after_A290_layerSeatMap2"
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
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="엑스트라 레그룸 1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                  <td class="alL">28CDEF/GH/47AB/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">28GH/47AB/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28ACF</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A330_300_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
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
      v-if="popup === 'after_A290_layerSeatMap3'"
      id="after_A290_layerSeatMap3"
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
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
                      )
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
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_02.jpg',
                      )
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
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_03.jpg',
                      )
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
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_04.jpg',
                      )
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
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_05.jpg',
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
              <tbody data-language="A330_300_290_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>260석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>32~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>17.7 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>112˚</td>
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
                  <td>6.5 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>없음</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>없음</td>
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
      v-if="popup === 'after_A290_layerSeatMap4'"
      id="after_A290_layerSeatMap4"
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
                  'https://ozimg.flyasiana.com/editor/image/20260220/5bd275e7-f185-46f5-bc5e-4c9469b1365e.png',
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
                  <td class="alL">29AB/CDEF/GH/30AB/EF/H/31AB/CDEF/GH</td>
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
      v-if="popup === 'after_A290_layerSeatMap5'"
      id="after_A290_layerSeatMap5"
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
            data-language="after_A330_300_290_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/a808eb25-78ff-4b5a-8063-b404f6562cd9.png',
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
                  <td class="alL">7AB/DE/GH/8AB/DE/GH/9AB/DE/GH/10AB/DE/GH/11AB/DE/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_extraLegroom_seat"
                  >
                    엑스트라 레그룸 좌석번호
                  </th>
                  <td class="alL">28AB/CDEF</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  >
                    프런트 존 A 좌석번호
                  </th>
                  <td class="alL">29AB/CDEF/GH/30AB/EF/H</td>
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
      v-if="popup === 'after_A290_layerSeatMap6'"
      id="after_A290_layerSeatMap6"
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
                  <td class="alL">11H, 35F, 45F, 51F, 57F</td>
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
      v-if="popup === 'A290_layerSeatMap1'"
      id="A290_layerSeatMap1"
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
                  v-show="selected['slide-5'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_02.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_03.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_04.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_05.jpg',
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
              <tbody data-language="A330_300_290_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>30석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>58 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>21 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>167˚</td>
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
                  <td>15 inch</td>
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
                  <td>없음</td>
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
      v-if="popup === 'A290_layerSeatMap2'"
      id="A290_layerSeatMap2"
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
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="엑스트라 레그룸 1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                  <td class="alL">28AB/GH/47B/G</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">28GH/47AB/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28AEF</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A330_300_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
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
      v-if="popup === 'A290_layerSeatMap3'"
      id="A290_layerSeatMap3"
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
                  v-show="selected['slide-6'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_02.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_03.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_04.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_05.jpg',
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
              <tbody data-language="A330_300_290_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>260석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>32~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>17.7 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>112˚</td>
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
                  <td>6.5 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>없음</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>없음</td>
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
      v-if="popup === 'A290_layerSeatMap4'"
      id="A290_layerSeatMap4"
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
                  'https://ozimg.flyasiana.com/editor/image/20251218/988d24ec-8280-4c5d-8c37-067b53165a8b.png',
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
                  <td class="alL">29AB/DEF/GH/30AB/CDEF/GH/31AB/EF/GH/32AB/CDEF/GH</td>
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
      v-if="popup === 'A290_layerSeatMap5'"
      id="A290_layerSeatMap5"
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
            data-language="A330_300_290_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240223/5c8712c0-2067-4628-89a3-21afbbae4e4d.png',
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
                  <td class="alL">7ABDEGH/8ABDEGH/9ABDEGH/10ABDEGH/11ABDEGH</td>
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
      v-if="popup === 'A290_layerSeatMap6'"
      id="A290_layerSeatMap6"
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
                  <td class="alL">10H, 43B, 43G, 57B, 57G</td>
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
      v-if="popup === 'after_A298_layerSeatMap1'"
      id="after_A298_layerSeatMap1"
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
                  v-show="selected['slide-7'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_02.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_03.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_04.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_05.jpg',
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
              <tbody data-language="A330_300_298_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>30석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>58~60 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>21 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>167˚</td>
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
                  <td>15.4 inch</td>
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
      v-if="popup === 'after_A298_layerSeatMap2'"
      id="after_A298_layerSeatMap2"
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
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="엑스트라 레그룸 1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                  <td class="alL">28CDEF/GH/48AB/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">28GH/48AB/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_forInfants"
                  >
                    유아용 요람(Bassinet) 설치 가능 좌석
                  </th>
                  <td class="alL">28A</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A330_300_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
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
      v-if="popup === 'after_A298_layerSeatMap3'"
      id="after_A298_layerSeatMap3"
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
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_02.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_03.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_04.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_05.jpg',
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
              <tbody data-language="A330_300_298_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>268석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>31~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>17.7 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>112˚</td>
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
                  <td>10.6 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(3좌석 2개, 2좌석 1개)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>없음</td>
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
      v-if="popup === 'after_A298_layerSeatMap4'"
      id="after_A298_layerSeatMap4"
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
                  'https://ozimg.flyasiana.com/editor/image/20260220/d6ef2007-d80d-4215-8a50-7bfc08bd5a2d.png',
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
                  <td class="alL">29AB/CDEF/GH/30AB/EF/H/31AB/CDEF/GH</td>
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
      v-if="popup === 'after_A298_layerSeatMap5'"
      id="after_A298_layerSeatMap5"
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
            data-language="after_A330_300_298_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260223/ed1a7766-a06a-4de0-a47f-8705a01cc9eb.png',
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
                  <td class="alL">7AB/DE/GH/8AB/DE/GH/9AB/DE/GH/10AB/DE/GH/11AB/DE/GH</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_extraLegroom_seat"
                  >
                    엑스트라 레그룸 좌석번호
                  </th>
                  <td class="alL">28AB/CDEF</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_front_a_seat"
                  >
                    프런트 존 A 좌석번호
                  </th>
                  <td class="alL">29AB/CDEF/GH/30AB/EF/H</td>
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
      v-if="popup === 'after_A298_layerSeatMap6'"
      id="after_A298_layerSeatMap6"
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
                  <td class="alL">11H, 35H, 46H, 58H, 62H</td>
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
      v-if="popup === 'A298_layerSeatMap1'"
      id="A298_layerSeatMap1"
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
                  v-show="selected['slide-9'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_01.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 1"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스2"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_02.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 2"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스3"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_03.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 3"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스4"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-9'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="비즈니스 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Business_Image_05.jpg',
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
              <tbody data-language="A330_300_298_popup_businessInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>30석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>58~60 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>21 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>167˚</td>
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
                  <td>15.4 inch</td>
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
      v-if="popup === 'A298_layerSeatMap2'"
      id="A298_layerSeatMap2"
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
          <div class="box_class_slider seat_map">
            <div class="swiper-container slide_list">
              <div class="swiper-wrapper">
                <div class="swiper-slide">
                  <img
                    alt="엑스트라 레그룸 1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_EconomyP_Image_01.jpg',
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
                  <td class="alL">28CDEF/GH/48B/G</td>
                </tr>
                <tr>
                  <th
                    scope="row"
                    data-language="com_popup_exitSeat"
                  >
                    비상구열 좌석
                  </th>
                  <td class="alL">28GH/48AB/GH</td>
                </tr>
                <tr>
                  <td
                    colspan="2"
                    class="alL"
                  >
                    <ul
                      class="char"
                      data-language="A330_300_popup_exclusiveSeatLegroomNotice"
                    >
                      <li>일반좌석 대비 35cm 넓은 다리 공간</li>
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
      v-if="popup === 'A298_layerSeatMap3'"
      id="A298_layerSeatMap3"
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
                  v-show="selected['slide-10'] === 0"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스1"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_01.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_02.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_03.jpg',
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
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_04.jpg',
                      )
                    "
                  />
                </div>
                <div
                  v-show="selected['slide-10'] === 4"
                  class="swiper-slide"
                >
                  <img
                    alt="이코노미 클래스5"
                    :src="
                      image(
                        'https://flyasiana.com/C/pc/image/sub/A330_290seat_Economy_Image_05.jpg',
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
                <span class="swiper-pagination-total">5</span>
              </div>
              <a
                class="swiper-button-prev"
                href="#"
                @click.prevent="selected['slide-10'] = (selected['slide-10']! + 4) % 5"
                ><span class="hidden">이전 슬라이드</span></a
              ><a
                class="swiper-button-next"
                href="#"
                @click.prevent="selected['slide-10'] = (selected['slide-10']! + 1) % 5"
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
              <tbody data-language="A330_300_298_popup_economyInformation">
                <tr>
                  <th scope="row">좌석수</th>
                  <td>268석</td>
                </tr>
                <tr>
                  <th scope="row">좌석간격</th>
                  <td>31~33 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석넓이</th>
                  <td>17.7 inch</td>
                </tr>
                <tr>
                  <th scope="row">좌석 기울기 각도</th>
                  <td>112˚</td>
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
                  <td>10.6 inch</td>
                </tr>
                <tr>
                  <th scope="row">전원</th>
                  <td>있음(3좌석 2개, 2좌석 1개)</td>
                </tr>
                <tr>
                  <th scope="row">USB</th>
                  <td>없음</td>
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
      v-if="popup === 'A298_layerSeatMap4'"
      id="A298_layerSeatMap4"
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
                  'https://ozimg.flyasiana.com/editor/image/20251218/9b6780e3-3f2d-4ea0-a297-9b612ef3e420.png',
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
                  <td class="alL">29AB/EF/GH/30AB/CDEF/GH/31AB/EF/GH/32AB/CDEF/GH</td>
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
      v-if="popup === 'A298_layerSeatMap5'"
      id="A298_layerSeatMap5"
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
            data-language="A330_300_298_popup_domesticFlights_img"
          >
            <img
              alt="국내선 좌석 안내"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240223/5316246e-d743-4435-99c6-7e07cc9c19ee.png',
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
                  <td class="alL">7ABDEGH/8ABDEGH/9ABDEGH/10ABDEGH/11ABDEGH</td>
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
      v-if="popup === 'A298_layerSeatMap6'"
      id="A298_layerSeatMap6"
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
                  <td class="alL">10H, 43A, 43H, 57A, 57H</td>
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
