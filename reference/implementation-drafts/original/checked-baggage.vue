<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="위탁 수하물" :tabs='["무료 수하물","초과 수하물","공동운항 수하물","특수 수하물","환승 수하물"]'>
<!--  CM201802220000728299 --><!--  [CMS] contents wrap -->
<h4 class="hidden">무료 수하물</h4>
<div class="tab_area pc_type03 border"> 
<div class="tab_indicator position"> 
<ul style="right: initial; left: 10px;"> 
<li class="" data-tabid="tab_01" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">국제선</a></li> 
<li data-tabid="tab_02" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">국내선</a></li> 
<li data-tabid="tab_03" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"><a href="#" data-tabid="tab_03" @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">회원등급별 허용량</a></li> 
</ul></div> 
<div class="tab_container"><!--  국제선 탭 --> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<h4 class="hidden">국제선</h4> 
<div class="visual_banner baggage_free small_type"> 
<div class="banner_cont"> 고객님의 편안한 여행을 위해 꼭 필요한 수하물 관련 정보를 안내해드립니다. <br>
 보조배터리, 전자담배는 위탁수하물 운송이 불가하니 반드시 기내로 휴대해 주십시오. <br>
 <br> 아래에서 무료 수하물 허용량을 확인할 수 있습니다.&nbsp; </div></div> 
<h4>국제선 이용 시 무료수하물 허용기준</h4> 
<div class="title_wrap_type3 mar_to0"> 
<div class="fl"> 
<p class="txt_sub mar_b20">타 항공사로 연결 시 <span class="col_brown2">해당 항공사의 무료수하물 허용량 기준이 당사와 상이</span>할 수 있습니다.<br> 수하물 위탁은 출국장 입장 전 체크인(수속) 카운터 또는 자동 수하물 위탁 기기에서만 가능합니다.</p></div> 
<div class="fr"><button type="button" data-cms-url="CM201802220000728306" data-cms-target="_blank" class="btn_XS white" title="새 창 열림" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage&quot;)" href="/guide/checked-baggage">수하물 계산기</button></div></div> 
<div class="bag_standard_box free"><dl> <dt>허용 규격</dt> <dd> 
<p class="col_red">크기(삼변의 길이의 합) : A+B+C= 158cm 이내 (손잡이와 바퀴 포함)</p> 
<p>이용하시는 클래스에 상관없이 한 개의 최대 사이즈 158cm입니다.</p> </dd> </dl></div> 
<h4>구간별 무료수하물 허용량</h4> 
<div class="title_wrap_type3 mar_to0"> 
<h5>미주 구간</h5></div> 
<table class="table_list table_bag"> 
<caption> <strong>미주 구간 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>비즈니스 클래스 (성인,소아*),이코노미 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 25%;" span="3"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col"> 비즈니스 클래스<br> (성인,소아*) </th> 
<th scope="col"> 이코노미 클래스<br> (성인,소아*) </th> 
<th scope="col"> Infant<br> (유아) </th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">32kg</span>(70lbs) 이내<br>
 허용 개수 : <span class="col_red">2개</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">23kg</span>(50lbs) 이내<br>
 허용 개수 : <span class="col_red">2개</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span><span class="wt_stroller">유모차</span> 
<p class="wt_txt">무게 : <span class="col_red">23kg</span>(50lbs) 이내<br>
 허용 개수 : <span class="col_red">1개</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type2 mar_to10"> 
<li>소아/유아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li> 
<li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li> 
<li>사이판 등 미국령은 미주 외 구간 규정 적용</li> 
</ul> 
<div class="title_wrap_type3"> 
<h5>미주 외 구간</h5></div> 
<table class="table_list"> 
<caption> <strong>미주 외 구간 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>비즈니스 클래스 (성인,소아*),이코노미 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 25%;" span="3"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col"> 비즈니스 클래스<br> (성인,소아*) </th> 
<th scope="col"> 이코노미 클래스<br> (성인,소아*) </th> 
<th scope="col"> Infant<br> (유아) </th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">32kg</span>(70lbs) 이내<br>
 허용 개수 : <span class="col_red">2개</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">23kg</span>(50lbs) 이내<br>
 허용 개수 : <span class="col_red">1개</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt10_type">10kg(22lbs)</span><span class="wt_stroller">유모차</span> 
