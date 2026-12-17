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
    <h3>유/소아 동반 고객</h3>
    <div class="visual_banner help_infant small_type">
      <div class="banner_cont">
        유/소아를 동반하실 때, 안심하고 여행할 수 있도록 안내 드립니다.<br />
        특히, 생후 7일 ~ 만 2세 미만 유아를 동반하는 항공 여행을 준비하실 때는 아래 내용을 확인해
        주시기 바랍니다. <br />
        <br />
        <b>※ 동반 보호자(성인)는 어린이와 반드시 동일 클래스 탑승이 필요합니다.</b>
      </div>
    </div>
    <h4>유아 항공 요금</h4>
    <ul class="list_type2">
      <li>유아 나이 기준 : 생후 7일 ~ 만 2세 미만</li>
      <li>국내선은 무료이며, 국제선은 성인 통상운임의 10% 입니다.</li>
      <li>
        유아는 별도의 좌석이 제공되지 않습니다. (단, 소아 운임을 지불하신 경우는 좌석이 제공됩니다)
      </li>
      <li>
        승객 한 분이 2명의 유아를 동반하실 경우, 1명의 유아는 소아 항공권을 구매해야 하며,
        소아운임이 적용된 유아에게는 좌석이 제공됩니다.
      </li>
    </ul>
    <h4>신생아(생후 1주 미만) 동반 고객</h4>
    <p class="txt_sub">
      건강하게 태어난 신생아일지라도 체온 조절이 불안정하고 폐 기능의 미성숙 등 신체발달이 아직
      미흡하기 때문에 지상과는 다른 기내환경에 적응하기가 어렵습니다.
    </p>
    <p class="txt_sub">
      따라서 생후 1주일 미만의 신생아는 가급적 항공여행에 동반하지 않는 것이 좋으며, 부득이하게
      여행을 해야 할 경우에는 당사의 사전 승인절차 (Medical Clearance)가 필요합니다.
    </p>
    <h4>유아 수하물 허용량</h4>
    <p class="txt_sub">※ 타 항공사로 연결하시는 승객 및 공동운항편 이용 승객은 적용 불가합니다.</p>
    <table class="table_list mar_to10">
      <caption>
        <strong>유아 수하물 허용량 표</strong>
        <p>국내선,국제선(미주구간),국제선(미주 외 구간)로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 392px" />
        <col style="width: 392px" />
        <col style="width: auto" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">국내선</th>
          <th scope="col">국제선(미주구간)</th>
          <th scope="col">국제선(미주 외 구간)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <p>무료 위탁수하물 미제공</p>
          </td>
          <td>
            <div class="bag_permit_box">
              <span class="wt23">23kg(50lbs)</span>
              <p class="wt_txt">
                <span class="col_red">23kg(50lbs)</span>이내 <span class="col_red">1</span>개<br />
                (삼변의 합 158cm 이내)
              </p>
            </div>
          </td>
          <td>
            <div class="bag_permit_box">
              <span class="wt10_type">10kg(22lbs)</span>
              <p class="wt_txt">
                <span class="col_red">10kg(22lbs)</span>이내 <span class="col_red">1</span>개<br />
                (삼변의 합 158cm 이내)
              </p>
            </div>
          </td>
        </tr>
        <tr>
          <td colspan="3">휴대용 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</td>
        </tr>
      </tbody>
    </table>
    <h4>유모차 위탁서비스 절차</h4>
    <div class="title_wrap_type5">
      <h5>적용 노선</h5>
      <p class="txt_sub">
        전 국제선 가능 (해외공항사정에 따라 탑승구 앞에서 유모차 수취가 불가능할 수 있습니다.)
      </p>
    </div>
    <h5 class="mar_to30">이용 방법</h5>
    <div class="icon_wrap type01 col4 mar_to20">
      <ol>
        <li>
          <span class="label">01</span> <span class="icoset_m tourprepare ico_hpct_01"></span>
          <p class="txt">탑승수속 후 카운터에서 신청</p>
        </li>
        <li>
          <span class="label">02</span> <span class="icoset_m tourprepare ico_hpct_02"></span>
          <p class="txt">유모차 전용표 부착</p>
        </li>
        <li>
          <span class="label">03</span> <span class="icoset_m tourprepare ico_hpct_03"></span>
          <p class="txt">탑승구에서 유모차 위탁</p>
        </li>
        <li>
          <span class="label">04</span> <span class="icoset_m tourprepare ico_hpct_04"></span>
          <p class="txt">도착지 탑승구에서 유모차 접수</p>
        </li>
      </ol>
    </div>
    <p class="text_type7 mar_to30"><b>유모차 기내 반입 안내</b></p>
    <p class="txt_sub mar_to10">
      기내 반입 사이즈(삼면의 합 115cm 이내)인 유모차는 기내 반입이 가능합니다. (단, 일자로 접히는
      소형 유모차는 가로 115cm, 세로 25cm, 높이 25cm 이내여야 합니다.) <br />
      ※ 기내 보관이 가능한 경우에 한하며 불가 시 위탁 수하물로 처리될 수 있습니다.
    </p>
    <h4>사전 예약이 필요한 서비스</h4>
    <table class="table_list mar_to20">
      <caption>
        <strong>사전 예약이 필요한 서비스 - 유아용 기내식 (국제선) 표</strong>
        <p>유아용 기내식 (국제선),서비스 내용,이용 대상,유아식 종류,신청방법로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 273px" />
        <col style="width: auto" />
      </colgroup>
      <thead>
        <tr>
          <th
            colspan="2"
            scope="col"
          >
            유아용 기내식 (국제선)
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            서비스 내용
          </th>
          <td class="taL">
            연령 및 성장 정도에 맞는 아기의 기내식을 항공기 출발 24시간 전까지 신청 가능
          </td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            이용 대상
          </th>
          <td class="taL">만 2세 미만 유아 고객(국제선)</td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            유아식 종류
          </th>
          <td class="taL">유아식(BABY MEAL, TODDLER MEAL), 어린이기내식(CHILD MEAL)</td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            신청방법
          </th>
          <td class="taL">
            <ul class="list_type2 fl">
              <li>
                아시아나 예약센터로 항공편 출발 24시간 전까지 신청
                <p class="col_red">* 유아식(TODDLER MEAL)은 인천 출발편만 가능</p>
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <table class="table_list mar_to30">
      <caption>
        <strong>사전 예약이 필요한 서비스 - 유아용 요람(Baby Bassinet) 제공 (국제선) 표</strong>
        <p>
          유아용 요람(Baby Bassinet) 제공 (국제선),서비스 내용,이용 기준,유의사항,신청방법,비고로
          구성된 표입니다.
        </p>
      </caption>
      <colgroup>
        <col style="width: 273px" />
        <col style="width: auto" />
      </colgroup>
      <thead>
        <tr>
          <th
            colspan="2"
            scope="col"
          >
            유아용 요람(Baby Bassinet) 제공 (국제선)
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            서비스 내용
          </th>
          <td class="taL">유아동반 손님을 위해 요람(Baby Bassinet) 제공</td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            이용 기준
          </th>
          <td class="taL">
            <p style="margin: 0px 0px 10px">* 비즈니스 클래스</p>
            <ul class="list_type2">
              <li>A380, A350, B777 기종 : 신장 71cm + 몸무게 10kg 이하 충족 시</li>
              <li>A330, A321 기종 : 신장 76cm + 몸무게 14kg 이하 충족 시</li>
            </ul>
            <p style="margin: 15px 0px 10px">* 이코노미 클래스(‘20년 2월 1일 부)</p>
            <ul class="list_type2">
              <li>A350 기종 : 신장 71CM + 몸무게 14KG 이하 충족시</li>
              <li>A350 외 전 기종 : 신장 76CM + 몸무게 14KG 이하 충족 시</li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            유의사항
          </th>
          <td class="taL">
            <ul class="list_type2">
              <li>
                기내 유아용 요람은 예약 신청 후 이용 가능하며, 한정된 수량으로 조기 마감될 수
                있습니다.
              </li>
              <li>
                기준을 초과하는 경우, 예약 시 사전 신청한 경우라도 기내에서 유아용 요람 이용이
                불가하며, 유아는 보호자와 함께 착석해야 합니다.
              </li>
              <li>
                A350 기종 이코노미 클래스용 요람은 일반형보다 크기가 작아 이용이 제한될 수 있습니다.
              </li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            신청방법
          </th>
          <td class="taL">아시아나 예약센터로 항공편 출발 48시간 전까지 신청</td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            비고
          </th>
          <td class="taL">
            <p style="margin: 0px 0px 10px">
              <b>* 유아용 요람 커버(Baby Bassinet Cover) 이용 안내</b>
            </p>
            <ul class="list_type2">
              <li>유아의 편안한 여행을 위하여 Cover(개인용) 설치 가능</li>
            </ul>
            <p style="margin: 15px 0px 10px">* 준수 사항</p>
            <ul class="list_type2">
              <li>유아 관찰을 위하여 보호자 쪽 전면 개방</li>
              <li>Baby Bassinet과 Cover 연결 장치로 반드시 고정</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <h4>개인용 CAR SEAT 이용 안내</h4>
    <table class="table_list mar_to30">
      <caption>
        <strong>사전 예약이 필요한 서비스 - 개인용 안전의자(Car Seat) 기내 설치 시 표</strong>
        <p>개인용 안전의자(Car Seat) 기내 설치 시,이용기준,설치기준,유의사항로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 273px" />
        <col style="width: auto" />
      </colgroup>
      <thead>
        <tr>
          <th
            colspan="2"
            scope="col"
          >
            개인용 안전의자(Car Seat) 기내 설치 시
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            이용기준
          </th>
          <td class="taL">
            개인용 CAR SEAT은 좌석을 점유하는 티켓을 구매한 소아 혹은 유아의 경우 이용 가능
          </td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            설치기준
          </th>
          <td class="taL">
            <ul class="list_type2">
              <li>설치가능좌석 : 창가좌석 혹은 중앙열 가운데 좌석</li>
              <li>설치불가좌석 : 통로 측, 비상구좌석, 날개 쪽 비상구 앞/뒷열 좌석</li>
              <li>가로 사이즈가 43cm (17inch) 이하인 경우에 한하여 사용가능</li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            class="bg_gray"
            scope="col"
          >
            유의사항
          </th>
          <td class="taL">
            <ul class="list_type2">
              <li>
                항공기내 사용 가능 승인 받은 유아용 Car Seat 제품에 한하여 이용가능(예: FAA
                승인제품)
              </li>
              <li>
                인증표식은 ‘This restraint is certified for use in motor vehicles and aircraft’와
                같으며 제조사에 따라 다르게 표기될 수 있음
              </li>
              <li>
                역방향으로 설치 시, CAR SEAT으로 인해 앞좌석 고객의 등받이를 뒤로 젖히는데 제한이
                있는 경우 설치 불가함
              </li>
              <li>사전에 설치가능 좌석(창가좌석 혹은 중앙열 가운데 좌석)으로 좌석 배정 필요</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <h4>공항서비스 안내</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">이용대상</span></dt>
        <dd>
          <ul class="list_type2">
            <li>7세 미만의 유/소아 2명 이상을 혼자서 동반한 1인 손님</li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">적용노선</span></dt>
        <dd>
          <ul class="list_type2">
            <li>아시아나항공 전 노선 (공동 운항편 제외)</li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">제공 서비스</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              전용 카운터 이용<br />
              * 전용 카운터가 없는 공항은 직원에게 문의해 주시기 바랍니다.
            </li>
            <li>수하물 우선 처리</li>
            <li>항공기 우선 탑승</li>
          </ul>
        </dd>
      </dl>
    </div>
    <div class="gray_box">
      <div class="cont">
        <h5 class="fl">서비스 안내</h5>
        <div class="list_wrap">
          <table class="table_list">
            <caption>
              <strong>서비스 안내</strong>
              <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 165px" />
              <col style="width: 330px" />
              <col style="width: 330px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">지역</th>
                <th scope="col">연락처</th>
                <th scope="col">업무시간 (현지 시간 기준)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>한국</td>
                <td>
                  +82-2-2669-8000<br />
                  (한국 내 : 1588-8000, 02-2669-8000)
                </td>
                <td>
                  국제선 상담 : 주중 07:00 ~ 22:00 <br />
                  주말/공휴일 08:00 ~ 19:00 <br />
                  국내선 상담 : 07:00 ~ 19:00
                </td>
              </tr>
              <tr>
                <td>일본</td>
                <td>
                  +81-3-5812-6600<br />
                  (일본 내 : 0570-082-555)
                </td>
                <td>09:00 ~ 18:00</td>
              </tr>
              <tr>
                <td>중국</td>
                <td>
                  +86-10-8451-0101<br />
                  (중국 내 : 400-650-8000)<br />
                  (국가번호 86 필수 입력)
                </td>
                <td>08:30 ~ 17:30</td>
              </tr>
              <tr>
                <td>미국</td>
                <td>+1-800-227-4262</td>
                <td>08:00 ~ 24:00 (PST)</td>
              </tr>
            </tbody>
          </table>
          <div class="btn_wrap_leriType2">
            <div class="left">
              <span class="text_type1"
                >기타 지역은 출발지 아시아나항공 시내지점으로 문의해 주십시오.</span
              >
            </div>
            <div class="right">
              <button
                data-cms-target="_blank"
                data-cms-url="CM201802220000728519"
                class="btn_XS white"
                title="새 창 열림"
                type="button"
                @click.prevent="go('CM201802220000728519')"
              >
                지점연락처
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
