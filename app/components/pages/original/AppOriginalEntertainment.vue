<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({ 'tab-0': 0, 'tab-1': 0 })
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>기내 엔터테인먼트</h3>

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
              :aria-selected="activeTab === 0"
              to="/guide/entertainment"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>콘텐츠 안내</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/entertainment?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>이용방법 안내</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">콘텐츠안내</h4>
          <h4 class="mar_to0">기종 및 노선별 상영 프로그램</h4>
          <div class="program_wrap">
            <div class="program_list personal_monitor">
              <div class="txt_box">
                <p class="txt">
                  Video on Demand <br />
                  (비디오 프로그램)
                </p>
                <a
                  class="btn_down"
                  href="https://flyasiana.com/C/KR/KO/common/file/download-static/files/travel/on_board/n2026_11_Ent_ONDEMAND.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  상영 목록
                </a>
              </div>
            </div>
            <div class="program_list common_monitor">
              <div class="txt_box">
                <p class="txt">
                  Audio on Demand <br />
                  (오디오 프로그램)
                </p>
                <a
                  class="btn_down"
                  href="https://flyasiana.com/C/KR/KO/common/file/download-static/files/travel/on_board/n2026_11_Ent_MUSIC.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  상영 목록
                </a>
              </div>
            </div>
          </div>
          <br />

          <p>기내 콘텐츠는 업데이트 일정에 따라 다를 수 있습니다.</p>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">이용방법 안내</h4>
          <div class="tab_area pc_type03 border">
            <div class="tab_indicator position">
              <ul>
                <li
                  data-tabid="tab_dep01"
                  class=""
                  :class="{ on: selected['tab-0'] === 0 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 0"
                    :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 0"
                    >무선 엔터테인먼트</a
                  >
                </li>
                <li
                  data-tabid="tab_dep02"
                  class=""
                  :class="{ on: selected['tab-0'] === 1 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 1"
                    :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 1"
                    >개인용 모니터</a
                  >
                </li>
                <li
                  data-tabid="tab_dep03"
                  class=""
                  :class="{ on: selected['tab-0'] === 2 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 2"
                    :title="selected['tab-0'] === 2 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 2"
                    >공용 모니터</a
                  >
                </li>
                <li
                  data-tabid="tab_dep04"
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >게임 (핸드셋 사용)</a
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
                <h4 class="mar_to0">무선 엔터테인먼트</h4>
                <ul class="list_type2">
                  <li>
                    개인 휴대기기로 영화, 단편물, 음악 등 다양한 서비스를 즐기실 수 있습니다.
                    (A321neo 기종)
                  </li>
                </ul>
                <div class="entertainment_title_wrap">
                  <p class="title">탑승전</p>
                </div>
                <div class="entertainmentReadyWrap">
                  <div class="itemBox">
                    <h5>개인 이어폰 준비</h5>
                    <div class="itemConts">
                      <span class="img"
                        ><img
                          alt=""
                          :src="
                            image('https://flyasiana.com/C/pc/image/sub/img_personal_earphone.png')
                          "
                      /></span>
                      <div class="descript">
                        서비스 이용 시 기내 정숙을 위해 이어폰을 사용해 주십시오. <br />
                        개인 휴대기기와 개인 이어폰을 사용하시면 보다 편안하게 이용하실 수 있습니다.
                      </div>
                    </div>
                  </div>
                </div>
                <div class="entertainment_title_wrap">
                  <p class="title">무선 엔터테인먼트 시스템 접속 방법</p>
                </div>
                <div class="systemAccessStep">
                  <div class="inner">
                    <div class="systemAccessItem">
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/img_system_access01.jpg')"
                      />
                      <p class="txt">
                        와이파이 가능한 기기에서 ‘OZ WiFi’를<br />
                        선택하십시오.
                      </p>
                    </div>
                    <div class="systemAccessItem">
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/img_system_access02.jpg')"
                      />
                      <p class="txt">
                        Chrome, Safari, Firefox 중 하나의 웹 <br />
                        브라우저를 선택하여 실행하십시오.
                      </p>
                    </div>
                    <div class="systemAccessItem">
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/img_system_access03.jpg')"
                      />
                      <p class="txt">
                        아시아나 포털로 자동 연결됩니다. <br />
                        <span class="col_red"
                          >기기에 따라 자동 연결이 되지 않을 수 있으며,<br />
                          이 경우 ozwifi.flyasiana.com 을 입력해 주십시오.</span
                        >
                      </p>
                    </div>
                  </div>
                </div>
                <div class="gray_box">
                  <h5>이용 시 유의사항</h5>
                  <ul class="list_type10">
                    <li>
                      <span class="num">1.</span>
                      <span>서비스는 Chrome, Safari, Firefox에 최적화되어 있습니다.</span>
                    </li>
                    <li>
                      <span class="num">2.</span>
                      <span
                        >서비스는 안드로이드 기기 10버전 이상, iOS 기기 13버전 이상의 운영체제에서
                        작동합니다.</span
                      >
                    </li>
                    <li>
                      <span class="num">3.</span>
                      <span>서비스 이용시 기내 정숙을 위해 이어폰 사용을 권해 드립니다.</span>
                    </li>
                    <li>
                      <span class="num">4.</span>
                      <span
                        >와이파이는 당사 서비스만 이용 가능합니다(인터넷, SNS 등 사용 불가).</span
                      >
                    </li>
                    <li>
                      <span class="num">5.</span>
                      <span>기내에서는 비행기 모드를 유지해주십시오.</span>
                    </li>
                  </ul>
                </div>
                <div class="title_wrap_type1">
                  <h5>엔터테인먼트 이용 안내</h5>
                </div>
                <div class="entertainment_title_wrap">
                  <p class="title">비디오</p>
                </div>
                <div class="icon_wrap type01 col3 enterpage">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype04_step01.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">영화,단편물 선택</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype04_step02.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">장르 선택</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype04_step03.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">영상물 선택</p>
                    </li>
                  </ol>
                </div>
                <div class="icon_wrap type01 col3 enterpage">
                  <ol>
                    <li>
                      <span class="label">04</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype04_step04.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">재생</p>
                    </li>
                    <li>
                      <span class="label">05</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype04_step05.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">청취 언어 선택</p>
                    </li>
                  </ol>
                </div>
                <div class="entertainment_title_wrap mar_to80">
                  <p class="title">음악</p>
                </div>
                <div class="icon_wrap type01 col3 enterpage">
                  <ol>
                    <li>
                      <span class="label">01</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype04_step01.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">음악 선택</p>
                    </li>
                    <li>
                      <span class="label">02</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype04_step02.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">채널 혹은 음악 앨범 선택</p>
                    </li>
                    <li>
                      <span class="label">03</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype04_step03.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">원하는 채널 선택</p>
                    </li>
                  </ol>
                </div>
                <div class="icon_wrap type01 col3 enterpage">
                  <ol>
                    <li>
                      <span class="label">04</span>
                      <span class="img_box">
                        <img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype04_step04.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">원하는 음악 앨범 선택</p>
                    </li>
                    <li>
                      <span class="label">05</span>
                      <span class="img_box"
                        ><img
                          style="width: 100%"
                          alt=""
                          :src="
                            image(
                              'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype04_step05.jpg',
                            )
                          "
                      /></span>
                      <p class="txt">재생</p>
                    </li>
                  </ol>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="mar_to0">개인용 모니터</h4>
                <ul class="list_type2">
                  <li>
                    터치스크린이나 핸드셋을 이용하여 영화, 단편물, 음악, 게임 등 다양한 서비스를
                    즐기실 수 있습니다.
                  </li>
                </ul>
                <div class="tab_area pc_type02 mar_to20">
                  <div class="tab_indicator">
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
                          >타입1</a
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
                          >타입2</a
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
                          >타입3</a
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
                      <h4 class="hidden">타입1</h4>
                      <div class="title_wrap_type1 mar_to20">
                        <h5>초기화면/메인메뉴</h5>
                      </div>
                      <div class="main_screen_wrap">
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image(
                                'https://flyasiana.com/C/pc/image/sub/img_main_screen_type01.jpg',
                              )
                            "
                          />
                          <p class="txt">초기화면 Home Screen</p>
                        </div>
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image('https://flyasiana.com/C/pc/image/sub/img_main_menu_type01.jpg')
                            "
                          />
                          <p class="txt">메인메뉴 Main Menu</p>
                        </div>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>엔터테인먼트 이용 안내</h5>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">비디오</p>
                      </div>
                      <div class="icon_wrap type01 col4 enterpage">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype01_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영화,단편물 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype01_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype01_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 정보 확인</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype01_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">청취 언어 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">음악</p>
                      </div>
                      <div class="icon_wrap type01 col4 enterpage">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype01_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">음악 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype01_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">채널 혹은 음악 앨범 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype01_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 채널 선택</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype01_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 음악 앨범 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>핸드셋 사용법</h5>
                      </div>
                      <div class="inflight_wrap type2 border">
                        <div class="inflight_box">
                          <div class="img_box">
                            <img
                              alt="핸드셋 타입1 이미지"
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_personal_monitor_type1.png',
                                )
                              "
                            />
                          </div>
                          <div class="txt_desc_box">
                            <ul>
                              <li><span class="num">1</span> <span class="txt">전원</span></li>
                              <li><span class="num">2</span> <span class="txt">기능</span></li>
                              <li><span class="num">3</span> <span class="txt">방향</span></li>
                              <li><span class="num">4</span> <span class="txt">이전 화면</span></li>
                              <li><span class="num">5</span> <span class="txt">홈</span></li>
                              <li><span class="num">6</span> <span class="txt">볼륨</span></li>
                              <li>
                                <span class="num">7</span> <span class="txt">승무원 호출</span>
                              </li>
                              <li><span class="num">8</span> <span class="txt">독서등</span></li>
                              <li><span class="num">9</span> <span class="txt">기능</span></li>
                              <li><span class="num">10</span> <span class="txt">선택</span></li>
                              <li><span class="num">11</span> <span class="txt">스피커</span></li>
                              <li>
                                <span class="num">12</span> <span class="txt">숫자 패드</span>
                              </li>
                              <li><span class="num">13</span> <span class="txt">마이크</span></li>
                            </ul>
                            <span class="hidden">
                              핸드셋 이미지: 좌측에서 우측, 위에서 아래로 차례대로 버튼 설명 좌측
                              맨위 1전원버튼, 우측맨위 2기능버튼, 기능버튼아래 3방향버튼, 방향버튼
                              옆 4 이전버튼 좌측아래 4이전버튼 좌측에서 우측 5 홈버튼 홈버튼 우측
                              아래 6 볼륨버튼 좌측아래 7승무원 버튼, 우측8 독서등 버튼 좌측우측 9
                              기능버튼, 기능버튼 옆 10선택 맨위11스피커 버튼 스피커 하단 12숫자 패드
                              아래 13마이크 버튼
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 1"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 1 }"
                    >
                      <h4 class="hidden">타입2</h4>
                      <ul class="list_type2">
                        <li>기내 뉴스, 전화 서비스가 종료되었습니다.</li>
                      </ul>
                      <div class="title_wrap_type1 mar_to20">
                        <h5>초기화면/메인메뉴</h5>
                      </div>
                      <div class="main_screen_wrap">
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image(
                                'https://flyasiana.com/C/pc/image/sub/img_main_screen_type02.jpg',
                              )
                            "
                          />
                          <p class="txt">초기화면 Home Screen</p>
                        </div>
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image('https://flyasiana.com/C/pc/image/sub/img_main_menu_type02.jpg')
                            "
                          />
                          <p class="txt">메인메뉴 Main Menu</p>
                        </div>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>엔터테인먼트 이용 안내</h5>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">비디오</p>
                      </div>
                      <div class="icon_wrap type01 col4 enterpage">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype02_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영화,단편물 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype02_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype02_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 정보 확인</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype02_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">청취 언어 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">음악</p>
                      </div>
                      <div class="icon_wrap type01 col4 enterpage">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype02_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">음악 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype02_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">채널 혹은 음악 앨범 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype02_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 채널 선택</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype02_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 음악 앨범 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>핸드셋 사용법</h5>
                      </div>
                      <div class="inflight_wrap type2 border">
                        <div class="inflight_box">
                          <div class="img_box">
                            <img
                              alt="핸드셋 타입2 이미지"
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_personal_monitor_type2.png',
                                )
                              "
                            />
                          </div>
                          <div class="txt_desc_box">
                            <ul>
                              <li><span class="num">1</span> <span class="txt">볼륨</span></li>
                              <li><span class="num">2</span> <span class="txt">홈</span></li>
                              <li><span class="num">3</span> <span class="txt">선택</span></li>
                              <li>
                                <span class="num">4</span> <span class="txt">승무원 호출/취소</span>
                              </li>
                              <li><span class="num">5</span> <span class="txt">독서등</span></li>
                              <li>
                                <span class="num">6</span> <span class="txt">멈추기/도움말</span>
                              </li>
                              <li>
                                <span class="num">7</span> <span class="txt">입력 문자 지움</span>
                              </li>
                              <li><span class="num">8</span> <span class="txt">전화 끊기</span></li>
                              <li><span class="num">9</span> <span class="txt">전화 걸기</span></li>
                              <li>
                                <span class="num">10</span> <span class="txt">번호 입력</span>
                              </li>
                              <li>
                                <span class="num">11</span> <span class="txt">대소문자 전환</span>
                              </li>
                            </ul>
                            <span class="hidden">
                              핸드셋 이미지: 좌측에서 우측, 위에서 아래로 차례대로 버튼 설명
                              우측1볼륨버튼, 위에서 아래 2 홈 버튼, 홈버튼 아래 3선택버튼
                              좌측4승무원 호출/취소버튼, 5독서등 버튼 호출/취소버튼 아래 6
                              멈추기/도움말 좌측 아래 7 입력 문자 지움 버튼, 우측8 전화끊기 버튼,
                              전화끊기 아래 9 전화 걸기 버튼 전화걸기 버튼 하단 10 번호 입력,
                              번호입력 하단 11 대소문자 변환
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div
                      v-show="selected['tab-1'] === 2"
                      class="tab_cate"
                      :class="{ on: selected['tab-1'] === 2 }"
                    >
                      <h4 class="hidden">타입3</h4>
                      <ul class="list_type2">
                        <li>
                          기내 뉴스, 전화/문자메세지, 아시아나 국제단편영화제상영작 상영 서비스가
                          종료되었습니다.
                        </li>
                      </ul>
                      <div class="title_wrap_type1 mar_to20">
                        <h5>초기화면/메인메뉴</h5>
                      </div>
                      <div class="main_screen_wrap">
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image(
                                'https://flyasiana.com/C/pc/image/sub/img_main_screen_type03.jpg',
                              )
                            "
                          />
                          <p class="txt">초기화면 Home Screen</p>
                        </div>
                        <div class="main_screen_item">
                          <img
                            alt=""
                            :src="
                              image('https://flyasiana.com/C/pc/image/sub/img_main_menu_type03.jpg')
                            "
                          />
                          <p class="txt">메인메뉴 Main Menu</p>
                        </div>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>엔터테인먼트 이용 안내</h5>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">비디오</p>
                      </div>
                      <div class="icon_wrap type01 col4">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype03_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영화,단편물 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype03_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype03_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">영상물 정보 확인</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_videotype03_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">청취 언어 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="entertainment_title_wrap">
                        <p class="title">음악</p>
                      </div>
                      <div class="icon_wrap type01 col4">
                        <ol>
                          <li>
                            <span class="label">01</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype03_step01.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">음악 선택</p>
                          </li>
                          <li>
                            <span class="label">02</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype03_step02.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">채널 혹은 음악 앨범 선택</p>
                          </li>
                          <li>
                            <span class="label">03</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype03_step03.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 채널 선택</p>
                          </li>
                          <li>
                            <span class="label">04</span>
                            <span class="img_box">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/sub/img_entertainment_musictype03_step04.jpg',
                                  )
                                "
                              />
                            </span>
                            <p class="txt">원하는 음악 앨범 선택</p>
                          </li>
                        </ol>
                      </div>
                      <div class="title_wrap_type1">
                        <h5>핸드셋 사용법</h5>
                      </div>
                      <div class="inflight_wrap type2 border">
                        <div class="inflight_box">
                          <div class="img_box">
                            <img
                              alt="핸드셋 타입3 이미지"
                              :src="
                                image(
                                  'https://flyasiana.com/C/pc/image/sub/img_personal_monitor_type3.png',
                                )
                              "
                            />
                          </div>
                          <div class="txt_desc_box">
                            <ul>
                              <li><span class="num">1</span> <span class="txt">선택</span></li>
                              <li>
                                <span class="num">2</span> <span class="txt">승무원 호출</span>
                              </li>
                              <li>
                                <span class="num">3</span>
                                <span class="txt"
                                  >모드선택(인터랙티브 모드/오디오 모드/비디오 모드)</span
                                >
                              </li>
                              <li><span class="num">4</span> <span class="txt">독서등</span></li>
                              <li><span class="num">5</span> <span class="txt">채널</span></li>
                              <li><span class="num">6</span> <span class="txt">볼륨</span></li>
                              <li>
                                <span class="num">7</span> <span class="txt">화면 밝기 조절</span>
                              </li>
                              <li><span class="num">8</span> <span class="txt">스피커</span></li>
                              <li><span class="num">9</span> <span class="txt">숫자 패드</span></li>
                              <li><span class="num">10</span> <span class="txt">마이크</span></li>
                            </ul>
                            <span class="hidden">
                              핸드셋 이미지: 좌측에서 우측, 위에서 아래로 차례대로 버튼 설명 가운데
                              1 선택 버튼, 선택버튼 아래 좌측2 모드선택(인터랙티브 모드/오디오
                              모드/비디오 모드) 우측 3 독서등 버튼, 좌측아래4 채널버튼, 우측아래
                              5볼륨버튼, 볼륨버튼 하단 중간 6화면 밝기 조절 가운데 7스피커 버튼,
                              우측 8 숫자패드, 좌측 9 마이크
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">공용 모니터</h4>
                <h4 class="mar_to0">공용 모니터</h4>
                <ul class="list_type2">
                  <li>공용모니터 방식은 기내 앞쪽이나 복도에 공통 화면이 있습니다</li>
                </ul>
                <div class="monitor_img_box">
                  <img
                    alt=""
                    :src="image('https://flyasiana.com/C/pc/image/sub/img_common_monitor.jpg')"
                  />
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">게임 (핸드셋 사용)</h4>
                <h4 class="mar_to0">게임 (핸드셋 사용)</h4>
                <ul class="list_type2">
                  <li>
                    좌석에 설치된 핸드셋의 종류를 확인한 뒤 게임을 즐기시기 바랍니다.
                    <ul class="list_type10 pad_le30">
                      <li>
                        <span class="num">1)</span>
                        <span>핸드셋을 가로 방향으로 돌린 후 사용하십시오.</span>
                      </li>
                      <li>
                        <span class="num">2)</span>
                        <span
                          >게임 방법 및 핸드셋 버튼의 상세 기능은 각 게임의 설명 페이지를
                          참고하십시오</span
                        >
                      </li>
                    </ul>
                  </li>
                </ul>
                <div class="inflight_wrap type2 border mar_to20">
                  <div class="inflight_box">
                    <div class="img_box">
                      <img
                        alt=""
                        :src="image('https://flyasiana.com/C/pc/image/sub/img_game_handset.png')"
                      />
                    </div>
                    <div class="txt_desc_box">
                      <ul>
                        <li><span class="num">1</span> <span class="txt">조정 키</span></li>
                        <li><span class="num">2</span> <span class="txt">시작</span></li>
                        <li><span class="num">3</span> <span class="txt">기능</span></li>
                        <li><span class="num">4</span> <span class="txt">선택</span></li>
                      </ul>
                      <span class="hidden">
                        핸드셋 이미지: 좌측에서 우측, 위에서 아래로 차례대로 버튼 설명 좌측 1
                        조정키, 조정키 우측 2 시작버튼, 시작버튼 옆3 기능버튼, 우측아래 4 선택버튼
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
