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
    <h3>임신 중인 승객</h3>
    <div class="visual_banner help_Pregnant small_type">
      <div class="banner_cont">
        아시아나항공에서는 임신 중인 승객께서 편안하고<br />
        안전한 여행이 될 수 있도록 세심한 서비스로 모십니다.<br />
        배 속의 아기와 함께 더욱 편안한 여행이 되세요.
      </div>
    </div>
    <h4 class="hidden">임신 중인 승객</h4>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          임신과 관련된 합병증이 있거나 유산, 조기 출산의 가능성이 있는 경우에는 임신 기간에
          관계없이 승객의 안전과 항공기 안전운항을 위해 비행 전 아시아나항공으로부터 항공 여행에
          대한 사전 승인이 필요합니다.
        </li>
        <li>
          전문가들은 임신 초 3개월까지와 임신 36주 이후에는 항공여행을 피할 것을 권고하고 있습니다.
        </li>
      </ul>
    </div>
    <h4>임신 기간별 항공여행 안내</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">임신 32주 미만</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              임신관련 합병증 (임신성 고혈압, 당뇨 등) 및 유산, 조기출산 가능성이 확인된 경우를
              제외하고는 제한 없이 여행이 가능합니다.
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt>
          <span class="tit">임신 32주 이상<br />~ 37주 미만</span>
        </dt>
        <dd>
          <ul class="list_type2">
            <li>탑승수속 시 서약서 제출 및 증빙서류 제출이 필요합니다.</li>
            <li>
              증빙서류 : 탑승일 기준 7일 이내에 작성된 진단서나 소견서(Medical Certificate) 원본
              1부, 사본 2부
            </li>
            <li>
              기재내용 : 항공여행의 적합 여부, 분만(출산) 예정일<br />
              - 주수포함, 초산 여부, 분만 징후 및 임신 관련 합병증 유무, 기내 주의사항에 대한 확인
            </li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">임신 37주 이상</span></dt>
        <dd>
          <ul class="list_type2">
            <li>고객의 안전을 위하여 항공기에 탑승하실 수 없습니다.</li>
            <li>다태 임신일 경우 33주 이상부터 탑승하실 수 없습니다.</li>
          </ul>
        </dd>
      </dl>
    </div>
    <h4>공항서비스 안내</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">이용대상</span></dt>
        <dd>
          <ul class="list_type2">
            <li>임신 중인 승객</li>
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
            <li>
              임신한 고객과 동반자 한 분을 교통약자석에 배정<br />
              * 예약센터, 영업지점을 통해 국제선 출발 48시간 이전, 국내선 출발 24시간 이전에
              선착순으로 신청 가능하며, <br />
              공항 현장에서는 제공이 불가할 수 있습니다.&nbsp;
            </li>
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
  </AppOriginalGuide>
</template>
