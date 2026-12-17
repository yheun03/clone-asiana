<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
const expanded = ref<Record<string, boolean>>({})
</script>

<template>
<AppOriginalGuide :page="page" title="공항 체크인" :tabs='["키오스크 셀프 체크인","셀프백드랍","공항 카운터 체크인","도심 공항 체크인","국내/국제 연계","공동운항편 안내"]'>
<!--  CM201802220000728290 --><!--  [CMS] contents wrap -->
<h4 class="hidden">키오스크</h4>
<div class="visual_banner type1"> 
<div class="banner_cont"> 
<p class="title">키오스크 셀프 체크인이란?</p> 공항 무인탑승수속기기(Kiosk)에서 <span class="col_brown">직접 좌석을 지정하고 탑승권을 받으세요!</span> <br> 부치실 짐이 있는 경우에는 수하물 전용 카운터에서 간편하고 빠르게 위탁하실 수 있습니다. </div> </div>
<h4>이용 안내</h4>
<table class="table_list tb_left"> 
<caption> <strong>이용 안내 표로 국내선/국제선별 상세 정보를 확인할 수 있습니다.</strong> 
 <p>구분,이용시간(마감시간),이용가능 공항(출발공항 기준),국내선,국제선로 구성된 표입니다.</p></caption> 
