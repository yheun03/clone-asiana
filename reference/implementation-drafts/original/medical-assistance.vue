<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="의료도움이 필요한 고객" :tabs='["의료 도움 안내","서비스 및 의료 장비"]'>
<!--  CM201802220000728326 --><!--  [CMS] contents wrap -->
<h4 class="hidden">의료 도움 안내</h4>
<div class="visual_banner help_guidemedic small_type">
<div class="banner_cont">아시아나항공은 의료 도움이 필요한 고객들에게<br> 안전한 여행을 위한 최상의 서비스를 제공해 드립니다.</div></div>
<h4>의사 소견서 사전 제출이 필요한 고객</h4>
<p class="txt_sub">기내 환경은 약 2000m 높이의 한라산 정상과 비슷하여, 대기압과 산소 분압이 지상에 비해 약간 떨어지는 차이가 있습니다.<br>
 건강한 승객의 경우 기내환경으로 인한 건강문제의 발생 가능성은 적으나, 질환이 있거나 일반적으로 건강 상태가 좋지 않은 경우에는 환경변화에 따라 의학적인 문제가<br> 발생할 수도 있습니다. 따라서, 평소 지병이 있거나 현재 건강에 염려가 되는 점이 있으신 경우에는 비행 전 주치의와 상담하시고 필요한 약품 등을 소지하시는 것이 좋습니다.</p>
<div class="gray_box mar_to20">
<div class="inner">
<ul class="list_type2">
<li>중대한 질병이나 전염성 질환이 있는 경우</li>
<li>비행 중 산소공급, 주사 투여 등의 의학적 처치가 필요한 경우</li>
<li>정상 좌석을 사용할 수 없는 경우</li>
<li>최근 외상 및 수술 경험이 있는 경우</li>
</ul></div></div>
<h4>의사소견서 제출 안내</h4>
<p class="txt_sub customBackground" style="--custom-color: #e8e8e8; width: fit-content;">항공 여행을 위해 <b>의사소견서</b>와 <b>개인정보 수집 이용 동의서</b> 제출이 필요합니다.</p><br>

<p class="txt_sub">, 미주 외 노선:<br>
 항공 예약 시 <b>'특수고객 운송신청서'</b>를 작성하시고 <b>'항공 여행을 위한 의사소견서'</b>를 주치의로부터 받으신 후 영업일 기준 출발&nbsp;2일 전(기내용 침대   사용이 필요한 경우&nbsp;1주일 전)까지 아시아나항공으로 제출하여 주시기 바랍니다. <br>
<br>
 , 미주 노선:<br>
 항공 예약 시 <b>'ASIANA AIRLINES U.S. MEDICAL CERTIFICATE(필수)' 및 'ADDITIONAL INFORMATION(선택사항)'</b>을 주치의로부터 출발일 10일 이내에 받으신 후,   영업일(주말 및 공휴일 제외) 기준 출발 2일 전까지(기내용 침대 사용이 필요한 경우 1주일 전)까지 아시아나항공으로 제출하여주시기 바랍니다.</p>
