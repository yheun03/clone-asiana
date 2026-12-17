<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(2, Number(route.query.tab) || 0)))
const selected = ref<Record<string, number>>({ 'tab-0': 0 })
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
    <h3>기내식/음료</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col03">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/meals"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>비즈니스</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 1"
              to="/guide/meals?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>이코노미</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 2 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 2"
              to="/guide/meals?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>특별 기내식</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">비즈니스</h4>
          <h4 class="mar_to0">
            <div
              class="secession_banner"
              style="padding: 0px 0px 40px"
            >
              <button
                title="새창열림"
                type="button"
                @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202611110002531010')"
              >
                <img
                  alt="비즈니스 클래스 탑승 승객 대상 기내식 사전주문 서비스 시행 안내"
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/editor/image/20261118/4d5e6e2c-06fe-4ca9-b490-c992b6d31224.jpeg',
                    )
                  "
                />
              </button>
            </div>
            기내식 서비스
          </h4>
          <div class="inflight_wrap">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt=""
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_inflight10.png')"
                />
              </div>
              <div class="txt_desc_box">
                <dl>
                  <dt>최상급 재료와 고급스러운 식사 서비스</dt>
                  <dd>
                    한식과 고품격 서양식 메뉴로 격조 높은 서비스를 받으실 수 있습니다. <br />계절별
                    신선한 소재를 사용한 특선 메뉴를 기내에서 즐기시기 바랍니다.
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <h4>음료 서비스</h4>
          <div class="inflight_wrap">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt=""
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_inflight11.png')"
                />
              </div>
              <div class="txt_desc_box">
                <dl>
                  <dt>와인</dt>
                  <dt class="sub_title">세계 Top 소믈리에가 선정한 와인</dt>
                  <dd>
                    세계 Top 소믈리에(Sommelier)들이 직접 선정한 기내식에 어울리는 와인들을
                    서비스하고 있습니다. 최고급 샴페인을 포함한 다양한 레드, 화이트 와인, 각종
                    디저트<br />
                    와인까지 기내식 코스별 다양한 와인을 선택하여 드실 수 있습니다.<br />
                    와인 외에도 위스키, 진, 보드카, 꼬냑 등의 다양한 주류와 칵테일이 준비되어<br />
                    있습니다.
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <p class="mar_to20">
            * 운항노선 및 기종에 따라 홈페이지의 서비스 내용과 실제 기내에서 제공되는 서비스에
            차이가 있을 수 있습니다.
          </p>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">이코노미</h4>
          <h4 class="mar_to0">기내식 서비스</h4>
          <div class="inflight_wrap">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt=""
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_inflight13.png')"
                />
              </div>
              <div class="txt_desc_box">
                <dl>
                  <dt>다채로운 식사 서비스</dt>
                  <dd>
                    가시는 목적지에 따라 한식, 일식, 양식 등 다양한 종류의 <br />
                    특색 있는 기내식을 서비스하고 있습니다.
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div class="inflight_wrap">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt=""
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_inflight08.png')"
                />
              </div>
              <div class="txt_desc_box">
                <dl>
                  <dt>따뜻하고 트렌디한 기내식 [트래블 밀 : Travel meal]</dt>
                  <dd>
                    중국, 일본, 아시아 일부 노선에서는 트렌드에 맞춰 다양한 메뉴의 따뜻한 <br />
                    간편식 메뉴인 트래블 밀을 제공하고 있습니다.(2016년 7월부) 해당 구간에서는
                    <br />
                    음료 및 주류 서비스가 제한될 수 있습니다.
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <h4>음료 서비스</h4>
          <div class="inflight_wrap">
            <div class="inflight_box">
              <div class="img_box">
                <img
                  alt=""
                  :src="image('https://flyasiana.com/C/pc/image/sub/img_inflight11.png')"
                />
              </div>
              <div class="txt_desc_box">
                <dl>
                  <dt>항공 여행의 즐거움 [와인]</dt>
                  <dd>
                    이코노미 클래스의 와인은 가장 많은 고객이 시음하시는 만큼 대중적으로 <br />
                    선호하는 맛의 와인을 소믈리에가 선정하여 서비스하고 있습니다.<br />
                    프랑스, 칠레, 스페인, 남아공 등 다양한 산지의 와인이 구간에 따라 제공됩니다.
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <p class="mar_to20">
            * 운항노선 및 기종에 따라 홈페이지의 서비스 내용과 실제 기내에서 제공되는 서비스에
            차이가 있을 수 있습니다.
          </p>
          <div class="gray_box">
            <h5>개인 휴대 음식 취식 안내</h5>
            <ul class="list_type2">
              <li>
                반찬류, 일부 간식류를 비롯한 개인 휴대 음식 취식 시 냄새, 소음 등으로 인하여 주변
                손님에게 불편을 끼칠 수 있는 경우, 승무원의 안내에 따라 기내 취식이 제한될 수
                있습니다.
              </li>
              <li>
                기내에서는 승무원이 제공하는 알코올성 음료 이외에 개인적으로 소지하거나 기내에서
                구매한 주류는 드실 수 없습니다.
              </li>
              <li>컵라면 등 개인 소지의 음식 취식을 위한 뜨거운 물은 제공되지 않습니다.</li>
              <li>유아용 분유를 위한 뜨거운 물은 요청 시 기내에서 서비스됩니다.</li>
              <li>안전하고 쾌적한 항공 여행을 위해 손님 여러분의 협조를 부탁드립니다.</li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <h4 class="hidden">특별기내식</h4>
          <div class="visual_banner airplane_food small_type">
            <div class="banner_cont">
              아시아나항공에서는 IATA(International Air Transport Association) 기준에<br />
              의거하여 종교 및 병/의학적인 사유, 연령 등의 제한으로 일반적인 기내식을<br />
              드시지 못하시는 고객들을 위해 특별기내식 서비스를 제공하고 있습니다.
            </div>
          </div>
          <h4>신청방법</h4>
          <ul class="list_type2">
            <li>
              특별 기내식 예약주문
              <ul>
                <li>한국출발 → 아시아나항공 예약센터 (1588-8000)</li>
                <li>
                  해외출발 →
                  <button
                    data-cms-target="_blank"
                    data-cms-url="CM201802220000728519"
                    class="btn_XS white"
                    title="새 창 열림"
                    style="text-indent: 0px; vertical-align: inherit"
                    type="button"
                    @click.prevent="go('CM201802220000728519')"
                  >
                    지점연락처
                  </button>
                </li>
              </ul>
            </li>
            <li>
              특별 기내식은 기내식 제공 구간만 가능하며, 항공기 출발 24시간 전까지 주문 가능합니다.
            </li>
            <li>해외 출발편의 경우 현지 사정에 따라 주문이 가능하오니 양해 바랍니다.</li>
            <li>특별기내식 신청 고객은 업그레이드 스텐바이 신청 대상에서 제외됩니다.</li>
          </ul>
          <h4>땅콩 알레르기</h4>
          <div class="title_wrap_type3 mar_to0">
            <h5>기내식 및 기내환경</h5>
          </div>
          <ul class="list_type2">
            <li>
              기내식에 땅콩을 사용하지 않더라도 식품조리 시 땅콩기름이나 그 유사 성분이 함유된
              식재료가 사용될 수 있습니다.
            </li>
            <li>
              기내 환경의 특수성으로 인하여 비행 시 다른 손님의 땅콩 소지 및 취식을 금지하기
              어렵습니다.
            </li>
            <li>
              땅콩 성분이 항공기 통로나 좌석 또는 기내에 남아 있을 가능성도 있음을 양해하여 주시기
              바랍니다.
            </li>
          </ul>
          <div class="title_wrap_type3 mar_to30">
            <h5>여행 시 주의사항</h5>
          </div>
          <ul class="list_type2">
            <li>여행이 적합한지 의사와 충분히 상의해 주시기 바랍니다.</li>
            <li>
              항공 여행 시 여행 동반자는 유사 시 응급처치법을 실시하실 수 있어야 하며, 동반자 없이
              여행하신 경우 의사가 처방한 응급처치법을 직접 실시하실 수 있도록 준비해 주시기
              바랍니다.
            </li>
            <li>항공편 예약 시 직원에게 땅콩 알레르기가 있음을 알려 주시기 바랍니다.</li>
          </ul>
          <h4>특별 기내식 종류</h4>
          <div class="tab_area pc_type02">
            <div class="tab_indicator">
              <ul class="col05">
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
                    >종교식</a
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
                    >채식/과일식</a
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
                    >식이요법식</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 3 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 3"
                    :title="selected['tab-0'] === 3 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 3"
                    >기타</a
                  >
                </li>
                <li
                  class=""
                  :class="{ on: selected['tab-0'] === 4 }"
                >
                  <a
                    style="height: 47px"
                    href="#"
                    :aria-selected="selected['tab-0'] === 4"
                    :title="selected['tab-0'] === 4 ? '선택됨' : undefined"
                    @click.prevent="selected['tab-0'] = 4"
                    >유아식 및 어린이식</a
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
                <h4 class="hidden">종교식</h4>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >회교도식<br />
                        (Moslem Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        회교율법에 따라 준비되는 음식으로 돼지고기 및 알콜류를 사용하지 않습니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >힌두식<br />
                        (Hindu Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        쇠고기와 돼지고기를 사용하지 않은 힌두교의 관례, 힌두의 식사법, 믿음에 따라
                        준비된 요리입니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >유대교식<br />
                        (Kosher Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        유대교 율법에 따라 고유의 전통 의식을 치른 후 만들어진 음식으로 완제품으로
                        서비스됩니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >자이나교도식 채식<br />
                        (Vegetarian Jain Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        인도 스타일의 자이나교 관례를 따라 과일과 채소, 두부 등을 사용해 준비한
                        요리입니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >아시아/힌두식 채식<br />
                        (Asian/Hindu<br />
                        Vegetarian Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>유제품을 제한적으로 사용한 조미된 채식주의자 요리입니다.</p>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 1"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 1 }"
              >
                <h4 class="hidden">채식/과일식</h4>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >순수 채식<br />
                        (Vegan<br />
                        Vegetarian Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        육류 뿐 아니라 유제품, 달걀, 꿀 등을 사용하지 않은 엄격한 채소 요리입니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >서양식 채식<br />
                        (Vegetarian<br />
                        Lacto-ovo Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>육류, 생선류 등은 사용하지 않으며 계란, 유제품은 허용되어 조리합니다.</p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >동양식 채식<br />
                        (Vegetarian<br />
                        Oriental Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        중국 스타일로 준비한 채소 요리로 육류, 가금류, 달걀, 뿌리 또는 구근 채소 및
                        유제품을 사용하지 않은 요리입니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >과일식<br />
                        (Fruit Platter Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>신선한 과일로만 구성된 식사입니다.</p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >생채소식<br />
                        (Raw Vegetarian Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        채소식 중에서도 조리하지 않은 생채소와 생과일을 서비스 해드리는 메뉴입니다.
                      </p>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 2"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 2 }"
              >
                <h4 class="hidden">식이요법식</h4>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >저자극식<br />
                        (Bland Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        소화기 질환이 있으시거나 위 계통의 수술 후 드실 수 있는 소화하기 쉬운,
                        가벼운 식사입니다.
                      </p>
                      <p>
                        저지방 음식(지방 적은 고기, 닭고기)과 위에 부담이 적은 섬유질과 부드러운
                        양념을 사용합니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >당뇨식<br />
                        (Diabetic Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>당뇨병이 있으시거나 포도당 알러지가 있으신 분을 위한 식사입니다.</p>
                      <p>
                        완전 소맥분의 빵, 곡물, 신선한 과일, 채소를 사용하여 조리하며, 설탕과 꿀을
                        포함한 음식은 사용하지 않습니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >저지방/<br />
                        콜레스테롤 식<br />
                        (Low Fat Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>심장병이나 지방간 등의 질환이 있으신 분들을 위한 식사입니다.</p>
                      <p>
                        신선한 채소, 과일, 시리얼 등 고섬유질 제품을 사용하고 찌거나 삶는 조리법을
                        이용합니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >저열량식<br />
                        (Low Calorie Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>비만, 체중과다인 분을 위한 식사입니다.</p>
                      <p>
                        저지방고기, 유제품을 사용하며 신선한 과일, 채소, 시리얼 등 고섬유질 음식을
                        사용합니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >저염식<br />
                        (Low Sodium Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>고혈압, 간질환, 신장병이 있으신 분을 위한 식사입니다.</p>
                      <p>
                        소금, 고기육수, 가공스프, 케찹 등의 향신료를 피하고 신선한 과일, 채소, 저염
                        음식재료를 사용하여 조리합니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >유당 제한식<br />
                        (Lactose Intolerant Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>유당 알레르기가 있으신 분들을 위한 식사입니다.</p>
                      <p>
                        두유, 코코넛우유를 사용하고 신선한 과일, 채소, 고기, 가금류를 사용하여
                        조리합니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >글루텐 제한식<br />
                        (Gluten-Intolerant Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        글루텐에 대한 장 질환이 있으시거나 밀(소맥분)에 대한 알러지가 있으신 분들을
                        위한 식사입니다.
                      </p>
                      <p>
                        밀이 아닌 감자, 쌀, 콩 등에서 만들어진 전분을 사용하며 채소, 과일, 계란,
                        고기, 생선 등을 사용하여 조리합니다.
                      </p>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 3"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 3 }"
              >
                <h4 class="hidden">기타</h4>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >해산물식<br />
                        (Seafood Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>해산물을 선호하시는 손님을 위한 식사입니다.</p>
                    </dd>
                  </dl>
                </div>
              </div>
              <div
                v-show="selected['tab-0'] === 4"
                class="tab_cate"
                :class="{ on: selected['tab-0'] === 4 }"
              >
                <h4 class="hidden">유아식 및 어린이식</h4>
                <div class="line_row_wrap bor_no">
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >유아식<br />
                        (Baby Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>만2세미만 영유아를 위한 서비스로, 유아식이 제공됩니다.</p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >유아식<br />
                        (Toddler Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        서울 출발편에 한해, 만2세미만 영유아에게 영양가 있는 진밥 메뉴가
                        제공됩니다.<br />
                        단, 일부 단거리 구간의 경우 간단한 영유아용 간식이 제공됩니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >유아용 어린이식<br />
                        (Child Meal for Infant)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        어린이식 취식이 가능한 만2세 미만 영유아를 위한 식사로 준비된 어린이식 기본
                        메뉴가 제공됩니다.
                      </p>
                    </dd>
                  </dl>
                  <dl class="line_row">
                    <dt>
                      <span class="tit"
                        >어린이식<br />
                        (Child Meal)</span
                      >
                    </dt>
                    <dd class="col_black">
                      <p>
                        만12세 이하의 어린이 손님을 위한 서비스로, 서울 출발편에서는 총 4가지
                        메뉴(떡갈비와 맛밥, 치킨너겟과 새우볶음밥, 오므라이스와 소시지, 미트볼과
                        파스타) 중 한가지를 선택하실 수 있으며, 일부 단거리 구간은 샌드위치1종만
                        제공됩니다.<br />
                        부산발 및 해외 출발편에서는 준비된 어린이식 기본 메뉴가 제공됩니다.
                      </p>
                    </dd>
                  </dl>
                </div>
                <p class="sub mar_to20">
                  * 해외 출발편은 현지 사정에 따라 메뉴가 달리 제공됨을 양해 부탁드립니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
