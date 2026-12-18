<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const country = ref('KR')
const category = ref('ALL')
const bannerVisible = ref(true)
const hideBannerToday = ref(false)
const hiddenBannerDay = useCookie<string>('asiana_demo_magic_banner_hidden', {
  maxAge: 86400,
  sameSite: 'lax',
})
onMounted(() => {
  bannerVisible.value =
    hiddenBannerDay.value !== new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })
})
function closeBanner() {
  if (hideBannerToday.value)
    hiddenBannerDay.value = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })
  bannerVisible.value = false
}
function selectCountry(value: string) {
  country.value = value
  category.value = 'ALL'
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container full_type02 apply"
    :popup="popup"
    @close="popup = ''"
  >
    <div
      class="magic_boarding_pass"
      :style="{
        backgroundImage: `url(${image('https://flyasiana.com/C/pc/image/sub/bg_magic_boarding_pass_visual.png')})`,
      }"
    >
      <div
        v-if="bannerVisible"
        class="list_banner"
      >
        <div class="inner">
          <div class="img_box">
            <a
              href="https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202207150001673497&amp;force=true"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                class="img_box"
                alt="모바일 탑승권으로 할인혜택을 더 간편하게! 모바일 탑승권 보관방법"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20250807/7081e98e-da33-4584-b7cf-c38ad6edb80c.jpeg',
                  )
                "
              />
            </a>
          </div>
          <div class="checkbox_wrap">
            <input
              id="banner_chk1"
              v-model="hideBannerToday"
              type="checkbox"
              autocomplete="off"
            />
            <label for="banner_chk1">오늘 하루 이 창을 열지 않기</label>
          </div>
          <a
            class="banner_close white"
            href="#"
            @click.prevent="closeBanner"
            ><span class="hidden">이벤트영역 닫기</span></a
          >
        </div>
      </div>

      <div class="tit_magic_box">
        <h2 class="tit_magic">
          <img
            alt="Magic Moarding_pass"
            :src="image('https://flyasiana.com/C/pc/image/sub/title_magic_boarding_pass.png')"
          />
        </h2>
        <p class="txt_magic">
          <em>국내선/국제선 탑승권을 제시하시고 제휴사 할인 혜택 받으세요.</em>
          아시아나항공 국내선,국제선 이용 고객(공동운항 항공편 제외)께서는 탑승일 기준 7일~1개월
          동안 제휴사에서 이용하실 수 있습니다.
        </p>
      </div>

      <div class="magic_utill change">
        <a
          href="#"
          @click.prevent="popup = 'layerMagicticket'"
          >탑승권 안내</a
        >
        <a
          href="#"
          @click.prevent="popup = 'layerMagickeep'"
          >모바일 탑승권 보관방법</a
        >
        <a
          href="#"
          @click.prevent="popup = 'layerMagicAgree'"
          >이용규정</a
        >
      </div>

      <div class="magic_banner_box"></div>

      <div class="pass_area">
        <div class="inner">
          <div class="tab_wrap3">
            <ul
              id="_tab-nation"
              class="tab_head t5"
            >
              <li
                id="KR"
                :class="{ on: country === 'KR' }"
              >
                <a
                  href="#KR"
                  :aria-selected="country === 'KR'"
                  :title="country === 'KR' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="selectCountry('KR')"
                  ><span>한국</span></a
                >
              </li>

              <li
                id="NA"
                :class="{ on: country === 'NA' }"
              >
                <a
                  href="#NA"
                  :aria-selected="country === 'NA'"
                  :title="country === 'NA' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="selectCountry('NA')"
                  ><span>동북아시아</span></a
                >
              </li>

              <li
                id="EA"
                :class="{ on: country === 'EA' }"
              >
                <a
                  href="#EA"
                  :aria-selected="country === 'EA'"
                  :title="country === 'EA' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="selectCountry('EA')"
                  ><span>동남아시아</span></a
                >
              </li>

              <li
                id="US"
                :class="{ on: country === 'US' }"
              >
                <a
                  href="#US"
                  :aria-selected="country === 'US'"
                  :title="country === 'US' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="selectCountry('US')"
                  ><span>미주</span></a
                >
              </li>

              <li
                id="EU"
                :class="{ on: country === 'EU' }"
              >
                <a
                  href="#EU"
                  :aria-selected="country === 'EU'"
                  :title="country === 'EU' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="selectCountry('EU')"
                  ><span>유럽</span></a
                >
              </li>
            </ul>
            <div class="tab_content magic_off">
              <div class="tab_cont on">
                <div class="inner">
                  <div
                    id="_magic-job-area"
                    class="dummy_box"
                  >
                    <div class="magic_type_box">
                      <div class="layer_fixed">
                        <div class="tit_magic">
                          <div class="inner">
                            <div class="fl">
                              <img
                                alt="Magic Boarding Pass"
                                :src="image('https://flyasiana.com/C/pc/image/sub/tit_magic.png')"
                              />
                            </div>
                          </div>
                        </div>

                        <div class="magic_type_list">
                          <ul class="_search-job">
                            <li
                              id="ALL"
                              :class="{ on: category === 'ALL' }"
                              data-filter="*"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'ALL'"
                                :title="category === 'ALL' ? '선택됨' : undefined"
                                @click.prevent="category = 'ALL'"
                                ><span>전체</span></a
                              >
                            </li>

                            <li
                              id="TOUR"
                              :class="{ on: category === 'TOUR' }"
                              data-filter=".TOUR"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'TOUR'"
                                :title="category === 'TOUR' ? '선택됨' : undefined"
                                @click.prevent="category = 'TOUR'"
                                ><span>관광</span></a
                              >
                            </li>

                            <li
                              id="HOTEL"
                              :class="{ on: category === 'HOTEL' }"
                              data-filter=".HOTEL"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'HOTEL'"
                                :title="category === 'HOTEL' ? '선택됨' : undefined"
                                @click.prevent="category = 'HOTEL'"
                                ><span>호텔</span></a
                              >
                            </li>

                            <li
                              id="RESTAURANT"
                              :class="{ on: category === 'RESTAURANT' }"
                              data-filter=".RESTAURANT"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'RESTAURANT'"
                                :title="category === 'RESTAURANT' ? '선택됨' : undefined"
                                @click.prevent="category = 'RESTAURANT'"
                                ><span>음식점</span></a
                              >
                            </li>

                            <li
                              id="TRANSPORATION"
                              :class="{ on: category === 'TRANSPORATION' }"
                              data-filter=".TRANSPORATION"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'TRANSPORATION'"
                                :title="category === 'TRANSPORATION' ? '선택됨' : undefined"
                                @click.prevent="category = 'TRANSPORATION'"
                                ><span>교통</span></a
                              >
                            </li>

                            <li
                              id="SHOPPING"
                              :class="{ on: category === 'SHOPPING' }"
                              data-filter=".SHOPPING"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'SHOPPING'"
                                :title="category === 'SHOPPING' ? '선택됨' : undefined"
                                @click.prevent="category = 'SHOPPING'"
                                ><span>쇼핑</span></a
                              >
                            </li>

                            <li
                              id="THEATER"
                              :class="{ on: category === 'THEATER' }"
                              data-filter=".THEATER"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'THEATER'"
                                :title="category === 'THEATER' ? '선택됨' : undefined"
                                @click.prevent="category = 'THEATER'"
                                ><span>공연</span></a
                              >
                            </li>

                            <li
                              id="EXHIBITION"
                              :class="{ on: category === 'EXHIBITION' }"
                              data-filter=".EXHIBITION"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'EXHIBITION'"
                                :title="category === 'EXHIBITION' ? '선택됨' : undefined"
                                @click.prevent="category = 'EXHIBITION'"
                                ><span>전시</span></a
                              >
                            </li>

                            <li
                              id="ETC"
                              :class="{ on: category === 'ETC' }"
                              data-filter=".ETC"
                            >
                              <a
                                href="#"
                                :aria-selected="category === 'ETC'"
                                :title="category === 'ETC' ? '선택됨' : undefined"
                                @click.prevent="category = 'ETC'"
                                ><span>기타</span></a
                              >
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="magic_sorting_box">
                    <strong class="total _total-count"> 전체 총 0개 </strong>
                    <div class="fr">
                      <select
                        title="도시/지역"
                        class="white _search-city"
                        style="width: 296px"
                      >
                        <option value="ALL">도시/지역 전체</option>
                      </select>
                      <select
                        title="유효기간"
                        class="white _search-validity"
                        style="width: 185px"
                      >
                        <option value="ALL">유효기간 전체</option>

                        <option value="1D">당일</option>

                        <option value="7D">7일</option>

                        <option value="15D">15일</option>

                        <option value="21D">21일</option>

                        <option value="1M">1개월</option>

                        <option value="3M">3개월</option>

                        <option value="1Y">1년</option>

                        <option value="NONE">없음</option>
                      </select>
                      <button
                        class="btn_S white _search-btn"
                        type="button"
                        @click.prevent="archiveDialog = '적용'"
                      >
                        적용
                      </button>
                    </div>
                  </div>

                  <div
                    id="ALL"
                    class="magic_list_area"
                    style="position: relative; height: 0px"
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'layerMagicticket'"
      id="layerMagicticket"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="탑승권 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 620px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>탑승권 안내</h4>
          <p class="pop_tit st3">
            아래 4가지 타입 중 소지하고 계시는 보딩패스를 제시하시면 매직보딩패스 서비스를 이용하실
            수 있습니다. <span class="col_brown">*이용 시 신분증을 함께 제시하시기 바랍니다.</span>
          </p>

          <div
            class="scroll_cont"
            tabindex="0"
          >
            <ol class="magic_agree mar_to20">
              <li>
                <div>
                  <strong>1. 모바일 탑승권</strong>
                  <span class="img"
                    ><img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_img4.jpg')"
                  /></span>
                  <p>
                    모바일 웹/앱의 모바일탑승권을 제시하시면<br />매직보딩패스로 이용 가능합니다.
                  </p>
                </div>
              </li>
              <li>
                <div>
                  <strong>2. 종이 탑승권</strong>
                  <span class="img"
                    ><img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_img1.jpg')"
                  /></span>
                  <p>
                    탑승권 부분을 절취하여 제시하시면<br />매직보딩패스로 이용 가능합니다. 이용
                    시<br />신분증을 함께 제시하시기 바랍니다.
                  </p>
                </div>
              </li>
              <li>
                <div>
                  <strong>3. 한국 국내선 키오스크 발급 탑승권</strong>
                  <span class="img"
                    ><img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_img2.jpg')"
                  /></span>
                  <p>
                    한국 국내선 키오스크 발급 탑승권을 제시하시면 매직보딩패스로 이용 가능합니다.
                  </p>
                </div>
              </li>
              <li>
                <div>
                  <strong>4. 온라인 체크인 시 이메일 보딩패스</strong>
                  <span class="img"
                    ><img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_img3.jpg')"
                  /></span>
                  <p>
                    홈페이지 및 모바일 웹/앱에서 인터넷 체크인을 하시는 경우 메일로 받으신 탑승권
                    양식을<br />출력하여 제시하시면 매직보딩패스로 이용<br />가능합니다.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
    <div
      v-if="popup === 'layerMagickeep'"
      id="layerMagickeep"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="모바일 탑승권 보관방법"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 670px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>모바일 탑승권 보관방법</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <ol class="magic_keep mar_to20">
              <li>
                <div>
                  <span class="img">
                    <img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_keep_img1.jpg')"
                    />
                  </span>
                  <strong>아시아나항공 앱 체크인 하시면, PASS 메뉴에 탑승권이 저장됩니다.</strong>
                  <p>
                    아시아나항공 앱을 통해 체크인 하시면 PASS 메뉴에 탑승권이 자동으로 저장됩니다.
                  </p>
                  <p>원하실 때 언제든 탑승권 확인이 가능하며, 별도 삭제 전까지 지속 보관됩니다.</p>
                </div>
              </li>
              <li>
                <div>
                  <span class="img">
                    <img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_keep_img2.jpg')"
                    />
                  </span>
                  <strong>아이폰 사용자의 경우, 애플 월렛 앱에서 탑승권 보관이 가능합니다. </strong>
                  <p>
                    모바일 웹/앱을 통해 체크인 후 iPhone 월렛 앱 (Apple Wallet)으로 탑승권 추가(혹은
                    탑승권 받기)하시면 탑승권이 월렛 앱에 저장됩니다.
                  </p>
                  <p>원하실 때 언제든 탑승권 확인이 가능하며, 별도 삭제 전까지 지속 보관됩니다.</p>
                </div>
              </li>
              <li>
                <div>
                  <span class="img">
                    <img
                      alt=""
                      :src="image('https://flyasiana.com/C/pc/image/sub/tour_magic_keep_img3.jpg')"
                    />
                  </span>
                  <strong
                    >탑승권의 스크린샷(캡처) 이미지로도 매직보딩패스 혜택 이용이 가능합니다.</strong
                  >
                  <p>
                    모바일 웹/앱을 통해 체크인 후 받으신 탑승권을 간편하게 스크린샷(캡쳐) 하여
                    사용하셔도 매직보딩패스 혜택이 가능합니다.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
    <div
      v-if="popup === 'layerMagicAgree'"
      id="layerMagicAgree"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="이용규정"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>이용규정</h4>
          <div
            class="gray_box border3"
            tabindex="0"
          >
            <ul class="list_type10 pad_to15">
              <li>
                <span class="num">1)</span>
                <span
                  >아시아나항공의 "매직보딩패스" 프로그램 (이하 프로그램)은 아시아나항공 탑승권
                  원본을 가지고 있는 승객에게만 혜택을 드리는 프로그램입니다.(공동 운항 편은
                  적용되지 않습니다.)</span
                >
              </li>
              <li>
                <span class="num">2)</span>
                <span
                  >탑승권은 본인만 사용 가능하며, 제휴사별로 이용가능한 탑승권 종류 및 유효기간이
                  상이하므로 반드시 확인하여 주시기 바랍니다.</span
                >
              </li>
              <li>
                <span class="num">3)</span>
                <span
                  >아시아나항공 제휴업체 (이하 제휴업체)로부터 혜택을 받기 위해서는, 지불하기 전
                  탑승권 혜택요청과 함께 탑승권 원본과 사진이 있는 공식적인 신분증을 제시하셔야
                  합니다. 특히 호텔, 골프장 및 일부 식당의 경우 사전 예약을 하셔야 하며, 예약시
                  탑승권 사용을 사전에 알려야 합니다.</span
                >
              </li>
              <li>
                <span class="num">4)</span>
                <span
                  >아시아나항공은 제휴업체에서 제공하는 혜택 및 서비스, 물품의 질에 대하여 보장하지
                  않으므로 이용에 착오 없으시기 바랍니다.</span
                >
              </li>
              <li>
                <span class="num">5)</span>
                <span
                  >제휴사에서 제공하는 혜택 및 정보 내용은 제휴사의 사정에 따라 사전예고 없이 변경,
                  취소, 종료될 수 있으므로, 반드시 사전에 제휴사에 관련 내용을 문의하신 뒤 이용해
                  주시기 바랍니다. (사전에 제휴사로 문의 및 확인하지 않으신 상태에서 발생한 이용
                  불편이나 혜택 변경, 종료 등에 대한 불만 등은 당사에서 책임지지 않으며, 제휴사로
                  직접 문의 및 불만을 접수해주셔야 합니다.)</span
                >
              </li>
              <li>
                <span class="num">6)</span>
                <span>아시아나항공은 사전 고지 없이 프로그램을 변경하거나 종료할 수 있습니다.</span>
              </li>
              <li>
                <span class="num">7)</span>
                <span>제공되는 할인 및 혜택은 다른 할인 및 혜택과 중복되어 적용되지 않습니다.</span>
              </li>
            </ul>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
    <div
      v-if="popup === 'layerMagicAffiliation1'"
      id="layerMagicAffiliation1"
      class="layer_wrap layer_magic_affiliation"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="매직보딩패스 아시아나항공 탑승권으로 누리는 다양한 제휴사 할인 혜택"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1180px; height: 760px; top: 464.5px"
      >
        <div
          class="pop_magicboading_wrap"
          tabindex="0"
        >
          <div
            class="pop_header type2"
            style="display: none"
          >
            <h3 class="tit">
              매직보딩패스
              <span class="sub">아시아나항공 탑승권으로 누리는 다양한 제휴사 할인 혜택</span>
            </h3>
          </div>
          <div class="pop_cont">
            <div class="affiliation_img">
              <div
                style="
                  position: relative;
                  overflow: hidden;
                  width: 1180px;
                  height: 760px;
                  direction: ltr;
                "
              >
                <ul>
                  <li>
                    <img
                      id="_layer-img"
                      src=""
                      alt=""
                    />
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="affiliation_info"
              style="position: relative; width: 550px; height: 760px; background: #fff; z-index: 2"
            >
              <div class="magic_affiliation_top">
                <p
                  id="_layer-partner"
                  class="title _layer-data"
                >
                  제휴사명
                  <a
                    href="#"
                    class="btn_move"
                    @click.prevent="archiveDialog = '이동'"
                    ><span class="hidden">이동</span></a
                  >
                </p>
                <div class="info_category mar_to10">
                  <span
                    id="_layer-nation"
                    class="_layer-data"
                  ></span>
                  <span
                    id="_layer-city"
                    class="_layer-data"
                  ></span>
                </div>
              </div>
              <div class="magic_affiliation_cont">
                <div
                  class="scroll_cont3"
                  tabindex="0"
                >
                  <p
                    id="_layer-benefit"
                    class="type_title _layer-data"
                  >
                    혜택
                  </p>

                  <p class="fsz_23 col_black mar_b10">이용가능 탑승권</p>
                  <div
                    id="_layer-board-pass"
                    class="mar_b20 _layer-data"
                  ></div>

                  <p class="fsz_23 col_black mar_b10">이용 안내</p>
                  <div
                    id="_layer-use-info"
                    class="mar_b20 _layer-data"
                  >
                    <ul class="list_type2 mar_b20">
                      <li class="mar_bo0 _layer-data"></li>
                    </ul>
                  </div>

                  <p class="fsz_23 col_black mar_b10">제휴사 소개</p>
                  <div
                    id="_layer-partner-intro"
                    class="mar_b20 _layer-data"
                  >
                    <p class="mar_b20"></p>
                  </div>

                  <p class="fsz_23 col_black mar_b10">주소/지점 정보 및 연락처</p>
                  <div
                    id="_layer-contract"
                    class="mar_b20 _layer-data"
                  >
                    <ul class="list_type2 mar_b20">
                      <li class="mar_bo0"></li>
                    </ul>
                  </div>

                  <p class="fsz_23 col_black mar_b10 _etc_data">기타 참고사항</p>
                  <div
                    id="_layer-etc"
                    class="mar_b20 _layer-data _etc_data"
                  ></div>
                </div>
              </div>
            </div>
            <div class="affiliation_line">
              <p
                id="_layer-job"
                class="_layer-data"
              ></p>
            </div>
            <a
              class="img_fold"
              href="#"
              @click.prevent="archiveDialog = '접기'"
              ><span class="hidden">접기</span></a
            >
          </div>
        </div>

        <div class="box_share_pop toggle_event_wrap">
          <a
            class="btn_share42 btn_toggle_event"
            title="SNS 선택 열기"
            href="#"
            @click.prevent="archiveDialog = '공유하기'"
            >공유하기</a
          >
          <div class="box_share_sns">
            <ul>
              <li>
                <a
                  title="facebook공유하기_새창"
                  class="btn_facebook42"
                  href="#"
                  @click.prevent="archiveDialog = 'facebook공유하기'"
                  >facebook공유하기</a
                >
              </li>
              <li>
                <a
                  title="twitter공유하기_새창"
                  class="btn_twitter42"
                  href="#"
                  @click.prevent="archiveDialog = 'twitter공유하기'"
                  >twitter공유하기</a
                >
              </li>

              <li>
                <a
                  title="kakaostory공유하기_새창"
                  class="btn_kakao42"
                  href="#"
                  @click.prevent="archiveDialog = 'kakaoTalk공유하기'"
                  >kakaoTalk공유하기</a
                >
              </li>
            </ul>
          </div>
        </div>
        <a
          id="_layer-mail"
          class="btn_email_white"
          href="#"
          @click.prevent="archiveDialog = '이메일보내기'"
        >
          <span class="hidden">이메일보내기</span></a
        >
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
  </AppOriginalGuide>
</template>
