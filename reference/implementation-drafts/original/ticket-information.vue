<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="예약 안내" :tabs='["항공권 변경 및 환불","온라인 예약","전화 예약"]'>
<!--  CM201802220000728262 --><!--  [CMS] contents wrap -->
<h4 class="hidden">항공권 안내</h4>
<h4 class="mar_to0 mar_b20">전자 항공권 (e-Ticket)</h4>
<div class="visual_banner middle_type bg_visual_eticket"> 
<div class="banner_cont"> 
<p>항공권 결제 시 전자항공권 여정안내서를 개인 이메일, 팩스 등으로 발급하여 드립니다.<br> 전자항공권 여정안내서는 출입국 신고 및 세관 통과 시 지참하셔야 하므로 전 여정에 소지하여 주시기 바랍니다. 발급 받으신 전자항공권 여정안내서를 미리 인쇄하신 후, 탑승 수속 시 제출하시면 빠르고 간편하게 탑승권(보딩패스)를 받으실 수 있습니다.</p><button type="button" class="btn_M white" @click.prevent="popup = &quot;elecTicketpopup&quot;">전자항공권여정안내서 이용안내</button></div></div>
<div class="title_wrap_type3"> 
<h4 class="fl">항공권 변경 및 환불</h4></div>
<p>고객의 요청에 따라 항공권에 기재되어 있는 여정, 운송 항공사, 운임의 등급, 유효기간 등의 변경을 하실 수 있습니다.</p>
<p>판매운임과 구입처에 따라 정확한 차액 및 취소 규정이 다를 수 있으므로, 해당 구입처나 항공사로 문의하여 주시기 바랍니다.</p>
<div class="tab_area pc_type03 mar_to20 txt_line"> 
<div class="tab_indicator"> 
<ul> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">항공권 변경</a></li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">항공권 환불/취소</a></li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">환불금 수령 규정 안내</a></li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 3" :aria-selected="tabs[&quot;tab-0&quot;] === 3">예약부도 위약금</a></li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 4" :aria-selected="tabs[&quot;tab-0&quot;] === 4">항공권 발권수수료</a></li> 
</ul></div> 
<div class="tab_container"><!--  항공권 변경 탭 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<h4 class="hidden">항공권 변경</h4> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">국제선 항공권 변경</span></dt> <dd> 
<ul class="list_type2"> 
<li>항공권의 변경은 구매 항공권의 운임 규정 및 구입처에 따라 적용 규정이 다를 수 있으므로 해당 구입처로 문의하여 주시기 바랍니다.</li> 
<li>해외발 항공권의 경우 판매 지역과의 운임계산 내역 확인이 필요하므로 2~3일의 소요기간(시차 감안)이 필요합니다.</li> 
<li>항공권의 변경이 가능한 경우에는 운임 규정에 따라 운임 차액 및 세금차액, 수수료가 발생될 수 있습니다. 정확한 안내를 위하여 해당 구입처로 문의하여 주시기 바랍니다.</li> 
</ul> </dd> </dl><dl class="line_row"> <dt> <span class="tit">국내선 항공권 변경</span></dt> <dd> 
<ul class="list_type2"> 
<li>국내선 항공운임은 탑승일자, 시간, 구간에 따라 상이하므로 새로운 여정과 이전 여정의 운임차액을 지불하실 수 있습니다. 또한 환불처리 후 새로운 항공권을 발행가능 합니다.</li> 
<li>국내선 항공권의 유효기간은 최초 구매일로부터 1년이며, 추가 연장은 불가하므로 기간 내에 사용하셔야 합니다.</li> 
<li>항공권의 종류에 따라 유효기간이 1년 미만인 경우 등 변경에 관련된 제한사항이 있을 수 있으므로 자세한 내용은 구입처 또는 영업소로 문의하여 주시기 바랍니다.</li> 
</ul> </dd> </dl><dl class="line_row"> <dt> <span class="tit">결제수단 변경</span></dt> <dd> 
<ul class="list_type2"> 
<li>카드→현금, 현금→카드, 카드 종류 변경 (개인→법인 카드, A→B카드), 할부 개월 수 변경 등 기 구입한 항공권의 지불 수단 변경은 불가합니다.</li> 
<li>반드시 탑승 전에 기 구매한 항공권을 전체 환불 후 신규 구매하셔야 하며, 환불 시 운임 규정에 따라 환불 수수료가 부과됩니다. 항공권 신규 구매 시, 최초 결제 금액과 달라질 수 있습니다.</li> 
<li>탑승 완료 후 지불 수단 변경 또는 지불 카드 변경이 불가 합니다.</li> 
</ul> </dd> </dl></div> 
<div class="title_wrap_type3"> 
<h4 class="fl">좌석승급</h4></div> 
<p class="mar_b20">구입하신 항공권의 좌석등급에서 상위의 좌석등급으로 변경이 가능합니다.<br> 상위의 좌석등급으로 변경하실 때에는 마일리지 공제, 상위 좌석등급과 운임 차액 재계산을 통하여 좌석승급을 해드립니다.</p> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">마일리지 공제로 <br> 좌석승급 하기</span> <button type="button" class="btn_XS white mar_to10" data-cms-url="CM201802220000728466" @click.prevent="go(&quot;/C/KR/KO/contents/ticket-information&quot;)" href="/guide/ticket-information">나의 마일리지 확인</button> </dt> <dd> 
<ul class="list_type2"> 
<li>고객께서 보유하신 아시아나클럽 적립 마일리지를 공제하여 상위등급의 좌석으로 승급하여 드립니다.</li> 
<li>단, 한번에 두 단계 차상급으로의 좌석승급은 가능하지 않습니다. 또한 아래의 경우에는 차상급 좌석 승급이 불가하오니 이용에 유의하시기 바랍니다. <dl> <dt>[좌석승급 불가 항공권]</dt> <dd> 
<ul class="list_type2"> 
<li>항공권 fare basis란에 50% 초과하여 할인율이 표기된 항공권</li> 
<li>차상급 좌석승급 불가 조건으로 판매된 특별 할인 항공권</li> 
<li>마일리지 항공권</li> 
<li>무료 항공권 또는 IT 운임 항공권</li> 
<li>단체요금 항공권(예약 클래스 G)</li> 
<li>스타얼라이언스 및 그 외의 항공사에서 판매된 항공권 (탑승 구간이 U,Q,K,S,V,L,W,T,G 클래스)</li> 
</ul></dd></dl></li> 
</ul> </dd> </dl><dl class="line_row"> <dt> <span class="tit">운임 차액 지불로 <br> 좌석승급 하기</span> </dt> <dd> 
<ul class="list_type2"> 
<li>항공권상의 기재된 좌석등급에 해당하는 운임과 상위 좌석등급에 해당하는 운임과의 차액을 재계산한 후 그 차액과 재발행 수수료를 지불하시고 좌석승급을 할 수 있습니다. 단 변경 제한 조건이 있는 항공권의 경우는 제외됩니다.</li> 
</ul> </dd> </dl></div></div><!--  //항공권 변경 탭 --><!--  항공권 환불/취소 탭 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<h4 class="hidden">항공권 환불/취소</h4> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">항공권 환불/취소 안내</span> </dt> <dd> 
<ul class="list_type2"> 
<li>항공권 환불/취소는 구입처에 따라 규정이 다를 수 있으므로 구입하신 구입처로 문의하시기 바랍니다.</li> 
<li>국내선 환불 신청 기한은 항공권 유효기간 만료일 이내입니다.</li> 
<li>국제선 환불 신청 기한은 항공권 유효기간 만료일로부터 30일 이내입니다.</li> 
<li>환불 신청 시, 항공권 명의인이 신청해야 하며 대리인이 신청할 경우에는 추가 서류가 발생 할 수 있으니 구입하신 발행처로 문의하시기 바랍니다.</li> 
<li>한국발 국제선 전체미사용 항공권의 경우 환불 접수시점에 따라 환불 위약금이 차등 부과됩니다.</li> 
<li>한국 외 출발 국제선 환불 위약금은 구매 항공권의 운임 규정을 확인해주시기 바랍니다.</li> 
</ul> <button type="button" class="btn_S mar_to15 white only_jp" @click.prevent="popup = &quot;refundpopup_jp&quot;">일본 출발 국제선 환불 및 재발행 수수료 안내</button> <button type="button" class="btn_S mar_to15 white" @click.prevent="popup = &quot;refundpopup&quot;">한국 출발 국제선 환불 위약금 안내</button> <button type="button" class="btn_S mar_to15 white" @click.prevent="popup = &quot;refundmoneypopup&quot;">국내선 환불 수수료 안내</button> <button type="button" class="btn_S mar_to15 white" @click.prevent="popup = &quot;refundarrivalpopup&quot;">미주 출/도착편 비정상 운항시, 환불 절차 안내</button> </dd> </dl></div></div><!--  //항공권 환불/취소 탭 --><!--  환불금 수령 규정 안내 탭 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2"> 
<h4 class="hidden">환불금 수령 규정 안내</h4> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">환불금 수령 규정 안내</span> </dt> <dd> 
<ul class="list_type2"> 
<li>현금 구매 항공권은 항공권 명의인의 계좌로 입금 받으실 수 있습니다.</li> 
<li>신용카드 구매 항공권은 현금으로 수령 할 수 없으며, 해당 카드사로 환불 정보가 이관되어 카드사 규정에 의해 지급됩니다.</li> 
<li>신용카드로 구매한 항공권의 환불금은 고객의 결제일/카드사의 처리주기 등에 따라 수령시기가 각각 다르므로 정확한 환불금의 처리 절차는 환불금 승인 이후 영업일 기준 2~5일 경과 후, 해당 카드사로 문의하시기 바랍니다.</li> 
</ul> </dd> </dl></div></div><!--  //환불금 수령 규정 안내 탭 --><!--  예약부도 위약금 탭 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }" v-show="tabs[&quot;tab-0&quot;] === 3"> 
<h4 class="hidden">예약부도 위약금</h4> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">예약부도 위약금<br> (No-show penalty)</span> </dt> <dd> 
<p class="mar_b20">항공기 출발 시각 이전까지 항공편 예약취소 없이 탑승 하지 않거나, 탑승수속 후 탑승을 하지 않는 경우에는 예약 부도 위약금 (No-show penalty)이 부과되며, 변경 또는 환불 시 해당 항공권의 규정에 따라 별도로 재발행 수수료 및 환불 위약금이 적용됩니다.</p> 
<div class="title_wrap_type3"> 
<h5>국제선</h5></div> 
<p class="mar_b10">- 항공기 출발시간 이전까지 확약된 항공편의 취소를 통보하지 않은 고객 (No-show penalty)</p> 
<table class="table_list "> 
<caption> <strong>예약부도 위약금 표</strong> <p>구분,항공권 발권일 기준,한국지역 적용 기준,해외지역 적용 기준,C (비즈니스석),Y (이코노미석)로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 25%;"> 
<col style="width: 25%;"> 
<col style="width: 25%;"> 
<col style="width: 25%;"> 
</colgroup> 
<tbody> 
<tr> 
<th>구분</th> 
<th>항공권 발권일 기준</th> 
<th>한국지역 적용 기준</th> 
<th>해외지역 적용 기준</th> 
</tr> 
<tr> 
<th rowspan="2">C (비즈니스석)</th> 
<td>2023년 12월 26일 이후 2024년 10월 31일 이전 발권</td> 
<td>KRW 300,000</td> 
<td>USD 300.00</td> 
</tr> 
<tr> 
<td>2024년 11월 1일 이후 발권</td> 
<td>KRW 400,000</td> 
<td>USD 400.00</td> 
</tr> 
<tr> 
<th rowspan="2">Y (이코노미석)</th> 
<td>2023년 12월 26일 이후 2024년 10월 31일 이전 발권</td> 
<td>KRW 120,000</td> 
<td>USD 120.00</td> 
</tr> 
<tr> 
<td>2024년 11월 1일 이후 발권</td> 
<td>KRW 160,000</td> 
<td>USD 160.00</td> 
</tr> 
</tbody> 
</table> 
<p><b>※ 2023년 12월 25일 이전 발권기준 : 한국지역 적용 기준 (KRW 120,000), 해외지역 적용 기준 (USD 120.00)</b></p> 
<p class="mar_b10 mar_to40">- 출국장 입장 후 자발적 미탑승 고객 (Gate No-show penalty)</p> 
<table class="table_list"> 
<caption> <strong>예약부도 위약금 표</strong> <p>항공권 발권일 기준,국제선,2023년 12월 26일 이전 발권,2023년 12월 26일 이후 발권로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 33.3333%;"> 
<col style="width: 33.3333%;"> 
<col style="width: 33.3333%;"> 
</colgroup> 
<tbody> 
<tr> 
<th rowspan="2">항공권 발권일 기준</th> 
<th colspan="2">국제선</th> 
</tr> 
<tr> 
<td class="bg_gray">한국지역에서 징수 시</td> 
<td class="bg_gray">해외 지역에서 징수 시</td> 
</tr> 
<tr> 
<th>2023년 12월 26일 이전 발권</th> 
<td>KRW 300,000</td> 
<td>USD 300.00</td> 
</tr> 
<tr> 
<th>2023년 12월 26일 이후 발권</th> 
<td>KRW 500,000</td> 
<td>USD 500.00</td> 
</tr> 
</tbody> 
</table> 
<div class="title_wrap_type3"> 
<h5>국내선</h5></div> 
<p class="mar_b10">- 항공기 출발시간 이전까지 확약된 항공편의 취소를 통보하지 않은 고객 (No-show penalty)</p> 
<table class="table_list"> 
<caption> <strong>예약부도 위약금 표</strong> <p>발권일,예약부도 위약금로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 33.3333%;"> 
<col style="width: 33.3333%;"> 
<col style="width: 33.3333%;"> 
</colgroup> 
<tbody> 
<tr> 
<th>발권일</th> 
<td>2024. 03. 31. 이전 발권 항공권</td> 
<td>2024. 04. 01. 이후 발권 항공권</td> 
</tr> 
<tr> 
<th>예약부도 위약금</th> 
<td>10,000원<br> (편도 금액)</td> 
<td>15,000원<br> (편도 금액)</td> 
</tr> 
</tbody> 
</table> </dd> </dl></div></div><!--  //예약부도 위약금 탭 --><!--  항공권 발권수수료 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }" v-show="tabs[&quot;tab-0&quot;] === 4"> 
<h4 class="hidden">국제선 항공권<br> 발권 수수료 적용 안내</h4> 
<div class="line_row_wrap"><dl class="line_row"> <dt> <span class="tit">국제선 항공권<br> 발권 수수료 적용 안내</span> </dt> <dd> 
<p class="mar_b20">2020년 11월 10일부터 아시아나항공 예약 센터 및 시내/공항 지점에서 국제선 항공권 및 마일리지를 이용한 국제선 마일리지 항공권을 발권 또는 변경 재발행하시는 경우 아래와 같이 항공권 발권수수료가 적용됩니다.</p> 
<table class="table_list"> 
<caption> <strong>국제선 항공권<br> 발권 수수료 적용 안내 표</strong> <p>발권처,발권 지역별 통화 기준로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 50%;"> 
<col> 
</colgroup> 
<tbody> 
<tr> 
<th>발권처</th> 
<th>발권 지역별 통화 기준</th> 
</tr> 
<tr> 
<td>예약 센터, 시내/공항 지점</td> 
<td><b style="color: red;">3만원</b><br>
 , 항공권 1매당 승객 1인 기준<br>
 , 발권 지역별 통화 기준으로 적용<br> (USD 30/JPY 3,300/CNY 200/GBP 30 등)</td> 