<p class="wt_txt">무게 : <span class="col_red">10kg</span>(22lbs) 이내<br>
 허용 개수 : <span class="col_red">1개</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type2 mar_to10"> 
<li>소아/유아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li> 
<li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li> 
</ul> 
<div class="gray_box"> 
<h5>유의사항</h5> 
<ul class="list_type2"> 
<li>공항의 보안 검색 감독자 또는 항공운송사업자는 고객님의 위탁 수하물 내 항공기 안전 및 승객 승무원에게 위해를 줄 수 있는 물품이 있다고 판단되는 경우 <br> 수하물의 운송을 불허할 수 있습니다.</li> 
<li>아래는 위탁수하물로의 운송이 금지되는 품목으로, 반드시 기내 반입 휴대수하물로 운송되어야 합니다. 
<ul> 
<li>파손되기 쉬운 물품, 부패하기 쉬운 물품</li> 
<li>건강과 관련된 의약품</li> 
<li>노트북, 컴퓨터, 휴대폰, 카메라, 촬영 장비 등 고가의 개인 전자제품 또는 데이터</li> 
<li>현금, 보석이나 귀금속 등의 고가/귀중품, 유가증권, 계약서, 논문과 같은 서류, 여권, 신분증, 샘플(견본), 골동품, 미술품, 기타 가치를 따지기 어려운 물품 등</li> 
</ul></li> 
</ul></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<h4 class="hidden">국내선</h4> 
<div class="visual_banner baggage_free small_type"> 
<div class="banner_cont"> 고객님의 편안한 여행을 위해 꼭 필요한 수하물 관련 정보를 안내해드립니다. <br>
 보조배터리, 전자담배는 위탁수하물 운송이 불가하니 반드시 기내로 휴대해 주십시오. <br>
 <br> 아래에서 무료 수하물 허용량을 확인할 수 있습니다.&nbsp; </div></div> 
<h4>국내선 이용 시</h4> 
<ul class="list_type2"> 
<li>국내선 대형수하물 처리 시 수수료 1만원이 부과됩니다.</li> 
<li>국내선 무료수하물은 무게를 기준으로 하고 있습니다.</li> 
<li>수하물 1개당 삼면의 합이 158cm를 초과할 시 운송이 거절될 수 있습니다. <br> (삼면의 합 159~203cm의 수하물은 항공사와 사전 협의 부탁 드립니다.)</li> 
<li>당사 국제선과 연결된 국내선 구간에는 국제선 구간의 무료수하물 허용 규정을 적용합니다.</li> 
<li>에어부산 공동운항 노선의 국내선 무료수하물 규정은 에어부산의 무료수하물 허용 규정을 적용합니다.</li> 
<li>파손 및 수하물 작업자의 상해 방지를 위하여 모든 짐은 개 당 32kg 미만으로 준비해 주십시오. 32kg 초과 시 운송이 거절될 수 있습니다.</li> 
<li>수하물 포장용 비닐은 유상 제공하며, 구매 후 환불은 불가합니다. 금액 KRW 2,000  (73cm X 110cm)</li> 
<li>출발지 공항 사정에 따라, 탑승구 앞에서 수하물 (유모차 등) 운송이 거절될 수 있습니다.</li> 
<li>초과 수하물의 경우 kg 당 KRW 2,000원이 부과됩니다.</li> 
</ul> 
<h4>국내선 무료수하물 허용량</h4> 
<table class="table_list table_bag"> 
<caption> <strong>국내선 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>비즈니스 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 50%;" span="2"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">비즈니스 클래스 (성인,소아*)</th> 
<th scope="col">Infant (유아)</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt20 new_wt20">30kg(66lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">30kg</span>(66lbs) 이내</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt_stroller">유모차</span> 
<p class="wt_txt">접을 수 있는 유모차<br>
 유아 운반용 요람, 유아용 카시트 중 <span class="col_red">1개 가능</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<table class="table_list table_bag"> 
<caption> <strong>국내선 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>이코노미 클래스 (성인,소아*),Infant (유아)로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 50%;" span="2"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">이코노미 클래스 (성인,소아*)</th> 
<th scope="col">Infant (유아)</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt20">20kg(44lbs)</span> 
<p class="wt_txt">무게 : <span class="col_red">20kg</span>(44lbs) 이내</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt_stroller">유모차</span> 
<p class="wt_txt">접을 수 있는 유모차<br>
 유아 운반용 요람, 유아용 카시트 중 <span class="col_red">1개 가능</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type2 mar_to10"> 
