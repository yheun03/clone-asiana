<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(2, Number(route.query.tab) || 0)))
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
    <h3>스타얼라이언스/제휴항공사</h3>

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
              to="/guide/partner-mileage"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>스타얼라이언스 적립 안내</span></NuxtLink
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
              to="/guide/partner-mileage?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>제휴항공사 마일리지 적립안내</span></NuxtLink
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
              to="/guide/partner-mileage?tab=2"
              :title="activeTab === 2 ? '선택됨' : undefined"
              ><span>공동운항 마일리지 적립 안내</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">스타얼라이언스 적립 안내</h4>
          <div
            class="secession_banner"
            style="padding: 20px 0px"
          >
            <button
              title="새창 열림"
              type="button"
              @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202610120002530836')"
            >
              <img
                alt="제휴항공사 및 스타얼라이언스 마일리지 제휴 종료 안내 3"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20261014/a475d67d-38ad-4806-8225-aea318ea893c.jpeg',
                  )
                "
              />
            </button>
          </div>
          <ul class="list_type2">
            <li>
              스타얼라이언스 항공사 탑승 시에도 아시아나클럽 마일리지를 적립하실 수 있습니다.
              스타얼라이언스 항공사 탑승 시 적립되는 마일리지는 탑승항공사와 전자항공권(e-ticket)의
              예약 클래스 기준으로 적립되며 마일리지는 아시아나클럽 회원등급 승급 대상에 포함됩니다.
            </li>
          </ul>
          <h4>스타얼라이언스 적립 안내</h4>
          <ul class="list_type2 mar_to20">
            <li>
              2026년 10월 16일 ~ 12월 16일 탑승 건에 대한 적립 신청은 2026년 12월 16일 오후
              6시(한국시간 기준)까지 가능합니다. 스타얼라이언스 탈퇴 일정에 따라 별도의 적립
              종료일이 적용되어 2026년 10월 15일 탑승 건까지의 적립 신청은 마감되었습니다. 탑승일별
              상세 기한과 방법은 공지사항을 확인해 주시기 바랍니다. [<a
                title="새창 열림"
                class="link"
                href="#"
                @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202610120002530836')"
                >바로가기</a
              >]
            </li>
            <li>
              기존 마일리지 적립 기준 및 방법과 다르게 운영되며, 마일리지 적립과 관련하여 상기 안내
              사항이 모든 기존 기준보다 최우선으로 적용됩니다.
            </li>
            <li>
              스타얼라이언스 항공사 탑승 건(2026년 10월 16일 ~ 12월 16일)은 탑승 당일분부터
              아시아나클럽 마일리지 적립 신청이 가능합니다.
            </li>
            <li>
              신청 후 마일리지 적립 확인은 약 3~5일 정도의 기간이 소요됩니다. 단, 마일리지가
              누락되는 경우가 불가피하게 발생할 수 있으므로 마일리지 적립이 확인될 때까지 탑승권
              원본 또는 항공권(원본 또는 사본, 전자항공권의 경우 여정안내서)을 보관하여 주시기
              바랍니다. 두 가지 증빙 중 하나만 제출하실 경우 마일리지 적립이 불가할 수 있습니다.
            </li>
            <li>
              아시아나클럽 회원님께서 다른 항공사의 멤버십 프로그램에 가입하신 경우 예약 시
              마일리지를 적립할 항공사를 선택하셔야 합니다. 동일한 구간에 대해서 아시아나클럽
              마일리지를 적립하시면 타 항공사 회원 계좌에는 적립하실 수 없습니다.(한 번 적립된
              마일리지는 다른 항공사로 마일리지를 전환하실 수 없습니다.)
            </li>
          </ul>
          <div class="partner_list_wrap">
            <h4>스타얼라이언스 항공사별 적립율</h4>
            <ul
              id="starPartnerList"
              class="partner_list"
            >
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0562"
                    href="#"
                    @click.prevent="archiveDialog = '에게안항공, A3 Aegean Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/ee1409b2-768b-45e0-938e-b401dcdf267f.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에게안항공, A3</span>
                    <span class="desc">Aegean Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0537"
                    href="#"
                    @click.prevent="archiveDialog = '에어캐나다, AC Air Canada'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/de36a869-ac42-4251-a438-be0d24195f98.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에어캐나다, AC</span>
                    <span class="desc">Air Canada</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0539"
                    href="#"
                    @click.prevent="archiveDialog = '에어인디아, AI Air India'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20240111/df1ac963-4e30-4217-8977-b4f64c635042.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에어인디아, AI</span>
                    <span class="desc">Air India</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0554"
                    href="#"
                    @click.prevent="archiveDialog = '아비앙카항공, AV Avianca'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20231124/ab4de637-fa67-4d46-adad-d24965a75a45.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">아비앙카항공, AV</span>
                    <span class="desc">Avianca</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0543"
                    href="#"
                    @click.prevent="archiveDialog = '에바항공, BR Eva Air'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/5694dc75-9585-4c3d-8e8a-db8da645fa08.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에바항공, BR</span> <span class="desc">Eva Air</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0536"
                    href="#"
                    @click.prevent="archiveDialog = '에어차이나, CA Air China'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/51adfeb7-1272-4dc1-a618-b959a61d1a11.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에어차이나, CA</span>
                    <span class="desc">Air China</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0552"
                    href="#"
                    @click.prevent="archiveDialog = '코파항공, CM Copa Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/cc5c308b-6faa-4a04-ac42-205fc30cbdea.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">코파항공, CM</span>
                    <span class="desc">Copa Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0551"
                    href="#"
                    @click.prevent="archiveDialog = '에티오피아항공, ET Ethiopian Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20240726/863633cf-b069-4377-93b8-b064b057eb65.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에티오피아항공, ET</span>
                    <span class="desc">Ethiopian Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0560"
                    href="#"
                    @click.prevent="archiveDialog = '루프트한자, LH Lufthansa'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20190918/dc16f975-72f1-4935-81f2-d04fc6c7750b.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">루프트한자, LH</span>
                    <span class="desc">Lufthansa</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0549"
                    href="#"
                    @click.prevent="archiveDialog = 'LOT 폴란드항공, LO LOT Polish Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180410/a0ec4525-b4ce-4836-b49d-a324759d4cb0.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">LOT 폴란드항공, LO</span>
                    <span class="desc">LOT Polish Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0559"
                    href="#"
                    @click.prevent="archiveDialog = '스위스항공, LX Swiss Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/84f4e511-b092-442c-962a-8a577c6ad304.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">스위스항공, LX</span>
                    <span class="desc">Swiss Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0545"
                    href="#"
                    @click.prevent="archiveDialog = '이집트에어, MS Egypt Air'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/3672f743-51b8-4995-b050-2a3185b2226d.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">이집트에어, MS</span>
                    <span class="desc">Egypt Air</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0550"
                    href="#"
                    @click.prevent="archiveDialog = '전일본공수, NH All Nippon Airways'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/5a3bbe24-83cc-40e2-bc1e-85e51c84d31e.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">전일본공수, NH</span>
                    <span class="desc">All Nippon Airways</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0546"
                    href="#"
                    @click.prevent="archiveDialog = '에어뉴질랜드, NZ Air New Zealand'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/c5873d09-7256-4661-8283-0ca6cb82da70.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">에어뉴질랜드, NZ</span>
                    <span class="desc">Air New Zealand</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0553"
                    href="#"
                    @click.prevent="archiveDialog = '오스트리아항공, OS Austrian Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/9216acfe-cc75-4a12-a920-9299ef32b276.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">오스트리아항공, OS</span>
                    <span class="desc">Austrian Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0538"
                    href="#"
                    @click.prevent="archiveDialog = '크로아티아항공, OU Croatia Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20240726/60c5be61-bee3-45db-aa10-8cf643f14d6e.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">크로아티아항공, OU</span>
                    <span class="desc">Croatia Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0541"
                    href="#"
                    @click.prevent="archiveDialog = '사우스아프리카항공, SA South African Airways'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/a6141a77-173e-4273-9947-6812b8431c13.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">사우스아프리카항공, SA</span>
                    <span class="desc">South African Airways</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0555"
                    href="#"
                    @click.prevent="archiveDialog = '브뤼셀항공, SN Brussels Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/1ac91c39-8606-40ee-9c4a-bbc513362643.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">브뤼셀항공, SN</span>
                    <span class="desc">Brussels Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0540"
                    href="#"
                    @click.prevent="archiveDialog = '싱가포르항공, SQ Singapore Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/41954671-3ee7-4338-b4c6-1b73eee6a319.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">싱가포르항공, SQ</span>
                    <span class="desc">Singapore Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0548"
                    href="#"
                    @click.prevent="archiveDialog = '타이항공, TG Thai Airways'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/c3771101-c645-4baf-a2d9-552086ea5fc1.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">타이항공, TG</span>
                    <span class="desc">Thai Airways</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0544"
                    href="#"
                    @click.prevent="archiveDialog = '터키항공, TK Turkish Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20190918/7f597ff1-13de-4a9e-9b25-743b0343bf59.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">터키항공, TK</span>
                    <span class="desc">Turkish Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0561"
                    href="#"
                    @click.prevent="archiveDialog = '탑포르투칼, TP Tap Portugal'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20221026/c84b5607-1e42-4ff8-aab9-7f0d7278cddc.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">탑포르투칼, TP</span>
                    <span class="desc">Tap Portugal</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0547"
                    href="#"
                    @click.prevent="archiveDialog = '유나이티드항공, UA United Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20180409/bd1842a2-e4c2-43df-a0f3-edffd4118433.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">유나이티드항공, UA</span>
                    <span class="desc">United Airlines</span>
                  </a>
                </div>
              </li>
              <li>
                <div class="partner_box">
                  <a
                    id="btn_layerPopup_SYS0542"
                    href="#"
                    @click.prevent="archiveDialog = '심천항공, ZH Shenzhen Airlines'"
                  >
                    <div class="alliance_logo">
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/temp/image/20220927/0b3fdfd2-d82b-42fe-b76c-92e201663c48.jpeg',
                          )
                        "
                      />
                    </div>
                    <span class="partner_name">심천항공, ZH</span>
                    <span class="desc">Shenzhen Airlines</span>
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <div class="gray_box">
            <h5>유의사항</h5>
            <ul class="list_type2">
              <li>
                마일리지 적립 가능 클래스, 항공편, 적립율은 스타얼라이언스 항공사의 사정에 따라 사전
                고지 없이 변동 가능하며 마일리지 적립 불가 클래스 및 항공편 이용 시에는 마일리지
                적립이 불가합니다.
              </li>
              <li>
                아시아나클럽에 마일리지 적립 시 제휴항공사의 요구에 따라 구간 및 지역별 제한사항이
                적용될 수 있습니다.
              </li>
              <li>
                아시아나항공은 스타얼라이언스 마일리지 관리를 위해 항공사들과 회원계좌의 정보를
                교환할 수 있습니다. 또한 부적절한 방법으로 적립된 마일리지에 대해 임의로 수정 및
                삭제할 수 있습니다.
              </li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
        <div
          v-if="activeTab === 2"
          class="tab_cate on"
        >
          <p class="original-guide__unavailable">이 화면의 원본 자료가 보존되지 않았습니다.</p>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'layerPopup'"
      id="layerPopup"
      class="layer_wrap starMZ"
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
        style="width: 800px; top: 436.5px"
      >
        <div class="aff_topbox type2">
          <div class="inner">
            <div class="text_wrap">
              <h4 id="airlineName"></h4>
            </div>
            <div class="logobox">
              <div class="alliance_logo">
                <img
                  id="logo_fileId1"
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
        <div class="pop_cont">
          <div
            class="scroll_cont2"
            tabindex="0"
          >
            <div class="aff_info_list colum">
              <dl>
                <dt>항공사코드</dt>
                <dd id="airlineType"></dd>
              </dl>
              <dl
                id="airlineDateDl"
                style="display: none"
              >
                <dt>제휴개시일</dt>
                <dd id="airlineDate"></dd>
              </dl>
              <dl
                id="airlineRoungeDl"
                style="display: none"
              >
                <dt>라운지</dt>
                <dd id="airlineRounge"></dd>
              </dl>
              <dl>
                <dt>홈페이지</dt>
                <dd>
                  <span id="airlineHomepage"></span>&nbsp;&nbsp;&nbsp;<a
                    id="airlineHref"
                    target="_blank"
                    title="새창열림"
                    class="link_popup"
                    href="#"
                    @click.prevent="archiveDialog = '홈페이지 바로가기'"
                  >
                    홈페이지 바로가기
                  </a>
                </dd>
              </dl>
            </div>
            <div
              id="mlAirlineMemo"
              class="aff_info_list"
            ></div>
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
