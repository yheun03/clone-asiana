<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
function selectTab(index: number) {
  navigateTo({ path: route.path, query: index ? { tab: index } : {} })
}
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
    <h3>의료도움이 필요한 고객</h3>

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
              title="선택됨"
              :aria-selected="activeTab === 0"
              to="/guide/medical-assistance"
              @click.prevent="selectTab(0)"
              ><span>의료 도움 안내</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              :aria-selected="activeTab === 1"
              to="/guide/medical-assistance?tab=1"
              @click.prevent="selectTab(1)"
              ><span>서비스 및 의료 장비</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">의료 도움 안내</h4>
          <div class="visual_banner help_guidemedic small_type">
            <div class="banner_cont">
              아시아나항공은 의료 도움이 필요한 고객들에게<br />
              안전한 여행을 위한 최상의 서비스를 제공해 드립니다.
            </div>
          </div>
          <h4>의사 소견서 사전 제출이 필요한 고객</h4>
          <p class="txt_sub">
            기내 환경은 약 2000m 높이의 한라산 정상과 비슷하여, 대기압과 산소 분압이 지상에 비해
            약간 떨어지는 차이가 있습니다.<br />
            건강한 승객의 경우 기내환경으로 인한 건강문제의 발생 가능성은 적으나, 질환이 있거나
            일반적으로 건강 상태가 좋지 않은 경우에는 환경변화에 따라 의학적인 문제가<br />
            발생할 수도 있습니다. 따라서, 평소 지병이 있거나 현재 건강에 염려가 되는 점이 있으신
            경우에는 비행 전 주치의와 상담하시고 필요한 약품 등을 소지하시는 것이 좋습니다.
          </p>
          <div class="gray_box mar_to20">
            <div class="inner">
              <ul class="list_type2">
                <li>중대한 질병이나 전염성 질환이 있는 경우</li>
                <li>비행 중 산소공급, 주사 투여 등의 의학적 처치가 필요한 경우</li>
                <li>정상 좌석을 사용할 수 없는 경우</li>
                <li>최근 외상 및 수술 경험이 있는 경우</li>
              </ul>
            </div>
          </div>
          <h4>의사소견서 제출 안내</h4>
          <p
            class="txt_sub customBackground"
            style="--custom-color: #e8e8e8; width: fit-content"
          >
            항공 여행을 위해 <b>의사소견서</b>와 <b>개인정보 수집 이용 동의서</b> 제출이 필요합니다.
          </p>
          <br />

          <p class="txt_sub">
            · 미주 외 노선:<br />
            항공 예약 시 <b>'특수고객 운송신청서'</b>를 작성하시고
            <b>'항공 여행을 위한 의사소견서'</b>를 주치의로부터 받으신 후 영업일 기준 출발&nbsp;2일
            전(기내용 침대 사용이 필요한 경우&nbsp;1주일 전)까지 아시아나항공으로 제출하여 주시기
            바랍니다. <br />
            <br />
            · 미주 노선:<br />
            항공 예약 시
            <b
              >'ASIANA AIRLINES U.S. MEDICAL CERTIFICATE(필수)' 및 'ADDITIONAL
              INFORMATION(선택사항)'</b
            >을 주치의로부터 출발일 10일 이내에 받으신 후, 영업일(주말 및 공휴일 제외) 기준 출발 2일
            전까지(기내용 침대 사용이 필요한 경우 1주일 전)까지 아시아나항공으로 제출하여주시기
            바랍니다.
          </p>
          <div class="btn_wrap_ceType1">
            <button
              title="새 창 열림"
              class="btn_L red"
              type="button"
              @click.prevent="
                go('/C/KR/KO/customer/form-download/list?site_preference=normal&amp;cateCd=05')
              "
            >
              양식 다운로드
            </button>
          </div>
          <h4>기타 의료 도움이 필요한 고객</h4>
          <p class="txt_sub mar_b20">
            신생아, 질환을 가진 고령의 고객, 특정 물질에 대해 과민반응을 보이는 고객, 장애를 가지신
            고객, 당뇨질환 고객, 비행공포증 고객, 환자 고객 등 항공여행 시 지속적인 관심과 의료
            도움이 필요한 고객
          </p>
          <div class="line_row_wrap bor_gray">
            <dl class="line_row">
              <dt><span class="tit">신생아</span></dt>
              <dd>
                <p class="fsz_16">
                  신생아는 체온조절이 불안정하고, 폐기능의 미성숙 등 신체발달이 아직 미흡하기 때문에
                  건강하게 태어난 신생아라 하더라도 생후 1주 이내에는 가급적 항공여행에 동반하지
                  않는 것이 좋습니다. 생후 1주 이내에 비행을 해야 할 경우 아기의 안전과 항공기 안전
                  운항을 위해 비행 전 아시아나항공의 사전 승인이 필요합니다. 생후 1주일 이상 영아의
                  비행기 탑승 시 기내용 아기바구니를 사용 하실 수 있습니다.
                </p>
              </dd>
            </dl>
            <dl class="line_row">
              <dt>
                <span class="tit"
                  >보살핌이 필요한<br />
                  고령의 고객</span
                >
              </dt>
              <dd>
                <p class="fsz_16">
                  특별한 주의를 요하는 질환을 가지고 계신 고령의 승객의 경우에는 여행 전
                  주치의로부터 건강상태 및 항공여행 가능여부에 대해 확인 받으실 것을 권고합니다.
                  휠체어나 기내 및 공항에서 특별한 보살핌이 필요한 경우에는 사전 예약단계에서
                  아시아나항공에 알려주십시오. 필요 시 '항공 여행을 위한 의사소견서'가 요구될 수
                  있습니다.
                </p>
              </dd>
            </dl>
            <dl class="line_row">
              <dt>
                <span class="tit"
                  >과민반응(Allergy)<br />
                  고객</span
                >
              </dt>
              <dd>
                <p class="fsz_16">
                  체내 의료장비 삽입 고객,&nbsp;당뇨질환 및&nbsp;음식,&nbsp;동물을 포함한 특정물질에
                  대한 과민반응(Allergy)을 가진 고객이 의료 목적으로&nbsp;주사기를 기내로 반입하는
                  경우,&nbsp;항공 보안(보안 검색 통과 등)을 위해 의사소견서 2부가
                  필요합니다.&nbsp;응급 상황에 대비한 약물 및 의료용품은 직접 준비해주시기
                  바라며,&nbsp;안전을 위하여 본인이 소지 후 하기하시기 바랍니다.&nbsp;
                </p>
                <p class="fsz_16 mar_to15">
                  좌석 주변에 반려동물이 있을수 있으니, 동물 알레르기가 있으신
                  승객께서는&nbsp;직원에게 알려주시기 바랍니다.
                </p>
                <p class="fsz_16">
                  반려동물과 떨어져 앉을수 있도록 배려해 드리겠습니다. 다만, 좌석 상황에 따라 조치가
                  어려울 수 있습니다.
                </p>
              </dd>
            </dl>
            <dl class="line_row">
              <dt>
                <span class="tit"
                  >장애를 가지신<br />
                  고객</span
                >
              </dt>
              <dd>
                <p class="fsz_16">
                  장애를 가진 손님의 편안한 여행을 위해 휠체어 및 Stretcher(항공후송용 침대), 공항
                  내 전동차, 패밀리 서비스 등 각종 지원 서비스 를 제공하고 있습니다. 필요 시 사전에
                  예약하시면 편안하게 이용하실 수 있습니다. 다만, Stretcher(항공후송용 침대) 사용을
                  원하시 는 경우에는 출발 1주일 이전에 '특수고객 운송 신청서'와 '항공 여행을 위한
                  의사소견서'와 함께 예약을 하셔야 이용 가능합니다.
                </p>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">당뇨질환 고객</span></dt>
              <dd>
                <p class="fsz_16">
                  혈당 강하제나 인슐린 주사 등으로 혈당이 잘 조절되고, 합병증이 없는 경우에는
                  항공여행에 제한을 두지 않습니다. 다만, 혈당조절을 위해 인슐린 주사기의 휴대 및
                  기내 반입이 필요한 경우에는 항공 보안(보안 검색 통과 등)을 위해 의사소견서 2부가
                  필요합니다. 사용한 주사기는 안전을 위하여 본인이 소지 후 하기하시기 바랍니다.
                </p>
              </dd>
            </dl>
            <dl class="line_row">
              <dt>
                <span class="tit"
                  >체내 의료장비<br />
                  삽입고객</span
                >
              </dt>
              <dd>
                <p class="fsz_16">
                  인공심박동기, 인슐린펌프, 척추자극기 등의 의료장비를 치료적 목적으로 체내에 삽입한
                  승객의 경우, 현재 상태가 안정적이고 관련 증상 및 합병증이 없으며 기내에서 스스로
                  관리가 가능하다면 항공여행에 제한을 두지 않습니다. 다만, 항공 보안(보안 검색 통과
                  등)을 위해 의사소견서 2부가 필요합니다.
                </p>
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
                        주말/공휴일 08:00 ~ 19:00 <br />국내선 상담 : 07:00 ~ 19:00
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
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">서비스 및 의료장비</h4>
          <div class="visual_banner help_serviceemedic small_type">
            <div class="banner_cont">
              특별한 도움이 필요한 고객님의 안전하고 편안한 여행을 돕기위해<br />
              아시아나항공에서는 다양한 서비스와 의료 장비로 고객을 정성껏 모시고 있습니다.
            </div>
          </div>
          <h4>의료 도움이 필요한 고객을 위한 서비스</h4>
          <div class="line_row_wrap bor_gray">
            <dl class="line_row">
              <dt>
                <span class="tit"
                  >인천공항 전동차<br />
                  서비스</span
                >
              </dt>
              <dd>
                <p class="fsz_16">
                  질병, 부상, 고령으로 인하여 거동이 불편한 고객에게 휠체어, 전동차를 지원하며
                  탑승수속,출국수속 및 탑승을 보조해 드립니다.
                </p>
                <button
                  data-cms-url="CM201802220000728320"
                  data-cms-target="_blank"
                  title="새 창 열림"
                  class="btn_XS white mar_to10"
                  type="button"
                  @click.prevent="go('CM201802220000728320')"
                >
                  인천공항 전동차 서비스
                </button>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">의료용 침대</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    신체적, 건강상의 이유로 앉은 자세로 여행이 불가한 고객을 위해 기내 의료용
                    침대(Stretcher)를 제공합니다.
                  </li>
                  <li>
                    의료용 침대(Stretcher) 고객의 경우 반드시 아시아나항공의 사전 승인 절차(Medical
                    Clearance)가 필요하며, 최소 출발 1주일 전 사전예약 및 승인절차가 이루어져야
                    의료용 침대(Stretcher) 사용이 가능합니다.
                  </li>
                </ul>
                <div class="gray_box mar_to20">
                  <strong class="fsz_18"
                    >의료용 침대(Stretcher) 서비스를 받기 위해 준비해야 할 사항</strong
                  ><br />

                  <ul class="list_type2 mar_to10">
                    <li>
                      아시아나항공의 사전 승인 절차를 위해 '특수고객운송신청서'와 주치의에 의해
                      작성된 '항공여행을 위한 의사소견서' 제출이<br />
                      필요합니다.
                    </li>
                    <li>의료용 침대(Stretcher) 이용 시 반드시 의료진 동반이 필요합니다.</li>
                    <li>
                      의료용 침대(Stretcher) 고객의 경우 이코노미 클래스 편도 정상요금의 6배를
                      적용합니다.
                    </li>
                    <li>
                      동반 보호자께서는 별도 운임을 지불하셔야 합니다.<br />

                      <p class="col_brown mar_to10">
                        * 의사소견서 필요 고객께서는 의료 도움 안내 페이지를 참고하시기 바랍니다.
                      </p>
                    </li>
                    <button
                      data-cms-url="CM201802220000728326"
                      data-cms-target="_blank"
                      title="새 창 열림"
                      class="btn_XS white mar_to10"
                      type="button"
                      @click.prevent="go('CM201802220000728326')"
                    >
                      의료 도움 안내
                    </button>
                  </ul>
                </div>
              </dd>
            </dl>
            <dl class="line_row">
              <dt><span class="tit">의료용 산소</span></dt>
              <dd>
                <ul class="list_type2">
                  <li>
                    심한 빈혈 환자, 최근 수술을 받은 환자, 심혈관계ㆍ호흡기계 질환을 가진 손님의
                    경우에는 기내에서 산소공급이 필요할 수 있습니다.
                  </li>
                  <li>
                    아시아나항공에서는 기내에 탑재 가능한 의료용 산소를 준비하고 있으므로, 주치의와
                    상담 후 산소 공급이 필요하다고 판단될 경우에는 예약 시 '특수고객 운송신청서'와
                    '항공 여행을 위한 의사소견서'를 보내주시기 바랍니다.
                  </li>
                  <li>
                    기내 산소통 사용 시 1통당 국내선은 6만원, 국제선은 USD 120 또는 그 상당액을
                    징수합니다. 미사용 시 환불되지 않습니다.
                  </li>
                  <li>
                    기내 산소 공급은 아시아나항공의 산소보유량에 따라 예약이 조절되므로 반드시 산소
                    제공 가능 여부를 사전에 확인 바랍니다.
                  </li>
                  <li>
                    기내에서 사용 할 보조호흡장비가 필요한 경우에는 출발 48시간 전까지 예약센터로
                    연락 주십시오.
                  </li>
                </ul>
                <p class="col_brown fsz_16 mar_to10">
                  * 의사소견서 필요 고객께서는 의료 도움 안내 페이지를 참고하시기 바랍니다.
                </p>
                <p class="col_brown fsz_16 mar_to10">
                  * 일부 비즈니스석은 추가 좌석 구매 후 이용할 수 있습니다.
                </p>
                <button
                  data-cms-url="CM201802220000728325"
                  data-cms-target="_blank"
                  title="새 창 열림"
                  class="btn_XS white mar_to10"
                  type="button"
                  @click.prevent="go('CM201802220000728325')"
                >
                  의료 도움 안내
                </button>
                <div class="gray_box mar_to20">
                  <strong class="fsz_18"
                    >휴대용 산소 발생기(POC, portable oxygen concentrator)</strong
                  >
                  <ul class="list_type2 mar_to10">
                    <li>
                      사용하실 POC가 미국연방항공청(Federal Aviation Administration, FAA) 승인을
                      받은 제품인지 확인이 필요합니다. <br />
                      <button
                        title="새 창 열림"
                        class="btn_XS white mar_to10"
                        type="button"
                        @click.prevent="
                          go('https://www.faa.gov/about/initiatives/cabin_safety/portable_oxygen/')
                        "
                      >
                        FAA 승인제품
                      </button>
                    </li>
                    <li>
                      안전을 위해 배터리로 작동되어야 합니다. (기내의 전원을 사용할 수 없습니다.)
                    </li>
                    <li>
                      배터리 수량은 환승 시간 등을 고려하여 총 비행시간의 150% 정도 작동할 수 있도록
                      충분히 준비하되, <br />
                      160Wh 미만 이하의 배터리여야 합니다.
                    </li>
                    <li>
                      비행중 특별한 의료지원이 필요하거나 건강상태에 심각한 변화가 있는 경우는
                      의사소견서 제시를 요청할 수 있습니다.
                    </li>
                  </ul>
                  <br />
                  <br />
                  <strong class="fsz_18">기타 보조호흡장비</strong>
                  <ul class="list_type2 mar_to10">
                    <li>
                      수면무호흡증에 대비할 목적으로 양압기 (CPAP)가 필요한 경우, 예약 접수 단계에서
                      저희 직원에게 알려주시기 바랍니다.<br />
                      수면무호흡증 이외의 의학적 컨디션에 따라 '항공여행을 위한 의사소견서'가 필요할
                      수도 있습니다.
                    </li>
                    <li>
                      안전을 위해 배터리로 작동되어야 합니다. (기내의 전원을 사용할 수 없습니다)
                    </li>
                    <li>
                      배터리 수량은 환승 시간 등을 고려하여 총 비행시간의 150% 정도 작동할 수 있도록
                      충분히 준비 하되, 160Wh 이하의 배터리여야 합니다.
                    </li>
                  </ul>
                </div>
              </dd>
            </dl>
          </div>
          <h5 class="mar_to30">특별 기내식</h5>
          <ul class="list_type2 mar_to10">
            <li>
              의학적인 사유로 기내에서 제공되는 일반적인 기내식을 드시지 못하는 고객들을 위해 사전에
              신청하시는 고객에게 당뇨식, 저염식, 저지방식, 유당 제한식 등의 특별 기내식을
              제공합니다.
            </li>
            <li>
              특별 기내식을 드시기를 원하시는 경우 항공기 출발 24시간 전까지 신청하여 주시기
              바랍니다.
            </li>
          </ul>
          <button
            data-cms-url="CM201802220000728362"
            data-cms-target="_blank"
            title="새 창 열림"
            class="btn_XS white mar_to10"
            type="button"
            @click.prevent="go('CM201802220000728362')"
          >
            특별 기내식 바로가기
          </button>
          <h4>기내응급의료장비</h4>
          <div class="medicequip_wrap">
            <div class="medicequip_cont">
              <div class="txt_box">
                <p>구급상자</p>
                <span>(First Aid Kit)</span>
                <ul class="list_type2">
                  <li>
                    아시아나항공 전 항공기 내에는 응급상황 시 사용할 수 있는 의약품 및 의료용품이
                    탑재되어 있습니다.
                  </li>
                  <li>
                    탑재 품목은 진통제 및 제산제, 항히스타민제 등 보편적으로 사용 가능한 의약품과
                    상처 소독 및 치료 시 사용 가능한 의료용품 등 으로 구성되어 있습니다.
                  </li>
                  <li>기내에서 갑작스런 불편감 발생 시 승무원에게 요청하시면 사용이 가능합니다.</li>
                </ul>
              </div>
            </div>
            <div class="medicequip_cont">
              <div class="txt_box">
                <p>비상 구급 상자</p>
                <span>(Emergency Medical Kit)</span>
                <ul class="list_type2">
                  <li>
                    기내 응급 상황 시 의료인 및 승무원에 의해 사용 가능하도록 제작된 의료 장비로
                    혈압계 및 청진기, 기도확보 및 산소공급을 위한 장비, 응급 시 사용 가능한 주사 및
                    수액제재 등이 포함되어 있습니다.
                  </li>
                </ul>
              </div>
            </div>
            <div class="medicequip_cont">
              <div class="txt_box">
                <p>자동 심장 충격기</p>
                <span>(Automated External Defibrillator)</span>
                <ul class="list_type2">
                  <li>아시아나항공에서는 자동 심장 충격기를 국내 최초로 기내에 탑재하였습니다.</li>
                  <li>
                    자동 심장 충격기는 심정지 등의 응급상황에서 손쉽게 사용될 수 있도록 고안된 의료
                    장비이며, 필요 시 의사와 심폐소생술 및 기내응급 상황 시 대처요령 등을 습득한
                    객실승무원에 의해 도움 받을 수 있습니다.
                  </li>
                </ul>
              </div>
            </div>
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
                        주말/공휴일 08:00 ~ 19:00 <br />국내선 상담 : 07:00 ~ 19:00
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
                      <td>07:00 ~ 19:00</td>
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
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