</tr> 
</tbody> 
</table> </dd> </dl><dl class="line_row"> <dt> <span class="tit">국내선 항공권 <br> 발권 수수료 적용 안내</span> </dt> <dd> 
<p class="mar_b20">2021년 1월 4일부터 아시아나항공 예약 센터 및 시내/공항 지점에서 국내선 항공권 및 마일리지를 이용한 국내선 마일리지 항공권을 발권 또는 변경 재발행 하시는 경우 아래와 같이 항공권 발권 수수료가 적용됩니다.</p> 
<table class="table_list"> 
<caption> <strong>국내선 항공권 발권 수수료 적용 안내 표</strong> <p>발권처,발권 수수료로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 50%;"> 
<col> 
</colgroup> 
<tbody> 
<tr> 
<th>발권처</th> 
<th>발권 수수료</th> 
</tr> 
<tr> 
<td>예약 센터, 시내/공항 지점</td> 
<td><b style="color: red;">편도 1인당 5,000원</b><br> (VAT 포함)</td> 
</tr> 
</tbody> 
</table> </dd> </dl></div></div><!-- // 항공권 발권수수료 --></div></div><!--  레이어팝업 전자항공권 여정안내서 이용안내 -->
<!-- // 레이어팝업 전자항공권 여정안내서 이용안내 --><!--  레이어팝업 일본 출발 국제선 환불 및 재발행 수수료 안내 -->
<!--  // 레이어팝업 일본 출발 국제선 환불 및 재발행 수수료 안내 --><!--  레이어팝업 한국발 환불 접수시 환불 위약금안내 -->
<!-- // 레이어팝업 한국발 환불 접수시 환불 위약금안내 --><!--  레이어팝업 국내선 환불 수수료 안내 -->
<!-- // 레이어팝업 국내선 환불 수수료 안내 --><!--  레이어팝업 미주 출/도착편 비정상 운항시, 환불 절차 안내 -->
<!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
