<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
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
    <h3>A380 비즈니스 스위트 좌석</h3>
    <h4 class="mar_to0">A380 비즈니스 스위트 좌석 안내</h4>
    <ul class="list_type2">
      <li>
        A380 비즈니스 스위트 좌석은 여닫을 수 있는 슬라이딩 도어로 공간을 분리하여 고객님만의
        프라이버시가 보장된 아늑한 공간을 선사합니다.
      </li>
      <li>
        <b
          >비즈니스 클래스(J,C,D,Z-Class) 구매 고객께서는 비즈니스 스위트 좌석을 유료로 구매하실 수
          있습니다.</b
        >
      </li>
      <li class="bliiard">
        라운지 : 인천국제공항 제2여객터미널 대한항공 프레스티지 라운지가 제공됩니다. (26년 1월 14일
        부)
      </li>
    </ul>
    <div class="btn_wrap_ceType1">
      <button
        class="btn_L red"
        title="새창 열림"
        type="button"
        @click.prevent="go('/I/KR/KO/RetrieveReservationList.do')"
      >
        좌석 선택 / 사전 구매하기
      </button>
    </div>
    <div class="mar_to30">
      <img
        alt="A380 비즈니스스위트"
        :src="image('https://flyasiana.com/C/pc/image/sub/img_business_suite_seat.jpg')"
      />
    </div>
    <h4>구매 가격 (편도 기준, 2026년 12월 16일 출발편까지)</h4>
    <div style="position: relative">
      <table class="table_list">
        <caption>
          <strong>구매 가격 (편도 기준, 2026년 12월 16일 출발편까지)</strong>
          <p>구분,발권처,대상 노선,예약 등급 (Class),한국,미국,이외 지역로 구성된 표입니다.</p>
        </caption>
        <colgroup>
          <col style="width: 20%" />
          <col style="width: 20%" />
          <col style="width: 20%" />
          <col style="width: 20%" />
          <col style="width: 20%" />
        </colgroup>
        <thead>
          <tr>
            <th colspan="2">구분</th>
            <th colspan="3">발권처</th>
          </tr>
          <tr>
            <th>대상 노선</th>
            <th>
              <p>예약 등급</p>
              <p>(Class)</p>
            </th>
            <th>한국</th>
            <th>미국</th>
            <th>이외 지역</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td class="bg_gray">한국 - 일본,중국,동북아</td>
            <td rowspan="3">
              J , C , D , Z<br />
              (U,P,I,R 불포함)
            </td>
            <td>200,000 원</td>
            <td>USD 200</td>
            <td rowspan="3">
              KRW를 구매 당일<br />
              환율 적용하여<br />
              현지 통화로 징수
            </td>
          </tr>
          <tr>
            <td class="bg_gray">한국 – 동남아,서남아</td>
            <td>350,000 원</td>
            <td>USD 350</td>
          </tr>
          <tr>
            <td class="bg_gray">한국 – 미주,유럽,대양주</td>
            <td>850,000 원</td>
            <td>USD 850</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>※ 온라인, 오프라인 가격 동일</p>
    <p>※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p>
    <p>
      ※ 2026년 12월 17일 이후 출발편 비즈니스 스위트 구매 고객께는 변경 사항을 개별 메시지로 안내해
      드립니다.
    </p>
    <h4>구매 대상</h4>
    <ul class="list_type2">
      <li>국제선 아시아나항공 운항편의 비즈니스석 항공권 구매 승객 (Class : J,C,D,Z)</li>
      <li>
        이용 제한 고객 : 공동 운항편 이용 고객, Cabin Baggage(CBBG) 이용 고객, Extra Seat(EXST) 이용
        고객
      </li>
      <li class="bliiard">
        다른 항공사로 항공권을 구매하신 경우 출발 기준 48시간 이내 공항에서만 구입이 가능 합니다.
        <br />(단, 대한항공 항공권 소지 승객은 양사 예약센터 및 아시아나항공 홈페이지를 통해 사전
        구매 가능)
      </li>
    </ul>
    <h4>구매 시간 및 구매처</h4>
    <table class="table_list">
      <caption>
        <strong>구매 시간 및 구매처 표</strong>
        <p>구매시간,구매처로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 50%" />
        <col style="width: 50%" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">구매시간</th>
          <th scope="col">구매처</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>항공기 출발 360일전 ~ 출발 48시간 전</td>
          <td>예약센터, 지점, 공항, 온라인플랫폼(PC/모바일앱), 여행사</td>
        </tr>
        <tr>
          <td>항공기 출발 48시간 ~ 탑승수속 마감 전</td>
          <td>공항 체크인 및 발권 카운터</td>
        </tr>
      </tbody>
    </table>
    <div class="title_wrap_type1">
      <div class="left">
        <h4>A380-800 비즈니스 스위트 좌석 배치도 안내</h4>
        <button
          title="새 창 열림"
          class="btn_XS white"
          data-cms-target="_blank"
          data-cms-url="CM201802220000728377"
          type="button"
          @click.prevent="go('CM201802220000728377')"
        >
          배치도 안내
        </button>
      </div>
    </div>
    <div class="title_wrap_type1">
      <div class="left">
        <h4>비즈니스 스위트 서비스 소개</h4>
        <button
          title="새 창 열림"
          class="btn_popup"
          data-cms-target="_blank"
          data-cms-url="CM202207060001668003"
          type="button"
          @click.prevent="go('CM202207060001668003')"
        >
          자세히 보기
        </button>
      </div>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>구매한 옆 좌석에 유아를 동반한 고객이 착석할 수 있습니다.</li>
        <li>
          이용 금액에 대해 소아 할인은 적용되지 않습니다. (좌석을 미점유한 유아는 구매 불가합니다.)
        </li>
        <li>
          여정변경, 항공권 재발행, 수속국가 변동 등으로 인한 결제 화폐의 불일치시 유료좌석 구입이
          제한될 수 있습니다.
        </li>
        <li>
          항공기 출발 48시간 전까지 환불이 가능하며, 48시간 이내에는 변경 및 환불이 불가능합니다.
          <br />
          단, 항공사 사정에 의해 해당 좌석 지원이 불가능한 경우 환불 가능합니다.
        </li>
        <li>
          출발 48시간 전까지의 경우라도, 항공권 취소 또는 일정 변경 시 추가요금 좌석은 자동 환불되지
          않습니다. 환불을 원하실 경우, 출발 전 48시간 전까지 항공권과 별도로 추가요금 좌석 구매처로
          직접 환불 요청을 해주십시오.
        </li>
        <li>
          미주 출,도착 항공편의 경우 결항, 6시간 이상 지연 등 중대 변경 발생시 예외 사항 없이 환불이
          가능합니다.(美 DOT 소비자 규정 준수)
        </li>
        <li class="bliiard">
          출발 48시간 전 예약센터, 시내지점, 공항 발권카운터, 홈페이지, 모바일 앱, 여행사에서 구매한
          좌석은 각 구매처에서 환불 가능 합니다.
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
