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
    <h3>반려동물 동반</h3>
    <div class="visual_banner help_withpet small_type">
      <div class="banner_cont">
        반려동물과 함께 항공여행 계획 중인 고객께서는 신청방법,<br />
        반려동물 가이드를 사전에 꼭 확인해 주시기 바랍니다.
        <p>
          반려동물용 유모차는 일반 수하물로 간주되며, <br />무료수하물 허용량에 포함되는 경우 무료로
          운송 가능합니다.
        </p>
      </div>
    </div>
    <h4 class="hidden">반려동물 동반</h4>
    <h4>반려동물 동반</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt>
          <span class="tit">반려동물<br />예약 마감 시간</span>
        </dt>
        <dd style="position: relative">
          <table class="table_list">
            <caption>
              반려동물 예약 마감 시간
              <p>구분,예약 마감 시간,비고로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col />
            </colgroup>
            <thead>
              <tr>
                <th>구분</th>
                <th>예약 마감 시간</th>
                <th>비고</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>국내선</td>
                <td>항공기 출발 기준 24시간 이전 (영업일 기준)</td>
                <td
                  rowspan="2"
                  style="color: red"
                >
                  반려동물은 예약/확약없이<br />
                  공항에 나오시는 경우, 기내 혹은<br />위탁 운송 불가
                </td>
              </tr>
              <tr>
                <td>국제선</td>
                <td>항공기 출발 기준 48시간 이전 (영업일 기준)</td>
              </tr>
            </tbody>
          </table>
          <span class="line_areaspan">라인</span>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">운송 가능한 동물</span></dt>
        <dd>
          <ul class="list_type2">
            <li>운송 가능한 동물의 종류 : 개, 고양이, 애완용 새</li>
            <li>
              운송 가능한 동물의 수 : 성인 탑승객 1인당 기내 반입 1마리, 위탁수하물 2마리, 소아는
              반려동물 운송불가<br />
              (단, 새는 1Cage 당 한 쌍 가능)
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt>
          <span class="tit"
            >기내 반입 가능한<br />
            경우</span
          >
        </dt>
        <dd>
          <ul class="list_type2">
            <li>케이지를 포함한 반려 동물의 무게가 7kg 이하인 경우</li>
            <li>
              운반 용기는 높이 최대 21cm, 가로 32cm, 세로 45cm 이내여야 합니다. (단, 좌석 아래
              보관할 수 있는 크기여야 합니다.)
            </li>
          </ul>
          <div class="pet_box_wrap">
            <p>[ 운반용기 보기 ]</p>
            <img
              alt="운반용기"
              :src="image('https://flyasiana.com/C/pc/image/sub/pet_box.png')"
            />
          </div>
          <ul class="list_type2">
            <li>
              패브릭 소재의 소프트 케이지는 높이 26cm 까지 가능하나, 눌렀을 때 높이가 21cm 이내가
              되어야 합니다.<br />(단, 테두리가 철사, 플라스틱, 우드 등 구부러지지 않는 소재의 경우,
              최대 높이 21cm 까지 가능)
            </li>
            <li>
              1인당 케이지 1개, 1마리만 반입 가능 (단, 아직 성견이 되지 않은 6개월 미만의 강아지
              2마리 또는 고양이 2마리-어미와 어린 새끼, 새 1쌍인 경우 같이 넣을 수 있음)
            </li>
            <li>
              기내에서 반려동물은 안전 운항을 위해 케이지 내에 보관되어야 하며, 밖으로 꺼낼 수
              없습니다. 또한 비행 중에는 물 이외의 음식은 제공할 수 없습니다.
            </li>
            <li>
              항공기 좌석 구조 및 안전규정에 따라 비즈니스 석 좌석 하단에 반려동물의 운송용기 보관이
              불가하여 활주 및 이착륙 시 승무원의 안내에 따라 다른 공간에 보관할 수 있음을
              알려드립니다.<br />
              * 비즈니스 석 A321 기종 제외 좌석 하단 보관 불가
            </li>
            <li>반려동물과 함께 탑승하실 경우, 반려동물 지정좌석에 탑승하셔야 합니다.</li>
            <li>
              국내선 이용 시, 반려동물 기내 반입 케이지를 국내 공항 (인천공항 제외)에서 구입하실 수
              있습니다.&nbsp;
              <button
                id="btn_pop_service"
                class="btn_popup mar_le10"
                type="button"
                @click.prevent="popup = 'pop_cage'"
              >
                자세히 보기
              </button>
              <br />지점 재고 소진 시 구매가 불가할 수 있습니다.
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt>
          <span class="tit"
            >수하물로 위탁하는<br />
            경우</span
          >
        </dt>
        <dd>
          <ul class="list_type2">
            <li>반려 동물의 크기가 기내 수하물 규격을 넘는 경우</li>
            <li>
              운반 용기를 포함한 동물의 무게가 45kg 이하이고 운반 용기의 3면 길이의 합이 285cm, 높이
              84cm 이하인 경우
            </li>
            <li>
              항공기 기종 및 운항 구간에 따라, 기내 반입 또는 수하물로 위탁할 수 있는 두수 제한 또는
              탑재가 거절될 수 있습니다.
            </li>
            <li>반려동물을 위탁 수하물로 운송 불가한 기종 : A321 (국제선 운송 불가)</li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">운반 용기의 조건</span></dt>
        <dd>
          <ul class="list_type2">
            <li>잠금 장치가 장착되어 있어야 하며, 바닥이 밀폐되고 환기구가 있어야 합니다.</li>
            <li>
              방수처리가 되어 있으며, 용기 바닥에는 방수패드나 수건, 담요 등을 깔아주어야 합니다.
            </li>
            <li>반려 동물이 서거나 움직이는 데 불편이 없을 정도의 충분한 공간이 있어야 합니다.</li>
            <li>새를 운반하실 경우 비행 중 외부로 드러나지 않도록 천으로 가려져 있어야 합니다.</li>
            <li>운반 용기는 금속, 목재 및 플라스틱 등의 견고한 재질이어야 합니다.</li>
            <li>
              기내로 반입하는 경우 천, 가죽 재질도 가능하나 프레임 등으로 일정한 모양이 유지되어야
              합니다.
            </li>
            <li>
              1개의 운반 용기에 2마리의 반려동물을 넣을 수 없습니다.<br />
              (단, 아직 성견이 되지 않은 6개월 미만의 강아지 2마리 또는 고양이2마리, 새 1쌍인 경우는
              예외)
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">운송 제한되는 경우</span></dt>
        <dd>
          <ul class="list_type2">
            <li>여행목적지 도시 또는 국가의 관련 규정과 법령으로 제한되는 경우에는 불가합니다.</li>
            <li>운항 기종별 허용 두수를 초과하는 경우에는 불가합니다.</li>
            <li>운반 용기가 운송 기준을 충족하지 못하는 경우에는 불가합니다.</li>
            <li>
              운반 용기의 삼면의 합 285cm 또는 반려동물과 운반 용기의 총 중량 45kg 초과하는 경우에는
              불가합니다.
              <ul>
                <li class="nobul">
                  * 일부 국가와 도시의 경우 총 중량 32kg 이내인 경우에만 허용되거나 중량 또는 크기에
                  관계없이 여객기 운송이 제한될 수 있습니다.
                </li>
              </ul>
            </li>
            <li>생후 16주 미만, 안정제/수면제가 투여된 반려동물은 운송이 불가합니다.<br /></li>
            <li>
              임신 중이거나 악취가 심한 경우, 맹견(투견 등 사나운 동물), 맹금류는 운송이 불가합니다.
            </li>
            <li>
              운송이 제한되는 맹견의 종류
              <button
                id="btn_pop_shortDog"
                class="btn_popup mar_le10"
                type="button"
                @click.prevent="popup = 'pop_pierceDog'"
              >
                자세히 보기
              </button>
            </li>
            <li>
              혹한기, 혹서기에 반려동물을 위탁 운송할 경우, 반려동물의 건강에 좋지 않은 영향을 미칠
              수 있습니다.
            </li>
            <li>반려동물의 건강과 안전을 고려하여 신중하게 운송을 결정하여 주시기 바랍니다.</li>
            <li>
              에어 부산 공동 운항편은 저희 아시아나항공에서 직접 운행하지 않으므로 반려 동물 위탁
              서비스를 제공하지 못하오니 양해 부탁 드립니다.
            </li>
            <li>
              단두종 반려동물(Short-nosed Animals)의 경우 건강과 안전에 영향이 있으므로 위탁 운송이
              중단됩니다. (2019년 7월 1일 부)
            </li>
          </ul>
          <div class="btn_wrap_leType1">
            <button
              id="btn_pop_shortDog"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'pop_shortDog'"
            >
              단두종리스트
            </button>
          </div>
        </dd>
      </dl>
      <dl class="line_row">
        <dt>
          <span class="tit"
            >장애고객 보조견<br />
            (Service Dogs)</span
          >
        </dt>
        <dd>
          <ul class="list_type2">
            <li>
              보조견으로 훈련받은 공인인증서를 부착했으며, Harness를 착용하고, 장애고객과 동행할
              경우, 기내 탑승 가능합니다.
            </li>
            <li class="no_bullet">
              ※ 자세한 사항은 아시아나항공 예약센터로 문의해 주시기 바랍니다.<br />
              <button
                id="btn_pop_serviceDog"
                class="btn_popup mar_to15"
                type="button"
                @click.prevent="popup = 'pop_serviceDog'"
              >
                미주 출발/도착 구간 장애고객 보조동물 규정 보기
              </button>
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">이용방법</span></dt>
        <dd>
          <span class="fsz_16"
            >반려동물과 함께 항공여행 계획 중인 고객님께서는 이용절차를 확인해 주세요.</span
          >
          <span class="fsz_16 mar_to10 dis_block"
            >※&nbsp;반려동물의 수속 절차가 있으므로&nbsp;일찍 공항에 도착하여 주시기 바랍니다.</span
          >
          <div class="btn_wrap_leType1">
            <button
              id="btn_pop_service"
              class="btn_popup mar_le10"
              type="button"
              @click.prevent="popup = 'pop_service'"
            >
              서비스 이용방법</button
            ><button
              id="btn_pop_service"
              class="btn_popup mar_le10"
              type="button"
              @click.prevent="popup = 'pet_rules'"
            >
              미국 반려견/보조견 입국 규정 안내 (24년 8월 1일부)
            </button>
          </div>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">반려동물 요금표</span></dt>
        <dd>
          <span class="fsz_16"
            >반려동물 동반 여행 시 승객의 수하물 소지 여부와 관계없이 별도의 요금이 부과
            됩니다.</span
          >
          <span class="fsz_16 mar_to10 dis_block"
            >※ 해외 공항의 경우 반려동물 동반에 따른 별도의 세금이 부과될 수 있습니다.</span
          >
          <div class="btn_wrap_leType1">
            <button
              id="btn_pop_petcharge"
              class="btn_popup"
              type="button"
              @click.prevent="popup = 'pop_petcharge'"
            >
              요금안내
            </button>
          </div>
        </dd>
      </dl>
      <dl class="line_row">
        <dt>
          <span class="tit">반려동물과 함께 하는<br />항공여행 가이드</span>
        </dt>
        <dd>
          <div style="height: 500px"></div>
        </dd>
      </dl>
    </div>

    <div
      v-if="popup === 'pop_shortDog'"
      id="pop_shortDog"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="단두종(Short-nosed Animal) 리스트"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 650px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>단두종(Short-nosed Animal) 리스트</h4>
          <p class="pop_tit st3">
            개<br />
            아펜핀셔, 도고 아리젠티노, 마스티프, 보스턴 테리어, 복서, 불도그, 브뤼셀 그리펀, 시추,
            스패니얼 (잉글리쉬 토이, 킹 찰스 스패니얼, 티베탄), 치와와, 재퍼니스친, 라사압소, 프레사
            까나리오, 차우차우, 퍼그, 페키니즈, 샤페이, 카네코르소, 도그 드 보르도<br />
            <br />
            고양이<br />
            버미스, 엑조틱, 히말라얀, 페르시안, 브리티쉬 숏헤어, 스코티쉬 폴드, 실버 친칠라
          </p>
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
      v-if="popup === 'pop_pierceDog'"
      id="pop_pierceDog"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="맹견 종류"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 650px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>맹견 종류</h4>
          <ul class="pop_bullet_list">
            <li>도사견과 그 잡종의 개</li>
            <li>아메리칸 핏불 테리어와 그 잡종의 개</li>
            <li>아메리칸 스태퍼드셔 테리어와 그 잡종의 개</li>
            <li>스태퍼드셔 불 테리어와 그 잡종의 개</li>
            <li>로트와일러와 그 잡종의 개</li>
            <li>마스티프와 그 잡종의 개</li>
            <li>라이카와 그 잡종의 개</li>
            <li>오브차카와 그 잡종의 개</li>
            <li>캉갈과 그 잡종의 개</li>
            <li>울프독과 그 잡종의 개</li>
            <li>아메리칸 불리, 카네코르소 등 유사의 견종</li>
            <li>미니어쳐 불테리어와 그 잡종의 개</li>
          </ul>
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
      v-if="popup === 'pop_service'"
      id="pop_service"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="이용방법"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1180px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>이용방법</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="icon_row type01 bor_gray pop">
              <ul>
                <li>
                  <div class="ico_wrap">
                    <span class="num">01</span
                    ><span class="icoset_m tourprepare ico_hpct_20"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>항공사에서 운송 승인 받기</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            반려동물은 승인 없이 공항에 나오시는 경우, 휴대 또는 위탁 수하물로
                            운송이 불가
                          </li>
                          <li>
                            국가/지역/기종별로 운송에 제약이 있을 수 있으므로 여행 전(영업일 기준
                            국내선 24시간 전, 국제선 48시간 전. ※ 주말 및 공휴일 제외) <br />
                            예약 센터로 연락하여 운송 확약을 받아주시기 바랍니다.
                          </li>
                          <li>
                            항공기 기종에 따라, 반려동물의 위탁 수하물 운송여부가 달라질 수 있으니,
                            반드시 <b>예약 전</b>에 예약센터로 연락하여 주시기 바랍니다. 부득이한
                            사유로 항공기 기종이 변경된 경우, 운송이 불가할 수 있습니다.
                          </li>
                        </ul>
                      </dd>
                      <dd class="mar_to10 col_brown">
                        * 예약센터: 한국지역: 1588-8000, 미주: (1)-800-227-4262, 중국:
                        (86)-400-650-8000, 일본: (81)-3-5812-6600)
                      </dd>
                      <dd class="col_brown">
                        * 예약센터가 없는 해외지역은 시내지점으로 연락바랍니다.
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">02</span
                    ><span class="icoset_m tourprepare ico_hpct_21"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>해당 국가/지역의 검역 확인(검역 서류 준비)</dt>
                      <dd class="mar_to10">
                        <ul class="list_type2">
                          <li>
                            해당 국가/지역의 대사관에서 반려 동물의 반입 가능 여부와 검역 시 준비할
                            사항 등을 확인할 수 있습니다.
                          </li>
                          <li>확인한 검역 준비 사항에 맞추어 검역 관련 서류를 준비합니다.</li>
                          <li>
                            해외에서 대한민국으로 반려동물 반입 시 농림축산검역본부 홈페이지를
                            참조해 주십시오. (http://www.qia.go.kr)
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">03</span
                    ><span class="icoset_m tourprepare ico_hpct_22"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>공항 도착</dt>
                      <dd class="mar_to10">
                        <ul class="list_type2">
                          <li>반려동물 운반용기 조건을 확인하신 후 규정에 맞게 준비해 주세요.</li>
                          <li>
                            반려동물의 수속 절차가 있으므로 일찍 공항에 도착하여 주시기 바랍니다.
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">04</span
                    ><span class="icoset_m tourprepare ico_hpct_23"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>검역증명서 발급받기</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            준비하신 광견병 예방 접종 증명서 및 건강진단서를 출발 공항
                            농림축산검역본부에 제출하시면 검역증명서를 발급받으실 수 있습니다.
                          </li>
                          <li>
                            김포공항 및 인천공항 농림축산검역본부는 9시~18시까지 운영하므로 이른
                            아침이나 저녁 늦게 출국하시는 고객께서는 검역증명서 준비에 유의하여
                            주십시오.
                          </li>
                        </ul>
                      </dd>
                      <dd class="mar_to10 col_brown">* 김포공항 농림축산검역본부: 02-2664-0601</dd>
                      <dd class="col_brown">* 인천공항 농림축산검역본부: 032-740-2660~2</dd>
                    </dl>
                  </div>
                </li>
                <li>
                  <div class="ico_wrap">
                    <span class="num">05</span
                    ><span class="icoset_m tourprepare ico_hpct_24"></span>
                  </div>
                  <div class="txt_wrap">
                    <dl>
                      <dt>반려동물 수속</dt>
                      <dd>
                        <ul class="list_type2">
                          <li>
                            반려 동물의 무게를 측정하고 객실 반입 가능 여부 확인 및 운송 요금을
                            지불합니다.
                          </li>
                          <li>
                            반려 동물은 무료 수하물 허용량에 포함되지 않으며 위탁, 휴대에 관계 없이
                            별도의 요금을 지불하셔야 합니다.
                          </li>
                        </ul>
                      </dd>
                    </dl>
                  </div>
                </li>
              </ul>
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
      v-if="popup === 'pet_rules'"
      id="pet_rules"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="‘24년 8월 1일 이후, 미국 반려견 입국 규정 강화"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 830px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>‘24년 8월 1일 이후, 미국 반려견 입국 규정 강화</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <ol class="list_type2 mar_to20">
              <li>대상 : ’24년 8월 1일부, 반려견/보조견을 동반하는 미국 도착편 승객</li>
              <li>
                필요조건
                <ul>
                  <li>생후 6개월 이상</li>
                  <li>마이크로칩 장착</li>
                  <li>
                    <a
                      href="https://cdc-786687.workflowcloud.com/forms/fb112553-dd9a-4c3e-a75f-12d6b7e2f2a4"
                      target="_blank"
                      title="새창"
                      class="link"
                      >CDC Dog Import Form</a
                    >
                    승인 ( CDC 홈페이지 작성 )
                  </li>
                </ul>
              </li>
              <li>
                서류 준비 : <b>필요 서류는 출발지 및 백신 접종 지역에 따라 다르게 적용됩니다. </b
                ><br />
                자세한 내용은
                <a
                  href="https://www.cdc.gov/importation/dogs/required-documents.html"
                  target="_blank"
                  title="새창"
                  class="link"
                  >CDC 홈페이지</a
                >
                를 통하여 사전에 확인하여 주시기 바랍니다.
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
      v-if="popup === 'pop_petcharge'"
      id="pop_petcharge"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="요금 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 750px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>요금 안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="tab_wrap3">
              <div
                class="tab_content"
                style="padding-top: 0px !important"
              >
                <div class="tab_cont on">
                  <div class="inner">
                    <h4 class="hidden">22.05.01 발권부 적용 요금표</h4>
                    <table class="table_list">
                      <caption>
                        <strong>반려동물 요금 안내표</strong>
                        <p>
                          구간,~32kg (케이지 포함),32kg 초과 ~ 45kg (케이지 포함),국내선,한국 왕복
                          일본/중국/대만/홍콩/몽골,그 외 아시아 내 여정 (괌/사이판
                          포함),미주/유럽/대양주로 구성된 표입니다.
                        </p>
                      </caption>
                      <colgroup>
                        <col />
                        <col style="width: 200px" />
                        <col style="width: 200px" />
                      </colgroup>
                      <thead>
                        <tr>
                          <th scope="col">구간</th>
                          <th scope="col">
                            ~32kg<br />
                            (케이지 포함)
                          </th>
                          <th scope="col">
                            32kg 초과 ~ 45kg<br />
                            (케이지 포함)
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">국내선</th>
                          <td>30,000원</td>
                          <td>60,000원</td>
                        </tr>
                        <tr>
                          <th scope="row">
                            한국
                            <span class="icon_loop"><span class="hidden">왕복</span></span>
                            일본/중국/<br />대만/홍콩/몽골
                          </th>
                          <td>
                            140,000원<br />
                            (USD 140)
                          </td>
                          <td>
                            290,000원<br />
                            (USD 290)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            그 외 아시아 내 여정<br />
                            (괌/사이판 포함)
                          </th>
                          <td>
                            210,000원<br />
                            (USD 210)
                          </td>
                          <td>
                            440,000원<br />
                            (USD 440)
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">미주/유럽/대양주</th>
                          <td>
                            290,000원<br />
                            (USD 290)
                          </td>
                          <td>
                            590,000원<br />
                            (USD 590)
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
      v-if="popup === 'pop_serviceDog'"
      id="pop_serviceDog"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="미주 출발/도착 구간 장애고객 보조동물 규정"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 830px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>미주 출발/도착 구간 장애고객 보조동물 규정</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p>미주 교통부 (U.S.DOT) 규정 변경에 따라 아래와 같이 서비스동물 규정이 변경됩니다.</p>
            <ol
              class="list_type2 mar_to20"
              style="margin-left: -6px"
            >
              <li>출발일 기준 2021년 3월 1일부 적용됩니다.</li>
              <li>
                장애 고객 보조견은 항공 여행에 도움을 제공할 목적에 한하여 동반 탑승이 허용됩니다.
              </li>
              <li>
                보조동물은 생후 16주이상, 개로 한정되며, Harness 혹은 목줄을 착용하고 있어야합니다.
              </li>
              <li>
                보조견은 공공장소에서 적절히 행동하도록 훈련되어 있어야하며, 고객의 통제 하에
                있어야합니다.
                <ul>
                  <li>
                    보조견은 항상 고객의 발 아래 위치해야 하며, 다른 고객의 좌석을 침범할 수
                    없습니다.
                  </li>
                  <li>보조견은 기내 복도를 돌아다닐 수 없습니다.</li>
                </ul>
              </li>
              <li>보조견은 탑승객 1명당 2마리까지 허용됩니다.</li>
              <li>
                아래에 해당해는 경우, 보조견 동반 탑승이 거절될 수 있습니다.
                <ul>
                  <li>적절히 훈련되지 않은 행동을 하는 경우</li>
                  <li>심하게 짖거나, 탑승 구역 및 기내에서 용변을 보는 경우</li>
                  <li>항공기 출발 48시간 이전 (Working days 기준) 예약하지 않은 경우</li>
                  <li>
                    ① U.S.DOT Service Animal Transpotation Form ② U.S.DOT Service Animal Relief
                    Attestation Form 작성을 거부하거나, 출발지 공항에 제출하지 않은 경우
                    <div class="mar_to10">
                      <button
                        class="btn_arrow2"
                        type="button"
                        @click.prevent="
                          go(
                            'https://ozimg.flyasiana.com/editor/image/20240925/8ca347ed-e4b0-4d13-a08d-bb3b606fef1c.pdf',
                          )
                        "
                      >
                        ① U.S.DOT Service Animal Transpotation Form <br />(미국 교통부 보조동물
                        행동양식)</button
                      ><button
                        class="btn_arrow2"
                        type="button"
                        @click.prevent="
                          go(
                            'https://ozimg.flyasiana.com/editor/image/20240925/9b7c39bd-2d60-4787-b476-6ee8aedd5aac.pdf',
                          )
                        "
                      >
                        ② U.S.DOT Service Animal Relief Attestation Form <br />(보조 동물 용변 가림
                        여부 확인서)
                      </button>
                    </div>
                  </li>
                </ul>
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
      v-if="popup === 'pop_cage'"
      id="pop_cage"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="기내 반입 케이지 구매안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop pop_cage_layer_pop"
        style="top: 464.5px"
      >
        <div class="pop_cont">
          <h4>기내 반입 케이지 구매안내</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p class="mar_to15 pad_le10">
              <strong>판매공항</strong> <br />
              김포, 제주, 광주, 여수, 대구, 청주 공항 탑승수속 카운터 <br />
              <b>※ 재고 소진 시 구매가 불가할 수 있습니다.</b>
            </p>
            <p class="mar_to30 pad_le10">
              <strong>판매금액</strong> <br />
              아시아나항공 탑승 시 <b>45,000원</b> (타 항공사 탑승 시 55,000원)
            </p>
            <div class="image_cont_pop_cage">
              <img
                alt=""
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20260506/d1f986c4-4969-4880-ba94-30d1bd3d30bf.jpeg',
                  )
                "
              />
            </div>
            <ul class="layer_pop_cage_bullet">
              <li>기내용 반입 가능 사이즈의 소프트 케이지</li>
              <li>상세 사이즈 : 가로 40cm* 높이 23cm* 폭 22cm</li>
              <li>본체 무게 : 710g ( 밑받침 포함시 + 230g )</li>
              <li>전체 가림막 있는 가방으로 상단, 사이드 이중 덮개 (메쉬망 /가림막)</li>
              <li>AS 관련 문의 : 모드니펫 ( manduuu_@naver.com )</li>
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
      v-if="popup === 'pop_cage2'"
      id="pop_cage2"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="기내 반입 케이지"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop pop_cage_layer_pop"
        style="top: 464.5px"
      >
        <div class="pop_cont">
          <h4>기내 반입 케이지</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <ul class="list_type2">
              <li>
                운반 용기는 재질 불문 반드시&nbsp;앞 좌석&nbsp;하단 공간에 안전하게
                보관이&nbsp;가능해야 합니다.
              </li>
              <li>
                단단한 재질의 케이지&nbsp;(플라스틱)는&nbsp;규격 이내더라도 케이지의 형태, 부착물
                등으로 인하여&nbsp;앞 좌석&nbsp;하단에 보관이 불가능할 수도 있습니다.
              </li>
              <li>
                이 경우 기내 반입하실 수 없으므로 가급적 소프트 케이지의 이용을 권장 드립니다.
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
  </AppOriginalGuide>
</template>
