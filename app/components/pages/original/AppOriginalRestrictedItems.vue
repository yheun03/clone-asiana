<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const country = ref('0')
const appliedCountry = ref('0')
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
    <h3>운송 제한 물품</h3>
    <div class="visual_banner baggage_limit small_type">
      <div class="banner_cont">
        아시아나항공은 기내 안전을 위해 반입이 제한되거나 엄격히 금지되어 있는 물품들이 있습니다.
        항공 여행 전 아래 내용을 반드시 확인하여 주시기 바랍니다.
        <ul class="bullet-list">
          <li>
            공항의 보안검색감독자 또는 항공운송사업자가 항공기 안전 및 승객.승무원에게<br />
            <span class="txt_ind"
              >위해를 줄 수 있다고 판단하는 경우에는 항공기내 반입이 금지될 수 있습니다.</span
            >
          </li>
        </ul>
      </div>
    </div>
    <h4>
      항공 운송 금지 품목
      <button
        class="btn_popup"
        title="새 창 열림"
        type="button"
        @click.prevent="
          go(
            'https://ozimg.flyasiana.com/editor/image/20260623/ac944aad-6fcb-414d-bd7d-497ef5507642.pdf',
          )
        "
      >
        위험물 기내 반입 금지 물품
      </button>
    </h4>
    <div class="air_x_item">
      <div class="item_cont item1">
        <p>
          유독성, 산화성, 부식성, <br />
          전염성, 방사능 물질<br />
          <br />
          <span>
            제초제, 살충제, 독극물, 표백제,<br />
            수은, 전염성, 방사능 물질 등
          </span>
        </p>
      </div>
      <div class="item_cont item2">
        <p>
          폭발성, 인화성 물질 <br />
          <br />
          <span>
            수류탄, 다이너마이트, 폭죽,<br />
            도수 70%이상 알코올성 음료,<br />
            소화기, 최루가스, 즉석발열식품 등
          </span>
        </p>
      </div>
      <div class="item_cont item3">
        <p>
          인화성 고압가스가 들어있는 용기 <br />
          <br />
          <span
            >부탄가스, 개인용 산소통 등 <br />
            * 개인용 산소통은 사전예약을 통해 당사에서 <br />
            제공하는 산소통을 이용하시기 바랍니다.</span
          >
        </p>
      </div>
    </div>
    <h4>제한적으로 운송 가능한 품목</h4>
    <ul class="list_type2">
      <li>
        여분의 리튬배터리(보조배터리), 전자담배, 라이터는 부치는 짐으로 운송 불가, 휴대하여 객실
        반입만 허용 (단,충전식 전기라이터는 전 노선 위탁,객실 반입 불가)
      </li>
      <li>1인당 2.5kg 이내의 드라이아이스</li>
      <li>
        용기당(미국행) 또는 인당(호주발) 350ml 미만의 분말류(파우더류) 물품 ('18.6.30 부,
        미국행/호주발 국제선 항공편에 한함)
      </li>
    </ul>
    <div class="table_wrap">
      <table class="table_list table_bag">
        <caption>
          <strong>제한적으로 운송 가능한 품목 표</strong>
          <p>
            위탁 수하물 운송 (객실 휴대 불가),휴대 수하물 운송 (부치는 짐 불가)로 구성된 표입니다.
          </p>
        </caption>
        <colgroup>
          <col
            style="width: 50%"
            span="2"
          />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">위탁 수하물 운송 (객실 휴대 불가)</th>
            <th scope="col">휴대 수하물 운송 (부치는 짐 불가)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <ul class="list_type2">
                <li>도검, 칼 등 도검류</li>
                <li>야구배트, 골프채, 아령 등 스포츠용품류</li>
                <li>
                  권총, 소총, 전자충격기, 총알 등 총기류
                  <ul>
                    <li>항공사 승인 필요</li>
                  </ul>
                </li>
                <li>망치, 못, 드릴 등 공구류</li>
                <li>쌍절곤, 격투무기, 수갑 등 무술호신용품</li>
                <li>100ml 초과하는 액체류 (국제선 노선 대상)</li>
                <li>에어로졸을 포함한 세면용품은 인당 최대 2L, 용기당 최대 500ml 까지 허용</li>
              </ul>
            </td>
            <td>
              <ul class="list_type2">
                <li>
                  라이터(1개), 성냥(1개)
                  <ul>
                    <li>
                      중국 출발편에서는 일체 운송 금지 (단,충전식 전기라이터는 전 노선 위탁,객실
                      반입 불가)
                    </li>
                  </ul>
                </li>
                <li>160Wh 이하 단락 방지 포장된 여분의 리튬배터리 및 보조배터리</li>
                <li>전자담배</li>
                <li>기내 및 여행지에서 복용해야 하는 의약품</li>
                <li>
                  쉽게 파손되거나 부패될 수 있는 물품, 화폐, 유가증권, 보석류, 고가품 및 귀중품 등
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
      <ul class="list_type2">
        <li>
          상세품목은
          <a
            href="https://www.avsec365.or.kr"
            class="btn_arrow"
            target="_blank"
            rel="noopener noreferrer"
            title="새 창 열림"
            >운송제한물품</a
          >
          참고
        </li>
      </ul>
    </div>
    <h4>휴대용 일반 전자기기의 리튬배터리 운송 규정 안내</h4>
    <p class="sub_txt">
      항공 위험물 운송기술기준에 의해 위험물로 분류되는 리튬 배터리는 기내 휴대나 위탁수하물 반입이
      금지되어 있으나, 국제항공 운송협회 위험물 규정(IATA Dangerous Goods Regulations)에 의거하여
      손님이 여행 중 개인 사용 목적으로 인정될 수 있는 소량에 한하여 운송을 허가하고 있습니다.
      <a
        href="https://ozimg.flyasiana.com/editor/image/20260422/5804d3bb-ef5d-49ac-970a-0ac6b7266a44.pdf"
        class="link_popup"
        target="_blank"
        ><span class="col_blue">보조배터리 및 전자담배 기내 반입 절차</span></a
      >
    </p>
    <div class="table_wrap">
      <table class="table_list">
        <caption>
          <strong>리튬 배터리 운송 규정 안내 표</strong>
          <p>
            리튬 배터리 용량,보조배터리 (Power bank),교체용 배터리 (Spare battery),리튬 배터리 장착
            전자기기,휴대 수하물,위탁 수하물,휴대 수하물,위탁 수하물,휴대+위탁,리튬이온 100wh 이하,
            리튬메탈 2g 이하,리튬이온100wh 초과 ~ 160wh 이하(항공사 승인 필요),리튬메탈 2g
            초과~8g이하 *휴대용 의료장비만 해당(항공사 승인 필요),리튬이온 160wh 초과, 리튬메탈 8g
            초과로 구성된 표입니다.
          </p>
        </caption>
        <colgroup>
          <col />
          <col style="width: 9%" />
          <col style="width: 9%" />
          <col style="width: 22%" />
          <col style="width: 9%" />
          <col style="width: 22%" />
        </colgroup>
        <thead>
          <tr>
            <th
              scope="col"
              rowspan="2"
            >
              리튬 배터리 용량
            </th>
            <th
              scope="col"
              colspan="2"
            >
              보조배터리 (Power bank)
            </th>
            <th
              scope="col"
              colspan="2"
            >
              교체용 배터리 (Spare battery)
            </th>
            <th scope="col">리튬 배터리 장착 전자기기</th>
          </tr>
          <tr>
            <th scope="col">휴대 수하물</th>
            <th scope="col">위탁 수하물</th>
            <th scope="col">휴대 수하물</th>
            <th scope="col">위탁 수하물</th>
            <th scope="col">휴대+위탁</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              리튬이온 100wh 이하, 리튬메탈 2g 이하
            </th>
            <td rowspan="3">2개</td>
            <td rowspan="3"><span class="col_brown">운송 불가</span></td>
            <td>5개</td>
            <td rowspan="3"><span class="col_brown">운송 불가</span></td>
            <td rowspan="3">
              최대 15개<br />
              *단, 위탁 수하물로 운송할 경우 <br />반드시 전원 OFF 필요
            </td>
          </tr>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              리튬이온100wh 초과 ~ 160wh 이하<br />(항공사 승인 필요)
            </th>
            <td rowspan="2">
              2개<br />
              *단, 100wh~160wh 보조배터리 함께 소지 시, <br />합산하여 2개까지 가능
            </td>
          </tr>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              리튬메탈 2g 초과~8g이하<br />
              *휴대용 의료장비만 해당<br />(항공사 승인 필요)
            </th>
          </tr>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              리튬이온 160wh 초과, 리튬메탈 8g 초과
            </th>
            <td colspan="5"><span class="col_brown">운송 불가</span></td>
          </tr>
        </tbody>
      </table>
      <table
        class="table_list"
        style="margin-top: 20px"
      >
        <caption>
          <strong>배터리 용량 계산 방법</strong>
          <p>배터리 용량 계산 방법,Wh = mAh X V / 1000로 구성된 표입니다.</p>
        </caption>
        <colgroup>
          <col />
          <col
            style="width: 40%"
            span="2"
          />
        </colgroup>
        <thead>
          <tr>
            <th colspan="3">배터리 용량 계산 방법</th>
          </tr>
          <tr>
            <th
              colspan="3"
              style="
                background: rgb(255, 255, 255);
                color: rgb(0, 0, 0);
                border-left-width: medium !important;
                border-left-style: none !important;
                border-left-color: currentcolor !important;
                border-bottom: 1px solid rgb(221, 221, 221) !important;
              "
            >
              Wh = mAh X V / 1000
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td
              rowspan="3"
              class="bg_gray"
            >
              예시
            </td>
            <td style="background: rgb(109, 110, 112); color: rgb(255, 255, 255)">
              계산 방법 (3.7V 기준)
            </td>
            <td style="background: rgb(109, 110, 112); color: rgb(255, 255, 255)">총 용량</td>
          </tr>
          <tr>
            <td style="border-left: 1px solid rgb(221, 221, 221) !important">
              20,000mAh(20Ah) X 3.7V
            </td>
            <td>74Wh</td>
          </tr>
          <tr>
            <td style="border-left: 1px solid rgb(221, 221, 221) !important">
              10,000mAh(10Ah) X 3.7V
            </td>
            <td>37Wh</td>
          </tr>
        </tbody>
      </table>
      <ul class="list_type2">
        <li>
          <span class="col_brown"
            >여분의 리튬배터리 및 보조배터리는 위탁수하물로 운송이 불가합니다.</span
          >
        </li>
        <li><span class="col_brown">리콜 대상 배터리는 항공기 운송이 불가 합니다.</span></li>
        <li>
          <span class="col_brown"
            >배터리는 절연테이프 처리 또는 1개당 1개의 지퍼형 투명 비닐팩(개별 준비)에 지입 후 직접
            휴대해야 하며, 기내 선반에 보관하는 것은 엄격히 금지됩니다.</span
          >
        </li>
        <li>
          <span class="col_brown">기내에서 보조배터리 · 전자담배 사용 및 충전은 불가합니다.</span>
        </li>
        <li>
          <span class="col_brown"
            >항공사 승인이 필요한 항목에 대해서는, 반드시 체크인 카운터 방문하여 직원의 안내를 받아
            주시길 바랍니다.</span
          >
        </li>
        <li>
          <span class="col_brown"
            >배터리 분리가 불가한 무선 발열제품(다리미, 고데기 등) 은 기내반입/ 수하물 위탁 모두
            불가합니다.<br />
            * 단, 기기에 물리적인 배터리 연결 차단 기능(퓨즈 차단) 이 있는 경우 항공사 승인 후 기내
            반입 가능<br />
            * 버튼식, Lock 형식 등의 비행기 모드는 운송 불가
          </span>
        </li>
        <li>
          <span class="col_brown"
            >광저우, 베이징 등 중국 출발 항공편에는 리튬배터리(기기 장착, 여분 포함)의 위탁 수하물
            반입이 엄격히 제한됩니다.</span
          >
        </li>
        <li>
          <span class="col_brown"
            >용량이 표시되지 않았거나 확인 불가시 운송이 거절될 수 있습니다.</span
          >
        </li>
        <li>
          객실 내 사용을 위한 POC, CPAP 등의 휴대용 전자 의료기기에는 별도의 규정이 적용됩니다.
        </li>
        <li>
          기내, 탑승수속 카운터, 라운지에서 습득된 보조배터리, 전자담배, 무선 고열 전자기기는 화재
          및 폭발 위험성으로 인해 즉시 폐기됩니다.
        </li>
        <li>
          일부 국가(대만, 베트남, 싱가포르, 태국 등) 에서는 현지 제한 규정에 따라 전자담배 반입을
          전면 금지하고 있으니, 여행지 국가의 전자담배 허용 여부를 사전에 확인하여 주시기 바랍니다.
        </li>
      </ul>
    </div>
    <h4>스마트 가방 운송 규정</h4>
    <ul class="list_type2">
      <li>
        일부 국가는 배터리 분리 불가 모델의 운송을 사이즈, 용량과 관계없이 불허하고 있습니다.
        세부사항은 해당 국가 규정 확인이 필요합니다. (예 : 일본 등)
      </li>
    </ul>
    <div class="table_wrap">
      <table class="table_list">
        <caption>
          <strong>스마트 가방 운송 안내 표</strong>
          <p>리튬배터리 탈착여부,상세 내용,분리 가능형,분리 불가형 (일체형)로 구성된 표입니다.</p>
        </caption>
        <colgroup>
          <col style="width: 30%" />
          <col style="width: auto" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">리튬배터리 탈착여부</th>
            <th scope="col">상세 내용</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              분리 가능형
            </th>
            <td class="taL">
              <ul class="list_type2">
                <li>
                  배터리는 분리하여 기내 휴대 (160Wh 이하, 단, 100wh 초과 시 항공사 승인 필요)
                </li>
                <li>배터리 분리된 가방은 부치는 짐 또는 기내 휴대 가능</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th
              scope="row"
              class="bg_gray"
            >
              분리 불가형 (일체형)
            </th>
            <td class="taL">운송 불가</td>
          </tr>
        </tbody>
      </table>
    </div>
    <h4>전동휠체어 및 전동스쿠터(장애인/노약자용, 非레저용) 배터리 운송 규정 안내</h4>
    <table class="table_list">
      <caption>
        <strong>전동휠체어 및 전동스쿠터(장애인/노약자용,非레저용) 배터리 운송 규정 안내 표</strong>
        <p>종류,배터리 용량,비고,건식 배터리 습식 배터리,리튬 배터리로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 20%" />
        <col
          style="width: 40%"
          span="2"
        />
      </colgroup>
      <thead>
        <tr>
          <th scope="col">종류</th>
          <th scope="col">배터리 용량</th>
          <th scope="col">비고</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            scope="row"
            class="bg_gray"
          >
            건식 배터리 <br />
            습식 배터리
          </th>
          <td class="taL">제한 없음</td>
          <td class="taL">
            <ul class="list_type2">
              <li>배터리 분리 가능 여부 확인 필요</li>
              <li>예약 시 배터리 건식/습식 확인</li>
              <li>
                습식의 경우 누출형/비누출형 정보 제공 요망
                <ul>
                  <li>건식 배터리 종류 : Ni-Mh, Ni-Cd 등</li>
                  <li>비누출형 배터리 종류 : SLA, VRLA, AGM 등</li>
                </ul>
              </li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray"
          >
            리튬 배터리
          </th>
          <td class="taL">
            <ul class="list_type2">
              <li>
                배터리 용량 :
                <ul>
                  <li>배터리 일체형 : 제한 없음</li>
                  <li>배터리 분리형 : 300wh 이하</li>
                </ul>
              </li>
              <li>
                여분의 배터리 :
                <ul>
                  <li>1개일 경우 300wh 이하</li>
                  <li>2개일 경우 각 160wh 이하</li>
                </ul>
              </li>
            </ul>
          </td>
          <td class="taL">
            <ul class="list_type2">
              <li>배터리 용량 및 분리 가능 여부 확인 필요</li>
              <li>분리된 리튬 배터리와 여분배터리는 기내로만 반입 가능</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
    <h4>액체류 반입 기준</h4>
    <ul class="list_type2">
      <li>국제선 전 노선 출발/환승 승객 (국내선 노선 승객은 액체류 기내 반입 제한 없음)</li>
      <li>
        각 용기의 용량이 100ml 이하로 1인당 1개의 1L 용량의 투명 비닐 지퍼백에 넣어 휴대반입이
        가능합니다.
      </li>
      <li>당뇨병 환자용 및 의약품은 항공일정에 필요한 용량에 한하여 기내에 휴대할 수 있습니다.</li>
    </ul>
    <div class="liquid_standard_box">
      <div class="liquid_cont">
        <p>전체 1L 이하 가능</p>
        <div>
          <img
            alt=""
            :src="image('https://flyasiana.com/C/pc/image/sub/img_liquid_01.gif')"
          />
        </div>
      </div>
      <div class="liquid_cont">
        <p>전체 1L 초과 <span class="col_red">불가</span></p>
        <div>
          <img
            alt=""
            :src="image('https://flyasiana.com/C/pc/image/sub/img_liquid_02.gif')"
          />
        </div>
      </div>
      <div class="liquid_cont">
        <p>개별용기 100ML 초과 <span class="col_red">불가</span></p>
        <div>
          <img
            alt=""
            :src="image('https://flyasiana.com/C/pc/image/sub/img_liquid_03.gif')"
          />
        </div>
      </div>
    </div>
    <h4>휴대 반입 액체류 안내</h4>
    <div class="search_box">
      <div class="inner alC">
        <select
          v-model="country"
          style="width: 434px"
          title="국가선택"
          class="sort_select"
        >
          <option
            value="0"
            data-option="0"
          >
            대한민국
          </option>
          <option
            value="1"
            data-option="1"
          >
            대만
          </option>
          <option
            value="2"
            data-option="2"
          >
            독일
          </option>
          <option
            value="3"
            data-option="3"
          >
            말레이시아
          </option>
          <option
            value="4"
            data-option="4"
          >
            미국
          </option>
          <option
            value="5"
            data-option="5"
          >
            베트남
          </option>
          <option
            value="6"
            data-option="6"
          >
            싱가포르
          </option>
          <option
            value="7"
            data-option="7"
          >
            영국
          </option>
          <option
            value="8"
            data-option="8"
          >
            우즈베키스탄
          </option>
          <option
            value="9"
            data-option="9"
          >
            인도
          </option>
          <option
            value="10"
            data-option="10"
          >
            일본
          </option>
          <option
            value="11"
            data-option="11"
          >
            중국
          </option>
          <option
            value="12"
            data-option="12"
          >
            캄보디아
          </option>
          <option
            value="13"
            data-option="13"
          >
            태국
          </option>
          <option
            value="14"
            data-option="14"
          >
            터키
          </option>
          <option
            value="15"
            data-option="15"
          >
            프랑스
          </option>
          <option
            value="16"
            data-option="16"
          >
            필리핀
          </option>
          <option
            value="17"
            data-option="17"
          >
            호주
          </option>
          <option
            value="18"
            data-option="18"
          >
            홍콩
          </option>
        </select>
        <button
          class="btn_M red btn_loc_search"
          type="button"
          @click="appliedCountry = country"
        >
          조회
        </button>
      </div>
    </div>
    <div class="sort_table_wrap">
      <div
        v-show="appliedCountry === '0'"
        class="sort_item_box"
        data-option="0"
        :class="{ on: appliedCountry === '0' }"
      >
        <p class="total_search"><span class="col_red">대한민국</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>대한민국 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,한국 내 공항에서 구매한 액체 면세품 지침,한국에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    각 용기의 용량이 100ml 이하로 1인당 1개의 1L용량의 투명 비닐 지퍼백에 넣어
                    휴대반입이 가능합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼백 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                한국 내 공항에서 구매한 <br />
                액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper-Evident
                    Bag에 밀봉된 경우에 한하여 기내에 휴대하실 수 있습니다.
                  </li>
                  <li>
                    한국을 출발하여 다른 나라에서 갈아타시는 경우, 밀봉되어 있다 하더라도 해당
                    국가/지역 규정에 따라, 압수될 수 있으므로, 환승국가/지역의 규정을 확인하시기
                    바랍니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                한국에서 환승하는 승객이 <br />
                출발지 공항 에서 구매한 <br />
                액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    해외 공항에서 구매하신 면세품이라 하더라도 Security Tamper Evident Bag (개봉할
                    경우 표시가 남는 비닐 포장지)에 밀봉되었다면 기내 반입을 허용합니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '1'"
        class="sort_item_box"
        data-option="1"
        :class="{ on: appliedCountry === '1' }"
      >
        <p class="total_search"><span class="col_red">대만</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>대만 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,대만 내 공항에서 구매한 액체 면세품 지침,대만에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">대만 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실
                    수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">대만에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    출발지 공항 면세점 또는 기내에서 구매한 액체 면세품은 대만에서 환승 시 기내에
                    휴대할 수 없으므로, 탑승수속 카운터에서 위탁수하물로 부치셔야 합니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '2'"
        class="sort_item_box"
        data-option="2"
        :class="{ on: appliedCountry === '2' }"
      >
        <p class="total_search"><span class="col_red">독일</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>독일 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,독일 내 공항에서 구매한 액체 면세품 지침,독일에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">독일 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, 그림과 같이 Security
                    Tamper Evident Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여
                    기내에 휴대하실 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">독일에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    대한민국, EU국가, 노르웨이, 스위스, 아이슬란드, 싱가폴, 말레이시아 공항 및 EU
                    국가 등록 항공기 기내에서 구입한 액체성 면세품에 한하여 Security Tamper Evident
                    Bag(개봉할 경우 표시가 남는 비닐포장)에 영수증을 동봉하는 경우 기내에 휴대할 수
                    있습니다.
                  </li>
                  <li>
                    대한민국 면세점에서 구입하거나 당사 기내에서 구매한 액체성 면세품 역시 정식
                    규격의 Security Tamper Evident Bag (면세품 구매시에 제공되는 '개봉시 표시가
                    남는' 밀봉봉투)에 영수증을 동봉한 상태로 환승 보안검색대를 통과한 경우, 환승시
                    기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '3'"
        class="sort_item_box"
        data-option="3"
        :class="{ on: appliedCountry === '3' }"
      >
        <p class="total_search"><span class="col_red">말레이시아</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>말레이시아 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,말레이시아 내 공항에서 구매한 액체 면세품 지침 / 말레이시아에서
              환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                말레이시아 내 공항에서 구매한 액체 면세품 지침 / <br />
                말레이시아에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실
                    수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '4'"
        class="sort_item_box"
        data-option="4"
        :class="{ on: appliedCountry === '4' }"
      >
        <p class="total_search"><span class="col_red">미국</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>미국 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,미국 내 공항에서 구매한 액체 면세품 지침,미국에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">미국 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    보안 검색대 통과 이후에 구매한 면세품은 별도 제한 조건 없이 기내에 휴대하여
                    탑승할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">미국에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    출발지 공항 면세점 또는 기내에서 구매한 액체 면세품은 미국에서 환승 시 휴대에
                    제한을 받을 수 있습니다.
                  </li>
                  <li>미국 교통보안청은 해당 면세품에 대해 환승지에서 위탁할 것을 권장합니다.</li>
                  <li>
                    자세한 사항은 미국 교통보안청 홈페이지를 참조하여 주십시오.
                    <a
                      href="https://www.tsa.gov"
                      class="btn_arrow"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="새 창 열림"
                      >https://www.tsa.gov</a
                    >
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '5'"
        class="sort_item_box"
        data-option="5"
        :class="{ on: appliedCountry === '5' }"
      >
        <p class="total_search"><span class="col_red">베트남</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>베트남 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,베트남 내 공항에서 구매한 액체 면세품 지침 / 베트남에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                베트남 내 공항에서 구매한 액체 면세품 지침 / <br />
                베트남에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실
                    수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '6'"
        class="sort_item_box"
        data-option="6"
        :class="{ on: appliedCountry === '6' }"
      >
        <p class="total_search"><span class="col_red">싱가포르</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>싱가포르 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,싱가포르 내 공항에서 구매한 액체 면세품 지침 / 싱가포르에서 환승하는
              승객이 출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                싱가포르 내 공항에서 구매한 액체 면세품 지침 / <br />
                싱가포르에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실
                    수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '7'"
        class="sort_item_box"
        data-option="7"
        :class="{ on: appliedCountry === '7' }"
      >
        <p class="total_search"><span class="col_red">영국</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>영국 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,영국 내 공항에서 구매한 액체 면세품 지침,영국에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">영국 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    보안 검색대 통과 이후에 구매한 면세품은 별도 제한 조건 없이 기내에 휴대하여
                    탑승할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">영국에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    대한민국, EU국가, 노르웨이, 스위스, 아이슬란드, 싱가폴, 말레이시아 공항 및 EU
                    국가 등록 항공기 기내에서 구입한 액체성 면세품에 한하여 Security Tamper Evident
                    Bag(개봉할 경우 표시가 남는 비닐포장)에 영수증을 동봉하는 경우 기내에 휴대할 수
                    있습니다.
                  </li>
                  <li>
                    대한민국 면세점에서 구입하거나 당사 기내에서 구매한 액체성 면세품 역시 정식
                    규격의 Security Tamper Evident Bag (면세품 구매시에 제공되는 '개봉시 표시가
                    남는' 밀봉봉투)에 영수증을 동봉한 상태로 환승 보안검색대를 통과한 경우, 환승시
                    기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '8'"
        class="sort_item_box"
        data-option="8"
        :class="{ on: appliedCountry === '8' }"
      >
        <p class="total_search"><span class="col_red">우즈베키스탄</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>우즈베키스탄 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,우즈베키스탄 내 공항에서 구매한 액체 면세품 지침 / 우즈베키스탄에서
              환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                우즈베키스탄 내 공항에서 구매한 액체 면세품 지침 / <br />
                우즈베키스탄에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실
                    수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '9'"
        class="sort_item_box"
        data-option="9"
        :class="{ on: appliedCountry === '9' }"
      >
        <p class="total_search"><span class="col_red">인도</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>인도 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,인도 내 공항에서 구매한 액체 면세품 지침,인도에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">인도 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    보안 검색대 통과 이후에 구매한 면세품은 별도 제한 조건 없이 기내에 휴대하여
                    탑승할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">인도에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    출발지 공항 면세점 또는 기내에서 구매한 액체성 면세품은 인도에서 환승 시 기내에
                    휴대할 수 없으므로, 환승지 공항 면세점 또는 환승지 출발 항공편 기내 면세품을
                    이용할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '10'"
        class="sort_item_box"
        data-option="10"
        :class="{ on: appliedCountry === '10' }"
      >
        <p class="total_search"><span class="col_red">일본</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>일본 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,일본 내 공항에서 구매한 액체 면세품 지침,일본에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">일본 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    보안 검색대 통과 이후에 구매한 면세품은 별도 제한 조건 없이 기내에 휴대하여
                    탑승할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">일본에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    출발지 공항 면세점 또는 기내에서 구매한 액체성 면세품은 일본에서 환승 시 기내에
                    휴대할 수 없으므로, 환승지 공항 면세점 또는 환승지 출발 항공편 기내 면세품을
                    이용할 수 있습니다.
                  </li>
                  <li>
                    예외 적용 - 일본 내 도쿄(나리타공항, 하네다공항), 오사카(간사이공항)에 한하여
                    예외적으로 적용되는 규정으로, 대한민국 면세점에서 구입하거나 당사 기내에서
                    구매한 액체성 면세품을 정식 규격의 Security Tamper Evident Bag (면세품 구매시
                    제공되는 '개봉시에 표시가 남는' 밀봉봉투)에 영수증을 동봉한 상태로 환승
                    보안검색대를 통과된 경우에 한해, 환승시 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '11'"
        class="sort_item_box"
        data-option="11"
        :class="{ on: appliedCountry === '11' }"
      >
        <p class="total_search"><span class="col_red">중국</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>중국 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,중국 내 공항에서 구매한 액체 면세품 지침 / 중국에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                중국 내 공항에서 구매한 액체 면세품 지침 / <br />
                중국에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '12'"
        class="sort_item_box"
        data-option="12"
        :class="{ on: appliedCountry === '12' }"
      >
        <p class="total_search"><span class="col_red">캄보디아</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>캄보디아 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,캄보디아 내 공항에서 구매한 액체 면세품 지침 / 캄보디아에서 환승하는
              승객이 출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                캄보디아 내 공항에서 구매한 액체 면세품 지침 / <br />
                캄보디아에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '13'"
        class="sort_item_box"
        data-option="13"
        :class="{ on: appliedCountry === '13' }"
      >
        <p class="total_search"><span class="col_red">태국</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>태국 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,태국 내 공항에서 구매한 액체 면세품 지침 / 태국에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                태국 내 공항에서 구매한 액체 면세품 지침 / <br />
                태국에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '14'"
        class="sort_item_box"
        data-option="14"
        :class="{ on: appliedCountry === '14' }"
      >
        <p class="total_search"><span class="col_red">터키</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>터키 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,터키 내 공항에서 구매한 액체 면세품 지침,터키에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">터키 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">터키에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    외국공항 또는 기내에서 액체성 면세품을 구입 하였더라도 투명한 Security
                    Tamper-Evident Bag에 영수증을 동봉하는 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '15'"
        class="sort_item_box"
        data-option="15"
        :class="{ on: appliedCountry === '15' }"
      >
        <p class="total_search"><span class="col_red">프랑스</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>프랑스 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,프랑스 내 공항에서 구매한 액체 면세품 지침,프랑스에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">프랑스 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                프랑스에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    대한민국, EU국가, 노르웨이, 스위스, 아이슬란드, 싱가폴, 말레이시아 공항 및 EU
                    국가 등록 항공기 기내에서 구입한 액체성 면세품에 한하여 Security Tamper Evident
                    Bag (개봉할 경우 표시가 남는 비닐포장)에 영수증을 동봉하는 경우 기내에 휴대할 수
                    있습니다.
                  </li>
                  <li>
                    대한민국 면세점에서 구입하거나 당사 기내에서 구매한 액체성 면세품 역시 정식
                    규격의 Security Tamper Evident Bag <br />
                    (면세품 구매시에 제공되는 '개봉시 표시가 남는' 밀봉봉투)에 영수증을 동봉한
                    상태로 환승 보안검색대를 통과한 경우, 환승시 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '16'"
        class="sort_item_box"
        data-option="16"
        :class="{ on: appliedCountry === '16' }"
      >
        <p class="total_search"><span class="col_red">필리핀</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>필리핀 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,필리핀 내 공항에서 구매한 액체 면세품 지침 / 필리핀에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                필리핀 내 공항에서 구매한 액체 면세품 지침 / <br />
                필리핀에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '17'"
        class="sort_item_box"
        data-option="17"
        :class="{ on: appliedCountry === '17' }"
      >
        <p class="total_search"><span class="col_red">호주</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>호주 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,호주 내 공항에서 구매한 액체 면세품 지침,호주에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">호주 내 공항에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">호주에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    환승 승객에 대해서도 액체류 규정이 동일하게 적용되나, 100ml 이상지라도 면세품일
                    경우 보안밀봉봉투에 밀봉되어지고 영수증이 첨부되어질 경우 통과 가능합니다. (단,
                    액체용 X-ray를 통과하여 이상이 없어야 합니다.)
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div
        v-show="appliedCountry === '18'"
        class="sort_item_box"
        data-option="18"
        :class="{ on: appliedCountry === '18' }"
      >
        <p class="total_search"><span class="col_red">홍콩</span>의 조회 결과입니다.</p>
        <table class="table_list tb_type2">
          <caption>
            <strong>홍콩 휴대 반입 액체류 안내 표</strong>
            <p>
              대상,제한 지침,홍콩 내 공항에서 구매한 액체 면세품 지침 / 홍콩에서 환승하는 승객이
              출발지 공항 에서 구매한 액체 면세품 지침로 구성된 표입니다.
            </p>
          </caption>
          <colgroup>
            <col style="width: 214px" />
            <col style="width: auto" />
          </colgroup>
          <tbody>
            <tr>
              <th scope="row">대상</th>
              <td>
                <ul class="list_type2">
                  <li>국제선 전 노선 출발/ 환승 승객</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">제한 지침</th>
              <td>
                <ul class="list_type2">
                  <li>
                    용기당 100㎖ 이하의 액체가 담겨 있으며, 각 용기들이 1ℓ이하 투명 지퍼락
                    비닐봉투에 담겨 있어야 합니다.
                  </li>
                  <li>한 명의 승객당 한 개의 지퍼락 비닐봉투만 휴대할 수 있습니다.</li>
                  <li>
                    의약품, 유아동반 여행시 유아식(우유, 이유식) 및 당뇨병 환자용 또는 다른 의학적인
                    용도의 액체 물품은 항공여행 일정을 고려하여 적정량은 기내에 휴대할 수 있습니다.
                  </li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row">
                홍콩 내 공항에서 구매한 액체 면세품 지침 / <br />
                홍콩에서 환승하는 승객이 출발지 공항 에서 구매한 액체 면세품 지침
              </th>
              <td>
                <ul class="list_type2">
                  <li>
                    공항 면세점에서 구매한 술, 향수 등의 액체 면세품의 경우, Security Tamper Evident
                    Bag <br />
                    (개봉할 경우 표시가 남는 비닐 포장지)에 밀봉된 경우에 한하여 기내에 휴대하실 수
                    있습니다.
                  </li>
                </ul>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <h4>기내 반입 제한 예외 대상 물품</h4>
    <div class="icon_row type01">
      <ul>
        <li class="col2">
          <ul>
            <li>
              <div class="ico_wrap"><span class="icoset_m tourprepare ico_bagg_11"></span></div>
              <div class="txt_wrap">
                <dl>
                  <dt>의약품</dt>
                  <dd>
                    <p class="text_type7 mar_to20">처방약품</p>
                  </dd>
                  <dd>의사 처방전이 있는 약품</dd>
                  <dd>
                    <p class="text_type7 mar_to20">시판약품</p>
                  </dd>
                  <dd>
                    액상 감기약, 액상 위장약, 기침 억제시럽, 겔 캅셀약, <br />
                    비강스프레이, 해열파스, 안약, 의료용 식염수, <br />
                    콘택트 렌즈용제(보존 액)
                  </dd>
                  <dd class="col_brown mar_to20">* 비행 여정에 적합한 용량만 허용</dd>
                  <dd class="col_brown">* 보안 검색 시 신고 필요</dd>
                </dl>
              </div>
            </li>
            <li>
              <div class="ico_wrap"><span class="icoset_m tourprepare ico_bagg_12"></span></div>
              <div class="txt_wrap">
                <dl>
                  <dt>비 의약품</dt>
                  <dd>
                    의료 목적으로 사용되는 얼음(이식용 장기 보관용), 혈액 또는 혈액관련 약제,
                    자폐증환자용 음료
                  </dd>
                  <dd class="col_brown mar_to20">* 비행 여정에 적합한 용량만 허용</dd>
                  <dd class="col_brown">* 보안 검색 시 신고 필요</dd>
                </dl>
              </div>
            </li>
          </ul>
        </li>
        <li class="col2">
          <ul>
            <li>
              <div class="ico_wrap"><span class="icoset_m tourprepare ico_bagg_13"></span></div>
              <div class="txt_wrap">
                <dl>
                  <dt>특별 식이 처방 음식</dt>
                  <dd>승객의 건강에 꼭 필요한 의사 처방전이 있는 음식</dd>
                  <dd class="col_brown mar_to20">* 비행 여정에 적합한 용량만 허용</dd>
                  <dd class="col_brown">* 보안 검색 시 신고 필요</dd>
                </dl>
              </div>
            </li>
            <li>
              <div class="ico_wrap"><span class="icoset_m tourprepare ico_bagg_14"></span></div>
              <div class="txt_wrap">
                <dl>
                  <dt>어린아이 용품</dt>
                  <dd>우유, 물, 주스, 모유, 액체 ∙ 겔 ∙ 죽 형태의 음식 및 젖어있는 티슈</dd>
                  <dd class="col_brown mar_to20">
                    * 유아 동반에 한하여 비행여정에 적합한 용량만 허용
                  </dd>
                  <dd class="col_brown">* 보안 검색 시 신고 필요</dd>
                </dl>
              </div>
            </li>
          </ul>
        </li>
      </ul>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          의사가 처방한 의약품에 대하여는 의약 상품명 또는 의사소견서를 소지하고 물품의 출처를
          증명하는 서류 (처방전, 약 봉투, 진단서 등)를 제시하여야 합니다.
        </li>
        <li>보안 검색요원에 의해 물품 샘플 채취 또는 진위 여부를 확인 받을 수 있습니다.</li>
        <li>의심의 여지가 있는 경우 물품 포기 또는 압수될 수 있습니다.</li>
        <li>각 국가/지역 사정에 따라 해외 도착지 또는 환승 검색 시 압수될 수도 있습니다.</li>
        <li class="col_brown">
          비행 여정은 출발 공항부터 최종 목적지 공항 도착까지의 총 비행시간 및 지연운항, 회항, 공항
          터미널 대기 시간 등을 고려하여 합한 총 시간을 의미합니다.
        </li>
        <li class="col_brown">
          예외 대상품목은 1리터 투명개폐가능봉투에 담겨져 있지 않아도 허용됩니다.
        </li>
        <li>
          액체류 면세품을 구매한 승객이 환승 검색대를 통과할 때 STEB에 물품과 영수증이 들어있지
          않으면 물품이 폐기 또는 압류 처분 됩니다. (인천-부산 내항기 환승시에도 해당)
        </li>
        <li>
          제품 물질의 성분을 확인하기 어려운 물품의 경우, MSDS(물질안전보건자료)가 요구될 수
          있습니다.
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
