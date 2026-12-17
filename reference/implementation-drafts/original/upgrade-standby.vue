<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]'>
<div> 
<h3>업그레이드 스탠바이</h3> 
<h4>서비스 개요</h4> 
<ul class="list_type2"> 
<li>아시아나항공 국제선 정기편 중에서, 항공편 예약상황에 따라 특별한 가격으로 좌석을 업그레이드 할 수 있는 서비스입니다.</li> 
<li class="">업그레이드 스탠바이 서비스는 2026년 12월 16일 출발 항공편까지만 운영되오니 이용에 참고하여 주시기 바랍니다.</li> 
<li>본 서비스는 예약 상황에 따라 선정된 일부 항공편에 한하며 대상 항공편과 대상 클래스는 수시 변동될 수 있습니다.<br> 따라서 본 서비스 신청을 위해 상위 클래스 항공권을 구매하더라도, 해당 항공편이 서비스 대상이 되지 않을 수 있으니 주의하시기 바랍니다.</li> 
<li>본 서비스는 항공편 출발 96시간 전 ~ 24시간 전 사이에 홈페이지와 모바일 앱에서 신청할 수 있습니다.</li> 
<li>결제를 통해 '업그레이드 신청' 을 마친 후, 항공편 출발 3시간 전 홈페이지/모바일을 통해 업그레이드 확정 여부를 확인하셔야 합니다.</li> 
<li>본 서비스는 비즈니스 <span class="col_red">좌석과 기내식만을</span> 제공하는 서비스로 <span class="col_red">그 외 모든 서비스는 이코노미 클래스 기준으로 제공됩니다.</span></li> 
<li>결제를 통해 '업그레이드 신청'을 완료하여도 <span class="col_red">업그레이드가 확정되는 것은 아닙니다.</span></li> 
<li>서비스 신청은 비즈니스 클래스 좌석수와 항공사 사정에 따라 <span class="fo_bol">24시간 이전에 조기 마감될 수 있습니다.</span></li> 
<li>사전에 업그레이드 확약 안내를 받았다 하더라도, 기종변경 등 항공사 사정에 의해 수속 당일 업그레이드가 불가능할 수 있습니다.<br> 또한 탑승수속 중 규정 위반이 확인될 경우 업그레이드가 취소됩니다.</li> 
</ul> 
 
<div class="imgarea mar_to50"><img alt="" :src="image(&quot;img_ugiu_info.jpg&quot;)"></div> 
<div class="title_wrap_type3"> 
<h4 class="fl">신청 절차 &amp; 구매 대상</h4></div> 
<div class="icon_wrap type01 col3"> 
<ol> 
<li><span class="label">1</span> <span class="icoset_m ugiu ico_ugiu_01"></span> 
<p class="txt">서비스 신청<br>
 <em class="col_brown">출발 96시간 전 ~ 24시간 전</em></p> 
<p class="desc mar_to20">항공편 예약상황에 따라 일부 항공편 한정으로 적용됩니다.</p></li> 
<li><span class="label">2</span> <span class="icoset_m ugiu ico_ugiu_02"></span> 
<p class="txt">신청 마감<br>
 <em class="col_brown">출발 24시간 전</em></p> 
<p class="desc mar_to20">결제와 동시에 업그레이드 신청이 자동 접수되고 선착순 마감됩니다.</p></li> 
<li><span class="label">3</span> <span class="icoset_m ugiu ico_ugiu_03"></span> 
<p class="txt">결과 확인<br>
 <em class="col_brown">출발 3시간 전</em></p> 
