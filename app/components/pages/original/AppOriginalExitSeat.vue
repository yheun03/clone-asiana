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
    <h3>국내선 비상구 좌석 우선 배정</h3>
    <div class="visual_banner emergency_exit">
      <div class="banner_cont">
        국내선 특정 항공기의 비상구 인접좌석 중 일부는 <br />
        비상 시 승객 탈출 지원 등 중요한 임무를 수행할 수 있도록 <br />
        소방관, 경찰관, 군인, 항공사 직원 승객에게 우선 배정됩니다.
      </div>
    </div>
    <h4>1. 적용 기종 및 좌석 번호</h4>
    <table class="table_list">
      <caption>
        <p>기종, 좌석번호, 좌석배 치도로 구성된 각종 기종 및 좌석 번호 (표)입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 370px" />
        <col style="width: 370px" />
      </colgroup>
      <thead>
        <tr>
          <th rowspan="2">기종</th>
          <th colspan="2">A321-200</th>
        </tr>
        <tr>
          <th>174석</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="bg_gray">좌석 번호</td>
          <td>32A</td>
        </tr>
        <tr>
          <td class="bg_gray">좌석 배치도</td>
          <td>
            <a
              title="A321-200 / 174석 새창 열림"
              class="btn_arrow"
              href="#"
              @click.prevent="go('/C/KR/KO/contents/a321-100-200?tabId=tab_02')"
              >바로가기</a
            >
          </td>
        </tr>
      </tbody>
    </table>
    <h4>2. 대상 및 배정 방법</h4>
    <ul class="list_type2">
      <li>
        적용 대상 : 소방관, 경찰관, 군인, 항공사 직원 (단, 일반 행정직 공무원 제외)<br />
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;※ 상세 대상 하단 참조
      </li>
      <li>
        방법 : 예약 항공편 출발 1시간 30분 전까지 공항 탑승수속 카운터 직원에게 신청 및 신분증 제시
      </li>
      <li>
        유효 신분증 : 소방, 경찰관, 군인 - 공무원증 (현역 장병 - 휴가증), 항공사 직원 - 사원증
      </li>
    </ul>
    <h4>3. 적용</h4>
    <ul class="list_type2">
      <li>2023년 7월 31일부 출발 항공편 부터 적용</li>
    </ul>
    <div class="gray_box">
      <h5>적용 대상 상세</h5>
      <ul class="list_type2">
        <li>
          소방관 : 소방총감, 소방정감, 소방감, 소방준감, 소방정, 소방령, 소방경, 소방위, 소방장,
          소방교, 소방사
        </li>
        <li>
          경찰관 : 치안총감, 치안정감, 치안감, 경무관, 총경, 경정, 경감, 경위, 경사, 경장, 순경
        </li>
        <li>
          군인 : 대장, 중장, 소장, 준장, 대령, 중령, 소령, 대위, 중위, 소위, 준위, 원사, 상사, 중사,
          하사, 병장 이하 현역 장병 모두 포함.
        </li>
      </ul>
      <h5 class="mar_to40">유의사항</h5>
      <ul class="list_type2">
        <li>
          신분증 미지참, 몸이 불편한 경우, 만 15세 미만 유소아 동반 등 불가 조건이 있는 경우 배정이
          제한됩니다.
        </li>
        <li>정해진 시간 (항공기 출발 1시간 30분 전) 까지 신청하셔야 우선 배정이 적용됩니다.</li>
        <li>
          상기 비상구 좌석은 공항에서만 배정 가능하며, 홈페이지/모바일/예약센터를 통한 사전 배정은
          불가합니다.
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
