<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
</script>

<template>
<AppOriginalGuide :page="page" title="기내 엔터테인먼트" :tabs='["콘텐츠 안내","이용방법 안내"]'>
<!--  CM201803070000729262 --><!--  [CMS] contents wrap -->
<h4 class="hidden">콘텐츠안내</h4>
<h4 class="mar_to0">기종 및 노선별 상영 프로그램</h4>
<div class="program_wrap"> 
<div class="program_list personal_monitor"> 
<div class="txt_box"> 
<p class="txt">Video on Demand <br> (비디오 프로그램)</p><button type="button" class="btn_down">상영 목록</button></div></div> 
<div class="program_list common_monitor"> 
<div class="txt_box"> 
<p class="txt">Audio on Demand <br> (오디오 프로그램)</p><button type="button" class="btn_down">상영 목록</button></div></div></div><br>

<p>기내 콘텐츠는 업데이트 일정에 따라 다를 수 있습니다.</p><!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