<p class="desc mar_to20">홈페이지/모바일을 통해 대기결과를 확인하실 수 있습니다.</p></li> 
</ol></div> 
<ul class="list_type2 mar_to20"> 
<li>당사 정기편 항공권 결제가 완료된 승객은 서비스 신청이 가능합니다. (988 로 시작되는 항공권)</li> 
<li>공동 운항편, 여행사에서 구입한 일부 항공권, 그룹성 예약은 신청이 제한됩니다.</li> 
<li>영유아(infant) 동반 승객, 어린이(child) 승객 및 보호자, 특별 기내식 신청 승객, 반려동물 동반 승객(항공기내 반입), 비동반 소아 서비스 (UM) 이용 승객, Cabin Baggage 이용 승객, Extra Seat (EXST) 이용 승객, 마일리지 이용 승객, 유료 좌석 구입 승객 등은 신청이 제한됩니다.</li> 
<li>온라인 체크인을 완료한 고객은 본 서비스 신청이 불가능 합니다.</li> 
<li><span class="col_red">홈페이지내 '마케팅 수신동의'를 선택하시면 예약하신 항공편이 업그레이드 스탠바이 대상 항공편으로 선정되면 자동으로 안내를 받으실 수 있습니다. (이메일, SMS 등)</span></li> 
</ul> 
<h4>구매 가능 시간 및 구매처 <b class="">(~2026년 12월 16일 출발편까지)</b></h4> 
<table class="table_list"> 
<caption> <strong>구매 가능 시간 및 구매처 표입니다.</strong> <!--  JS영역 --> <p>구매 시간,구매처로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 591px;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">구매 시간</th> 
<th scope="col">구매처</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>출발 96시간 ~ 24시간 까지</td> 
<td>홈페이지 및 모바일앱</td> 
</tr> 
<tr> 
<td>출발 24시간 ~ 0시간 까지 판매 불가</td> 
<td>-</td> 
</tr> 
</tbody> 
</table> 
<h4>환불</h4> 
<ul class="list_type2"> 
<li>본 서비스는 취소 수수료나 위약금 없이 전액 환불 가능합니다.</li> 
</ul> 
<table class="table_list"> 
<caption> <strong>환불 규정 표입니다.</strong> <!--  JS영역 --> <p>환불 시간,환불 가능 채널로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 591px;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">환불 시간</th> 
<th scope="col">환불 가능 채널</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>결제완료(발권)시점부터 출발 24시간 전</td> 
<td>홈페이지, 모바일앱, 아시아나항공 예약센터</td> 
</tr> 
<tr> 
<td>출발 24시간 ~ 수속 당일</td> 
<td>공항 발권 카운터</td> 
</tr> 
<tr> 
<td>출발 이후</td> 
<td>아시아나항공 예약센터</td> 
</tr> 
</tbody> 
</table> 
<h4>운임표</h4> 
<ul class="list_type2"> 
<li>아래 운임표 상의 노선, 클래스와는 별개로 대상 항공편과 대상 클래스는 예약 상황에 따라 수시로 변동됩니다.</li> 
<li>항공권의 결제 화폐, 업그레이드 신청 구간과 여정 변경 등의 상황에 따라 본 서비스 신청 화폐가 제한될 수 있습니다.</li> 
</ul> 
<div class="tab_area pc_type01 mar_to50"> 
<div class="tab_indicator"> 
<ul class="col06"> 
<li data-tabid="tab_01" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">그룹1</a></li> 
<li data-tabid="tab_02" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">그룹2</a></li> 
<li data-tabid="tab_03" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"><a @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">그룹3</a></li> 
<li data-tabid="tab_04" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }"><a @click.prevent="tabs[&quot;tab-0&quot;] = 3" :aria-selected="tabs[&quot;tab-0&quot;] === 3">그룹4</a></li> 
<li data-tabid="tab_05" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }"><a @click.prevent="tabs[&quot;tab-0&quot;] = 4" :aria-selected="tabs[&quot;tab-0&quot;] === 4">그룹5</a></li> 
<li data-tabid="tab_06" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 5 }"><a @click.prevent="tabs[&quot;tab-0&quot;] = 5" :aria-selected="tabs[&quot;tab-0&quot;] === 5">그룹6</a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>100,000원</td> 
<td>150,000원</td> 
<td>200,000원</td> 
<td>250,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>90USD</td> 
<td>140USD</td> 
<td>180USD</td> 
<td>230USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>10,000JPY</td> 
<td>15,000JPY</td> 
<td>20,000JPY</td> 
<td>25,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>550CNY</td> 
<td>800CNY</td> 
<td>1,100CNY</td> 
<td>1,400CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>60GBP</td> 
<td>90GBP</td> 
<td>120GBP</td> 
<td>150GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>70EUR</td> 
<td>100EUR</td> 
<td>140EUR</td> 
<td>180EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>600HKD</td> 
<td>900HKD</td> 
<td>1,200HKD</td> 
<td>1,500HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>2,400TWD</td> 
<td>3,800TWD</td> 
<td>4,800TWD</td> 
<td>6,000TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>2,700THB</td> 
<td>4,000THB</td> 
<td>5,500THB</td> 
<td>7,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>100SGD</td> 
<td>150SGD</td> 
<td>200SGD</td> 
<td>250SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>150AUD</td> 
<td>200AUD</td> 
<td>250AUD</td> 
<td>300AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>1,200,000IDR</td> 
<td>1,800,000IDR</td> 
<td>2,500,000IDR</td> 
<td>3,100,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>65,000INR</td> 
<td>100,000INR</td> 
<td>130,000INR</td> 
<td>170,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 고베, 나고야, 도쿄, 미야자키, 삿포로, 센다이, 오사카, 오키나와, 후쿠오카, 광저우, 난징, 다롄, 베이징, 상하이, 선전, 시안, 옌지, 옌청, 울란바타르, 창사, 창춘, 청두, 타이베이, 텐진, 하얼빈, 항저우, 홍콩</p></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>200,000원</td> 
<td>300,000원</td> 
<td>350,000원</td> 
<td>400,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>180USD</td> 
<td>270USD</td> 
<td>320USD</td> 
<td>360USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>20,000JPY</td> 
<td>30,000JPY</td> 
<td>35,000JPY</td> 
<td>40,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>1,100CNY</td> 
<td>1,600CNY</td> 
<td>1,900CNY</td> 
<td>2,100CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>120GBP</td> 
<td>170GBP</td> 
<td>200GBP</td> 
<td>230GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>140EUR</td> 
<td>200EUR</td> 
<td>240EUR</td> 
<td>270EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>1,200HKD</td> 
<td>1,700HKD</td> 
<td>2,000HKD</td> 
<td>2,300HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>4,800TWD</td> 
<td>7,100TWD</td> 
<td>8,300TWD</td> 
<td>9,500TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>5,300THB</td> 
<td>8,000THB</td> 
<td>9,300THB</td> 
<td>11,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>200SGD</td> 
<td>300SGD</td> 
<td>350SGD</td> 
<td>400SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>230AUD</td> 
<td>330AUD</td> 
<td>400AUD</td> 
<td>450AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>2,500,000IDR</td> 
<td>4,000,000IDR</td> 
<td>4,500,000IDR</td> 
<td>5,000,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>140,000INR</td> 
<td>200,000INR</td> 
<td>230,000INR</td> 
<td>260,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 마닐라, 방콕, 클라크필드, 푸껫, 프놈펜, 하노이, 호찌민</p></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>250,000원</td> 
<td>450,000원</td> 
<td>550,000원</td> 
<td>650,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>250USD</td> 
<td>400USD</td> 
<td>500USD</td> 
<td>600USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>25,000JPY</td> 
<td>45,000JPY</td> 
<td>55,000JPY</td> 
<td>65,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>1,300CNY</td> 
<td>2,400CNY</td> 
<td>3,000CNY</td> 
<td>3,500CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>140GBP</td> 
<td>250GBP</td> 
<td>310GBP</td> 
<td>400GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>170EUR</td> 
<td>300EUR</td> 
<td>370EUR</td> 
<td>450EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>1,400HKD</td> 
<td>2,500HKD</td> 
<td>3,200HKD</td> 
<td>3,800HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>6,000TWD</td> 
<td>10,000TWD</td> 
<td>13,000TWD</td> 
<td>16,000TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>7,000THB</td> 
<td>12,000THB</td> 
<td>15,000THB</td> 
<td>18,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>250SGD</td> 
<td>450SGD</td> 
<td>550SGD</td> 
<td>650SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>300AUD</td> 
<td>500AUD</td> 
<td>650AUD</td> 
<td>750AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>3,000,000IDR</td> 
<td>5,500,000IDR</td> 
<td>6,500,000IDR</td> 
<td>7,500,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>180,000INR</td> 
<td>280,000INR</td> 
<td>350,000INR</td> 
<td>400,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 싱가포르, 자카르타</p></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }" v-show="tabs[&quot;tab-0&quot;] === 3"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>750,000원</td> 
<td>1,000,000원</td> 
<td>1,200,000원</td> 
<td>1,300,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>700USD</td> 
<td>950USD</td> 
<td>1,100USD</td> 
<td>1,200USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>75,000JPY</td> 
<td>100,000JPY</td> 
<td>120,000JPY</td> 
<td>130,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>4,000CNY</td> 
<td>5,500CNY</td> 
<td>6,500CNY</td> 
<td>7,000CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>450GBP</td> 
<td>600GBP</td> 
<td>700GBP</td> 
<td>750GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>500EUR</td> 
<td>700EUR</td> 
<td>800EUR</td> 
<td>900EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>4,500HKD</td> 
<td>6,000HKD</td> 
<td>7,000HKD</td> 
<td>7,500HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>20,000TWD</td> 
<td>25,000TWD</td> 
<td>30,000TWD</td> 
<td>33,000TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>21,000THB</td> 
<td>27,000THB</td> 
<td>32,000THB</td> 
<td>35,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>750SGD</td> 
<td>1,000SGD</td> 
<td>1,200SGD</td> 
<td>1,300SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>900AUD</td> 
<td>1,250AUD</td> 
<td>1,450AUD</td> 
<td>1,600AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>10,000,000IDR</td> 
<td>12,000,000IDR</td> 
<td>15,000,000IDR</td> 
<td>16,000,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>500,000INR</td> 
<td>650,000INR</td> 
<td>800,000INR</td> 
<td>860,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 로마, 바르셀로나, 이스탄불, 프라하, 시드니</p></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }" v-show="tabs[&quot;tab-0&quot;] === 4"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>1,000,000원</td> 
<td>1,200,000원</td> 
<td>1,500,000원</td> 
<td>1,700,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>900USD</td> 
<td>1,100USD</td> 
<td>1,400USD</td> 
<td>1,600USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>100,000JPY</td> 
<td>120,000JPY</td> 
<td>150,000JPY</td> 
<td>170,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>5,300CNY</td> 
<td>6,300CNY</td> 
<td>8,000CNY</td> 
<td>9,000CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>560GBP</td> 
<td>670GBP</td> 
<td>850GBP</td> 
<td>950GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>670EUR</td> 
<td>800EUR</td> 
<td>1,000EUR</td> 
<td>1,200EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>5,800HKD</td> 
<td>7,000HKD</td> 
<td>8,500HKD</td> 
<td>9,800HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>24,000TWD</td> 
<td>28,000TWD</td> 
<td>35,000TWD</td> 
<td>40,000TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>27,000THB</td> 
<td>32,000THB</td> 
<td>41,000THB</td> 
<td>46,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>1,000SGD</td> 
<td>1,200SGD</td> 
<td>1,500SGD</td> 
<td>1,700SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>1,100AUD</td> 
<td>1,400AUD</td> 
<td>1,700AUD</td> 
<td>2.000AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>11,000,000IDR</td> 
<td>13,000,000IDR</td> 
<td>18,000,000IDR</td> 
<td>22,000,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>600,000INR</td> 
<td>750,000INR</td> 
<td>920,000INR</td> 
<td>1,200,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 로스앤젤레스, 샌프란시스코, 프랑크푸르트, 런던, 파리, 밀라노</p></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 5 }" v-show="tabs[&quot;tab-0&quot;] === 5"> 
<table class="table_list"> 
<caption> <strong>Fare table</strong> <p>발권처,탑승클래스,Y,B,M,H,E,Q,K,S로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
<col width="20%"> 
</colgroup> 
<thead> 
<tr> 
<th rowspan="2">발권처</th> 
<th colspan="4">탑승클래스</th> 
</tr> 
<tr> 
<th>Y,B</th> 
<th>M,H</th> 
<th>E,Q</th> 
<th>K,S</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>한국</td> 
<td>1,200,000원</td> 
<td>1,400,000원</td> 
<td>1,800,000원</td> 
<td>2,000,000원</td> 
</tr> 
<tr> 
<td>미국</td> 
<td>1,100USD</td> 
<td>1,300USD</td> 
<td>1,700USD</td> 
<td>1,900USD</td> 
</tr> 
<tr> 
<td>일본</td> 
<td>120,000JPY</td> 
<td>140,000JPY</td> 
<td>180,000JPY</td> 
<td>200,000JPY</td> 
</tr> 
<tr> 
<td>중국 (홍콩 제외)</td> 
<td>6,300CNY</td> 
<td>7,500CNY</td> 
<td>9,500CNY</td> 
<td>11,000CNY</td> 
</tr> 
<tr> 
<td>영국</td> 
<td>700GBP</td> 
<td>800GBP</td> 
<td>1,100GBP</td> 
<td>1,200GBP</td> 
</tr> 
<tr> 
<td>유럽 (영국 제외)</td> 
<td>800EUR</td> 
<td>950EUR</td> 
<td>1,200EUR</td> 
<td>1,400EUR</td> 
</tr> 
<tr> 
<td>홍콩</td> 
<td>7,000HKD</td> 
<td>8,000HKD</td> 
<td>10,000HKD</td> 
<td>12,000HKD</td> 
</tr> 
<tr> 
<td>대만</td> 
<td>28,000TWD</td> 
<td>33,000TWD</td> 
<td>43,000TWD</td> 
<td>47,000TWD</td> 
</tr> 
<tr> 
<td>태국</td> 
<td>30,000THB</td> 
<td>40,000THB</td> 
<td>50,000THB</td> 
<td>55,000THB</td> 
</tr> 
<tr> 
<td>싱가포르</td> 
<td>1,200SGD</td> 
<td>1,400SGD</td> 
<td>1,800SGD</td> 
<td>2,000SGD</td> 
</tr> 
<tr> 
<td>시드니</td> 
<td>1,300AUD</td> 
<td>1,600AUD</td> 
<td>2,000AUD</td> 
<td>2,300AUD</td> 
</tr> 
<tr> 
<td>인도네시아</td> 
<td>14,000,000IDR</td> 
<td>17,000,000IDR</td> 
<td>22,000,000IDR</td> 
<td>25,000,000IDR</td> 
</tr> 
<tr> 
<td>인도</td> 
<td>700,000INR</td> 
<td>850,000INR</td> 
<td>1,100,000INR</td> 
<td>1,300,000INR</td> 
</tr> 
</tbody> 
</table><br>
 
