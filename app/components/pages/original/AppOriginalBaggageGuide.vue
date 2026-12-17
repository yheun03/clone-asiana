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
    <h3>이용안내</h3>
    <div class="visual_banner baggage">
      <div class="banner_cont">
        <p class="title">수하물이란?</p>
        수하물은 고객이 여행 시 휴대 또는 탁송을 의뢰한 소지품 및 물품을 의미하는 단어입니다.<br />
        짐을 준비하시는 고객님의 여행이 한결 편안할 수 있도록 꼭 알아두셔야 하는 수하물 관련 정보를
        안내해 드리고 있습니다.
      </div>
    </div>
    <h4>수하물 종류</h4>
    <ul class="list_type2">
      <li>위탁수하물(Checked Baggage) : 고객이 항공사에 탁송 의뢰하여 수하물표를 발행한 수하물</li>
      <li>휴대수하물(Carry on Baggage) : 위탁수하물이 아닌, 기내에 휴대하여 운송하는 수하물</li>
    </ul>
    <h4>여행 가방 준비하는 방법</h4>
    <ul class="list_type2">
      <li>
        영문으로 작성한 이름과 연락처가 기재된 이름표를 가방 외부의 잘 보이는 부분에 부착해
        주십시오.
      </li>
      <li>
        항공사에서 지정한 크기와 무게를 지켜서 준비하여 주시고, 내용품이 손상되지 않도록 적절히
        포장을 하십시오.
      </li>
    </ul>
    <div class="btn_wrap_leriType2">
      <button
        data-cms-url="CM201802220000728308"
        data-cms-target="_blank"
        title="새 창 열림"
        class="btn_XS white"
        type="button"
        @click.prevent="go('CM201802220000728308')"
      >
        운송제한물품 안내
      </button>
    </div>
  </AppOriginalGuide>
</template>