<colgroup> 
<col style="width: 238px;"> 
<col style="width: 213px;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col">구분</th> 
<th scope="col">이용시간(마감시간)</th> 
<th scope="col">이용가능 공항(출발공항 기준)</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<th scope="row" class="bg_gray">국내선</th> 
<td>출발 30분 전까지</td> 
<td>김포(GMP), 제주(CJU), 광주(KWJ), 여수(RSU), 청주(CJJ), 대구(TAE)</td> 
</tr> 
<tr> 
<th scope="row" class="bg_gray">국제선</th> 
<td>출발 60분 전까지</td> 
<td>인천(ICN), 김포(GMP), 도쿄나리타(NRT), 런던히드로(LHR), 프랑크푸르트(FRA), <br> 오사카간사이(KIX), 후쿠오카(FUK), 삿포로치토세(CTS), 도쿄하네다(HND), 상하이/푸동(PVG), 나고야(NGO), 베이징(PEK), 마닐라(MNL)</td> 
</tr> 
</tbody> 
</table>
<ul class="list_type2 mar_to10"> 
<li>키오스크 운영 시간은 항공기 운항 상황 및 공항 사정에 따라 달라질 수 있습니다.</li> 
</ul>
<h4>FAQ</h4>
<div class="tab_page_wrap"> 
<div class="page_cont" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<div class="faq_acco_wrap"> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-0&quot;] = !expanded[&quot;faq-0&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-0&quot;])"> <span class="txt_ques">Q</span> <span class="cont">공항 키오스크에서 체크인하려면 무엇이 필요한가요?</span> <span class="btn_faq_toggle">내용 더보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-0&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>국제선의 경우 여권이 필요하며, 6자리 예약번호 또는 13자리 전자항공권 번호가 필요합니다.</p> </div> </div> </div> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-1&quot;] = !expanded[&quot;faq-1&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-1&quot;])"> <span class="txt_ques">Q</span> <span class="cont">공항 키오스크에서는 무엇을 할 수 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-1&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>체크인과 탑승권 출력, 좌석 변경, 마일리지번호 입력 및 변경이 가능합니다. 일부 공항에서는 수하물 택을 직접 출력할 수 있습니다.</p> </div> </div> </div> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-2&quot;] = !expanded[&quot;faq-2&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-2&quot;])"> <span class="txt_ques">Q</span> <span class="cont">부칠 짐이 있는데 셀프로 체크인할 수 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-2&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>네, 그렇습니다. 키오스크에서 탑승권을 발급받으신 뒤, 각 공항별로 지정된 수하물 위탁 전용 카운터에서 빠르게 짐을 부칠 수 있습니다.</p> </div> </div> </div> </div> </div> 
<div class="page_cont" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<div class="faq_acco_wrap"> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-3&quot;] = !expanded[&quot;faq-3&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-3&quot;])"> <span class="txt_ques">Q</span> <span class="cont">공항 키오스크에서 체크인 할 수 없는 여정이 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-3&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>공항 키오스크는 대부분의 여정에 이용이 가능합니다만 다음과 같은 경우 이용이 제한됩니다.</p> 
<ul> 
<li>- 운항항공사가 아시아나항공이 아닌 여정 </li> 
<li>- 공항에서 추가 요금 납부 및 재발행이 필요한 여정 </li> 
<li>- 혼자 여행하는 어린이 (UM)</li> 
<li>- 미주행 항공편 스티커 비자 소지자 혹은 TSA(미교통안전국)에서 선정한 2차보안검색 대상자(Selectee)</li> 
<li>- 전자항공권(e-Ticket)이 아닌 종이항공권(paper ticket) 소지자</li> 
</ul> 
<p class="mar_to10">위와 같은 경우, 공동운항편은 실제 운항하는 항공사 카운터를 이용해주시고, 아시아나항공 운항 항공기의 경우 각 공항 아시아나항공 수속 카운터에서 직원에게 탑승권을 받아주시기 바랍니다.</p> </div> </div> </div> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-4&quot;] = !expanded[&quot;faq-4&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-4&quot;])"> <span class="txt_ques">Q</span> <span class="cont">공항 키오스크에서 지원하는 언어는 무엇입니까?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-4&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>현재 한국어, 영어, 중국어, 일본어로 키오스크를 이용할 수 있습니다.</p> </div> </div> </div> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-5&quot;] = !expanded[&quot;faq-5&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-5&quot;])"> <span class="txt_ques">Q</span> <span class="cont">단체로 여행하는데 공항 키오스크에서 탑승권을 받을 수 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-5&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>네, 가능합니다. 단, 단체예약의 경우 개인정보 보호를 위해 예약번호와 함께 개인의 추가 정보를 입력해야 수속이 가능합니다.</p> </div> </div> </div> </div> </div> 
<div class="page_cont" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2"> 
<div class="faq_acco_wrap"> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-6&quot;] = !expanded[&quot;faq-6&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-6&quot;])"> <span class="txt_ques">Q</span> <span class="cont">소셜커머스에서 티켓을 구매했는데 공항 키오스크에서 수속할 수 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-6&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>네, 가능합니다. 영문/숫자 6자리 이루어진 예약번호나 숫자 13자리의 항공권번호를 지참하고, 국제선의 경우 여권을 반드시 준비해주세요.</p> </div> </div> </div> 
<div class="faq_wrap"> 
<p class="acco_tit"> <a href="#" @click.prevent="expanded[&quot;faq-7&quot;] = !expanded[&quot;faq-7&quot;]" :aria-expanded="Boolean(expanded[&quot;faq-7&quot;])"> <span class="txt_ques">Q</span> <span class="cont">18개월 된 아이와 함께 가는데 공항 키오스크를 사용할 수 있나요?</span> <span class="btn_faq_toggle">내용 더 보기</span> </a> </p> 
<div class="acco_cont" :style="{ display: expanded[&quot;faq-7&quot;] ? 'block' : 'none' }"> <span class="txt_answ">A</span> 
<div> 
<p>네 가능합니다. 만 24개월 미만의 유아(infant) 혹은 12세 미만의 소아(child)와 함께 여행하시더라도, 모두 공항 키오스크를 통해 빠르게 체크인 할 수 있습니다. </p> </div> </div> </div> </div> </div> 
<div class="paging"> <button type="button" class="btn_prev"><span class="hidden">이전</span></button><a href="#" class="" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }">1<span class="hidden">선택됨</span></a> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }">2</a> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 2" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }">3</a> <button type="button" class="btn_next"><span class="hidden">다음</span></button></div> </div><!--  //tab_page_wrap -->
<div class="gray_box"> 
<h5>유의사항</h5> 
<ul class="list_type2"> 
<li>타사 항공기로 운항하는 공동운항편(Codeshare)은 이용이 불가합니다.</li> 
<li>비자가 필요한 일부 국가/지역은 이용이 제한될 수 있습니다.</li> 
<li>전자항공권(E-티켓)에 예약된 여정과 실제 탑승 여정이 일치해야 합니다</li> 
</ul> </div><!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