<li>소아의 경우, 유모차, 보행기, 카시트, 운반용 요람 중 1개 추가 가능</li> 
</ul> 
<h4>우수회원등급별 무료 수하물 허용량</h4> 
<table class="table_list table_bag"> 
<caption> <strong>우수회원등급별 무료 수하물 허용량</strong> <!--  JS제공 --> <p>Cabin Class,골드,다이아몬드,다이아몬드 플러스,플래티늄로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width="*"> 
<col width="230px"> 
<col width="230px"> 
<col width="230px"> 
<col width="230px"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">Cabin Class</th> 
<th scope="col">골드</th> 
<th scope="col">다이아몬드</th> 
<th scope="col">다이아몬드 플러스</th> 
<th scope="col">플래티늄</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>비즈니스</td> 
<td>40Kg</td> 
<td>50Kg</td> 
<td>60Kg</td> 
<td>60Kg</td> 
</tr> 
<tr> 
<td>이코노미</td> 
<td>30Kg</td> 
<td>40Kg</td> 
<td>50Kg</td> 
<td>50Kg</td> 
</tr> 
</tbody> 
</table> 
<h4>국내선 스포츠 장비 대형 수하물 구분</h4> 
<table class="table_list table_bag"> 
<caption> <strong>국내선 스포츠 장비 대형 수하물 구분</strong> <!--  JS제공 --> <p>구분,품목 / 부피,부과 여부로 구성된 표입니다.</p></caption> 
<colgroup> 
<col width=""> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">구분</th> 
<th scope="col">품목 / 부피</th> 
<th scope="col">부과 여부</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td>중/소형</td> 
<td> 
<ul class="list_type2"> 
<li>품목 : 무관</li> 
<li>부피 : 삼변의 합 158cm 이하</li> 
</ul></td> 
<td> 
<ul class="list_type2"> 
<li>취급 수수료 미부과</li> 
</ul></td> 
</tr> 
<tr> 
<td>대형</td> 
<td> 
<ul class="list_type2"> 
<li>품목 : 스키, 스노보드, 서핑, 자전거, 대형 악기 등</li> 
<li>부피 : 삼변의 합 158cm 초과</li> 
</ul></td> 
<td> 
<ul class="list_type2"> 
<li>취급 수수료 1만원 부과</li> 
<li>무료수하물 허용량 초과 시, 초과요금 별도 발생</li> 
</ul></td> 
</tr> 
</tbody> 
</table></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2"> 
<h4 class="hidden">회원등급별 허용량</h4> 
<div class="visual_banner baggage_free small_type"> 
<div class="banner_cont"> 탑승 클래스 및 아시아나클럽 회원등급에 따라 무료수하물 혜택을 제공하고 있습니다.<br>
 혜택은 탑승 구간이나 노선별로 상이합니다.<br>
 <button type="button" class="btn_popup" data-cms-url="CM201803210000730425" data-cms-target="_blank" title="새 창 열림" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage&quot;)" href="/guide/checked-baggage">회원등급 확인하기</button></div></div> 
