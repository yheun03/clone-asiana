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
    <h4 class="hidden">도움이 필요한 고객</h4>
    <h3>도움이 필요한 고객</h3>
    <div class="mar_to30">
      <img
        alt="도움이 필요한 고객 이미지"
        :src="image('https://flyasiana.com/C/pc/image/sub/img_help_customer.jpg')"
      />
    </div>
    <div class="title_wrap_type1">
      <div class="left">
        <h4>의료 서비스 – 스트레쳐 서비스, 산소 공급 서비스</h4>
        <button
          title="새 창 열림"
          class="btn_popup"
          data-cms-target="_blank"
          data-cms-url="CM201802220000728325"
          type="button"
          @click.prevent="go('CM201802220000728325')"
        >
          자세히 보기
        </button>
      </div>
    </div>
    <table class="table_list tb_type2 mar_to20">
      <caption>
        <strong>의료 서비스 – 스트레쳐 서비스, 산소 공급 서비스 표</strong>
        <p>스트레쳐 서비스,요금,산소 공급 서비스,요금,이용안내로 구성된 표입니다.</p>
      </caption>
      <colgroup>
        <col style="width: 120px" />
        <col style="width: 80px" />
        <col style="width: auto" />
      </colgroup>
      <tbody>
        <tr>
          <th scope="row">스트레쳐 서비스</th>
          <th
            class="bg_gray"
            scope="row"
          >
            요금
          </th>
          <td>
            <ul class="list_type8">
              <li>항공권 요금 적용</li>
              <li>이코노미 클래스 편도 정상요금의 6배액 징수</li>
              <li>자세한 요금은 출발지 영업지점 또는 아시아나항공 예약센터에 문의 바랍니다.</li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            rowspan="2"
            scope="row"
          >
            산소 공급 서비스
          </th>
          <th
            class="bg_gray"
            scope="row"
          >
            요금
          </th>
          <td>
            <ul class="list_type8">
              <li>국제선 - USD 120 혹은 그 상당액</li>
              <li>한국 내 국내선 - 6만원&nbsp;혹은 그 상당액</li>
            </ul>
          </td>
        </tr>
        <tr>
          <th
            class="bor_left bg_gray"
            scope="row"
          >
            이용안내
          </th>
          <td>
            <ul class="list_type8">
              <li>1통당 징수</li>
              <li>신청 후 환불 불가</li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </AppOriginalGuide>
</template>
