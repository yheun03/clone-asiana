<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="특별 프로그램" :tabs='["뉴스레터","한사랑회원"]'>
<!--  CM201802220000728402 --><!--  [CMS] contents wrap -->
<h4 class="hidden">뉴스레터</h4>
<ul class="list_type2"> 
<li>e-Newsletter란 아시아나클럽 회원님께 매 달 마일리지 현황 및 다양한 혜택을 전해드리는 이메일 서비스입니다.</li> 
</ul>
<div class="title_wrap_type3"> 
<h4 class="fl">혜택 안내</h4> </div>
<div class="icon_wrap type02 col3"> <dl> <dt> 
<div class="circle"> <span class="icoset_s asianaclub ico_noti_01"></span> </div> 
<p class="tit">적립 마일리지 안내</p> </dt> <dd class="desc">회원님의 매 달 변동되는 마일리지 현황을<br> 뉴스레터로 보내드립니다.</dd> </dl> <dl> <dt> 
<div class="circle"> <span class="icoset_s asianaclub ico_noti_02"></span> </div> 
<p class="tit">이벤트 및 특가안내</p> </dt> <dd class="desc">이메일 특가 및 온라인 이벤트 소식도<br> 가장 빠르게 받아보실 수 있습니다.</dd> </dl> <dl> <dt> 
<div class="circle"> <span class="icoset_s asianaclub ico_noti_03"></span> </div> 
<p class="tit">제휴사 할인쿠폰 제공</p> </dt> <dd class="desc">아시아나클럽 제휴사에서 할인혜택을<br> 받아보실 수 있는 할인쿠폰을 제공합니다.</dd> </dl> </div>
<div class="icon_wrap type02 col3 mar_to50"> <dl> <dt> 
<div class="circle"> <span class="icoset_s asianaclub ico_noti_05"></span> </div> 
<p class="tit">아시아나 취항지 배경화면 제공</p> </dt> <dd class="desc">매 달 바뀌는 아시아나 취항지 배경화면을<br> 원하는 기기에 다운로드 할 수 있습니다.</dd> </dl> </div>
<div class="title_wrap_type3"> 
<h4 class="fl">e-Newsletter 신청방법</h4> </div>
<div class="icon_wrap type01 col4"> 
<ol> 
<li> <span class="label">01</span> <span class="icoset_m asianaclub ico_noti_01"></span> 
<p class="txt">아시아나항공 홈페이지<br> 로그인</p> </li> 
<li> <span class="label">02</span> <span class="icoset_m asianaclub ico_noti_02"></span> 
<p class="txt">마이 아시아나 메뉴에서<br> 개인정보 변경</p> <button type="button" class="btn_XS white mar_to15 common_hideen1623" data-cms-url="CM201803210000730440" data-cms-target="_blank" rel="noopener noreferrer" title="새 창 열림" @click.prevent="go(&quot;/C/KR/KO/contents/newsletter&quot;)" href="/guide/special-programs">회원정보 수정하기</button> </li> 
<li> <span class="label">03</span> <span class="icoset_m asianaclub ico_noti_04"></span> 
<p class="txt">이메일수신'동의함'체크</p> </li> 
<li> <span class="label">04</span> <span class="icoset_m asianaclub ico_noti_05"></span> 
<p class="txt">뉴스레터 신청완료</p> </li> 
</ol> </div>
<div class="gray_box5 mar_to30"> 
<p class="txt_sub fl mar_to10">회원님께 발송될 뉴스레터를 미리 체험해볼 수 있습니다.</p> <button type="button" title="새 창 열림" class="btn_M white fr" rel="noopener noreferrer" @click.prevent="go(&quot;https://flyasiana.com/C/KR/KO/newsletter/detail-popup?key=CM201810150001071542&amp;site_preference=normal&quot;)">미리보기</button> </div>
<!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
