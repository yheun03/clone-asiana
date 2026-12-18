<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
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
    <h3>운임 안내</h3>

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
              to="/guide/fares"
              :title="activeTab === 0 ? '선택됨' : undefined"
              ><span>국내선</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/fares?tab=1"
              :title="activeTab === 1 ? '선택됨' : undefined"
              ><span>국제선</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">국내선</h4>
          <h4 class="mar_to0">일반운임 및 요금표</h4>
          <div class="visual_banner fare_info_domestic">
            <div class="banner_cont">
              <p class="title">국내선 일반운임 및 요금표</p>
              운임표 금액은 성인 기준의 편도 운임이며 사전 고지 없이 변동될 수 있습니다.<br />
              할인운임 및 초특가운임은 예매단계에서 확인하실 수 있습니다.<br />
              <button
                class="btn_popup btn_M _fare_download"
                data-fare="IN"
                title="국내선_총액운임(요금)표_202305_한글.pdf 다운로드"
                type="button"
                @click.prevent="archiveDialog = '일반운임 및 요금표'"
              >
                일반운임 및 요금표
              </button>
            </div>
          </div>
          <h4>할인대상</h4>
          <div class="title_wrap_type3 mar_to0">
            <h5>소아/청소년/경로우대/군인</h5>
          </div>
          <table class="table_list">
            <caption>
              할인대상 - 소아/청소년/경로우대/군인
              <p>
                대상,조건,정상운임 할인율,증빙 서류,비고,소아,청소년,경로우대,군인로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 260px" />
              <col style="width: 130px" />
              <col style="width: 320px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">대상</th>
                <th scope="col">조건</th>
                <th scope="col">정상운임 할인율</th>
                <th scope="col">증빙 서류</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  소아
                </th>
                <td class="taL">만 2세 이상 ~ 만 13세 미만</td>
                <td class="taC"><strong>25%</strong></td>
                <td class="taL">
                  생년월일 확인 가능한 서류<br />
                  (주민등록등본, 건강보험증 등)
                </td>
                <td class="taL">
                  <p>공항이용료 50% 할인</p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  청소년
                </th>
                <td class="taL">만 13세 이상 ~ 만 22세 미만</td>
                <td class="taC"><strong>10%</strong></td>
                <td class="taL">연령 확인 가능한 서류<br />(주민등록증, 운전면허증, 여권 등)</td>
                <td class="taL">
                  <p>온라인 한정<br />에어부산(BX) 공동운항편 미적용</p>
                </td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  경로우대
                </th>
                <td class="taL">만 65세 이상</td>
                <td class="taC"><strong>10%</strong></td>
                <td class="taL">
                  연령 확인 가능한 서류<br />
                  (주민등록증, 운전면허증, 여권 등)
                </td>
                <td class="taL">에어부산(BX) 공동운항편 미적용</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  군인
                </th>
                <td class="taL">
                  단기하사 이하 의무 복무사병<br />
                  (휴가여행에 한함)
                </td>
                <td class="taC"><strong>10%</strong></td>
                <td class="taL">
                  1. 휴가증/외박증/외출증/전역증<br />
                  2. 일일복무상황부(공익요원)<br />
                  3. 입영통지서(입영일 3일이내)
                </td>
                <td class="taL">전역증은 전역 당일에 한함</td>
              </tr>
            </tbody>
          </table>
          <h4>장애인</h4>
          <table class="table_list">
            <caption>
              할인대상 - 장애인
              <p>
                대상,조건,정상운임 할인율,증빙 서류,비고,장애인 (성인/소아/유아),장애인 동반자로
                구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 260px" />
              <col style="width: 130px" />
              <col style="width: 320px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">대상</th>
                <th scope="col">조건</th>
                <th scope="col">정상운임 할인율</th>
                <th scope="col">증빙 서류</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray"
                >
                  장애인<br />
                  (성인/소아/유아)
                </th>
                <td class="taL">
                  중증 (혹은 1~3급)<br />
                  복지카드 소지자
                </td>
                <td class="taC"><strong>50%</strong></td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  시/군/구청 발행 복지카드<br />
                  (보건복지부장관명의)
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  공항이용료 50% 할인
                </td>
              </tr>
              <tr>
                <td class="taL bor_left">
                  경증 (혹은 4~6급)<br />
                  복지카드 소지자
                </td>
                <td class="taC"><strong>30%</strong></td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  장애인 동반자
                </th>
                <td class="taL">중증 (혹은 1~3급) 승객과<br />동반하는 1인</td>
                <td class="taC"><strong>50%</strong></td>
                <td class="taL">신분증</td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
            </tbody>
          </table>
          <ul class="mar_to10">
            <li>
              장애인 소아의 경우 일반 장애인의 경우와 동일한 기준으로 단순 중증/경증 등급에 따라
              할인율 적용<br />
              (예: 중증 장애인 소아일 경우 정상 운임의 50% 할인율 적용 / 경증 장애인 소아는 정상
              운임의 30% 할인율 적용)
            </li>
          </ul>
          <h4>보훈대상자</h4>
          <table class="table_list">
            <caption>
              할인대상 - 보훈대상자
              <p>
                대상,조건,정상운임 할인율,증빙 서류,비고,국가유공자,고엽제 후유의증
                환자,국가유공상이자,국가유공상이자 동반자,독립유공자,독립유공자 유족로 구성된
                표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 260px" />
              <col style="width: 130px" />
              <col style="width: 320px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">대상</th>
                <th scope="col">조건</th>
                <th scope="col">정상운임 할인율</th>
                <th scope="col">증빙 서류</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray"
                >
                  국가유공자
                </th>
                <td class="taL">국가유공자 및 유족</td>
                <td
                  rowspan="2"
                  class="taC"
                >
                  <strong>30%</strong>
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  국가보훈등록증 또는 국가유공자증/유족증 (유족의 경우 소지수권 유족 1인, 유족원증
                  증빙 불가)
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  -
                </td>
              </tr>
              <tr>
                <td class="taL bor_left">5.18 민주유공자 및 유족</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  고엽제 후유의증 환자
                </th>
                <td class="taL">고엽제 후유의증 환자</td>
                <td class="taC"><strong>30%</strong></td>
                <td class="taL">국가보훈등록증 또는 고엽제 유공자증</td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray"
                >
                  국가유공상이자
                </th>
                <td class="taL">국가유공상이자</td>
                <td
                  rowspan="2"
                  class="taC"
                >
                  <strong>50%</strong>
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  상이등급이 명기된 국가보훈등록증 상이등급이 명기된 국가유공자증 상이등급이 명기된
                  5.18민주유공자증 국가보훈부 발행 수송시설이용증서 상이군경회 발행 상이군경회원증
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  공항이용료 50% 할인
                </td>
              </tr>
              <tr>
                <td class="taL bor_left">5.18민주유공부상자</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="4"
                  class="bg_gray"
                >
                  국가유공상이자 동반자
                </th>
                <td class="taL">
                  국가유공상이자 1~3급<br />
                  동반 보호자 1인
                </td>
                <td
                  rowspan="4"
                  class="taC"
                >
                  <strong>50%</strong>
                </td>
                <td
                  rowspan="4"
                  class="taL"
                >
                  신분증
                </td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
              <tr>
                <td class="taL bor_left">
                  국가유공상이자 4급<br />
                  동반 보호자 1인
                </td>
                <td class="taL">-</td>
              </tr>
              <tr>
                <td class="taL bor_left">
                  5.18민주유공부상자 1~4급<br />
                  동반 보호자 1인
                </td>
                <td class="taL">-</td>
              </tr>
              <tr>
                <td class="taL bor_left">동반 소아 1인</td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  rowspan="3"
                  class="bg_gray"
                >
                  독립유공자
                </th>
                <td class="taL">독립유공자</td>
                <td
                  rowspan="3"
                  class="taC"
                >
                  <strong>50%</strong>
                </td>
                <td class="taL">국가보훈등록증 또는 독립유공자증</td>
                <td class="taL">-</td>
              </tr>
              <tr>
                <td class="taL bor_left">독립유공자의 동반 보호자 1인</td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  신분증
                </td>
                <td class="taL">-</td>
              </tr>
              <tr>
                <td class="taL bor_left">동반 소아 1인</td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  독립유공자 유족
                </th>
                <td class="taL">독립유공자 유족 수권자</td>
                <td class="taC"><strong>30%</strong></td>
                <td class="taL">국가보훈등록증 또는 독립유공자유족증</td>
                <td>-</td>
              </tr>
            </tbody>
          </table>
          <ul class="mar_to10">
            <li>
              * 국가 보훈 신분증이 국가보훈부에서 발행하는 ‘국가보훈등록증’으로 통합되어, 기존
              국가유공자증/유족증 등은 2028년 6월 4일까지만 증빙 서류로 사용 가능합니다.
            </li>
          </ul>
          <h4>제주도민</h4>
          <table class="table_list">
            <caption>
              할인대상 - 제주도민
              <p>
                대상,조건,정상운임 할인율,증빙 서류,비고,제주도민 (재외 제주도민
                포함),제주명예도민로 구성된 표입니다.
              </p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 260px" />
              <col style="width: 130px" />
              <col style="width: 320px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">대상</th>
                <th scope="col">조건</th>
                <th scope="col">정상운임 할인율</th>
                <th scope="col">증빙 서류</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th
                  scope="row"
                  rowspan="2"
                  class="bg_gray"
                >
                  제주도민<br />
                  (재외 제주도민 포함)
                </th>
                <td class="taL">
                  제주도민<br />
                  (제주도 거주자)
                </td>
                <td
                  rowspan="2"
                  class="taC"
                >
                  <strong>10%</strong>
                </td>
                <td class="taL">
                  주민등록증, 운전면허증 등<br />
                  (현 주소가 제주도로 명시)
                </td>
                <td
                  rowspan="2"
                  class="taL"
                >
                  제주 출/도착 노선에 한정
                </td>
              </tr>
              <tr>
                <td class="taL bor_left">재외 제주도민증 소지자</td>
                <td class="taL">제주도지사 발급 재외 제주도민증</td>
              </tr>
              <tr>
                <th
                  scope="row"
                  class="bg_gray"
                >
                  제주명예도민
                </th>
                <td class="taL">
                  제주명예도민,<br />
                  제주명예도민 배우자
                </td>
                <td class="taC"><strong>10%</strong></td>
                <td class="taL">
                  제주도지사가 발급한 명예도민증 소지자<br />
                  제주 명예도민 배우자증 소지자
                </td>
                <td class="taL">
                  제주 출/도착 노선에 한정 주중운임만 적용<br />
                  (주말, 성수기 불가)
                </td>
              </tr>
            </tbody>
          </table>
          <h4>기타 공항이용료 할인대상</h4>
          <table class="table_list">
            <caption>
              기타 공항이용료 할인대상
              <p>대상,조건,정상운임 할인율,증빙 서류,비고로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 200px" />
              <col style="width: 260px" />
              <col style="width: 130px" />
              <col style="width: 320px" />
              <col style="width: auto" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">대상</th>
                <th scope="col">조건</th>
                <th scope="col">정상운임 할인율</th>
                <th scope="col">증빙 서류</th>
                <th scope="col">비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="bg_gray">기술기능분야 우수자</td>
                <td class="taL">
                  우수 숙련기술자, 대한민국명장, 숙련기술전수자, 전국기능경기대회 입상자,
                  국제기능올림픽 입상자
                </td>
                <td>-</td>
                <td class="taL">
                  우수 숙련기술자 증서, 대한민국명장 증서, 숙련기술전수자 증서, 기능대회 입상
                  확인(원)서
                </td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
              <tr>
                <td class="bg_gray">기초생활수급자</td>
                <td class="taL">기초생활수급자</td>
                <td>-</td>
                <td class="taL">기초생활수급자 증명서</td>
                <td class="taL">공항이용료 50% 할인</td>
              </tr>
            </tbody>
          </table>
          <div class="gray_box">
            <h5>안내사항</h5>
            <ul class="list_type3">
              <li>개인할인은 일반석 정상운임에만 적용되며 비즈니스 운임에는 적용되지 않습니다.</li>
              <li>
                발권 후 할인 소급 적용은 불가하므로, 항공권 구입 시 할인 대상임을 말씀해 주십시오.
                <span style="color: red">(탑승 당일 할인 증빙 서류 원본 제시 필요)</span>
              </li>
              <li>
                서울 <span class="icon_loop2"><span class="hidden">왕복</span></span> 부산, 대구,
                울산 노선은 에어부산 공동운항편이며, 제주
                <span class="icon_loop2"><span class="hidden">왕복</span></span> 부산, 대구, 서울
                노선은 에어부산 공동운항편과 아시아나항공 단독운항편이 있습니다.
              </li>
              <li>
                에어부산(BX) 공동운항에 대한 상세내용 및 할인율은 에어부산 홈페이지에서
                확인하십시오.<span style="font-weight: bold"> </span>
              </li>
              <li>
                인천 <span class="icon_loop2"><span class="hidden">왕복</span></span> 부산 노선은
                국제선 환승 전용 내항기로 국제선으로 24시간 이내 국내선으로 환승하는 고객에 한해
                이용가능합니다.
              </li>
              <li>
                상세 할인율은 항공권 예매 시 확인하십시오.
                <a
                  class="btn_arrow"
                  data-cms-url="CM201802220000728255"
                  href="#"
                  @click.prevent="go('CM201802220000728255')"
                  >국내선 예매</a
                >
              </li>
              <li>
                유류할증료는 항공권 구매 시점에 따라 변경될 수 있으며, 할인운임 및 초특가운임은 예매
                단계에서 확인하실 수 있습니다.
                <a
                  class="btn_arrow"
                  data-cms-url="CM201802220000728475"
                  data-cms-target="_blank"
                  title="새 창 열림"
                  href="#"
                  @click.prevent="go('CM201802220000728475')"
                  >유류할증료 안내</a
                >
              </li>
            </ul>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">국제선</h4>
          <h4 class="mar_to0">일반운임</h4>
          <div class="visual_banner fare_info_international">
            <div class="banner_cont">
              <p class="title">국제선 일반운임</p>
              국제선 일반 운임표 금액은 고객 참고용으로 사전 고지 없이 변동될 수 있습니다.<br />
              여행 시 부과될 수 있는 초과 수하물 요금에 대해 참고하시기 바랍니다.<br />
            </div>
          </div>
          <div>
            <h4>국제선 노선별 운임</h4>
            <ul class="flex_area wrap_wrap border_top">
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap border_right"
              >
                <p class="fsz_17">일본 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_JPN_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap"
              >
                <p class="fsz_17">중국 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_CHN_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap border_right"
              >
                <p class="fsz_17">미국 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_AMR_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap"
              >
                <p class="fsz_17">동남아 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_SEA_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap border_right"
              >
                <p class="fsz_17">유럽 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_EUR_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap"
              >
                <p class="fsz_17">대양주 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_OCN_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap"
              >
                <p class="fsz_17">독립국가연합 (CIS) 노선</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_CIS_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
            </ul>
            <h4>초과 수하물 요금</h4>
            <ul class="flex_area wrap_wrap">
              <li
                class="width_50 flex_area align_center justify_between box_wrap_type14 border_bottom textarea_wrap border_top"
              >
                <p class="fsz_17">초과 수하물 요금표</p>
                <div>
                  <a
                    class="btn_down"
                    href="https://flyasiana.com/C/KR/KO/common/file/download-static-file/files/company/regular_fare/ko/pdf/FareTable_Excess_BAG_2612(KOR)"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    다운로드
                  </a>
                </div>
              </li>
            </ul>
          </div>
          <div class="gray_box">
            <h5>안내사항</h5>
            <ul class="list_type3">
              <li>
                유류할증료 변경 또는 환율의 영향으로 항공권 금액은 출발 및 발권일에 따라 변동
                가능하오니 예매 시 확인하여 주시기 바랍니다.
              </li>
              <li>운임표 금액은 사전고지 없이 변경될 수 있습니다.</li>
              <li>
                해외 출발 유류할증료는 항공사 부과 금액으로 표기되며,
                <b>지역 및 탑승 클래스 등에 따라 징수액이 다르오니</b>, <br />
                항공권의 운임 및 규정 등 기타 자세한 사항은 항공권 구입처 또는
                아시아나항공(1588-8000/02-2669-8000)에 문의하여 주시기 바랍니다.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
