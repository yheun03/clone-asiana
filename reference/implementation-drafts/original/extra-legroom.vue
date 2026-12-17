<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="엑스트라 레그룸 좌석" :tabs='[]'>

<h4 class="mar_to0">엑스트라 레그룸 좌석</h4>
<ul class="list_type2"> 
<li>엑스트라 레그룸 좌석은 일반석보다 다리 공간이 더 넓은 좌석으로 편안한 여행을 즐기실 수 있습니다.</li> 
<li>해당 좌석은 일반석 각 구역별 가장 앞 열 및 비상구열에 위치하고 있습니다. (국내선 : 비상구열 제외)</li> 
<li>기종별 해당 좌석 위치 및 특이 사항은 기종별 좌석 안내를 참조하여 주시기 바랍니다.</li> 
<li>국제선 수하물 우선 수취 서비스 : 아시아나클럽 골드 회원 혜택에 준해 위탁 수하물을 우선 처리해 드립니다. 
<ul class="list_type8"> 
<li>단, 첫 출발지에서 아시아나항공 카운터를 통해 수하물을 위탁한 경우에만 적용되며, <br> 타 항공사에서 출발하여 아시아나항공으로 연결되는 환승 연결 수하물 및 미구매 구간에는 제공되지 않습니다.</li> 
<li>인천공항 셀프백드랍 이용 고객은 카운터 직원의 별도 안내를 받으셔야 합니다.</li> 
</ul></li> 
<li>국제선 일반석 우선 탑승 서비스 : 탑승 순서는 탑승권에 표기되며, Zone 1 우선 탑승이 가능합니다. 
<ul class="list_type8"> 
<li>단, 아시아나항공이 운항하는 항공편 탑승 시에만 적용되며, 타 항공사 운항편 탑승 및 미구매 구간에는 제공되지 않습니다.</li> 
</ul></li> 
</ul>
<div class="btn_wrap_ceType1"><button type="submit" class="btn_L red" title="새창 열림" @click.prevent="go(&quot;/I/KR/KO/RetrieveReservationList.do&quot;)">좌석 선택 / 사전 구매하기</button></div>
<div class="mar_to30"><img alt="" :src="image(&quot;9181087c-5470-4b2a-8007-b7b91bcf08c4.jpeg&quot;)"></div>
<h4>국제선 구매 가격 (편도 기준)</h4>
<table class="table_list"> 
<caption> <strong>구매 시간 및 구매처 표</strong> 
<p>구매시간,구매처로 구성된 표입니다.</p> </caption> 
<colgroup> 
<col style="width: 20%;" span="5"> 
</colgroup> 
<thead> 
<tr> 
<th>구분</th> 
<th colspan="4">발권처</th> 
</tr> 
<tr> 
<th>노선</th> 
<th>한국</th> 
<th>미국</th> 
<th>인도네시아</th> 
<th>이외 지역</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 단거리<br> (한국-일본,중국,동북아) </td> 
<td>30,000원</td> 
<td>USD 30</td> 
<td>-</td> 
<td rowspan="3"> KRW를 구매 당일 환율 적용하여<br> 현지 통화로 징수 </td> 
</tr> 
<tr> 
<td> 중거리<br> (한국- 동남아/서남아) </td> 
<td>60,000원</td> 
<td>USD 60</td> 
<td>IDR 840,000</td> 
</tr> 
<tr> 
<td> 장거리<br> (한국-미주,유럽,대양주) </td> 
<td>150,000원</td> 
<td>USD 150</td> 
<td>-</td> 
</tr> 
</tbody> 
</table>
<p style="margin-bottom: 5px;">※ 홈페이지(PC/모바일) 구매시에는 항공권 결제 통화 적용</p>
<br>
<ul class="list_type2"> 
<li>아시아나클럽 플래티늄 등급 회원 본인 및 상위 클래스 (Y/B/M) 항공권 구매 승객은 <b style="color: blue;">좌석 가능 시</b> 무료로 엑스트라 레그룸 좌석을 예약할 수 있습니다.</li> 
</ul>
<h4>국내선 구매 가격 (2026년 12월 16일 출발편까지, 편도 기준)</h4>
<table class="table_list"> 
<caption> <strong>구매 시간 및 구매처 표</strong> 
<p>구매시간,구매처로 구성된 표입니다.</p> </caption> 
<colgroup> 
<col style="width: 25%;" span="4"> 
</colgroup> 
<thead> 
<tr> 
<th>구분</th> 
<th colspan="3">발권처</th> 
</tr> 
<tr> 
<th>노선</th> 
<th>한국</th> 
<th>미국</th> 
<th>기타 지역</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<p>국내선</p> 
<p>전 구간</p></td> 
<td>15,000원</td> 
<td>15USD</td> 
<td>KRW를 구매 당일<br>
 환율 적용하여<br> 현지 통화로 징수</td> 
