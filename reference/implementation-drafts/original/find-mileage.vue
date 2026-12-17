<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="내 마일리지 찾기" :tabs='[]'>

<div class="visual_banner small_type findMileage"> 
<div class="banner_cont"> 
<p class="title">회원번호를 통합하고 연락처 정보를<br> 관리할 수 있습니다.</p> </div> </div>
<div class="mar_to50"> 
<ul class="table_form"> 
<li class="flex_area align_center justify_between border_bottom pad_top40 pad_bottom40"> 
<div class="flex_area align_center"> 
<div class="pad_right20 alC"> <img alt="" :src="image(&quot;5f64fccd-5ed2-4609-a843-71743652acb6.png&quot;)"> </div> 
<div> 
<p class="fsz_23 fo_bol"> 회원번호 통합 신청 </p> 
<p class="mar_to10 mar_b15"> 여러 개의 회원번호를 통합하고 내 숨은 마일리지를 찾아 보세요. </p> 
<div> <a href="#" class="link_popup" @click.prevent="popup = &quot;membershipNumber&quot;">신청 절차 확인하기</a> </div> </div> </div> 
<div> <button class="btn_L red" @click.prevent="go(&quot;/I/KR/KO/AgreeMergeMember.do&quot;)"> 신청하기 </button> </div> </li> 
<li class="flex_area align_center justify_between border_bottom pad_top40 pad_bottom40"> 
<div class="flex_area align_center"> 
<div class="pad_right20 alC"> <img alt="" :src="image(&quot;1cc8ffab-bfe6-416a-b251-e630fc280af1.png&quot;)"> </div> 
<div> 
<p class="fsz_23 fo_bol"> 연락처 업데이트 </p> 
<p class="mar_to10 mar_b15"> 홈페이지 회원이 아니어도 최신 연락처를 업데이트 할 수 있어요. </p> 
<div> <a href="#" class="link_popup" @click.prevent="popup = &quot;contactLookup&quot;">연락처 조회 및 변경절차 자세히 보기</a> </div> </div> </div> 
<div> <button class="btn_L red" @click.prevent="go(&quot;/I/KR/KO/CheckHomepageMember.do&quot;)"> 업데이트 하기 </button> </div> </li> 
</ul> </div>
</AppOriginalGuide>
</template>
