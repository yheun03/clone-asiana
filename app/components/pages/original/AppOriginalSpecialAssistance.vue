<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'faq-0': 0, 'faq-1': 0, 'faq-2': 0 })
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
    <h3>도움이 필요한 고객</h3>
    <div class="visual_banner help_disabledP small_type">
      <div class="banner_cont">
        아시아나항공에서는 신체적, 건강상의 이유로 몸이 불편하여<br />
        혼자 여행하기 어려운 고객께서 항공여행과 활동에 불편이 없도록<br />
        다양한 서비스를 제공해 드립니다
      </div>
    </div>
    <h4 class="hidden">도움이 필요한 고객</h4>
    <div class="only_us">
      <h4>
        미국 장애인 항공 승객 권리 장전
        <a
          href="https://www.transportation.gov/airconsumer/disabilitybillofrights"
          target="_blank"
          class="btn_arrow"
          >LINK</a
        >
      </h4>
      <div class="line_row_wrap bor_gray line_row pay">
        <a
          href="https://ozimg.flyasiana.com/editor/image/20240612/c12c5d38-5d05-41a4-b47b-374c947c5e77.pdf"
          target="_blank"
        >
          <span class="btn_M red_type">Airline Passengers with Disabilities Bill of Rights</span>
        </a>
      </div>
    </div>
    <h4>서비스 안내</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">이용대상</span></dt>
        <dd>
          <ul class="list_type2">
            <li>시각, 청각 장애등을 가지신 고객</li>
          </ul>
          <p class="col_red mar_to10 fsz_16">
            * 시각,청각장애인 안내견을 동반하는 시각장애 고객의 경우 안내견은 무료로 운송됩니다. 단,
            다음 조건이 충족되어야 합니다.
          </p>
          <ul class="list_type8 mar_to10 mar_le10">
            <li>공인된 기관의 인증서(ID) 소지</li>
            <li>하네스(Harness) 착용</li>
            <li>목적지 또는 경유지 검역절차 기준에 부합</li>
            <li>
              장거리 여행의 경우 연결지에서 음식 공급이 가능하며, 음식물의 준비 및 비용은 고객에
              의해 처리
            </li>
            <li>비행 중에는 손님의 발 아래에 위치</li>
          </ul>
          <ul class="list_type2">
            <li>
              휠체어(Wheelchair)가 필요한 고객
              <p class="col_red mar_to10 fsz_16">* 휠체어서비스는 무료로 제공됩니다.</p>
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">이용안내</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              <span class="col_brown">시각, 청각 장애등을 가지신 고객</span>
              <ul>
                <li>
                  고객의 편리하고 안전한 여행을 위하여 탑승수속에서 입국수속까지 안내하고 보조하는
                  서비스를 제공해 드립니다.
                </li>
                <li>
                  비동반 시각장애 고객의 경우 스스로 보행이 가능하고, 제3자의 도움 없이 식사 및 개인
                  용무가 가능해야 하며,<br />
                  출/도착지 공항에서 고객을 보조/지원할 수 있는 보호자가 있어야 항공기 이용이
                  가능합니다.
                </li>
              </ul>
            </li>
            <li>
              <span class="col_brown">휠체어(Wheelchair)가 필요한 고객</span>
              <ul>
                <li>
                  질병이나 상처, 고령으로 인하여 거동이 불편한 고객에게 휠체어, 전동차 (인천공항에
                  한함)를 지원하며 탑승수속, 출국수속 및 탑승을 전담직원이 도와드립니다.
                </li>
                <li>
                  도착시에는 공항 터미널 내 도착장 까지 이동을 도와드립니다.<br />
                  일부 공항(프랑크푸르트,&nbsp;런던,&nbsp;파리,&nbsp;로마,&nbsp;바르셀로나, 오사카
                  등) 의 휠체어 서비스는&nbsp;해당&nbsp;공항 공단에 의해 관리 운영 되고 있음을 안내
                  드립니다.
                </li>
                <li>
                  휠체어 서비스는 예약 센터, 공항, 홈페이지에서 신청하실 수 있으며, 당일 현장 신청
                  시 대기시간이 발생할 수 있습니다.
                </li>
                <li>
                  휠체어를 소지하신 고객의 경우 항공기 탑승구까지 사용하여 이동하실 수 있으며,
                  탑승구에서 휠체어를 위탁하시면 됩니다.<br />
                  (단, 해외공항사정에 따라 탑승구 앞에서 휠체어 위탁 및 수취가 불가능 할 수
                  있습니다.)
                </li>
                <li>
                  전동휠체어를 소지하신 고객의 경우 배터리를 분리해야 하는 조치가 필요하므로 예약 시
                  미리 알려주시기 바랍니다.
                </li>
                <li>휠체어 서비스는 미리 신청하신 승객에게 우선 제공합니다.</li>
              </ul>
            </li>
            <li>
              <span class="col_brown">기내 휠체어 고객</span>
              <ul>
                <li>
                  거동이 불편한 고객이 기내에서 자유롭게 통로 이동을 할 수 있도록 모든 항공기의
                  기내에 휠체어가 비치되어 있습니다.
                </li>
              </ul>
            </li>
            <li>
              <span class="col_brown">전용 카운터 이용</span>
              <ul>
                <li>전용 카운터가 없는 공항은 직원에게 문의해 주시기 바랍니다.</li>
              </ul>
            </li>
            <li>
              <span class="col_brown">장애인 전용 좌석 배정</span>
              <ul>
                <li>
                  휠체어 이용 또는 보행 장애 승객을 위한 전용 좌석을 기종별 일반석&nbsp;5석 운영하고
                  있습니다. (공동운항편 제외)
                </li>
                <li>
                  예약센터, 영업지점을 통해 국제선 출발 48시간 이전, 국내선 출발 24시간 이전에
                  선착순으로 신청 가능하며, <br />
                  공항 현장에서는 제공이 불가할 수 있습니다.
                </li>
              </ul>
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">신청방법</span></dt>
        <dd>
          <ul class="list_type2">
            <li>예약센터를 통해 신청</li>
            <li>
              홈페이지, 모바일앱을 통해 신청
              <ul>
                <li>
                  예약 상세 페이지에서 신청/확인 가능합니다.
                  <a
                    title="새 창 열림"
                    class="btn_arrow"
                    href="#"
                    @click.prevent="go('/I/KR/KO/RetrieveReservationList.do')"
                    >바로가기</a
                  >
                </li>
              </ul>
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row gray_box change_wrap">
        <dt><span class="tit">자세고정용 의자(Orthotic Positioning Device) 사용 안내</span></dt>
        <dd class="item_col_wrap">
          <div class="photo">
            <img
              alt=""
              style="width: 100%"
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20240412/cd455506-5814-44f4-89ee-c29324655884.png',
                )
              "
            />
          </div>
          <div class="list_wrap details">
            <table class="table_list tb_type2">
              <caption>
                이용기준 및 설치기준 안내
                <p>이용기준,설치기준로 구성된 표입니다.</p>
              </caption>
              <colgroup>
                <col style="width: 15%" />
                <col style="width: 85%" />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">이용기준</th>
                  <td>
                    <ul class="list_type2">
                      <li>
                        항공기 내에서 신체적 장애 등의 사유로 몸을 고정하기 위해 안전의자를 직접
                        가져오실 경우 아래 내용을 확인해 주시기 바랍니다.
                        <ul>
                          <li>자세고정용 의자 내에 몸을 지지하는 Internal Belt가 있어야 합니다.</li>
                          <li>
                            자세고정용 의자를 좌석에 고정하지 않으며 사용자가 항공기 좌석벨트를
                            착용할 수 있어야 합니다.
                          </li>
                          <li>
                            사용자 혹은 보호자가 설치를 비롯한 사용 관련 전반적인 책임을 가집니다.
                          </li>
                          <li>사용자의 키와 몸무게가 제품 사용 허용 기준을 만족해야 합니다.</li>
                        </ul>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <th scope="row">설치기준</th>
                  <td>
                    <ul class="list_type2">
                      <li>좌석 위 설치 가능한 크기만 사용 가능합니다.</li>
                      <li>설치불가좌석 : 비상구 좌석, 비상구 앞/뒷 열 좌석</li>
                    </ul>
                    <p class="mar_to15">
                      ※ 기종에 따라 설치 및 보관이 불가능한 경우 사용이 제한 될 수 있습니다.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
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
                <td>08:00 ~&nbsp;24:00 (PST)</td>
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
    <h4 class="only_us">특별 서비스 신청</h4>
    <div class="tab_page_wrap only_us">
      <div class="page_cont on">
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
                ><span class="txt_ques">Q</span> <span>온라인 접수</span>
                <span class="btn_faq_toggle">{{
                  selected['faq-0'] ? '내용 접기' : '내용 펼치기'
                }}</span></a
              >
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-0'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  특별 서비스 신청 홈페이지를 통한 특별 서비스 신청이 가능합니다.
                  <a
                    target="_blank"
                    title="새 창 열림"
                    class="btn_arrow"
                    href="#"
                    @click.prevent="go('https://flyasiana.com/C/US/EN/customer/apply-special/main')"
                    >특별 서비스 신청하기</a
                  >
                </p>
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
                ><span class="txt_ques">Q</span> <span>문의처</span>
                <span class="btn_faq_toggle">{{
                  selected['faq-1'] ? '내용 접기' : '내용 펼치기'
                }}</span></a
              >
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-1'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  아시아나항공은 모든 고객에게 안전하고 편리한 서비스를 제공하기 위해 최선의 노력을
                  다하고 있으며, 특별서비스가 필요한 고객에게 다양한 시설과 서비스를 제공하고
                  있습니다. 아시아나항공 이용시 특별서비스가 필요하신 경우, 1-800-227-4262 로
                  문의하시기 바랍니다.
                </p>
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
                ><span class="txt_ques">Q</span>
                <span>항공 운송 접근법(Air Carrier Access Act, ACAA)</span>
                <span class="btn_faq_toggle">{{
                  selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                }}</span></a
              >
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  항공 운송 접근법(Air Carrier Access Act, ACAA)은 장애인 고객의 항공 여행에 대한
                  차별을 금지하고, 장애인 고객의 요청에 협조할 것을 요구하고 있습니다. <br />
                  아래의 방법으로 U.S. Department of Transportation(DOT)의 규정(14 CFR Part 382)을
                  확인하실 수 있습니다.
                </p>
                <dl class="list_type9 mar_to15">
                  <dt>DOT 핫라인</dt>
                  <dd>DOT 핫라인(미국 내) : 800-778-4838 또는 800-455-9880 (TTY)</dd>
                  <dt>전화</dt>
                  <dd>
                    Aviation Consumer Protection Division : 202-366-2220 (음성) 또는
                    202-366-0511(TTY)
                  </dd>
                  <dt>우편</dt>
                  <dd>
                    Air Consumer Protection Division C-75, US Department of Transportation 1200 New
                    Jersey Avenue, SE West Building Room W96-432 Washington, <br />
                    DC 20590
                  </dd>
                  <dt>홈페이지</dt>
                  <dd>
                    Via the Aviation Consumer Protection Division
                    <a
                      href="https://www.transportation.gov/airconsumer"
                      rel="noopener noreferrer"
                      target="_blank"
                      title="새 창 열림"
                      class="btn_arrow"
                      >홈페이지</a
                    >
                  </dd>
                </dl>
                <p class="mar_to10">
                  세부 내용은 DOT의 “Non-Discrimination on the Basis of Disability in Air
                  Travel”규정(14 CFR Part 382)을 참고하시기 바랍니다.
                  <a
                    href="https://www.transportation.gov/airconsumer/passengers-disabilities"
                    target="_blank"
                    class="btn_arrow"
                    >LINK</a
                  >
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
