<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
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
    <h3>국제선 기내면세품</h3>
    <div class="visual_banner small_type international_cabin_sell">
      <div class="banner_cont">
        전 노선에서 모든 면세품을 구입할 수 있으며, 사전 인터넷 예약 주문 시<br />
        온라인 할인 혜택과 함께 기내에서 편안하게 전달 받으실 수 있습니다.<br />
        <button
          class="btn_popup redline"
          title="새 창 열림"
          type="button"
          @click.prevent="go('https://dutyfree.flyasiana.com/foMain.do?globalLang=ko')"
        >
          인터넷 면세점 바로가기
        </button>
      </div>
    </div>
    <h4>기내 면세품 예약주문제도(Ordering Duty-free Item in Advance)</h4>
    <table class="table_list">
      <caption>
        <strong>기내 면세품 예약주문제도(Ordering Duty-free Item in Advance) 표</strong>
        <p>기준,한국지역,한국 외 지역,전화,접수시간,E-mail,홈페이지로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: auto" />
        <col style="width: 460px" />
        <col style="width: 460px" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">기준</th>
          <th scope="col">한국지역</th>
          <th scope="col">한국 외 지역</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">전화</th>
          <td>080-669-3434</td>
          <td>82-2-2669-3434</td>
        </tr>
        <tr>
          <th scope="row">접수시간</th>
          <td colspan="2">평일 08:00-12:00 , 13:00-17:00</td>
        </tr>
        <tr>
          <th scope="row">E-mail</th>
          <td colspan="2">dutyfree@flyasiana.com</td>
        </tr>
        <tr>
          <th scope="row">홈페이지</th>
          <td colspan="2">
            http://dutyfree.flyasiana.com
            <a
              href="https://dutyfree.flyasiana.com/foMain.do?globalLang=ko"
              class="link_popup"
              target="_blank"
              title="새 창 열림"
              >바로가기</a
            >
          </td>
        </tr>
      </tbody>
    </table>
    <h4>예약주문 가능시간</h4>
    <table class="table_list">
      <caption>
        <strong>예약주문 가능시간 표</strong>
        <p>
          구분,출발시간,예약 주문 가능 시간,전화, 기내, E-mail 예약,중국 일본 노선,이외
          노선,홈페이지 예약,한국 출발편,한국 도착편로 구성된 표입니다.
        </p>
      </caption>
      <colgroup>
        <col style="width: 163px" />
        <col style="width: 163px" />
        <col style="width: 425px" />
        <col style="width: 425px" />
      </colgroup>
      <thead>
        <tr>
          <th
            scope="col"
            colspan="2"
          >
            구분
          </th>
          <th scope="col">출발시간</th>
          <th scope="col">예약 주문 가능 시간</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            scope="row"
            rowspan="3"
            class="bg_gray"
          >
            전화, 기내,<br />
            E-mail 예약
          </th>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            중국 일본 노선
          </th>
          <td>한국 출발 09시 이전</td>
          <td>현지 도착 25시간 이후 운항편</td>
        </tr>
        <tr>
          <td class="bor_left">한국 출발 09시 이후</td>
          <td>현지 도착 48시간 이후 운항편</td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray bor_left"
          >
            이외 노선
          </th>
          <td class="bor_left">전편</td>
          <td>현지 도착 48시간 이후 운항편</td>
        </tr>
        <tr>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            홈페이지 예약
          </th>
          <th
            scope="row"
            class="bg_gray"
          >
            한국 출발편
          </th>
          <td
            class="taL"
            colspan="2"
          >
            한국 출발시간 기준 전일 오전 11시까지 가능
          </td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray bor_left"
          >
            한국 도착편
          </th>
          <td
            class="taL"
            colspan="2"
          >
            한국 도착시간까지 53시간 이상 남았을 경우 가능 <br />
            * 단, 미주, 유럽, 시드니 출발 한국 도착편은 도착 시간까지 72시간 이상 남았을 경우 가능
          </td>
        </tr>
      </tbody>
    </table>
    <h4>기내 면세품 마일리지 결제</h4>
    <p class="txt_sub">
      기내 면세품 구입 시 마일리지로 결제 가능하며, 주문은 [아시아나클럽 &gt; 마일리지 사용] 에서
      가능합니다.
    </p>
    <a
      class="btn_popup mar_to20"
      title="새 창 열림"
      href="https://dutyfree.flyasiana.com/mi/product/mileageShopProductPageView.do"
      target="_blank"
      rel="noopener noreferrer"
    >
      바로가기
    </a>
    <h4>지불방법 및 신용카드 사용 안내</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">지불방법</span></dt>
        <dd>
          <ul class="list_type2">
            <li>기내에서 면세품 구입 시에는 주문품 확인 후 승무원에게 현금 또는 신용카드 결제</li>
            <li>
              인터넷에서 사전 결제한 손님께서는 기내 결제 불필요 (승무원이 사전주문 면세품 전달)
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">신용카드</span></dt>
        <dd>
          <ul class="list_type2">
            <li>국내 발행 카드에 한해 5만원 이상 결제 시 2~12개월 할부결제 가능.</li>
            <li>신용카드를 사용하시는 분은 신분증 제시(타인명의 카드결제 불가).</li>
            <li>
              <b
                >사용불가 카드 : 비자 일렉트론 카드(VISA ELECTRON CARD), 이지카드(EASY CARD),
                체크카드(CHK CARD),직불카드(DEBIT CARD), 체크 플러스 카드(CHK PLUS CARD), 기프트
                카드(GIFT CARD), 체크카드 겸용 신용카드</b
              >
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">현금</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              이용가능한 화폐는 USD(미국달러), KRW(한국 원), JPY(일본 엔), EUR(유럽 유로), CNY(중국
              위안) 입니다.
            </li>
          </ul>
        </dd>
      </dl>
    </div>
    <h4>기내 면세품 교환 및 환불방법</h4>
    <p class="txt_sub">
      상품 하자로 인한 교환/환불은 관세법상 기내에서 처리가 불가하오니 고객센터를 통해 안내 받으시기
      바랍니다.
    </p>
    <div class="gray_box">
      <div class="cont">
        <h5 class="fl">
          고객센터<br />
          (CUSTOMER CENTER)
        </h5>
        <div class="list_wrap">
          <ul class="list_type2">
            <li>국내 상담문의 : 080-669-3434</li>
            <li>해외 상담문의 : 82-2-2669-3434</li>
            <li>평일 운영시간 : 08:00 ~ 12:00, 13:00 ~ 17:00 (주말 및 공휴일 제외)</li>
          </ul>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