</tr> 
</tbody> 
</table>
<p>※ 홈페이지(PC/모바일) 구매시에는 항공권 결제 통화 적용</p>
<h4>국내선 구매 가격 (2026년 12월 17일부터 출발하는 항공편)</h4>
<table class="table_list"> 
<caption> <strong>구매 시간 및 구매처 표</strong> 
<p>구매시간,구매처로 구성된 표입니다.</p> </caption> 
<colgroup> 
<col style="width: 50%;"> 
<col style="width: 50%;"> 
</colgroup> 
<thead> 
<tr> 
<th>구분</th> 
<th>가격</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>국내선</td> 
<td>무료</td> 
</tr> 
</tbody> 
</table>
<h4>구매 시간 및 구매처</h4>
<table class="table_list"> 
<caption> <strong>구매 시간 및 구매처 표</strong> 
<p>구매시간,구매처로 구성된 표입니다.</p> </caption> 
<colgroup> 
<col style="width: 20%;"> 
<col style="width: 40%;"> 
<col style="width: 40%;"> 
</colgroup> 
<thead> 
<tr> 
<th>구분</th> 
<th>구매시간</th> 
<th>구매처</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td rowspan="2" class="bg_gray">국제선</td> 
<td>항공기 출발 360일전 ~ 출발 48시간 전</td> 
<td>아시아나항공 예약센터, 시내 지점 및 공항 발권 카운터, 홈페이지, 모바일앱, 여행사</td> 
</tr> 
<tr> 
<td class="bor_left">항공기 출발 48시간 전 ~ 탑승수속 마감 전</td> 
<td>공항 체크인 카운터</td> 
</tr> 
<tr> 
<td rowspan="2" class="bg_gray">국내선</td> 
<td>항공기 출발 30일전 ~ 출발 24시간 전</td> 
<td>아시아나항공 예약센터 (한국지역), 홈페이지, 모바일앱</td> 
</tr> 
<tr> 
<td class="bor_left">항공기 출발 24시간 전 ~ 탑승수속 마감 전</td> 
<td>구매 불가</td> 
</tr> 
</tbody> 
</table>
<ul class="list_type2"> 
<li>국제선 단체 그룹 예약(예약 클래스 G)의 경우 예약 센터, 시내 지점, 여행사, 공항에서 구매 가능 (홈페이지, 모바일 앱 구매 불가)</li> 
<li>다른 항공사에서 발권한 항공권 소지자 
<ul class="list_type8"> 
<li class="mar_bo0">국제선 : 출발 48시간 이내 공항 현장에서 구매 가능 (단, 대한항공 항공권 소지 승객은 양사 예약센터 및 아시아나항공 홈페이지를 통해 사전 구매 가능)</li> 
<li>국내선 : 구매 불가</li> 
</ul></li> 
<li>국내선 유료 좌석의 무료 전환 정책('26년 10월 1일 시행)에 따라, 2026년 12월 17일 이후 출발 항공편부터는 출발 48시간 전까지 무료로 좌석을 배정받으실 수 있습니다.</li> 
</ul>
<h4>기종별 엑스트라 레그룸 좌석 배치도 안내</h4>
<div class="preferseat_info_wrap"> 
<ul> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplain_A380-800.png&quot;)"></div> 
<p class="title">A380-800</p> <button title="새 창 열림" class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201802220000728377" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplain_a350.png&quot;)"></div> 
<p class="title">A350-900</p> <button class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201802220000728378" title="새 창 열림" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplain_B777.png&quot;)"></div> 
<p class="title">B777-200ER</p> <button title="새 창 열림" class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201802220000728380" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplain_A330-300.png&quot;)"></div> 
<p class="title">A330-300</p> <button title="새 창 열림" class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201802220000728382" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplane_a321-neo.png&quot;)"></div> 
<p class="title">A321-neo</p> <button title="새 창 열림" class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201906120001140983" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
<li> 
<div class="airplain_img_wrap"><img alt="" :src="image(&quot;img_airplain_A321-100_A321-200.png&quot;)"></div> 
<p class="title">A321-200</p> <button title="새 창 열림" class="btn_XS white" type="button" data-cms-target="_blank" data-cms-url="CM201802220000728383" @click.prevent="go(&quot;/C/KR/KO/contents/advanced-reservation-for-preferred-seating&quot;)" href="/guide/extra-legroom">배치도</button></li> 
</ul></div>
<div class="gray_box"> 
<h5>유의사항</h5> 
<ul class="list_type2"> 
<li>공동 운항편 이용 고객, Cabin Baggage (CBBG) 이용 고객, Extra Seat(EXST) 이용 고객, 반려동물 동반 고객(항공기 기내로 반입하는 경우)은 엑스트라 레그룸 좌석 이용이 제한됩니다.</li> 
<li>만 15세 미만, 한국어나 영어로 의사소통이 불가능한 손님, 임산부 손님, 유소아 동반 손님, 노약자 등 비상시 승무원의 지시에 따르기 어려움이 있는 손님은 비상구 좌석 배정이 불가합니다. <button type="button" class="btn_popup" id="btn_exitRule" @click.prevent="popup = &quot;layerExitRule&quot;">세부 규정</button></li> 
<li>구매한 옆 좌석에 유아를 동반한 고객이 착석할 수 있으며 앞 여유 공간은 다른 승객의 이동 통로로 이용될 수 있습니다.</li> 
<li>유아용 요람(Baby Bassinet) 서비스를 위해서는 해당 좌석을 구입하시고, 출발 48 시간 전까지 예약센터를 통해 "유아용 요람 설치" 를 신청하셔야 합니다.<br>
 <span style="color: red;">(국내선 : 유아용 요람 이용불가)</span></li> 