<h4>비즈니스 클래스</h4> 
<div class="title_wrap_type3 mar_to0"> 
<h5>국제선 (미주 구간 / 미주 외 구간)</h5></div> 
<table class="table_list"> 
<caption> <strong>비즈니스 클래스 국제선(미주 구간 / 미주 외 구간) 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 33.3%;" span="3"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th> 
<th scope="col">골드</th> 
<th scope="col">실버</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span> 
<p class="wt_txt"><span class="col_red">3개</span> (개당 최대 <span class="col_red">32kg</span>)</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span><span class="wt9">9kg(19lbs)</span> 
<p class="wt_txt"><span class="col_red">3개</span> (<span class="col_red">32kg</span> 이하 2개 + <span class="col_red">9kg</span> 이하 1개)</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt32">32kg(70lbs)</span> 
<p class="wt_txt"><span class="col_red">2개</span> (개당 최대 <span class="col_red">32kg</span>)</p></div></td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type2 mar_to10"> 
<li>비즈니스 스위트 탑승 시 비즈니스 클래스 규정 적용</li> 
</ul> 
<div class="title_wrap_type3"> 
<h5>국내선</h5></div> 
<table class="table_list"> 
<caption> <strong>이코노미 클래스 국내선 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>플래티늄 / 다이아몬드 플러스,다이아몬드,골드,실버로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 25%;" span="4"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">플래티늄 / 다이아몬드 플러스</th> 
<th scope="col">다이아몬드</th> 
<th scope="col">골드</th> 
<th scope="col">실버</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="scale60m">60kg(132lbs)</span> 
<p class="wt_txt"><span class="col_red">60kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale50m">50kg(110lbs)</span> 
<p class="wt_txt"><span class="col_red">50kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale40m">40kg(88lbs)</span> 
<p class="wt_txt"><span class="col_red">40kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale30m">30kg(66lbs)</span> 
<p class="wt_txt"><span class="col_red">30kg</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<h4>이코노미 클래스</h4> 
<div class="title_wrap_type3 mar_to0"> 
<h5>국제선 (미주 구간)</h5></div> 
<table class="table_list"> 
<caption> <strong>이코노미 클래스 국제선 (미주 구간) 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 33.3%;" span="3"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th> 
<th scope="col">골드</th> 
<th scope="col">실버</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt"><span class="col_red">3개</span> (개당 최대 <span class="col_red">23kg</span>)<br> * 골드 혜택과 선택 가능. 단, 중복 선택 불가</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt"><span class="col_red">2개</span> (<span class="col_red">32kg</span> 이하 1개 + <span class="col_red">23kg</span> 이하 1개)</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt"><span class="col_red">2개</span> (개당 최대 <span class="col_red">23kg</span>)</p></div></td> 
</tr> 
</tbody> 
</table> 
<div class="title_wrap_type3"> 
<h5>국제선 (미주 외 구간)</h5></div> 
<table class="table_list"> 
<caption> <strong>이코노미 클래스 국제선 (미주 외 구간) 무료수하물 허용량 표</strong> <!--  JS제공  --> <p>플래티늄 / 다이아몬드 플러스 / 다이아몬드,골드,실버로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 33.3%;" span="3"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">플래티늄 / 다이아몬드 플러스 / 다이아몬드</th> 
<th scope="col">골드</th> 
<th scope="col">실버</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt"><span class="col_red">2개</span> (개당 최대 <span class="col_red">23kg</span>)<br> * 골드 혜택과 선택 가능. 단, 중복 선택 불가</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt32">32kg(70lbs)</span> 
<p class="wt_txt"><span class="col_red">1개</span> (개당 최대 <span class="col_red">32kg</span>)</p></div></td> 
<td> 
<div class="bag_permit_box"><span class="wt23">23kg(50lbs)</span> 
<p class="wt_txt"><span class="col_red">1개</span> (개당 최대 <span class="col_red">23kg</span>)</p></div></td> 
</tr> 
</tbody> 
</table> 
<div class="title_wrap_type3"> 
<h5>국내선</h5></div> 
<table class="table_list"> 
<caption> <strong>이코노미 클래스 국내선 무료수하물 허용량 표</strong> <!--  JS제공 --> <p>플래티늄 / 다이아몬드 플러스,다이아몬드,골드,실버로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 25%;" span="4"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">플래티늄 / 다이아몬드 플러스</th> 
<th scope="col">다이아몬드</th> 
<th scope="col">골드</th> 
<th scope="col">실버</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td> 
<div class="bag_permit_box"><span class="scale50">50kg(110lbs)</span> 
<p class="wt_txt"><span class="col_red">50kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale40">40kg(88lbs)</span> 
<p class="wt_txt"><span class="col_red">40kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale30">30kg(66lbs)</span> 
<p class="wt_txt"><span class="col_red">30kg</span></p></div></td> 
<td> 
<div class="bag_permit_box"><span class="scale20">20kg(44lbs)</span> 
<p class="wt_txt"><span class="col_red">20kg</span></p></div></td> 
</tr> 
</tbody> 
</table> 
<div class="gray_box"> 
<h5>유의사항</h5> 
<ul class="list_type2"> 
<li>타 항공사로 연결 시 해당 항공사의 무료 수하물 허용량 기준이 당사와 상이할 수 있습니다.</li> 
<li>다이아몬드, 다이아몬드플러스, 플래티늄 회원께서 스타얼라이언스 항공편 탑승 시 스타얼라이언스 골드 회원 혜택이 적용되며 1개 무료 추가 수하물의 최대 중량은 회원사의 규정에 따라 다를 수 있습니다.</li> 
</ul></div></div></div></div><!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
