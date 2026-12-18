<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const externalLink = useState<{ url: string; message: string } | null>(
  'archive-external-link',
  () => null,
)
function confirmExternal(url: string) {
  externalLink.value = {
    url,
    message:
      '해당 서비스를 이용하시려면 제휴사 홈페이지로 이동해야 합니다.\n동의하시면 [확인] 버튼을 눌러 주세요.',
  }
  archiveDialog.value = '외부 홈페이지 이동'
}
const selected = ref<Record<string, number>>({
  'modal-before': 0,
  'modal-use': 0,
  'modal-password': 0,
  'faq-0': 1,
  'faq-1': 0,
  'faq-2': 0,
  'faq-3': 0,
  'faq-4': 0,
  'faq-5': 1,
  'faq-6': 0,
  'faq-7': 0,
  'faq-8': 0,
  'faq-9': 0,
  'faq-10': 0,
  'faq-11': 0,
})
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
    <form
      id="frmSearch"
      @submit.prevent="showNotice()"
    ></form>

    <div class="inner_container mar_to50">
      <div class="usemall_renewal_wrap">
        <div class="usemall_aff">
          <ul class="aff_list box_col3">
            <li class="logoshop">
              <a
                href="#"
                @click.prevent="
                  confirmExternal(
                    'https://dutyfree.flyasiana.com/lo/product/logoShopProductPageView.do',
                  )
                "
              >
                <div class="txt_wrap">
                  <div class="logo">
                    <img
                      alt="Asiana Logo Shop"
                      :src="image('https://flyasiana.com/C/pc/image/club/logoShop_logo_02.png')"
                    />
                  </div>
                  <p class="tit">로고샵</p>
                </div>
                <span class="btn_arrow"></span>
              </a>
            </li>
            <li class="dutyfree">
              <a
                href="#"
                @click.prevent="
                  confirmExternal(
                    'https://dutyfree.flyasiana.com/mi/product/mileageShopProductPageView.do',
                  )
                "
              >
                <div class="txt_wrap">
                  <div class="logo">
                    <img
                      alt="Asiana Duty Free"
                      :src="image('https://flyasiana.com/C/pc/image/club/dutyfree_logo_02.png')"
                    />
                  </div>
                  <p class="tit">기내면세</p>
                </div>
                <span class="btn_arrow"></span>
              </a>
            </li>

            <li class="ozmile">
              <a
                href="#"
                class="flow-action-outlink"
                url="https://ozmileshop.flyasiana.com"
                message="해당 서비스를 이용하시려면 제휴사 홈페이지로 이동해야 합니다.&lt;br/&gt;동의하시면 [확인] 버튼을 눌러 주세요."
                @click.prevent="confirmExternal('https://ozmileshop.flyasiana.com')"
              >
                <div class="txt_wrap">
                  <div class="logo">
                    <img
                      alt="Asiana OZ Mile Shop"
                      :src="image('https://flyasiana.com/C/pc/image/club/ozmileShop_logo_02.png')"
                    />
                  </div>
                  <p class="tit">OZ마일샵</p>
                </div>
                <span class="btn_arrow"></span>
              </a>
            </li>
          </ul>
        </div>
        <div class="usemall_guide">
          <h4 class="title">마일리지 사용몰 이용 전 <b class="col_red">꼭</b> 확인하세요.</h4>
          <div class="guide_ico_list">
            <ul class="box_col3">
              <li>
                <a
                  href="#"
                  @click.prevent="popup = 'usemall_info'"
                >
                  <p class="txt">이용방법 및 고객센터</p>
                  <span class="guide_ico ico_02"></span>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="flow-action-history"
                  @click.prevent="navigateTo('/login?return=/guide/mileage-mall')"
                >
                  <p class="txt">마일리지 사용몰 <br />구매내역</p>
                  <span class="guide_ico ico_03"></span>
                </a>
              </li>
            </ul>
          </div>
          <ul class="list_type2 guide_txt_list">
            <li>마일리지는 '본인' 사용 원칙입니다.</li>

            <li>
              마일리지로 구매하신 상품 환불 시 환급되는 마일리지의 유효기간은 구매 시 사용된
              마일리지의 유효기간과 동일하게 반영됩니다.
            </li>
            <li>
              <b
                >소멸 예정 마일리지로 구매하신 경우 마일리지 유효기간이 지난 시점 환불 시 해당
                마일리지가 <u>환원되지 않는 점</u> 유의하여 주시기 바랍니다.</b
              >
            </li>
            <li>
              제휴사의 정책 또는 계약조건에 의해 상품 구성 또는 마일리지 공제 기준이 수시로 변경될
              수 있습니다.
            </li>
          </ul>
        </div>
        <div
          id="m_use_notice"
          class="usemall_notice"
        >
          <h4 class="title">공지사항</h4>
          <div class="notice_summary_list usemall_notice_list">
            <ul id="noticeList">
              <li>
                <span class="txt_notice">공지</span>

                <a
                  href="https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202612110002531246"
                  target="_blank"
                  rel="noopener"
                  class="ellipsis"
                >
                  아시아나항공 OZ마일샵 종료 및 아시아나 마일리지 쇼핑 오픈 안내</a
                >
                <span class="date">2026.12.11</span>
              </li>

              <li>
                <span class="txt_notice">공지</span>

                <a
                  href="https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611190002531102"
                  target="_blank"
                  rel="noopener"
                  class="ellipsis"
                >
                  OZ마일샵 시스템 점검 안내 11/22 (일), 00:00~07:00 (한국시간 기준)</a
                >
                <span class="date">2026.11.20</span>
              </li>

              <li>
                <span class="txt_notice">공지</span>

                <a
                  href="https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202610300002530940"
                  target="_blank"
                  rel="noopener"
                  class="ellipsis"
                >
                  아시아나 마일리지사용몰 운영 종료 안내</a
                >
                <span class="date">2026.11.02</span>
              </li>
            </ul>
            <a
              id="noti_more"
              href="https://flyasiana.com/C/KR/KO/customer/notice/list"
              class="btn_more"
              target="_blank"
              rel="noopener noreferrer"
              title="새창"
              ><span class="hidden">공지사항 더보기</span></a
            >
          </div>
        </div>
        <div class="usemall_footer">
          <div class="img_wrap">
            <img
              alt=""
              :src="image('https://flyasiana.com/C/pc/image/club/bg_usemall_bot.jpg')"
            />
          </div>
        </div>
      </div>
    </div>

    <div
      v-if="popup === 'usemall_info_before'"
      id="usemall_info_before"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="마일리지 사용몰 이용방법"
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
          <h4>마일리지 사용몰 이용방법</h4>
          <div class="tab_wrap3">
            <ul class="tab_head t2">
              <li :class="{ on: selected['modal-before'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['modal-before'] === 0"
                  :title="selected['modal-before'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['modal-before'] = 0"
                  ><span>유의사항</span></a
                >
              </li>
              <li :class="{ on: selected['modal-before'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['modal-before'] === 1"
                  :title="selected['modal-before'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['modal-before'] = 1"
                  ><span>자주 찾으시는 질문(FAQ)</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['modal-before'] === 0"
                class="tab_cont"
                :class="{ on: selected['modal-before'] === 0 }"
              >
                <div
                  class="inner scroll_cont2"
                  tabindex="0"
                >
                  <ul class="list_type2">
                    <li style="font-weight: bold">마일리지는 '본인' 사용 원칙입니다.</li>
                    <li style="font-weight: bold">
                      아시아나 기내면세 마일리지몰 및 아시아나 로고샵 마일리지몰은 가족마일리지 합산
                      가능합니다.
                    </li>
                    <li style="font-weight: bold">
                      마일리지 비밀번호 설정이 불가한 외국인 또는 해외거주 회원의 이용이 제한됩니다.
                    </li>
                    <li style="font-weight: bold">
                      아시아나 기내면세 마일리지몰은 마일리지 비밀번호 없이 구매 가능합니다.
                    </li>
                    <li style="font-weight: bold">
                      소멸 예정 마일리지로 구매하신 경우 마일리지 유효기간이 지난 시점 환불 시 해당
                      마일리지가 <u>환원되지 않는 점</u> 유의하여 주시기 바랍니다.
                    </li>
                    <li style="font-weight: bold">
                      제휴사의 정책 또는 제휴 계약조건에 의해 상품 구성 또는 마일리지 공제수준이
                      수시로 변경될 수 있습니다.
                    </li>
                    <li>
                      마일리지 사용몰 이용 시 고객님의 개인정보 보호를 위해 마일리지 비밀번호를
                      사용하고 있습니다. 마일리지 비밀번호 등록을 아직 하지 않으신 고객님께서는
                      “홈&gt;마이 아시아나&gt;회원정보&gt; 마일리지 비밀번호 등록/변경”에서 등록 후
                      사용하실 수 있는 점 참고하여 주시기 바랍니다.
                    </li>
                    <li>
                      마일리지 사용몰의 각 제휴사 주문(또는 예약) 및 변경 등의 문의 사항은 하기
                      제휴사별 고객센터를 통하여 문의 하여 주시기 바랍니다.
                    </li>
                  </ul>
                  <table class="table_list">
                    <caption>
                      <strong>마일리지 사용몰 제휴사 정보</strong>

                      <p>제휴사,전화번호,상담시간로 구성된 표입니다.</p>
                    </caption>
                    <colgroup>
                      <col style="width: 100px" />
                      <col style="width: 170px" />
                      <col style="width: 220px" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th scope="col">제휴사</th>
                        <th scope="col">전화번호</th>
                        <th scope="col">상담시간</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>아시아나 기내면세 마일리지몰</td>
                        <td>080-669-3434(해외전용:82-2-2669-3434)</td>
                        <td class="alL">
                          평일 08:00~12:00 (오전) 13:00~17:00 (오후) / 주말, 공휴일 휴무
                        </td>
                      </tr>
                      <tr>
                        <td>아시아나 로고샵 마일리지몰</td>
                        <td>logoshop@flyasiana.com</td>
                        <td class="alL">평일 09:00~17:00, 주말/공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>CGV</td>
                        <td>1544-1122</td>
                        <td class="alL">09:00~22:00</td>
                      </tr>
                      <tr>
                        <td>Weekly Deals</td>
                        <td>1588-8180 (아시아나클럽 문의)</td>
                        <td class="alL">평일 09:00~17:30, 주말/공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>이마트</td>
                        <td>1588-8180 (아시아나클럽 문의)</td>
                        <td class="alL">평일 09:00~17:30, 주말/공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>에버랜드</td>
                        <td>031-320-5000</td>
                        <td class="alL">오전 9시 ~ 에버랜드 운영시간(1시간전)</td>
                      </tr>
                      <tr>
                        <td>모두투어</td>
                        <td>1544-5252</td>
                        <td class="alL">
                          평일 09:00~19:00 <br />
                          토요일/휴일 09:00~18:00
                        </td>
                      </tr>
                      <tr>
                        <td>소노호텔앤리조트</td>
                        <td>1588-4888</td>
                        <td class="alL">09:00~18:00 (연중무휴)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                v-show="selected['modal-before'] === 1"
                class="tab_cont"
                :class="{ on: selected['modal-before'] === 1 }"
              >
                <div class="inner scroll_cont2">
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
                        >
                          <span class="txt_ques">Q</span>
                          적립한 아시아나 마일리지는 항공권을 제외하고는 어떻게 사용 할 수 있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-0'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        style="display: block"
                        :style="{ display: selected['faq-0'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          적립하신 마일리지로 사용하실 수 있는 제휴사는 아시아나 기내면세
                          마일리지몰, 아시아나 로고샵 마일리지몰, 위클리딜즈, CGV, 에버랜드,
                          모두투어, 캐리비안베이, 소노호텔앤리조트, 이마트(오프라인전용)에서
                          사용하실 수 있습니다.<br />자세한 목록은 마일리지사용몰 내 사용제휴사에서
                          확인하실 수 있습니다.
                        </div>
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
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰에서 가족 마일리지를 합산하여 사용 할 수 있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-1'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-1'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나 기내면세 마일리지몰 및 아시아나 로고샵 마일리지몰 이용 시 가족
                          마일리지 합산 가능하며, 기타 제휴사의 경우 본인의 마일리지로만 이용하실 수
                          있습니다.
                        </div>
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
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용한 결제(예약)내역은 어디서 확인하나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나항공 홈페이지 로그인후 마일리지 사용몰 내 상단 '마일리지 사용몰
                          구매내역' 또는 '마이아시아나 → 마일리지 → 마일리지 적립/사용내역' 메뉴에서
                          확인하실수 있습니다.
                        </div>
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
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰 이용 후 취소했는데 어디서 확인 할 수 있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-3'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-3'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나항공 홈페이지 로그인후 마일리지 사용몰 내 상단 '마일리지 사용몰
                          구매내역' 에서 확인이 가능합니다.
                        </div>
                      </div>
                    </div>
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-4']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-4'])"
                          @click.prevent="selected['faq-4'] = selected['faq-4'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰 내에서 마일지지가 부족한 경우 현금 또는 카드사용이
                          가능한가요 ?
                          <span class="btn_faq_toggle">{{
                            selected['faq-4'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-4'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          마일리지가 부족한 경우 부분 결제는 불가하오니, 사전에 필요한 마일리지가
                          있는지 확인하여 주시기 바랍니다.
                        </div>
                      </div>
                    </div>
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
      v-if="popup === 'usemall_info'"
      id="usemall_info"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="마일리지 사용몰 이용방법"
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
          <h4>마일리지 사용몰 이용방법</h4>
          <div class="tab_wrap3">
            <ul class="tab_head t2">
              <li :class="{ on: selected['modal-use'] === 0 }">
                <a
                  href="#"
                  :aria-selected="selected['modal-use'] === 0"
                  :title="selected['modal-use'] === 0 ? '선택됨' : undefined"
                  @click.prevent="selected['modal-use'] = 0"
                  ><span>유의사항</span></a
                >
              </li>
              <li :class="{ on: selected['modal-use'] === 1 }">
                <a
                  href="#"
                  :aria-selected="selected['modal-use'] === 1"
                  :title="selected['modal-use'] === 1 ? '선택됨' : undefined"
                  @click.prevent="selected['modal-use'] = 1"
                  ><span>자주 찾으시는 질문(FAQ)</span></a
                >
              </li>
            </ul>
            <div class="tab_content">
              <div
                v-show="selected['modal-use'] === 0"
                class="tab_cont"
                :class="{ on: selected['modal-use'] === 0 }"
              >
                <div
                  class="inner scroll_cont2"
                  tabindex="0"
                >
                  <ul class="list_type2">
                    <li>마일리지는 ‘본인’ 사용 원칙입니다.</li>
                    <li>
                      아시아나 로고샵 마일리지몰 및 아시아나 기내면세 마일리지몰은 가족마일리지 합산
                      가능합니다. (OZ마일샵 가족합산 불가)
                    </li>

                    <li>
                      마일리지로 구매하신 상품 환불 시 환급되는 마일리지의 유효기간은 구매 시 사용된
                      마일리지의 유효기간과 동일하게 반영됩니다.
                    </li>
                    <li>
                      [환불규정]소멸 예정 마일리지로 구매하신 경우 마일리지 유효기간이 지난 시점
                      환불 시 해당 마일리지가 <u>환원되지 않는 점</u> 유의하여 주시기 바랍니다.
                    </li>
                    <li>
                      제휴사의 정책 또는 제휴 계약조건에 의해 상품 구성 및 마일리지 공제수준이
                      수시로 변경될 수 있습니다.
                    </li>
                    <li>
                      마일리지 사용몰의 각 제휴사 주문(또는 예약) 및 변경 등의 문의 사항은 아래
                      제휴사별 고객센터를 통하여 문의 하여 주시기 바랍니다.
                    </li>
                  </ul>
                  <table class="table_list">
                    <caption>
                      <strong>마일리지 사용몰 제휴사 정보</strong>

                      <p>제휴사,연락처,상담시간로 구성된 표입니다.</p>
                    </caption>
                    <colgroup>
                      <col style="width: 150px" />
                      <col style="width: 150px" />
                      <col style="width: 200px" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th scope="col">제휴사</th>
                        <th scope="col">연락처</th>
                        <th scope="col">상담시간</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>아시아나 로고샵 마일리지몰</td>
                        <td>logoshop@flyasiana.com</td>
                        <td>평일 09:00~17:00 <br />주말 및 공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>아시아나 기내면세 마일리지몰</td>
                        <td>dutyfree@flyasiana.com</td>
                        <td>
                          평일 08:00~17:00 <br />(점심시간 12:00~13:00) <br />주말 및 공휴일 휴무
                        </td>
                      </tr>
                      <tr>
                        <td>OZ마일샵</td>
                        <td>1644-7831 <br />ozmileshop@samsung.com</td>
                        <td>
                          평일 09:00~17:00 <br />(점심시간 12:00~13:00) <br />주말 및 공휴일 휴무
                        </td>
                      </tr>
                      <tr>
                        <td>종료 제휴사 관련 문의</td>
                        <td>
                          <a
                            target="blank"
                            title="새창"
                            class="link"
                            href="#"
                            @click.prevent="
                              go(
                                'https://flyasiana.com/C/KR/KO/club/use-mileage-mall/notice/detail?id=CM202409060002522211&amp;page=1&amp;searchOption=&amp;searchText=',
                              )
                            "
                            >종료 제휴사 안내 바로가기</a
                          >
                          <br />
                          아시아나클럽 고객센터: 1588-8180
                        </td>
                        <td>평일 09:00~18:00 <br />주말 및 공휴일 휴무</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div
                v-show="selected['modal-use'] === 1"
                class="tab_cont"
                :class="{ on: selected['modal-use'] === 1 }"
              >
                <div class="inner scroll_cont2">
                  <div class="faq_acco_wrap">
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-5']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-5'])"
                          @click.prevent="selected['faq-5'] = selected['faq-5'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          적립한 아시아나 마일리지는 항공권을 제외하고는 어떻게 사용하나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-5'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        style="display: block"
                        :style="{ display: selected['faq-5'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          적립하신 마일리지로 사용하실 수 있는 제휴사는 아시아나 로고샵 마일리지몰,
                          기내면세 마일리지몰, OZ마일샵에서 사용하실 수 있습니다. 자세한 목록은
                          제휴사 홈페이지에서 확인하실 수 있습니다.
                        </div>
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
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰에서 가족 마일리지를 합산하여 사용할 수 있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-6'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-6'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나 로고샵 마일리지몰 및 아시아나 기내면세 마일리지몰은 가족 마일리지
                          합산하여 이용 가능하며, OZ마일샵 내 상품은 본인의 마일리지로만 이용하실 수
                          있습니다.
                        </div>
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
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용하여 결제(예약)한 내역은 어디서 확인하나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-7'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-7'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나항공 홈페이지 로그인 후 마일리지 사용몰 내 상단 '마일리지 사용몰
                          구매내역' 또는 '마이아시아나 → 마일리지 → 마일리지 적립/사용내역’ 메뉴에서
                          확인하실 수 있습니다.
                        </div>
                      </div>
                    </div>
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-8']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-8'])"
                          @click.prevent="selected['faq-8'] = selected['faq-8'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰 이용 후 취소했는데 어디서 확인하나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-8'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-8'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          아시아나항공 홈페이지 로그인 후 마일리지 사용몰 내 상단 '마일리지 사용몰
                          구매내역' 에서 확인 가능합니다.
                        </div>
                      </div>
                    </div>
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-9']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-9'])"
                          @click.prevent="selected['faq-9'] = selected['faq-9'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰 내에서 마일리지가 부족한 경우 현금 또는 카드로 사용할 수
                          있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-9'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-9'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          마일리지가 부족한 경우 부분 결제는 불가하오니, 사전에 필요한 마일리지가
                          있는지 확인하여 주시기 바랍니다.
                        </div>
                      </div>
                    </div>
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-10']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-10'])"
                          @click.prevent="selected['faq-10'] = selected['faq-10'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          마일리지 사용몰에서 동일 상품을 몇 개까지 구매할 수 있나요?
                          <span class="btn_faq_toggle">{{
                            selected['faq-10'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-10'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          상품마다 상이하며, 구매 원하시는 상품 페이지에서 구매 가능 수량을 확인하실
                          수 있습니다.
                        </div>
                      </div>
                    </div>
                    <div
                      class="faq_wrap"
                      :class="{ on: Boolean(selected['faq-11']) }"
                    >
                      <p class="acco_tit">
                        <a
                          href="#"
                          :aria-expanded="Boolean(selected['faq-11'])"
                          @click.prevent="selected['faq-11'] = selected['faq-11'] ? 0 : 1"
                        >
                          <span class="txt_ques">Q</span>
                          <span
                            >마일리지 사용몰 개편 전, 아시아나항공 제휴사를 통해 주문한 주문(또는
                            예약) 변경 및 취소는 어디로 문의해야 하나요?</span
                          >
                          <span class="btn_faq_toggle">{{
                            selected['faq-11'] ? '내용 접기' : '내용 펼치기'
                          }}</span>
                        </a>
                      </p>
                      <div
                        class="acco_cont"
                        :style="{ display: selected['faq-11'] ? 'block' : 'none' }"
                      >
                        <span class="txt_answ">A</span>
                        <div>
                          2024년 9월 10일 이전 구매하신 제휴사의 상품 및 서비스 관련 문의는 아래의
                          제휴사 고객센터를 통하여 문의하여 주시기 바랍니다.
                        </div>
                      </div>
                    </div>
                  </div>
                  <table class="table_list mar_to20">
                    <caption>
                      <strong>마일리지 사용몰 제휴사 정보</strong>

                      <p>제휴사,전화번호,상담시간로 구성된 표입니다.</p>
                    </caption>
                    <colgroup>
                      <col style="width: 150px" />
                      <col style="width: 150px" />
                      <col style="width: 200px" />
                    </colgroup>
                    <thead>
                      <tr>
                        <th scope="col">제휴사</th>
                        <th scope="col">전화번호</th>
                        <th scope="col">상담시간</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>CGV</td>
                        <td>1544-1122</td>
                        <td>09:00~22:00</td>
                      </tr>
                      <tr>
                        <td>Weekly Deals</td>
                        <td>1588-8180 <br />(아시아나클럽 고객센터)</td>
                        <td>평일 09:00~17:30 <br />주말 및 공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>이마트</td>
                        <td>1588-8180 <br />(아시아나클럽 고객센터)</td>
                        <td>평일 09:00~17:30 <br />주말 및 공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>에버랜드</td>
                        <td>1588-8180 <br />(아시아나클럽 고객센터)</td>
                        <td>평일 09:00~17:30 <br />주말 및 공휴일 휴무</td>
                      </tr>
                      <tr>
                        <td>모두투어</td>
                        <td>1544-5252</td>
                        <td>평일 09:00~19:00 <br />토요일 및 공휴일 09:00~18:00</td>
                      </tr>
                      <tr>
                        <td>소노호텔앤리조트</td>
                        <td>1588-4888</td>
                        <td>09:00~18:00 (연중무휴)</td>
                      </tr>
                    </tbody>
                  </table>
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
      v-if="popup === 'milepass_info'"
      id="milepass_info"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="마일리지 비밀번호 설정방법"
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
          <h4>마일리지 비밀번호 설정방법</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p class="pop_tit st3 mar_to0">
              아래의 안내에 따라 마일리지 비밀번호 등록 또는 변경을 진행하시기 바랍니다.
            </p>
            <h5 class="mar_to40">마일리지 비밀번호 등록/변경 방법</h5>
            <div class="tab_wrap5">
              <div class="tab_head">
                <ul>
                  <li :class="{ on: selected['modal-password'] === 0 }">
                    <a
                      style="height: 44px"
                      href="#"
                      :aria-selected="selected['modal-password'] === 0"
                      :title="selected['modal-password'] === 0 ? '선택됨' : undefined"
                      @click.prevent="selected['modal-password'] = 0"
                      >PC</a
                    >
                  </li>
                  <li :class="{ on: selected['modal-password'] === 1 }">
                    <a
                      style="height: 44px"
                      href="#"
                      :aria-selected="selected['modal-password'] === 1"
                      :title="selected['modal-password'] === 1 ? '선택됨' : undefined"
                      @click.prevent="selected['modal-password'] = 1"
                      >MOBILE</a
                    >
                  </li>
                </ul>
              </div>
              <div class="tab_content">
                <div
                  v-show="selected['modal-password'] === 0"
                  class="tab_cont"
                  :class="{ on: selected['modal-password'] === 0 }"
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
                            <p class="fsz_18 mar_to10">'아이디' 또는 '회원번호' 로그인 접속</p>
                          </div>
                        </li>
                        <li>
                          <div class="ico_wrap">
                            <span class="num">02</span>
                          </div>
                          <div class="txt_wrap">
                            <p class="fsz_18 mar_to10">오른쪽 상단 '마이아시아나' 아이콘 클릭</p>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_pc_02.jpg')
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
                            <p class="fsz_18 mar_to10">
                              마이아시아나&gt;회원정보&gt;마일리지 비밀번호 등록/변경 메뉴 이동
                            </p>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_pc_03.jpg')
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
                            <p class="fsz_18 mar_to10">
                              '간편인증', '휴대전화 인증', '아이핀 인증' 중 택1하여 본인인증 진행
                            </p>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_pc_04.jpg')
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
                              <dt>등록/변경할 마일리지 비밀번호 숫자 4자리 등록 완료</dt>
                              <dd class="col_gray mar_to15">
                                주의사항 : 연속 번호 (오름차순, 내림차순, 동일숫자), 생년월일,
                                핸드폰 뒷자리 사용불가
                              </dd>
                            </dl>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_pc_05.jpg')
                                "
                              />
                            </div>
                          </div>
                        </li>
                        <li>
                          <div class="ico_wrap">
                            <span class="num">06</span>
                          </div>
                          <div class="txt_wrap">
                            <dl>
                              <dt>마일리지 비밀번호 등록/변경 하기</dt>
                            </dl>
                            <div class="mar_to30">
                              <button
                                class="btn_popup2 red"
                                type="button"
                                @click.prevent="go('/I/KR/KO/ManageMileagePassword.do')"
                              >
                                마일리지 비밀번호 등록/변경
                              </button>
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div
                  v-show="selected['modal-password'] === 1"
                  class="tab_cont"
                  :class="{ on: selected['modal-password'] === 1 }"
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
                            <p class="fsz_18 mar_to10">'아이디' 또는 '회원번호' 로그인 접속</p>
                          </div>
                        </li>
                        <li>
                          <div class="ico_wrap">
                            <span class="num">02</span>
                          </div>
                          <div class="txt_wrap">
                            <p class="fsz_18 mar_to10">메뉴 상단 '마이아시아나' 버튼 터치</p>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_m_02.jpg')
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
                            <p class="fsz_18 mar_to10">
                              마이아시아나&gt;회원정보&gt;마일리지 비밀번호 등록/변경 메뉴 이동
                            </p>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_m_03.jpg')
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
                            <p class="fsz_18 mar_to10">
                              '간편인증', '휴대전화 인증', '아이핀 인증' 중 택1하여 본인인증 진행
                            </p>
                            <div class="mar_to30">
                              <img
                                style="width: 340px"
                                alt=""
                                :src="
                                  image(
                                    'https://flyasiana.com/C/pc/image/club/milepass_m_04_01.jpg',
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
                              <dt>등록/변경할 마일리지 비밀번호 숫자 4자리 등록 완료</dt>
                              <dd class="col_gray mar_to15">
                                주의사항 : 연속 번호 (오름차순, 내림차순, 동일숫자), 생년월일,
                                핸드폰 뒷자리 사용불가
                              </dd>
                            </dl>
                            <div class="mar_to30">
                              <img
                                alt=""
                                :src="
                                  image('https://flyasiana.com/C/pc/image/club/milepass_m_05.jpg')
                                "
                              />
                            </div>
                          </div>
                        </li>
                      </ul>
                    </div>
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
      v-if="popup === 'partner_mil_use_info'"
      id="partner_mil_use_info"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="CGV 이용 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; height: 740px; top: 436.5px"
      >
        <div class="aff_topbox">
          <div class="inner">
            <div class="text_wrap">
              <h4 id="_partner_name">CGV 이용 안내</h4>
              <p
                id="_partner_introduce"
                class="desc"
                style="font-size: 18px"
              >
                아래의 안내에 따라 이용해 주시기 바랍니다.
              </p>
              <p
                id="sub_info"
                style="font-size: 16px"
              >
                일부 상영관, 특별관의 경우 사용이 불가합니다 .
              </p>
            </div>
            <div class="logobox">
              <div
                id="_alliance_logo"
                class="alliance_logo"
              >
                <div id="logoShopInfoLayer">
                  <a
                    href="#"
                    class="flow-action-outlink"
                    target="2"
                    loginyn="N"
                    url="https://dutyfree.flyasiana.com/lo/product/logoShopProductPageView.do"
                    message="해당 서비스를 이용하시려면 제휴사 홈페이지로 이동해야 합니다.&lt;br/&gt;동의하시면 [확인] 버튼을 눌러 주세요."
                    logid="PUM_0000000000000183"
                    title="새창"
                    @click.prevent="
                      confirmExternal(
                        'https://dutyfree.flyasiana.com/lo/product/logoShopProductPageView.do',
                      )
                    "
                  >
                    <img
                      style="left: -100px; width: 178px"
                      alt="로고샵"
                      :src="image('https://flyasiana.com/C/pc/image/club/logoShop_logo.png')"
                    />
                    <span
                      id="txt"
                      style="
                        position: absolute;
                        top: 43px;
                        left: 75px;
                        margin: auto;
                        width: 100%;
                        max-height: 100%;
                        font-size: 20px;
                      "
                      >바로가기</span
                    >
                  </a>
                </div>

                <div id="dutyFreeInfoLayer">
                  <a
                    href="#"
                    class="flow-action-outlink"
                    target="2"
                    loginyn="N"
                    url="https://dutyfree.flyasiana.com/mi/product/mileageShopProductPageView.do"
                    message="해당 서비스를 이용하시려면 제휴사 홈페이지로 이동해야 합니다.&lt;br/&gt;동의하시면 [확인] 버튼을 눌러 주세요."
                    logid="PUM_0000000000000099"
                    title="새창"
                    @click.prevent="
                      confirmExternal(
                        'https://dutyfree.flyasiana.com/mi/product/mileageShopProductPageView.do',
                      )
                    "
                  >
                    <img
                      style="left: -100px; width: 178px"
                      alt="기내면세점"
                      :src="image('https://flyasiana.com/C/pc/image/club/dutyfree_logo.png')"
                    />
                    <span
                      id="txt"
                      style="
                        position: absolute;
                        top: 43px;
                        left: 75px;
                        margin: auto;
                        width: 100%;
                        max-height: 100%;
                        font-size: 20px;
                      "
                      >바로가기</span
                    >
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          class="pop_cont"
          style="padding-top: 10px"
        >
          <div
            class="scroll_cont"
            style="height: 450px"
          >
            <img
              id="use_detail_img"
              src=""
              alt="이용안내"
            />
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
    <div
      v-if="popup === 'partner_mil_use_event'"
      id="partner_mil_use_event"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="닫기"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; height: 770px; top: 436.5px"
        tabindex="0"
      >
        <div
          class="pop_cont"
          style="padding: 0"
        >
          <div
            class="scroll_cont"
            style="height: 770px; max-height: 770px"
          >
            <div id="kumhoEventLayer">
              <img
                id="use_event_detail_img"
                alt="ASIANA AIRLINES 마일리지사용몰 / 마일리지 사용하고, 마일리지 적립받자! 금호리조트 이용고객 500마일리지 적립 이벤트 / 기간 : 2019년 9월 1일 ~ 9월 30일 (사용일 기준) / 대상 : 프로모션 기간 중 마일리지 사용몰을 통해 금호리조트 객실 예약 및 투숙을 완료하신 회원(1박,1실당) / 지역 : 제주,통영,화순,설악 / 혜택 : 500마일 적립 (객실 투숙 완료 후 약 6-8 주 후 일괄적립) 방문 당일은 예약취소가 불가합니다. 자세한 취소 규정은 금호리조트 유의사항을 참고해 주세요"
                usemap="#link_01"
                border="0"
                :src="image('https://flyasiana.com/C/pc/image/club/kumhoresort_info_20200224.jpg')"
              />
              <map
                id="link_01"
                name="link_01"
              >
                <area
                  shape="rect"
                  coords="284,664,513,723"
                  href="#"
                  class="flow-action-outlink"
                  target="_blank"
                  loginyn="N"
                  url=""
                  message="해당 서비스를 이용하시려면 제휴사 홈페이지로 이동해야 합니다.&lt;br/&gt;동의하시면 [확인] 버튼을 눌러 주세요."
                  logid=""
                  @click.prevent="archiveDialog = '상세 안내'"
                />
              </map>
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
  </AppOriginalGuide>
</template>
