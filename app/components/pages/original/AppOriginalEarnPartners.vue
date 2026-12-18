<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import cards from '~/data/preserved-card-partners.json'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const activeCategory = ref('HOME')
const customerService = ref(0)
const selectedCard = ref('')
const card = computed(() => cards.find((item) => item.id === selectedCard.value))
function openCard(id: string) {
  if (!cards.some((item) => item.id === id)) return
  selectedCard.value = id
  popup.value = 'layerPopup'
}
const selected = ref<Record<string, number>>({
  'controls-0': 0,
  'controls-1': 0,
  'controls-2': 0,
  'faq-0': 0,
  'faq-1': 0,
  'faq-2': 0,
  'faq-3': 0,
  'faq-4': 1,
  'faq-5': 0,
  'faq-6': 0,
  'faq-7': 0,
})
function openLegalNotice() {
  selected.value['controls-0'] = 2
  popup.value = 'layerNotice'
}
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
function showNotice() {
  archiveDialog.value = '조회 안내'
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container full_type apply"
    :popup="popup"
    @close="popup = ''"
  >
    <div class="savingmall_wrap">
      <div class="tab_wrap3 mar_to50">
        <div class="content">
          <div class="saving_inner">
            <ul class="tab_head t6_icon2">
              <li
                :class="{ on: activeCategory === 'HOME' }"
                data-tab="HOME"
              >
                <a
                  href="#home"
                  :aria-selected="activeCategory === 'HOME'"
                  :title="activeCategory === 'HOME' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="activeCategory = 'HOME'"
                  ><span>공지사항</span></a
                >
              </li>

              <li
                :class="{ on: activeCategory === 'CREDITCARD' }"
                data-tab="CREDITCARD"
              >
                <a
                  href="#creditcard"
                  :aria-selected="activeCategory === 'CREDITCARD'"
                  :title="activeCategory === 'CREDITCARD' ? '선택됨' : undefined"
                  style="height: 63px"
                  @click.prevent="activeCategory = 'CREDITCARD'"
                  ><span>신용카드</span></a
                >
              </li>
            </ul>
          </div>
        </div>
        <div class="tab_content">
          <div
            v-show="activeCategory === 'HOME'"
            class="tab_cont"
            :class="{ on: activeCategory === 'HOME' }"
            data-tab="HOME"
          >
            <div class="inner">
              <div class="content">
                <div class="saving_inner">
                  <h4 class="hidden">HOME</h4>
                  <div class="saving_visual_box">
                    <div class="ui_slider gallery-top saving_visual_slide ui_sliderhorizontal">
                      <div class="ui_slider_area"></div>
                      <div class="swiper_control white">
                        <div
                          class="swiper-pagination swiper-pagination-clickable swiper-pagination-bullets"
                        >
                          <a
                            class="swiper-pagination-bullet swiper-pagination-bullet-active"
                            href="#"
                            aria-disabled="true"
                            tabindex="-1"
                            @click.prevent=""
                            ><span class="hidden">1번째 슬라이드</span></a
                          >
                        </div>
                        <a
                          class="btn_stop"
                          href="#"
                          aria-disabled="true"
                          tabindex="-1"
                          @click.prevent=""
                          ><span class="hidden">정지</span></a
                        >
                      </div>
                    </div>

                    <div class="saving_visual_thumbs">
                      <div class="ui_slider gallery-thumbs ui_slidervertical">
                        <div class="ui_slider_area"></div>
                        <div class="swiper-pagination"></div>
                      </div>
                    </div>
                  </div>

                  <div
                    id="curr_month_add"
                    class="title_wrap_type3"
                  >
                    <h4 class="fl">이달의 추가 적립 제휴사</h4>
                    <div class="fr">
                      <button
                        class="btn_bookmark"
                        type="button"
                        @click.prevent="navigateTo('/login?return=/guide/earn-partners')"
                      >
                        즐겨찾는 제휴사 보기 <span>활성</span>
                      </button>
                    </div>
                  </div>

                  <br />
                  <div
                    id="container"
                    class="container full_type apply"
                  >
                    <div class="savingmall_wrap">
                      <div class="tab_wrap3 mar_to50">
                        <div class="content">
                          <div class="saving_inner">
                            <div
                              id="m_use_notice"
                              class="usemall_notice"
                            >
                              <h4 class="title">공지사항</h4>
                              <div class="notice_summary_list usemall_notice_list">
                                <ul id="noticeList">
                                  <li>
                                    <span class="txt_notice">공지</span
                                    ><a
                                      class="ellipsis"
                                      target="_blank"
                                      title="새창"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202610150002530864',
                                        )
                                      "
                                      >마일리지 적립 제휴 종료 안내</a
                                    ><span class="date">2026.10.29</span>
                                  </li>
                                  <li>
                                    <span class="txt_notice">공지</span
                                    ><a
                                      class="ellipsis"
                                      target="_blank"
                                      title="새창"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202506200002525385',
                                        )
                                      "
                                      >마일리지 적립 제휴 종료 안내 (SK텔링크, Marriott Bonvoy)</a
                                    ><span class="date">2025.06.20</span>
                                  </li>
                                  <li>
                                    <span class="txt_notice">공지</span
                                    ><a
                                      class="ellipsis"
                                      target="_blank"
                                      title="새창"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202505210002524991',
                                        )
                                      "
                                      >마일리지 적립 제휴 종료 안내 (허츠, 익스피디아, 호텔스닷컴,
                                      힐튼, IHG)</a
                                    ><span class="date">2025.05.21</span>
                                  </li>
                                  <li>
                                    <span class="txt_notice">공지</span
                                    ><a
                                      class="ellipsis"
                                      target="_blank"
                                      title="새창"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202505130002524936',
                                        )
                                      "
                                      >마일리지 적립 제휴 종료 안내 (SK렌터카, 롯데렌터카,
                                      와이파이도시락, AGL, 오쿠라니코호텔)</a
                                    ><span class="date">2025.05.14</span>
                                  </li>
                                  <li>
                                    <span class="txt_notice">공지</span
                                    ><a
                                      class="ellipsis"
                                      target="_blank"
                                      title="새창"
                                      href="#"
                                      @click.prevent="
                                        go(
                                          'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202505120002524900',
                                        )
                                      "
                                      >마일리지 적립 제휴 종료 안내 (아고다, 부킹닷컴, 트립닷컴,
                                      렌탈카스닷컴, 알라모, 내셔널)</a
                                    ><span class="date">2025.05.12</span>
                                  </li>
                                </ul>
                              </div>
                              <div
                                class="paging"
                                style=""
                              >
                                <button
                                  id="firstPage"
                                  class="btn_first"
                                  type="button"
                                  :disabled="true"
                                  @click.prevent="archiveDialog = '처음'"
                                >
                                  <span class="hidden">처음</span>
                                </button>
                                <button
                                  id="prevPage"
                                  class="btn_prev"
                                  type="button"
                                  :disabled="true"
                                  @click.prevent="archiveDialog = '이전'"
                                >
                                  <span class="hidden">이전</span>
                                </button>
                                <span id="pageNumbers"
                                  ><a
                                    class="_pagerNo on"
                                    href="#"
                                    @click.prevent="archiveDialog = '1'"
                                    >1</a
                                  ><a
                                    class="_pagerNo"
                                    href="#"
                                    @click.prevent="archiveDialog = '2'"
                                    >2</a
                                  ><a
                                    class="_pagerNo"
                                    href="#"
                                    @click.prevent="archiveDialog = '3'"
                                    >3</a
                                  ><a
                                    class="_pagerNo"
                                    href="#"
                                    @click.prevent="archiveDialog = '4'"
                                    >4</a
                                  ></span
                                >
                                <button
                                  id="nextPage"
                                  class="btn_next"
                                  type="button"
                                  @click.prevent="archiveDialog = '다음'"
                                >
                                  <span class="hidden">다음</span>
                                </button>
                                <button
                                  id="lastPage"
                                  class="btn_last"
                                  type="button"
                                  @click.prevent="archiveDialog = '맨끝'"
                                >
                                  <span class="hidden">맨끝</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    id="DIV_PARTNER_HOME"
                    class="earn_list"
                  >
                    <ul class="list_col"></ul>
                  </div>

                  <div class="gray_box5 btnXS mar_to20">
                    <div class="fl">
                      <p class="text_type7">
                        아시아나 마일리지 적립몰의 상품주문, 배송 및 환불의 의무와 책임은 해당
                        쇼핑몰에 있습니다.
                      </p>
                    </div>
                    <div class="fr">
                      <button
                        class="btn_popup"
                        type="button"
                        @click="openLegalNotice"
                      >
                        책임의 한계와 법적 고지
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            v-show="activeCategory === 'CREDITCARD'"
            class="tab_cont"
            :class="{ on: activeCategory === 'CREDITCARD' }"
            data-tab="CREDITCARD"
          >
            <div class="inner">
              <h4 class="hidden">신용카드</h4>
              <div class="content">
                <div class="saving_inner">
                  <h4 class="hidden">신용카드</h4>
                  <div class="title_wrap_type3">
                    <h4 class="fl">신용카드</h4>
                  </div>
                  <div class="visual_banner small_type ban_creditcard">
                    <div class="banner_cont">
                      <p>
                        국내외 최상의 아시아나클럽 마일리지 제휴사들과 함께 고객 여러분께서 더욱 더
                        많은 혜택과 실속 있는 서비스를 받아 보실 수 있도록 다양한 할인과 마일리지
                        적립혜택을 제공하고 있습니다.
                      </p>
                    </div>
                  </div>

                  <div class="partner_list_wrap1">
                    <div style="margin-bottom: 35px"></div>

                    <ul class="partner_list">
                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000019"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000019')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/5cb50453-8066-4115-801b-54a9a8426e99.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">KB국민카드</span>
                            <span class="desc">1,500원당 2~3마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000034"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000034')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180416/a439174a-a5f0-42ec-86e3-808eeaf3510b.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">광주은행</span>
                            <span class="desc">1,000원당 1마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000035"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000035')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/c85db59b-501a-4039-a34a-885af328a8a1.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">NH농협카드</span>
                            <span class="desc">1,000원당 최대 3마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000032"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000032')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20220722/2ab7e82e-43a5-4b09-8d50-ec73b707e64f.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">롯데카드</span>
                            <span class="desc">1,000원당 최대 2마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000028"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000028')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/4c4c71ec-1ce5-4e3a-a9a1-cce3022f1e64.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">비씨카드</span>
                            <span class="desc"
                              >바로카드, 우리은행, IBK기업은행, 제주은행, 부산/경남은행,
                              SC제일은행</span
                            >
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000030"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000030')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20220623/d06eabc1-1071-4300-95e4-db050bc52ad0.png',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">삼성카드</span>
                            <span class="desc"> </span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000021"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000021')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20220722/41d73dfb-976d-4dac-b698-1564471a0127.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">신한카드</span>
                            <span class="desc"> </span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000037"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000037')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180416/0f032e65-1c2c-4861-9089-41064eb291ae.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">JB전북은행</span>
                            <span class="desc">1,000원당 최대 5마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000031"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000031')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/45b586d0-512f-456e-8ab9-3f8cc6cbca45.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">하나카드</span>
                            <span class="desc">1,000원당 최대 5마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000027"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000027')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/b11d26aa-342c-4669-9dbe-d656eeab9983.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">한국씨티은행</span>
                            <span class="desc">1,500원당 1마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_PEA_0000000000000029"
                            href="#"
                            @click.prevent="openCard('PEA_0000000000000029')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20180330/056523fe-787e-4e17-8025-375b487b4c86.jpeg',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">현대카드</span>
                            <span class="desc">1,000원당 0.8~1마일</span>
                          </a>
                        </div>
                      </li>

                      <li>
                        <div class="partner_box">
                          <a
                            id="btn_layerPopup_CM201907300001143704"
                            href="#"
                            @click.prevent="openCard('CM201907300001143704')"
                          >
                            <div class="alliance_logo">
                              <img
                                alt=""
                                :src="
                                  image(
                                    'https://ozimg.flyasiana.com/temp/image/20190930/536468ab-543f-49ff-b8ad-450b2c8125ab.png',
                                  )
                                "
                              />
                            </div>
                            <span class="partner_name">우체국체크카드</span>
                            <span class="desc">2,500원당 1마일 </span>
                          </a>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div class="gray_box">
                    <h5>이용방법</h5>
                    <ul class="list_type2">
                      <li>
                        카드 사용에 대한 마일리지는 각 카드사에 따라 적립 시점이 상이하며,
                        일반적으로 청구 금액을 결제한 후 7~10 일 내에 회원님의 신용카드 하단에
                        기재된 아시아나클럽 회원 구좌에 자동 적립됩니다.
                      </li>
                      <li>
                        카드사별 자체 규정에 의거하여 징수하는 소정의 연회비는 아시아나항공과
                        무관합니다.
                      </li>
                      <li>
                        신용카드 등급(ex.골드카드, 플래티늄카드)은 신용카드사 자격 기준에 따른
                        등급을 의미하며, 아시아나클럽 우수회원 자격과 무관합니다.
                      </li>
                      <li>
                        제휴카드 상품 및 적립기준은 해당 카드사의 사정으로 변경, 판매중단 될 수
                        있습니다.
                      </li>
                      <li>
                        상기 언급된 사항 이외에 세부 운영규정은 각 카드사마다 다를 수 있으므로
                        자세한 내용은 신용카드사 고객센터로 문의 바랍니다.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            class="tab_cont"
            data-tab="LIFE"
          >
            <div class="inner">
              <h4 class="hidden">라이프</h4>
              <div class="content">
                <div class="saving_inner">
                  <h4 class="hidden">라이프</h4>
                  <div class="title_wrap_type3">
                    <h4 class="fl">라이프</h4>
                    <div class="fr">
                      <button
                        class="btn_bookmark"
                        type="button"
                        @click.prevent="navigateTo('/login?return=/guide/earn-partners')"
                      >
                        즐겨찾는 제휴사 보기 <span>비활성</span>
                      </button>
                    </div>
                  </div>
                  <div
                    id="DIV_PARTNER_LIFE"
                    class="earn_list earn_list3"
                  >
                    <ul class="list_col3"></ul>
                  </div>
                  <button
                    id="BTN_MORE_LIFE"
                    class="btn_mare_view"
                    style="display: none"
                    type="button"
                    @click.prevent="archiveDialog = '더보기'"
                  >
                    더보기
                  </button>
                </div>
              </div>

              <div class="content">
                <div class="saving_inner">
                  <div class="gray_box5 btnXS mar_to20">
                    <div class="fl">
                      <p class="text_type7">
                        아시아나 마일리지 적립몰의 상품주문, 배송 및 환불의 의무와 책임은 해당
                        쇼핑몰에 있습니다.
                      </p>
                    </div>
                    <div class="fr">
                      <button
                        class="btn_popup"
                        type="button"
                        @click="openLegalNotice"
                      >
                        책임의 한계와 법적 고지
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            class="tab_cont"
            data-tab="ALL"
          >
            <div class="inner">
              <div
                id="divSearch"
                class="saving_inner"
              >
                <h4 class="mar_b30 mar_to0">전체 제휴사</h4>

                <form
                  id="frmAll"
                  name="frmAll"
                  @submit.prevent="showNotice()"
                ></form>

                <div class="title_wrap_type3 mar_to20">
                  <div class="fl over_hidden">
                    <select
                      id="select_searchCateCd"
                      title="select"
                      class="white fl"
                      style="width: 180px"
                    >
                      <option value="all">제휴분류 전체</option>

                      <option value="SHOPPING">쇼핑</option>

                      <option value="TRAVEL">여행</option>

                      <option value="LIFE">라이프</option>

                      <option value="POINT">포인트 전환</option>
                    </select>
                    <div class="total_search_input fl alliance_search">
                      <div class="inner">
                        <div class="row">
                          <input
                            id="input_searchText"
                            type="text"
                            class="totalSearchInput"
                            placeholder="제휴사명을 입력하세요"
                            title="제휴사명"
                            autocomplete="off"
                          />
                          <a
                            id="searchBtn"
                            href="#"
                            class="btn_search"
                            @click.prevent="archiveDialog = '검색'"
                            ><span class="hidden">검색</span></a
                          >
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="fr">
                    <button
                      id="BTN_ALL_BOOKMARK"
                      class="btn_bookmark"
                      type="button"
                      @click.prevent="navigateTo('/login?return=/guide/earn-partners')"
                    >
                      즐겨찾는 제휴사 보기 <span>선택 안됨</span>
                    </button>
                  </div>
                </div>
                <div class="mar_to20 alliance_clause_wrap">
                  <span id="divSearchResult">
                    <p class="fl col_black">
                      <span
                        id="spanSearchCount"
                        class="col_red"
                        >0</span
                      >개의 제휴사가 있습니다.
                    </p>
                  </span>
                  <div
                    id="searchOrderGrp"
                    class="alliance_clause"
                  >
                    <a
                      id="searchOrder1"
                      class="on"
                      href="#"
                      @click.prevent="archiveDialog = '가나다순'"
                      >가나다순</a
                    >
                    <a
                      id="searchOrder2"
                      class=""
                      href="#"
                      @click.prevent="archiveDialog = 'ABC순'"
                      >ABC순</a
                    >
                  </div>
                </div>

                <table
                  id="searchDataList"
                  class="table_list mar_to20"
                  style="display: none"
                >
                  <caption>
                    <strong>제휴사 표</strong>

                    <p>제휴사명,분류,기본적립,추가적립,고객센터로 구성된 표입니다.</p>
                  </caption>
                  <colgroup>
                    <col style="width: 76px" />
                    <col style="width: 163px" />
                    <col style="width: 193px" />
                    <col style="width: 147px" />
                    <col style="width: 202px" />
                    <col style="width: auto" />
                    <col style="width: 150px" />
                  </colgroup>
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        colspan="3"
                      >
                        제휴사명
                      </th>
                      <th scope="col">분류</th>
                      <th scope="col">기본적립</th>
                      <th scope="col">추가적립</th>
                      <th scope="col">고객센터</th>
                    </tr>
                  </thead>
                  <tbody id="resultDataList"></tbody>
                </table>

                <div
                  id="noData"
                  class="border_box"
                  style="display: none"
                >
                  <p class="icon_empty">
                    <strong class="fsz_23">입력하신 제휴사가 없습니다.</strong><br />
                    정확한 제휴사명을 확인하시고 다시 검색해주세요.
                  </p>
                </div>

                <div
                  id="DIV_PAGING"
                  class="paging"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'LayerPopupCard1'"
      id="LayerPopupCard1"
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
        style="width: 420px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4></h4>
          <div
            class="scroll_cont"
            style="text-align: center"
          >
            <img
              style="width: 50%"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240220/82d31c85-6d25-4270-bad4-d1529cec29a9.png',
                )
              "
            />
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
      v-if="popup === 'LayerPopupCard2'"
      id="LayerPopupCard2"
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
        style="width: 420px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4></h4>
          <div
            class="scroll_cont"
            style="text-align: center"
          >
            <img
              style="width: 50%"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240220/a2cb3654-dccc-4034-a836-19c79dc4d0a1.png',
                )
              "
            />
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
      v-if="popup === 'layerNotice'"
      id="layerNotice"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="이용안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <div class="tab_wrap3 mar_to30">
            <ul class="tab_head t3">
              <li :class="{ on: selected['controls-0'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 0"
                  :title="selected['controls-0'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 0"
                  ><span>이용안내</span></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 1"
                  :title="selected['controls-0'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 1"
                  ><span>유의사항</span></a
                >
              </li>
              <li :class="{ on: selected['controls-0'] === 2 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-0'] === 2"
                  :title="selected['controls-0'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-0'] = 2"
                  ><span>책임의 한계와 법적 고지</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['controls-0'] === 0"
                class="tab_cont _tab"
                :class="{ on: selected['controls-0'] === 0 }"
              >
                <div class="inner">
                  <h4 class="hidden">이용안내</h4>
                  <div
                    class="scroll_cont"
                    tabindex="0"
                  >
                    <h4>마일리지 적립몰 이용안내</h4>
                    <h5 class="mar_to0">마일리지 적립몰이란?</h5>
                    <p class="pop_tit st3">
                      마일리지 적립몰 이용 시 아시아나 마일리지 적립이 가능한 아시아나클럽 회원
                      전용몰
                    </p>
                    <h5 class="mar_to40">이용방법</h5>
                    <div class="tab_wrap5">
                      <div class="tab_head">
                        <ul>
                          <li :class="{ on: selected['controls-1'] === 0 }">
                            <a
                              style="height: 44px"
                              href="#"
                              :aria-selected="selected['controls-1'] === 0"
                              :title="selected['controls-1'] === 0 ? '선택됨' : undefined"
                              @click.prevent="selected['controls-1'] = 0"
                              >PC</a
                            >
                          </li>
                          <li :class="{ on: selected['controls-1'] === 1 }">
                            <a
                              style="height: 44px"
                              href="#"
                              :aria-selected="selected['controls-1'] === 1"
                              :title="selected['controls-1'] === 1 ? '선택됨' : undefined"
                              @click.prevent="selected['controls-1'] = 1"
                              >MOBILE</a
                            >
                          </li>
                        </ul>
                      </div>
                      <div class="tab_content">
                        <div
                          v-show="selected['controls-1'] === 0"
                          class="tab_cont"
                          :class="{ on: selected['controls-1'] === 0 }"
                        >
                          <div class="inner">
                            <h4 class="hidden">PC</h4>
                            <div class="icon_row type01 bor_gray">
                              <ul>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">01</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>마일리지 적립몰 접속</dt>
                                      <dd class="col_gray mar_to15">
                                        아시아나항공 홈페이지 內 마일리지 적립몰 접속
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="마일리지 적립몰 접속 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_pc_01.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">02</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>제휴사 선택 및 제휴사 홈페이지 이동</dt>
                                      <dd class="col_gray mar_to15">
                                        마일리지 적립몰 &gt; 제휴사를 선택하여 해당 제휴사
                                        홈페이지로 이동<br />ex) 신세계몰
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="제휴사 선택 및 제휴사 홈페이지 이동 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_pc_02.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">03</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>마일리지 적립몰 헤더 확인</dt>
                                      <dd class="col_gray mar_to15">
                                        제휴사 홈페이지 상단에 아시아나항공 마일리지 적립몰 헤더가
                                        있는지 확인
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="마일리지 적립몰 헤더 확인 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_pc_03.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">04</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>아시아나클럽 회원번호 입력</dt>
                                      <dd class="col_gray mar_to15">
                                        본인의 아시아나클럽 회원번호(숫자 9자리)입력<br />ex) 11번가
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="아시아나클럽 회원번호 입력 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_pc_04.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">05</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>마일리지 적립 확인</dt>
                                      <dd class="col_gray mar_to15">
                                        아시아나항공 홈페이지(마이아시아나 &gt; 마일리지 &gt;
                                        마일리지 적립/사용 내역)에서 마일리지 적립 확인
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="마일리지 적립 확인 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_pc_05.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </div>
                            <p class="mar_to20 col_gray">
                              아시아나 마일리지 적립몰을 경유하여 제휴사 홈페이지에서 제휴 상품을
                              이용하신 경우, 이용일 기준 익월 말일 경에 아시아나항공 홈페이지
                              (마이아시아나 &gt; 마일리지 &gt; 마일리지 적립/사용 내역)에서 마일리지
                              적립 결과를 확인 하실 수 있습니다. 제휴사별 자세한 마일리지 적립시점은
                              제휴사 홈페이지 이동&gt; 이용안내 팝업에서 확인 가능하십니다.
                            </p>
                          </div>
                        </div>
                        <div
                          v-show="selected['controls-1'] === 1"
                          class="tab_cont"
                          :class="{ on: selected['controls-1'] === 1 }"
                        >
                          <div class="inner">
                            <h4 class="hidden">MOBILE</h4>
                            <div class="icon_row type01 bor_gray">
                              <ul>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">01</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>마일리지 적립몰 접속</dt>
                                      <dd class="col_gray mar_to15">
                                        아시아나항공 홈페이지 內 마일리지 적립몰 접속
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="마일리지 적립몰 접속 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_m_01.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">02</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>제휴사 선택 및 제휴사 홈페이지 이동</dt>
                                      <dd class="col_gray mar_to15">
                                        마일리지 적립몰 &gt; 제휴사를 선택하여 해당 제휴사
                                        홈페이지로 이동<br />ex) 신세계몰
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="제휴사 선택 및 제휴사 홈페이지 이동 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_m_02.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                    <p class="col_red mar_to20">
                                      * 아시아나 마일리지 적립몰의 경우, PC전용 제휴사와 모바일 입점
                                      제휴사가 상이한 점 참고하여 이용 부탁드립니다.
                                    </p>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">03</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>아시아나클럽 회원번호 입력</dt>
                                      <dd class="col_gray mar_to15">
                                        제휴사쇼핑몰에서 결제 시 본인의 ‘아시아나클럽 회원번호‘(숫자
                                        9자리)를 입력<br />ex) 신세계몰
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="아시아나클럽 회원번호 입력 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_m_03.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                                <li>
                                  <div class="ico_wrap">
                                    <span class="num">04</span>
                                  </div>
                                  <div class="txt_wrap">
                                    <dl>
                                      <dt>마일리지 적립 확인</dt>
                                      <dd class="col_gray mar_to15">
                                        아시아나항공 홈페이지 (마이아시아나 &gt; 마일리지 &gt;
                                        마일리지 적립/사용 내역)에서 마일리지 적립 확인
                                      </dd>
                                    </dl>
                                    <div class="mar_to50">
                                      <img
                                        alt="마일리지 적립 확인 참고"
                                        :src="
                                          image(
                                            'https://flyasiana.com/C/pc/image/club/useinfo_m_04.jpg',
                                          )
                                        "
                                      />
                                    </div>
                                  </div>
                                </li>
                              </ul>
                            </div>
                            <p class="mar_to20 col_gray">
                              아시아나 마일리지 적립몰을 경유하여 제휴사 홈페이지에서 제휴 상품을
                              이용하신 경우, 이용일 기준 익월 말일 경에 아시아나항공 홈페이지
                              (마이아시아나 &gt; 마일리지 &gt; 마일리지 적립/사용 내역)에서 마일리지
                              적립 결과를 확인 하실 수 있습니다. 제휴사별 자세한 마일리지 적립시점은
                              제휴사 홈페이지 이동 &gt; 이용안내 팝업에서 확인 가능하십니다.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                v-show="selected['controls-0'] === 1"
                class="tab_cont _tab"
                :class="{ on: selected['controls-0'] === 1 }"
              >
                <div class="inner">
                  <h4>유의사항</h4>
                  <h4 class="hidden">유의사항</h4>
                  <div
                    class="scroll_cont"
                    tabindex="0"
                  >
                    <p class="gray_box5">
                      <span class="text_type1"
                        >마일리지 적립몰은 아시아나클럽 회원님께 다양한 제휴를 통해 마일리지 적립
                        혜택 제공하는 통신판매 중개자로서, 제휴 상품의 가격/배송/취소 및 제휴 사이트
                        회원가입/인증 등의 모든 서비스는 해당 제휴사의 책임하에 운영됩니다. 마일리지
                        적립몰의 제휴사 입점 현황은 제휴사 사정에 따라 변경 및 중단될 수 있으며, 그
                        내용은 홈페이지를 통해 사전공지 드리겠습니다.</span
                      >
                    </p>
                    <h5 class="mar_to30">1. 반드시 마일리지 적립몰을 통해 제휴사에 접속</h5>
                    <ul class="list_type3">
                      <li>
                        '마일리지 적립몰 모바일'에서 'PC버전 홈페이지'로 접속 시 마일리지 적립이
                        불가합니다. 모바일을 통해서 마일리지 적립몰 모바일 웹으로 접속하여 모바일
                        전용 입점 제휴사에서 이용할 경우 마일리지 적립이 가능합니다.
                      </li>
                      <li>
                        마일리지 적립몰과 다른 사이트( 제휴사 직접 접속, 네이버 지식쇼핑, 가격비교
                        사이트 등)를 같이 이용하시는 경우는 마일리지 적립몰 접속 경로 인지 오류 등의
                        제휴사 정책에 따라 아시아나 마일리지 적립이 불가할 수 있습니다.
                      </li>
                      <li>
                        마일리지 적립몰 방문 전에 다른 사이트를 통하거나 이미 장바구니에 담겨 있는
                        상품을 마일리지 적립몰을 경유해서 결제만 진행하시거나, 마일리지 적립몰을
                        경유해서 장바구니에 상품을 담은 후 다른 사이트를 통해서 결제를 하는 경우는
                        제휴사 정책에 따라 아시아나 마일리지 적립이 불가할 수 있습니다. 반드시
                        마일리지 적립몰을 경유하여 장바구니 담기 및 결제를 완료해 주세요.
                      </li>
                    </ul>

                    <h5 class="mar_to30">2. 이용 전 확인해 주세요!</h5>
                    <ul class="list_type3 mar_to20">
                      <li>
                        아시아나클럽 회원번호를 팝업창을 통해 입력해야 하는 제휴사의 경우, 팝업 차단
                        기능이 설정되어 있다면 아시아나클럽 회원번호 입력창이 뜨지않아 마일리지
                        적립이 불가능한 상황이 발생됩니다. 따라서, 팝업 차단 설정을 해지하여 주시기
                        바랍니다.
                      </li>
                      <li>
                        마일리지 적립몰 이용 시, 반드시 열려있던 인터넷 창을 모두 닫고, 새 창을
                        띄워주시기 바랍니다. 또한 마일리지 적립 오류 방지를 위해 상단의 ＇도구＇
                        &gt; ＇인터넷 옵션＇에서 ＇쿠키 삭제＇를 설정해 주시기 바랍니다.
                      </li>
                      <li>
                        아시아나클럽 회원이면서 해당 제휴사 홈페이지 회원이셔야 마일리지 적립 혜택을
                        받으실 수 있습니다.회원이 아니신 경우 반드시 아시아나클럽 회원 및 해당
                        제휴사 회원에 사전 가입을 해 주시기 바랍니다.
                      </li>
                      <li>
                        마일리지 적립을 위해서는 결제 단계에서 '본인'의 정확한 아시아나클럽 회원번호
                        숫자 9자리를 입력하여 주시기 바랍니다.마일리지는 회원 본인의 아시아나클럽
                        회원번호로만 적립이 가능합니다. 타인의 회원번호를 입력하는 경우에는
                        “아시아나클럽 회원 약관 일반규정 제7조, 제8조＂에 의거 실적이 취소될 수
                        있습니다.
                      </li>
                      <li>
                        본인의 실수로 아시아나클럽 회원번호를 입력하지 않았거나, 회원번호를 잘못
                        입력하였을 경우, 아시아나항공 및 제휴사는 누락 마일리지에 대하여 책임지지
                        않습니다.* 미입력/오입력된 아시아나클럽 회원번호에 대하여 사후 입력(결제
                        완료 이후) 또는 정정 요청 시 마일리지 적립 불가
                      </li>
                      <li>
                        마일리지 적립몰을 경유하였더라도 회원님 컴퓨터가 악성코드 또는 바이러스에
                        감염되어 있는 경우, 마일리지 적립이 불가능할 수 있습니다. 따라서, 최신 백신
                        프로그램을 통한 정기적 검사로 악성코드 및 바이러스 감염 예방에 만전을 기하여
                        주시기 바랍니다.
                      </li>
                    </ul>
                    <h5 class="mar_to30">3. 마일리지 적립창 확인 방법</h5>
                    <p class="pop_tit st3 col_gray55">
                      마일리지 적립몰을 경유하여 제휴사 홈페이지로 접속한 경우, 상단에 마일리지
                      적립몰 헤더가 보여야 정상 접속 건에 해당되어 마일리지 적립 혜택이
                      적용됩니다.<br />
                      (단, G마켓, 옥션, 롯데홈쇼핑의 경우는 다를 수 있으므로 아래와 같이 내용을
                      확인하여 주시기 바랍니다.)
                    </p>
                    <ul class="list_type3 mar_to10">
                      <li>
                        <span class="fo_bol">G마켓, 옥션</span><br />
                        상품별 구성 페이지에 따라 상단에 헤더가 없을 수 있으나, 올바른 구매경로인
                        경우는 결제 완료 후 최종 단계에서 회원번호 입력 팝업창이
                        나타납니다.(마일리지 적립몰 이전에 타 사이트를 방문하는 등 올바른 구매경로에
                        해당되지 않는 경우에는 회원번호 입력창 나오지 않음)
                      </li>
                      <li>
                        <span class="fo_bol">롯데홈쇼핑</span><br />
                        롯데홈쇼핑은 상단에 마일리지 적립몰 헤더가 있더라도 주문화면에서
                        아시아나클럽 회원번호 입력 box가 나타나지 않을 수 있습니다. 이 경우 모든
                        창을 닫고, 쿠키값 삭제 후 ( 도구 &gt; 인터넷옵션 &gt; 쿠키 삭제 ) 마일리지
                        적립몰을 통해 롯데홈쇼핑을 재접속하여 쇼핑하여 주시기 바랍니다.
                      </li>
                    </ul>
                    <h5 class="mar_to30">4. 누락 마일리지 확인 방법</h5>
                    <ul class="list_type3">
                      <li>
                        아시아나항공은 통신판매중개자로서 마일리지 적립몰을 경유하여 제휴사에서
                        구매하신 내역 확인은 불가합니다.
                        <ul>
                          <li class="no_bullet">
                            * 제휴사 이용 완료에 따른 마일리지 적립 결과에 대한 확인만 가능합니다.
                          </li>
                          <li class="no_bullet">
                            * 아시아나 마일리지 적립몰을 경유하여 제휴사 홈페이지에서 제휴 상품을
                            이용하신 경우, 이용일 기준 익월 말일 경에 아시아나항공 홈페이지
                            (마이아시아나 &gt; 마일리지 &gt; 마일리지 적립/사용 내역)에서 마일리지
                            적립 결과를 확인 하실 수 있습니다. 제휴사별 자세한 마일리지 적립시점은
                            제휴사 홈페이지 이동&gt; 이용안내 팝업에서 확인 가능하십니다.
                          </li>
                        </ul>
                      </li>
                      <li>
                        마일리지 누락 건이 있을 경우, 구매하신 제휴사 고객센터를 통해
                        ‘아시아나항공’을 통한 구매 건이 맞으신지 “구매 경로”를 확인하여 주시기
                        바랍니다.
                        <ul>
                          <li class="no_bullet">
                            * 마일리지 적립 대상에서 제외되는 상황이나 상품 품목에 대해서는 마일리지
                            적립몰 홈페이지 內 PC웹 이용안내 &gt; 마일리지 적립 불가 상품 안내에
                            공지되어 있습니다. 구매 전 반드시 확인하여 주시기 바랍니다.
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div
                v-show="selected['controls-0'] === 2"
                class="tab_cont _tab"
                :class="{ on: selected['controls-0'] === 2 }"
              >
                <div class="inner">
                  <h4 class="hidden">3번째 탭</h4>
                  <h4>책임의 한계와 법적 고지</h4>
                  <h5>아시아나항공 '마일리지 적립몰' 책임의 한계와 법적고지 안내</h5>
                  <ul class="list_type3 mar_to10">
                    <li>
                      아시아나항공은 국내외의 신뢰도 있는 제휴사들과 제휴를 통해 아시아나클럽
                      회원에게 아시아나항공 홈페이지내 마일리지 적립몰에서 해당 제휴사 홈페이지로의
                      링크 서비스를 제공합니다.
                    </li>
                    <li>
                      마일리지 적립몰에 입점한 모든 제휴사의 상품 및 서비스는 제휴사의 책임하에
                      독자적으로 관리 운영됩니다.
                    </li>
                    <li>
                      아시아나항공은 판매업체의 활동, 제휴사에서 제공되는 상품이나 서비스, 또는
                      게재되는 내용 (가격, 구성, 이미지 등), 제휴사로의 접속 및 접속불능 등으로 인한
                      어떠한 손해, 손실, 상해 등 아시아나클럽 회원과 제휴사 사이에 이루어지는 일체의
                      사항에 대하여 어떠한 책임이나 의무를 부담하지 않습니다.
                    </li>
                    <li>
                      마일리지 적립몰을 통하여 제공되는 입점 제휴사의 상품이나 서비스에 대한 문의 및
                      고객불만 사항은 각 제휴사의 고객센터를 통하여 문의하여 주시기 바랍니다.
                    </li>
                    <li>
                      마일리지는 입점한 제휴사 홈페이지에 로그인 및 이용하신 회원 본인의 구좌로만
                      적립 가능하며, 그렇지 않은 경우 아시아나클럽 회원 약관 일반규정 제 7조, 제
                      8조에 의거, 실적을 취소 및 정정할 수 있습니다. 회원번호 미입력, 오입력 건에
                      대해서는 누락 마일리지 적립이 불가합니다.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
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
      v-if="popup === 'layerDisabled'"
      id="layerDisabled"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="적립불가상품"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>적립불가상품</h4>
          <div class="tab_wrap3">
            <ul class="tab_head t3">
              <li :class="{ on: selected['controls-2'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-2'] === 0"
                  :title="selected['controls-2'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-2'] = 0"
                  ><span>쇼핑</span></a
                >
              </li>

              <li :class="{ on: selected['controls-2'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-2'] === 1"
                  :title="selected['controls-2'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-2'] = 1"
                  ><span>여행</span></a
                >
              </li>

              <li :class="{ on: selected['controls-2'] === 2 }">
                <a
                  href="#"
                  :aria-selected="selected['controls-2'] === 2"
                  :title="selected['controls-2'] === 2 ? '선택됨' : undefined"
                  @click.prevent="selected['controls-2'] = 2"
                  ><span>라이프</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['controls-2'] === 0"
                class="tab_cont"
                :class="{ on: selected['controls-2'] === 0 }"
              >
                <div class="inner">
                  <div
                    class="scroll_cont2"
                    tabindex="0"
                  >
                    <h4 class="hidden">쇼핑</h4>
                    <div class="faq_acco_wrap">
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-0']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-0'])"
                            @click.prevent="selected['faq-0'] = selected['faq-0'] ? 0 : 1"
                            >오픈마켓<span class="btn_faq_toggle">{{
                              selected['faq-0'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-0'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>적립불가상품 오픈마켓 표</strong>
                              <p>
                                제휴사,마일리지 적립 대상 제외
                                상품,G마켓,옥션,11번가(쇼핑),인터파크쇼핑로 구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  제휴사
                                </th>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  마일리지 적립 대상 제외 상품
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  G마켓
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      상품권, 티켓, 공연, 영화, 회원권, 여행, 레저, 호텔, 숙박,
                                      항공권, 보험 서비스 상품, 금, 은 등 환금성 상품 / 기프트 카드
                                      / 사진 인화 상품 / 소셜에서 구매한 상품 / 중고차 등 예약
                                      상품<br />
                                      /컴퓨터 사업자몰 상품 전체
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 <br />
                                      차감한 금액은 마일리지 적립 대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  옥션
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      백화점/제화상품권, 외식/미용/생활이용권, 순금9환금성상품),
                                      영화/공연/콘서트, 여행/레저/호텔/항공권, e콘텐츠몰, e쿠폰,
                                      옥션모바일, 중고장터&amp;개인장터, <br />
                                      보험잔존물, 입이 쇼핑, 도매시장 카테고리 및 대량구매(특판)
                                      상품 등은 <br />
                                      적립대상에서 제외됩니다.
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 <br />
                                      차감한 금액은 마일리지 적립 대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  11번가(쇼핑)
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      e쿠폰/상품권/순금 등 현금성 카테고리 상품 및
                                      차/음료/과자/가공식품 및 티켓(공연)<br />
                                      /도서/음반/DVD/여행/숙박/항공권/홈&amp;카/휴대폰샵/배달/아파트
                                      관리비 등<br />
                                      서비스 상품 및 이벤트 상품 등은 적립대상에서 제외됩니다.
                                    </li>
                                    <li>
                                      11번가 마일리지의 적립 기준은 부가세를 제외한 결제 금액
                                      기준으로 적립됩니다.
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 <br />
                                      차감한 금액은 마일리지 적립 대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  인터파크쇼핑
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      구매 결정을 하지 않은 상품, SK 브로드밴드 전용관
                                      상품,i포인트몰/마트 <br />
                                      /할인점/문화콘텐츠몰/모바일 기프티콘 상품, 타사 제휴 쿠폰을
                                      사용하여 <br />
                                      결제한 상품, 상품권/ 도서/음반DVD/마켓/티켓/공연/영화 <br />
                                      /스포츠/회원권/여행/호텔/항공권/홈서비스/가사/이사 상품 <br />
                                      및 보험 서비스 상품은 적립 대상에서 모두 제외됩니다.
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 <br />
                                      차감한 금액은 마일리지 적립 대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-1']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-1'])"
                            @click.prevent="selected['faq-1'] = selected['faq-1'] ? 0 : 1"
                            >종합쇼핑몰<span class="btn_faq_toggle">{{
                              selected['faq-1'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-1'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>적립불가상품 종합쇼핑몰 표</strong>
                              <p>
                                제휴사,마일리지 적립 대상 제외 상품,GS
                                SHOP,롯데닷컴,CJ온스타일,롯데홈쇼핑,신세계몰,AKmall,갤러리아몰로
                                구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  제휴사
                                </th>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  마일리지 적립 대상 제외 상품
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  GS SHOP
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      상품권 및 띠앗 쿠폰 등 유가증권 계열(GS보험샵), 금 관련 상품,
                                      일부 여행상품, 항공권, 패밀리사이트(ditto, 오하우, GS 보험샵,
                                      GS&amp;Point 등)
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  롯데닷컴
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      순금/상품권/도서/음반/공연, 영화/여행/항공권, 보험/롯데닷컴과
                                      도메인이 다른
                                      상품(마트/면세점/홈쇼핑/여행/도쿄홀릭/보험금융/티켓 등) LECS
                                      상품(유니클로/MUJI/나이키 스토어/푸마 스토어)기타 특정 이벤트
                                      상품
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  CJ온스타일
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      순금/상품권/영화/공연,
                                      보험/금융/여행/항공권/투어/분유/CJ온스타일과 도메인이 다른
                                      상품(오클락/퍼스트룩/슈대즐/스타일로산다/올리브영/라쿠텐/베이비오샵/오마트
                                      등)
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  롯데홈쇼핑
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      상품권/여행/도서, 보험/금융, 순금/쌀 등 환금성 상품,
                                      몰인몰(mall in mall) 상품 등 일부 상품 제외
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  신세계몰
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      비핸즈/바른손(청첩장), 포토센터(사진인화), 현대라이프(보험),
                                      신세계 상품권 카테고리 및 특정 이벤트 상품
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  AKmall
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      순금, 상품권, 여행, 도서, 해외구매대행, 웨딩, dcx, 항공, 보험,
                                      금융, 이사, 문화/교육서비스, 기타서비스, AK몰에서 지정하는
                                      특정품목, 기타 모든 제휴포인트/적립금을 이용하여 차감한 금액은
                                      마일리지 적립 대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  갤러리아몰
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>여행/기프트카드/상품권/예매권/순금 등 환금성 상품</li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-2']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-2'])"
                            @click.prevent="selected['faq-2'] = selected['faq-2'] ? 0 : 1"
                            >도서몰<span class="btn_faq_toggle">{{
                              selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>적립불가상품 도서몰 표</strong>
                              <p>
                                제휴사,마일리지 적립 대상 제외
                                상품,알라딘,인터파크도서,인터넷교보문고,YES24로 구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  제휴사
                                </th>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  마일리지 적립 대상 제외 상품
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  알라딘
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>배송비/포장비 금액은 마일리지 적립 대상에서 제외됩니다.</li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  인터파크도서
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      공연/영화/스포츠/항공/호텔/여행/중고도서/북마켓도서
                                      카테고리<br />
                                      <span class="col_brown2"
                                        >※ 인터파크도서와 인터파크쇼핑은 별도로 운영됨
                                        (인터파크도서의 Book, CD&amp;DVD, eBook 등의 상품은 현금
                                        결제금액이 1천 원 이상인 경우 모든 카테고리에서 마일리지
                                        적립 가능)</span
                                      >
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  인터넷교보문고
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      해외주문도서, 전집, 중고장터를 포함한 주문은 적립에서
                                      제외됩니다.
                                    </li>
                                    <li>
                                      배송비/포장비/교환권/기타 모든 제휴 포인트 및 적립금을
                                      이용하여 차감한 금액은 마일리지 적립대상에서 제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  YES24
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>공연예매/영화예매/웹소설,코믹/동영상 다운로드 상품</li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-3']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-3'])"
                            @click.prevent="selected['faq-3'] = selected['faq-3'] ? 0 : 1"
                            >생활/가전/마트/E-쿠폰<span class="btn_faq_toggle">{{
                              selected['faq-3'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-3'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>적립불가상품 생활/가전/마트 표</strong>
                              <p>
                                제휴사,마일리지 적립 대상 제외
                                상품,halfclub,이마트몰,굿데이굿플라워,라플라타플라워로 구성된
                                표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  제휴사
                                </th>
                                <th
                                  class="NamoSE_border_show"
                                  scope="col"
                                >
                                  마일리지 적립 대상 제외 상품
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  halfclub
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  이마트몰
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      적립몰 경유시 SSG의 등급혜택 및 일부 유형의 쿠폰은 사용이
                                      불가하며, 제휴포인트 적립은 가능합니다.
                                    </li>
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                    <li>
                                      비핸즈/바른손(청첩장), 포토센터(사진인화), 현대라이프(보험),
                                      신세계 상품권 카테고리 및 특정 이벤트 상품
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  굿데이굿플라워
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      배송비/포장비/할인쿠폰 차감 금액/기타 모든 제휴 포인트 및
                                      적립금을 이용하여 차감한 금액은 마일리지 적립 대상에서
                                      제외됩니다.
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                              <tr>
                                <th
                                  class="bg_gray NamoSE_border_show"
                                  scope="row"
                                >
                                  기프티쇼
                                </th>
                                <td>
                                  <ul class="list_type3">
                                    <li>
                                      백화점상품권(롯데, 신세계, 이마트, 현대, 롯데마트, 하이마트
                                      등), CU물품교환형 상품제외
                                    </li>
                                  </ul>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                v-show="selected['controls-2'] === 1"
                class="tab_cont"
                :class="{ on: selected['controls-2'] === 1 }"
              >
                <div class="inner">
                  <div
                    class="scroll_cont2"
                    tabindex="0"
                  >
                    <h4 class="hidden">여행</h4>
                    <table class="table_list taL">
                      <caption>
                        <strong>적립불가상품 여행 표</strong>
                        <p>
                          제휴사,마일리지 적립 대상 제외
                          상품,호텔엔조이,익스피디아,렌탈카스닷컴,롯데렌터카로 구성된 표입니다.
                        </p>
                      </caption>
                      <colgroup>
                        <col style="width: 160px" />
                        <col style="width: auto" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th
                            scope="col"
                            class="NamoSE_border_show"
                          >
                            제휴사
                          </th>
                          <th
                            scope="col"
                            class="NamoSE_border_show"
                          >
                            마일리지 적립 대상 제외 상품
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            호텔엔조이
                          </th>
                          <td>현지 지불결제 호텔은 제외 (온라인에서 결제완료한 호텔만 적립가능)</td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            익스피디아
                          </th>
                          <td>현지 지불결제 호텔은 제외 (온라인에서 결제완료한 호텔만 적립가능)</td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            아고다
                          </th>
                          <td>현지 지불결제 호텔은 제외 (온라인에서 결제완료한 호텔만 적립가능)</td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            렌탈카스닷컴
                          </th>
                          <td>
                            <ul class="list_type3">
                              <li>
                                현지 렌터카 업체를 통해 추가 Item을 직접 구매한 경우
                                <ul>
                                  <li>
                                    현지에서 여행자 보험, 유아용 카시트, 내비게이션, 편도비용 등
                                    별도 구매하는&nbsp;경우
                                  </li>
                                  <li>
                                    현지 렌터카 업체를 통해 차량 대여일을 추가로 연장할 경우 추가
                                    이용 요금에 관한 마일 적립 불가
                                  </li>
                                </ul>
                              </li>
                              <li>
                                차량 예약을 취소한 경우
                                <ul>
                                  <li>
                                    차량 대여 48시간 전부터 대여 시간 사이에 차량 예약을 취소한 경우
                                    (취소 수수료도 부과함)
                                  </li>
                                </ul>
                              </li>
                              <li>손해면책금환불 상품을 구매한 경우</li>
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            롯데렌터카
                          </th>
                          <td>24시간 미만 대여 시 마일리지 적립 불가</td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            Times Car Rental
                          </th>
                          <td>
                            <ul class="list_type3">
                              <li>아시아나 홈페이지가 아닌 다른경로로 예약 및 이용하신 경우</li>
                              <li>
                                마일리지 적립이 가능한 요금은 순수 차량 렌탈요금에한정하며 보험,
                                유아용 카시트 등 옵션 추가 요금은 대상 제외
                              </li>
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div
                v-show="selected['controls-2'] === 2"
                class="tab_cont"
                :class="{ on: selected['controls-2'] === 2 }"
              >
                <div class="inner">
                  <div
                    class="scroll_cont2"
                    tabindex="0"
                  >
                    <h4 class="hidden">라이프</h4>
                    <table class="table_list taL">
                      <caption>
                        <strong>적립불가상품 라이프 표</strong>
                        <p>제휴사,마일리지 적립 대상 제외 상품 현대랜탈케어로 구성된 표입니다.</p>
                      </caption>
                      <colgroup>
                        <col style="width: 160px" />
                        <col style="width: auto" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th
                            scope="col"
                            class="NamoSE_border_show"
                          >
                            제휴사
                          </th>
                          <th
                            scope="col"
                            class="NamoSE_border_show"
                          >
                            마일리지 적립 대상 제외 상품
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            현대렌탈케어
                          </th>
                          <td>
                            아시아나 마일리지 적립몰이 아닌 다른 경로로 상담 신청 및 계약한 고객은
                            적립 불가합니다.<br />
                            정수기, 공기청정기, 비데, 매트리스 외 일반 브랜드 가전은 적립 대상에서
                            제외되며,<br />
                            5,000마일리지는 이용일 기준 익월 말일경 적립됩니다.
                          </td>
                        </tr>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray NamoSE_border_show"
                          >
                            와이파이도시락
                          </th>
                          <td>
                            아시아나 마일리지 전용 예약페이지가 아닌 다른 경로로 예약 및 이용하신
                            경우<br />
                            마일리지 적립이 가능한 예약건은 순수 와이파이도시락 예약건에 한정하며,
                            기타 부가상품(도시락몰, 보험 등) 구매건은 대상 제외
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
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
      v-if="popup === 'layerCustomerCenter'"
      id="layerCustomerCenter"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="제휴사 고객센터"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="pop_cont">
          <h4>제휴사 고객센터</h4>
          <div class="scroll_cont">
            <div class="tab_wrap3">
              <ul class="tab_head t3">
                <li :class="{ on: customerService === 0 }">
                  <a
                    href="#"
                    :aria-selected="customerService === 0"
                    @click.prevent="customerService = 0"
                    ><span>쇼핑</span></a
                  >
                </li>
                <li :class="{ on: customerService === 1 }">
                  <a
                    href="#"
                    :aria-selected="customerService === 1"
                    @click.prevent="customerService = 1"
                    ><span>여행/라이프</span></a
                  >
                </li>
              </ul>
              <div class="tab_content">
                <div
                  v-show="customerService === 0"
                  class="tab_cont"
                  :class="{ on: customerService === 0 }"
                >
                  <div class="inner">
                    <h4 class="hidden">쇼핑</h4>

                    <div class="faq_acco_wrap">
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-4']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-4'])"
                            @click.prevent="selected['faq-4'] = selected['faq-4'] ? 0 : 1"
                            >오픈마켓<span class="btn_faq_toggle">{{
                              selected['faq-4'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: block"
                          :style="{ display: selected['faq-4'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>제휴사 고객센터 오픈마켓 표</strong>

                              <p>
                                제휴사,고객센터 전화번호,상담시간,G마켓,11번가,옥션로 구성된
                                표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th scope="col">제휴사</th>
                                <th scope="col">고객센터 전화번호</th>
                                <th scope="col">상담시간</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  G마켓
                                </th>
                                <td>1566-5701</td>
                                <td>평일 : 09:00~18:00 토요일/일요일/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  11번가
                                </th>
                                <td>1599-0110</td>
                                <td>평일 : 09:00~18:00 주말/공휴일 제외</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  옥션
                                </th>
                                <td>1588-0184</td>
                                <td>평일 : 09:00~18:00 주말/공휴일 휴무</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-5']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-5'])"
                            @click.prevent="selected['faq-5'] = selected['faq-5'] ? 0 : 1"
                            >종합쇼핑몰<span class="btn_faq_toggle">{{
                              selected['faq-5'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-5'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>제휴사 고객센터 종합쇼핑몰 표</strong>

                              <p>
                                제휴사,고객센터 전화번호,상담시간,롯데닷컴,현대몰,lululemon
                                Korea,신세계몰,AK mall,알리익스프레스,롯데온,Rimowa Korea,쿠팡,iHerb
                                Korea,YOOX,Mytheresa,CJ온스타일,파페치로 구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th scope="col">제휴사</th>
                                <th scope="col">고객센터 전화번호</th>
                                <th scope="col">상담시간</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  롯데닷컴
                                </th>
                                <td>1577-1110</td>
                                <td>평일 : 09:00~18:00 토요일 : 09:00~13:00 일요일/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  현대몰
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  lululemon Korea
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  신세계몰
                                </th>
                                <td>1588-4249</td>
                                <td>평일 : 08:00~20:00 주말/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  AK mall
                                </th>
                                <td>1588-2055</td>
                                <td>평일 : 08:00~20:00 주말/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  알리익스프레스
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180(아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  롯데온
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180(아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  Rimowa Korea
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  쿠팡
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180(아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  iHerb Korea
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  YOOX
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  Mytheresa
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  CJ온스타일
                                </th>
                                <td>1644-2525</td>
                                <td>평일 : 09:00~18:00 주말/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  파페치
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-6']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-6'])"
                            @click.prevent="selected['faq-6'] = selected['faq-6'] ? 0 : 1"
                            >도서몰<span class="btn_faq_toggle">{{
                              selected['faq-6'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-6'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>제휴사 고객센터 도서몰 표</strong>

                              <p>
                                제휴사,고객센터 전화번호,상담시간,알라딘,YES24,인터넷 교보문고로
                                구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th scope="col">제휴사</th>
                                <th scope="col">고객센터 전화번호</th>
                                <th scope="col">상담시간</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  알라딘
                                </th>
                                <td>1544-2514</td>
                                <td>평일 : 09:00~18:00 주말/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  YES24
                                </th>
                                <td>1544-3800</td>
                                <td>평일 : 09:00~18:00 토요일 : 09:00~13:00 일요일/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  인터넷 교보문고
                                </th>
                                <td>1544-1900</td>
                                <td>평일 : 09:00~18:00 주말/공휴일 휴무</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>

                      <div
                        class="faq_wrap"
                        :class="{ on: Boolean(selected['faq-7']) }"
                      >
                        <p class="acco_tit">
                          <a
                            href="#"
                            :aria-expanded="Boolean(selected['faq-7'])"
                            @click.prevent="selected['faq-7'] = selected['faq-7'] ? 0 : 1"
                            >생활/가전/마트<span class="btn_faq_toggle">{{
                              selected['faq-7'] ? '내용 접기' : '내용 펼치기'
                            }}</span></a
                          >
                        </p>
                        <div
                          class="acco_cont no_padding no_bg"
                          style="display: none"
                          :style="{ display: selected['faq-7'] ? 'block' : 'none' }"
                        >
                          <table class="table_list taL">
                            <caption>
                              <strong>제휴사 고객센터 생활/가전/마트 표</strong>

                              <p>
                                제휴사,고객센터
                                전화번호,상담시간,Pulmuone,크록스,지니집,굿데이굿플라워,시몬스침대,Swarovski,이마트몰로
                                구성된 표입니다.
                              </p>
                            </caption>
                            <colgroup>
                              <col style="width: 160px" />
                              <col style="width: 160px" />
                              <col style="width: auto" />
                            </colgroup>
                            <thead>
                              <tr>
                                <th scope="col">제휴사</th>
                                <th scope="col">고객센터 전화번호</th>
                                <th scope="col">상담시간</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  Pulmuone
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  크록스
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  지니집
                                </th>
                                <td>1544-6895</td>
                                <td></td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  굿데이굿플라워
                                </th>
                                <td>02-567-8038</td>
                                <td>평일 : 09:00~19:00 토요일 : 09:00~11:00 일요일/공휴일 휴무</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  시몬스침대
                                </th>
                                <td>1899-8182</td>
                                <td></td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  Swarovski
                                </th>
                                <td>1588-8180</td>
                                <td>1588-8180 (아시아나클럽 문의)</td>
                              </tr>

                              <tr>
                                <th
                                  scope="row"
                                  class="bg_gray"
                                >
                                  이마트몰
                                </th>
                                <td>1577-3419</td>
                                <td>평일 : 09:00~21:00 주말/공휴일 09:00~21:00</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  v-show="customerService === 1"
                  class="tab_cont"
                  :class="{ on: customerService === 1 }"
                >
                  <div class="inner">
                    <h4 class="hidden">여행</h4>

                    <table class="table_list taL">
                      <caption>
                        <strong>제휴사 고객센터 여행 표</strong>

                        <p>
                          제휴사,고객센터 전화번호,상담시간,익스피디아,KLOOK,알라모
                          렌터카,부킹닷컴,AGL (에이지엘),롯데렌터카,내셔널
                          렌터카,SK렌터카,호텔스닷컴,허츠
                          렌터카,트립닷컴,부킹닷컴,Rentalcars.com,아고다,SK텔링크로 구성된 표입니다.
                        </p>
                      </caption>
                      <colgroup>
                        <col style="width: 160px" />
                        <col style="width: 160px" />
                        <col style="width: auto" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th scope="col">제휴사</th>
                          <th scope="col">고객센터 전화번호</th>
                          <th scope="col">상담시간</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            익스피디아
                          </th>
                          <td>02-3480-0118</td>
                          <td>주중/주말 : 오전 9시 ~ 오후 7시</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            KLOOK
                          </th>
                          <td>1588-8180</td>
                          <td>1588-8180 (아시아나클럽 문의)</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            알라모 렌터카
                          </th>
                          <td>02-739-3110</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            부킹닷컴
                          </th>
                          <td>02-3483-3225</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            AGL (에이지엘)
                          </th>
                          <td>1577-0687</td>
                          <td>월~일 09:00-18:00 (점심시간 12:00-13:00)</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            롯데렌터카
                          </th>
                          <td>1588-1230</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            내셔널 렌터카
                          </th>
                          <td>02-739-3110</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            SK렌터카
                          </th>
                          <td>1599-9111</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            호텔스닷컴
                          </th>
                          <td>1588-8180</td>
                          <td>1588-8180 (아시아나클럽 문의)</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            허츠 렌터카
                          </th>
                          <td>02-6465-0315</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            트립닷컴
                          </th>
                          <td>1666-0060</td>
                          <td>
                            [해외+86 513-8918-6111] 24시간 연중 무휴 We offer 24/7 customer support.
                          </td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            부킹닷컴
                          </th>
                          <td>02-3483-3225</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            Rentalcars.com
                          </th>
                          <td>00798-14-800-8242</td>
                          <td>월~금/오전 8시 ~ 오후 11시 (한국시간 기준)</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            아고다
                          </th>
                          <td>1566-6888</td>
                          <td>
                            1566-6888(아시아나회원 전용) 02-6022-2433(숙박관련 문의)
                            krservice@agoda.com(마일리지관련 문의)
                          </td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            SK텔링크
                          </th>
                          <td>1599-3508</td>
                          <td>평일 10:00 ~ 18:00 (휴일 및 공휴일 제외)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div
                  v-show="customerService === 1"
                  class="tab_cont"
                  :class="{ on: customerService === 1 }"
                >
                  <div class="inner">
                    <h4 class="hidden">라이프</h4>

                    <table class="table_list taL">
                      <caption>
                        <strong>제휴사 고객센터 라이프 표</strong>

                        <p>
                          제휴사,고객센터 전화번호,상담시간,DB손해보험,와이파이도시락,삼성화재
                          다이렉트,KB손해보험,KB손해보험로 구성된 표입니다.
                        </p>
                      </caption>
                      <colgroup>
                        <col style="width: 160px" />
                        <col style="width: 160px" />
                        <col style="width: auto" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th scope="col">제휴사</th>
                          <th scope="col">고객센터 전화번호</th>
                          <th scope="col">상담시간</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            DB손해보험
                          </th>
                          <td>1600-0100</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            와이파이도시락
                          </th>
                          <td>1566-9070</td>
                          <td>24시간</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            삼성화재 다이렉트
                          </th>
                          <td>1600-5008</td>
                          <td>평일 09시 ~ 18시</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            KB손해보험
                          </th>
                          <td>1544-0077</td>
                          <td>(평일) 09:00~18:00</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            KB손해보험
                          </th>
                          <td>1644-6955</td>
                          <td>(평일) 09:00~18:00</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div
                  v-show="customerService === 2"
                  class="tab_cont"
                  :class="{ on: customerService === 2 }"
                >
                  <div class="inner">
                    <h4 class="hidden">포인트 전환</h4>

                    <table class="table_list taL">
                      <caption>
                        <strong>제휴사 고객센터 포인트 전환 표</strong>

                        <p>
                          제휴사,고객센터 전화번호,상담시간,OK캐쉬백,H.Point,PAYCO,BMW
                          Coin,SKM&amp;S 베네피아,e-제너두,L.POINT로 구성된 표입니다.
                        </p>
                      </caption>
                      <colgroup>
                        <col style="width: 160px" />
                        <col style="width: 160px" />
                        <col style="width: auto" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th scope="col">제휴사</th>
                          <th scope="col">고객센터 전화번호</th>
                          <th scope="col">상담시간</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            OK캐쉬백
                          </th>
                          <td>1599-0512</td>
                          <td>월~금, 09:00~18:00</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            H.Point
                          </th>
                          <td>1800-2800</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            PAYCO
                          </th>
                          <td>1544-6891</td>
                          <td>평일, 10:00~19:00</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            BMW Coin
                          </th>
                          <td>080-700-8000</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            SKM&amp;S 베네피아
                          </th>
                          <td>1566-9955</td>
                          <td>평일 09:00~18:00 (주말 및 공휴일 제외)</td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            e-제너두
                          </th>
                          <td>1899-0522</td>
                          <td></td>
                        </tr>

                        <tr>
                          <th
                            scope="row"
                            class="bg_gray"
                          >
                            L.POINT
                          </th>
                          <td>1899-8900</td>
                          <td></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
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
      v-if="popup === 'layerPopup' && card"
      id="layerPopup"
      class="layer_wrap cardlistPopup"
      style="display: block"
      role="dialog"
      aria-modal="true"
      :aria-label="card.name"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 436.5px"
      >
        <div class="aff_topbox">
          <div class="inner">
            <div class="text_wrap">
              <h4 id="_partner_name">{{ card.name }}</h4>
              <p
                id="_partner_introduce"
                class="desc"
              >
                {{ card.description }}
              </p>
            </div>
            <div class="logobox">
              <div
                id="_alliance_logo"
                class="alliance_logo"
              >
                <img
                  :src="image(card.logo)"
                  :alt="card.name"
                />
              </div>
            </div>
          </div>
        </div>
        <div class="pop_cont">
          <div
            id="_partner_info"
            class="scroll_cont2"
            tabindex="0"
          >
            <p class="original-guide__unavailable">
              카드별 상세 혜택과 약관은 보존되지 않았습니다.
            </p>
            <table
              v-if="card.contact"
              class="table_list mar_to20"
            >
              <caption>
                {{
                  card.contact.name
                }}
                고객센터
              </caption>
              <tbody>
                <tr>
                  <th scope="row">홈페이지</th>
                  <td>
                    <a
                      :href="card.contact.homepage"
                      class="link_popup"
                      target="_blank"
                      rel="noopener noreferrer"
                      >{{ card.contact.homepage }}<span class="hidden"> 새창</span></a
                    >
                  </td>
                </tr>
                <tr>
                  <th scope="row">전화번호</th>
                  <td>{{ card.contact.phone }}</td>
                </tr>
              </tbody>
            </table>
            <p class="mar_to20">자세한 내용은 신용카드사 고객센터로 문의 바랍니다.</p>
          </div>
        </div>
        <a
          class="dim_close white"
          href="#"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
  </AppOriginalGuide>
</template>