<li>여정변경, 항공권 재발행, 수속국가 변동 등으로 인한 결제 화폐의 불일치시 유료좌석 구입이 제한될 수 있습니다.</li> 
</ul></div>
<div class="gray_box mar_to0"> 
<h5>환불 규정</h5> 
<ul class="list_type2"> 
<li>구매한 엑스트라 레그룸 좌석은 <b>항공기 출발 48시간 전까지</b> <b>(국내선 : 출발 24시간 전까지)</b> 각 구매처에서 환불 가능합니다</li> 
<li><b>출발 48시간 이내</b> <b>(국내선 : 출발 24시간 이내)</b> 에는 변경 및 환불이 불가능합니다.<br> 단, 항공기 결항 및 지연 등 항공사 사정에 의해 좌석 지원이 불가한 경우 환불 가능합니다.</li> 
<li>출발 48시간 전까지의 경우라도, 항공권 취소 또는 일정 변경 시 추가요금 좌석은 자동 환불되지 않습니다. <br> 환불을 원하실 경우, 출발 전 48시간 전까지 항공권과 별도로 추가요금 좌석 구매처로 직접 환불 요청을 해주십시오.</li> 
<li>미주 출,도착 항공편의 경우 결항, 6시간 이상 지연 등 중대 변경 발생시 예외 사항 없이 환불이 가능합니다.(美 DOT 소비자 규정 준수)</li> 
<li class="col_red">국제선 비상구 좌석 구매 후 공항 및 기내에서 해당 좌석 이용이 불가능한 승객이라고 판단할 경우 현장에서 임의로 좌석 배정을 취소할 수 있습니다.</li> 
</ul></div>
</AppOriginalGuide>
</template>
