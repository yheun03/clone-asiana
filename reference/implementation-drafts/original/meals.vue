<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
</script>

<template>
<AppOriginalGuide :page="page" title="기내식/음료" :tabs='["비즈니스","이코노미","특별 기내식"]'>
<!--  CM201802220000728360 --><!--  [CMS] contents wrap -->
<h4 class="hidden">비즈니스</h4><!--  <ul class="list_type2"> 	<li>한식 메뉴 뿐만 아니라 고품격 서양식 메뉴로 격조 높은 기내식 메뉴를 준비하였으며, 엄선된 최상급 와인과 스페셜티 커피, 에스프레소 등 다양한 음료를 즐기실 수 있습니다.</li> </ul> -->
<h4 class="mar_to0"> 
<div class="secession_banner" style="padding: 0px 0px 40px;"> <button type="button" title="새창열림"> <img alt="비즈니스 클래스 탑승 승객 대상 기내식 사전주문 서비스 시행 안내" :src="image(&quot;4d5e6e2c-06fe-4ca9-b490-c992b6d31224.jpeg&quot;)"> </button> </div> 기내식 서비스</h4><!--  <div class="inflight_wrap"> 	<div class="inflight_box"> 		<div class="img_box"> <img src="/C/pc/image/sub/img_inflight09.png" alt=""> </div> 		<div class="txt_desc_box"> 			<dl> 				<dt>전통 한식 식사 서비스</dt> 				<dd> 궁중 전통 조리법을 재현한 쇠갈비 쌈밥과 함께 전문가들이 엄선하여<br> 				 준비한 한식 메뉴를 코스 요리로 즐기실 수 있습니다. 				</dd> 			</dl> 		</div> 	</div> </div> -->
<div class="inflight_wrap"> 
<div class="inflight_box"> 
<div class="img_box"> <img alt="" :src="image(&quot;img_inflight10.png&quot;)"> </div> 
<div class="txt_desc_box"> <dl> <dt>최상급 재료와 고급스러운 식사 서비스</dt> <dd>한식과 고품격 서양식 메뉴로 격조 높은 서비스를 받으실 수 있습니다. <br>계절별 신선한 소재를 사용한 특선 메뉴를 기내에서 즐기시기 바랍니다. </dd> </dl> </div> </div> </div>
<h4>음료 서비스</h4>
<div class="inflight_wrap"> 
<div class="inflight_box"> 
<div class="img_box"> <img alt="" :src="image(&quot;img_inflight11.png&quot;)"> </div> 
<div class="txt_desc_box"> <dl> <dt>와인</dt> <dt class="sub_title">세계 Top 소믈리에가 선정한 와인</dt> <dd> 세계 Top 소믈리에(Sommelier)들이 직접 선정한 기내식에 어울리는 와인들을 서비스하고 있습니다. 최고급 샴페인을 포함한 다양한 레드, 화이트 와인, 각종 디저트<br>
 와인까지 기내식 코스별 다양한 와인을 선택하여 드실 수 있습니다.<br>
 와인 외에도 위스키, 진, 보드카, 꼬냑 등의 다양한 주류와 칵테일이 준비되어<br> 있습니다. </dd> </dl> </div> </div> </div><!--  <div class="inflight_wrap"> 	<div class="inflight_box"> 		<div class="img_box"> <img src="/C/pc/image/sub/img_inflight04.png" alt=""> </div> 		<div class="txt_desc_box"> 			<dl> 				<dt>고품격 차</dt> 				<dt class="sub_title">다양한 종류의 Tea 서비스</dt> 				<dd> 고급스러운 Wooden Tea Box에 각종 Tea를 구성하여 품격 높은 Tea 서비스를<br> 					제공해 드리고 있습니다. 녹차와 홍차 및 허브차를 즐기시면서 편안하고<br> 					여유로운 항공 여행을 즐기시기 바랍니다. </dd> 			</dl> 		</div> 	</div> </div> -->
<p class="mar_to20">* 운항노선 및 기종에 따라 홈페이지의 서비스 내용과 실제 기내에서 제공되는 서비스에 차이가 있을 수 있습니다. </p><!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