<p style="font-weight: bold;">*해당 도시 : 뉴욕</p></div></div> 
<p class="mar_to10">※ 홈페이지(PC/모바일) 구매 시에는 항공권 결제 통화 적용</p></div> 
<h4>지역별 노선</h4> 
<table class="table_list v2"> 
<caption> <strong>지역별 상세 노선 구분 표</strong> <p>지역구분,취항도시,그룹1,그룹2,그룹3,그룹4,그룹5,그룹6로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 20%;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">지역구분</th> 
<th scope="col">취항도시</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<th scope="row">그룹1</th> 
<td>고베, 나고야, 도쿄, 미야자키, 삿포로, 센다이, 오사카, 오키나와, 후쿠오카, 광저우, 난징, 다롄, 베이징, 상하이, 선전, 시안, 옌지, 옌청, 울란바타르, 창사, 창춘, 청두, 타이베이, 텐진, 하얼빈, 항저우, 홍콩</td> 
</tr> 
<tr> 
<th scope="row">그룹2</th> 
<td>마닐라, 방콕, 클라크필드, 푸껫, 프놈펜, 하노이, 호찌민</td> 
</tr> 
<tr> 
<th scope="row">그룹3</th> 
<td>싱가포르, 자카르타</td> 
</tr> 
<tr> 
<th scope="row">그룹4</th> 
<td>로마, 바르셀로나, 이스탄불, 프라하, 시드니</td> 
</tr> 
<tr> 
<th scope="row">그룹5</th> 
<td>로스앤젤레스, 샌프란시스코, 프랑크푸르트, 런던, 파리, 밀라노</td> 
</tr> 
<tr> 
<th scope="row">그룹6</th> 
<td>뉴욕</td> 
</tr> 
</tbody> 
</table> 
<div class="gray_box"> 
<h5 class="col_red fo_bol">유의사항</h5> 
<ul class="list_type2"> 
<li>사전 좌석 배정이 되어 있는 상태에서 업그레이드가 될 경우 기존 좌석 배정은 자동 취소됩니다.</li> 
<li>비즈니스 좌석은 임의 배정됩니다. (복수 인원 신청 시 좌석 분리 가능)</li> 
<li>여행사를 통해 구매한 일부 항공권과 그룹성 항공권은 구매가 제한됩니다.</li> 
<li>본 서비스 결제 완료 후 홈페이지를 통해 스케줄 변경 시 업그레이드 스탠바이 서비스 신청은 자동 취소되고 환불 처리됩니다.</li> 
<li>여행사에서 구매하신 항공권은 여행사를 통해 스케줄을 변경하신 후, 아시아나항공 예약 센터를 통해 본 서비스에 대한 환불 신청을 별도로 해야 합니다.</li> 
<li>고객 요청에 의한 경우 또는 대기 결과 업그레이드가 불가능 할 경우, 결제하신 금액은 전액 환불됩니다.</li> 
<li>여정 중에 확약 되지 않은 구간이 포함된 경우에는 서비스 신청이 불가능할 수 있습니다.</li> 
<li>일부 공항은 비즈니스클래스 공항세와 유류할증료등의 추가 비용이 발생할 수 있습니다. (홍콩, 델리, 런던, 파리, 미국 등)</li> 
<li>미주 출,도착 항공편의 경우 결항, 6시간 이상 지연 등 중대 변경 발생시 예외 사항 없이 환불이 가능합니다.(美 DOT 소비자 규정 준수)</li> 
</ul></div> 
</div>
</AppOriginalGuide>
</template>