<div class="btn_wrap_ceType1"><button type="button" title="새 창 열림" class="btn_L red" @click.prevent="go(&quot;/C/KR/KO/customer/form-download/list?site_preference=normal&amp;cateCd=05&quot;)">양식 다운로드</button></div>
<h4>기타 의료 도움이 필요한 고객</h4>
<p class="txt_sub mar_b20">신생아, 질환을 가진 고령의 고객, 특정 물질에 대해 과민반응을 보이는 고객, 장애를 가지신 고객, 당뇨질환 고객, 비행공포증 고객, 환자 고객 등 항공여행 시 지속적인 관심과 의료 도움이 필요한 고객</p>
<div class="line_row_wrap bor_gray"><dl class="line_row"> <dt><span class="tit">신생아</span></dt> <dd> 
<p class="fsz_16">신생아는 체온조절이 불안정하고, 폐기능의 미성숙 등 신체발달이 아직 미흡하기 때문에 건강하게 태어난 신생아라 하더라도 생후 1주 이내에는 가급적 항공여행에 동반하지 않는 것이 좋습니다. 생후 1주 이내에 비행을 해야 할 경우 아기의 안전과 항공기 안전 운항을 위해 비행 전 아시아나항공의 사전 승인이 필요합니다. 생후 1주일 이상 영아의 비행기 탑승 시 기내용 아기바구니를 사용 하실 수 있습니다.</p> </dd> </dl><dl class="line_row"> <dt><span class="tit">보살핌이 필요한<br> 고령의 고객</span></dt> <dd> 
<p class="fsz_16">특별한 주의를 요하는 질환을 가지고 계신 고령의 승객의 경우에는 여행 전 주치의로부터 건강상태 및 항공여행 가능여부에 대해 확인 받으실 것을 권고합니다. 휠체어나 기내 및 공항에서 특별한 보살핌이 필요한 경우에는 사전 예약단계에서 아시아나항공에 알려주십시오. 필요 시 '항공 여행을 위한 의사소견서'가 요구될 수 있습니다.</p> </dd> </dl><dl class="line_row"> <dt><span class="tit">과민반응(Allergy)<br> 고객</span> </dt> <dd> 
<p class="fsz_16">체내 의료장비 삽입 고객,&nbsp;당뇨질환 및&nbsp;음식,&nbsp;동물을 포함한 특정물질에 대한 과민반응(Allergy)을 가진 고객이 의료 목적으로&nbsp;주사기를 기내로 반입하는 경우,&nbsp;항공 보안(보안 검색 통과 등)을 위해 의사소견서 2부가 필요합니다.&nbsp;응급 상황에 대비한 약물 및 의료용품은 직접 준비해주시기 바라며,&nbsp;안전을 위하여 본인이 소지 후 하기하시기 바랍니다.&nbsp;</p> 
<p class="fsz_16 mar_to15">좌석 주변에 반려동물이 있을수 있으니, 동물 알레르기가 있으신 승객께서는&nbsp;직원에게 알려주시기 바랍니다.</p> 
<p class="fsz_16">반려동물과 떨어져 앉을수 있도록 배려해 드리겠습니다. 다만, 좌석 상황에 따라 조치가 어려울 수 있습니다.</p> </dd> </dl><dl class="line_row"> <dt><span class="tit">장애를 가지신<br> 고객</span></dt> <dd> 
<p class="fsz_16">장애를 가진 손님의 편안한 여행을 위해 휠체어 및 Stretcher(항공후송용 침대), 공항 내 전동차, 패밀리 서비스 등 각종 지원 서비스 를 제공하고 있습니다. 필요 시 사전에 예약하시면 편안하게 이용하실 수 있습니다. 다만, Stretcher(항공후송용 침대) 사용을 원하시 는 경우에는 출발 1주일 이전에 '특수고객 운송 신청서'와 '항공 여행을 위한 의사소견서'와 함께 예약을 하셔야 이용 가능합니다.</p> </dd> </dl><dl class="line_row"> <dt><span class="tit">당뇨질환 고객</span></dt> <dd> 
<p class="fsz_16">혈당 강하제나 인슐린 주사 등으로 혈당이 잘 조절되고, 합병증이 없는 경우에는 항공여행에 제한을 두지 않습니다. 다만, 혈당조절을 위해 인슐린 주사기의 휴대 및 기내 반입이 필요한 경우에는 항공 보안(보안 검색 통과 등)을 위해 의사소견서 2부가 필요합니다. 사용한 주사기는 안전을 위하여 본인이 소지 후 하기하시기 바랍니다.</p> </dd> </dl><dl class="line_row"> <dt><span class="tit">체내 의료장비<br> 삽입고객</span></dt> <dd> 
<p class="fsz_16">인공심박동기, 인슐린펌프, 척추자극기 등의 의료장비를 치료적 목적으로 체내에 삽입한 승객의 경우, 현재 상태가 안정적이고 관련 증상 및 합병증이 없으며 기내에서 스스로 관리가 가능하다면 항공여행에 제한을 두지 않습니다. 다만, 항공 보안(보안 검색 통과 등)을 위해 의사소견서 2부가 필요합니다.</p> </dd> </dl></div>
<div class="gray_box">
<div class="cont">
<h5 class="fl">서비스 안내</h5>
<div class="list_wrap">
<table class="table_list">
<caption> <strong>서비스 안내</strong> <!--  JS영역 --> <p>지역,연락처,업무시간 (현지 시간 기준)로 구성된 표입니다.</p></caption>
<colgroup> 
<col style="width: 165px;"> 
<col style="width: 330px;"> 
<col style="width: 330px;"> 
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
<td> +82-2-2669-8000<br> (한국 내 : 1588-8000, 02-2669-8000) </td>
<td>국제선 상담 : 주중 07:00 ~ 22:00 <br>
 주말/공휴일 08:00 ~ 19:00 <br>국내선 상담 : 07:00 ~ 19:00</td>
</tr>
<tr>
<td>일본</td>
<td> +81-3-5812-6600<br> (일본 내 : 0570-082-555) </td>
<td>09:00 ~ 18:00</td>
</tr>
<tr>
<td>중국</td>
<td> +86-10-8451-0101<br>
 (중국 내 : 400-650-8000)<br> (국가번호 86 필수 입력) </td>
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
<div class="left"><span class="text_type1">기타 지역은 출발지 아시아나항공 시내지점으로 문의해 주십시오.</span></div>
<div class="right"><button type="button" data-cms-target="_blank" data-cms-url="CM201802220000728519" class="btn_XS white" title="새 창 열림" @click.prevent="go(&quot;/C/KR/KO/contents/medical-assistance-guide&quot;)" href="/guide/medical-assistance">지점연락처</button></div></div></div></div></div><!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
