<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="혼자 여행하는 어린이/청소년" :tabs='["혼자 여행하는 어린이","혼자 여행하는 청소년"]'>
<!--  CM201802220000728317 --><!--  [CMS] contents wrap -->
<h4 class="hidden">혼자 여행하는 어린이</h4>
<div class="visual_banner help_child  small_type">
<div class="banner_cont"> 아시아나항공은 보호자를 동반하지 않고 혼자 여행하는 어린이를 위한<br> UM(Unaccompanied Minor) 서비스를 제공합니다. </div></div>
<h4>혼자 여행하는 어린이(UM)</h4>
<div class="line_row_wrap bor_gray"><dl class="line_row"> <dt> <span class="tit">이용대상</span> </dt> <dd> 
<ul class="list_type2">
<li>국제선 : 만 5세 이상 ~ 만 12세 미만까지 이용 가능</li>
<li>국내선 : 만 5세 이상 ~ 만 13세 미만까지 이용 가능</li>
</ul> 
<p class="col_brown mar_to10">* 당사 인터넷 홈페이지/모바일에서 소아/유아 예매는 반드시 부모 또는 만 18세 이상의 성인과 함께 항공권을 구매하실 경우에만 가능하며, 소아만 단독으로 항공권을 구매하실 경우 예약센터에서 하실 수 있습니다.</p> </dd> </dl><dl class="line_row"> <dt> <span class="tit">이용안내</span> </dt> <dd> 
<ul class="list_type2">
<li>출발지에서 : 담당직원이 수속카운터에서 항공기 탑승 시 까지 어린이와 동반해 드립니다.</li>
<li>기내에서 : 승무원들이 안전한 여행을 위하여 어린이를 보살펴 드립니다.</li>
<li>도착지에서 : 담당직원이 어린이가 마중나온 보호자와 만나는 시점까지 동반해 드립니다.<br> ※ 해외 공항 사정상 한국어 가능 직원을 배정하기 어려울 수 있습니다.</li>
</ul> 
<div class="gray_box mar_to50">
<h5>유의사항</h5>
<ul class="list_type2">
<li>출발할 때와 도착할 때는 반드시 보호자와 함께 공항에 나오셔야 합니다.</li>
<li>사전에 신청하지 않으시고 출발 당일 신청 시에는 여행이 불가할 수도 있습니다.</li>
<li>공항에서 신청 시 필요서류 구비 여부에 따라 서비스가 제공되지 않을 수도 있습니다.</li>
<li>또한 필요한 UM 서류 (UM 여행신청서, 보호자 서약서)를 작성하시면 됩니다.</li>
<li>동 서비스는 아시아나항공이 직접 운항하는 구간에서만 이용 가능하며, 타 항공사로 연결되는 경우에는 접수가 불가능합니다. (공동운항편 이용 불가)</li>
<li>어린이 고객의 안전을 고려하여 환승 시간이 6시간 이내인 경우에만 제공 가능합니다.</li>
<li>동반 보호자(성인)와 탑승 클래스가 다른 경우에도 신청이 필요합니다.</li>
</ul></div> </dd> </dl></div><dl class="line_row"> <dt> <span class="tit">이용금액</span> </dt> <dd> 
<ul class="list_type2">
<li>국내선 : 성인 정상운임 100% 적용</li>
<li>국제선 : 성인 운임 + 서비스 구간당 USD 150 또는 15,000 마일리지 지불</li>
</ul> </dd> </dl>
<h4>서비스 신청방법 및 국가 규정</h4>
<div class="tab_area pc_type02">
<div class="tab_indicator">
<ul>
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">서비스 신청방법 및 절차</a></li>
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">필리핀 UM 규정</a></li>
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">베트남 UM 규정</a></li>
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 3" :aria-selected="tabs[&quot;tab-0&quot;] === 3">몽골 UM 규정</a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0">
<h4 class="hidden">서비스 신청방법 및 절차</h4>
<div class="icon_row type01 bor_gray">
<ul>
<li>
<div class="ico_wrap"><span class="num">01</span><span class="icoset_m tourprepare ico_hpct_05"></span></div> 
<div class="txt_wrap"><dl> <dt>UM 서비스 신청</dt> <dd> 
<ul class="list_type2">
<li>여행 출발 24시간 전까지 아시아나 예약센터를 통해 서비스를 신청하신 후 확인을 받으시기 바랍니다.</li>
<li>신청 시 출/도착지에서 어린이를 배웅/마중하실 보호자의 정확한 인적 사항과 연락처(주소, 전화번호)를 알려 주시기 바랍니다</li>
</ul></dd></dl></div></li>
<li>
<div class="ico_wrap"><span class="num">02</span><span class="icoset_m tourprepare ico_hpct_06"></span></div> 
<div class="txt_wrap"><dl> <dt>UM 신청서 작성</dt> <dd> <button type="button" data-cms-url="CM201802220000728479" data-cms-target="_blank" title="새 창 열림" class="btn_down mar_le10" @click.prevent="go(&quot;/C/KR/KO/contents/unaccompanied-minor&quot;)" href="/guide/unaccompanied-minor">UM 신청서 다운</button></dd></dl></div></li>
<li>
<div class="ico_wrap"><span class="num">03</span><span class="icoset_m tourprepare ico_hpct_08"></span></div> 
<div class="txt_wrap">
<p class="fsz_23 mar_to20">출발지 공항에서 신청서 제출(탑승수속 카운터)</p></div></li>
<li>
<div class="ico_wrap"><span class="num">04</span><span class="icoset_m tourprepare ico_hpct_07"></span></div> 
<div class="txt_wrap">
<p class="fsz_23 mar_to20">신청 접수 완료</p></div></li>
<li>
<div class="ico_wrap"><span class="num">05</span><span class="icoset_m tourprepare ico_hpct_09"></span></div> 
<div class="txt_wrap">
<p class="fsz_23 mar_to20">도착지에서 공항 직원 안내(마중객 대기장소)</p></div></li>
</ul></div>
<div class="gray_box">
<div class="cont">
<h5 class="fl">서비스 안내</h5>
<div class="list_wrap">
<ul class="list_type2">
<li>아시아나 예약영업센터 <strong class="nation_hidden nation_KR">: <span>1588-8000(02-2669-8000)</span></strong> <strong class="nation_hidden nation_CN">: <span>+86-10-8451-0101(중국 내 : 400-650-8000)</span></strong></li>
</ul></div></div></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1">
<h4 class="hidden">필리핀 UM 규정</h4>
<ul class="list_type2">
<li>필리핀 입국 시 부모 중 1인 이상과 동반하지 않는 만 15세 미만의 어린이는 필리핀 법무당국에서 요구하는 WEG(Waiver of Exclusion Ground)규정에 따라 필요한 서류 및 수수료를 준비하셔야 합니다.</li>
<li>규정을 위반할 경우 입국이 불허할 수 있으니 이점 유의하시기 바랍니다.</li>
</ul>
<h5 class="mar_to30">필요한 서류</h5>
<div class="icon_wrap type04 col3 mar_to20">
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_10"></span>
<p class="tit">여권</p></div></div>
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_11"></span>
<p class="tit">왕복 항공권</p></div></div>
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_12"></span>
<p class="tit">어린이 손님 및 보호자의 여권 사본</p></div></div></div>
<div class="icon_wrap type04 col3 mar_to20">
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_13"></span>
<p class="tit">공인된 영문 부문 부모님 동의서</p></div></div>
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_14"></span>
<p class="tit">영문 주민등록등본</p></div></div>
<div class="group">
<div class="box_area"><span class="icoset_m tourprepare ico_hpct_15"></span>
<p class="tit">WEG 신청서 및 수수료</p>
<p class="desc">(입국 시 서류 작성)</p></div></div></div>
<div class="gray_box mar_to50">
<h5>유의사항</h5>
<ul class="list_type2">
<li>아버지와 동행하는 경우 : 만 15세 미만의 어린이가 성(姓)이 같은 아버지와 입국 시 추가 서류 불필요</li>
<li>어머니와 동행하는 경우 : 만 15세 미만의 어린이가 아버지 없이 어머니와 여행하는 경우 가족임을 증명할 수 있는 서류 필요<br> (어머니와 자녀의 관계가 표시된 영문 주민등록등본 혹은 번역 공증된 가족관계증명서 대체 가능)</li>
<li>아래 비자를 보유한 경우에는 WEG 불요하며 유효한 비자로 어린이 단독 입국이 가능 
<ul>
<li><span class="col_brown">Immigrant Visas</span><br> Quota Immigration Visa / 13(a) Non-Immigration Visa / 13(e) Returning Resident Visa / TRV (Temporary Resident Visa)</li>
<li><span class="col_brown">Special Resident Visas</span><br> Special Investor's Resident Visa (SIRV) / Special Visa for Employment Generation (SVEG) /Special Resident Retiree's Visa (SRRV)</li>
<li><span class="col_brown">Special Non-Immigrant Visa</span><br> 47(a)(2) Special Non-Immigrant Visa (PEZA)</li>
<li><span class="col_brown">Work Visa</span><br> 9(g) or Pre-arranged Employment Visa / 9(d) or Treaty Traders Visa47(a)(2) Special Non-Immigrant Visa (PEZA)</li>
</ul></li>
<li>자세한 내용은 주한 필리핀 대사관 홈페이지 및 필리핀 이민국 홈페이지를 참고해 주시기 바랍니다.<br>
 <a href="http://www.philembassy-seoul.com/consular-kor.asp#pt13" rel="noopener noreferrer" target="_blank" title="새 창 열림" class="btn_arrow">주한 필리핀 대사관 영사 서비스</a> <a href="http://www.immigration.gov.ph/faqs/waiverforexclusion-ground" rel="noopener noreferrer" target="_blank" title="새 창 열림" class="btn_arrow mar_le10">필리핀 이민국 홈페이지</a> <a href="http://www.philembassy-seoul.com/process/download.asp?file=/forms/AFFIDAVIT%20OF%20SUPPORT%20and%20CONSENT.pdf" rel="noopener noreferrer" target="_blank" title="새 창 열림" class="btn_arrow mar_le10">15세 미만 부모 미동반 동의서</a> <a href="#" class="btn_arrow mar_le10" @click.prevent="">UM을 위한 필리핀 입국절차 안내서 다운</a></li>
</ul></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2">
<ul class="list_type2">
<li>만 14세 미만 승객이 부모 또는 보호자 없이 혼자 베트남에 입국하려는 경우, 비동반 소아 서비스를 신청해야 입국이 가능합니다.</li>
</ul></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }" v-show="tabs[&quot;tab-0&quot;] === 3">
<ul class="list_type2">
<li>18세 미만의 몽골 국적 미성년자는 몽골 출국 시 UM 서비스 신청이 불가능합니다.<br>(몽골 외 국적의 18세 미만 미성년자는 UM 서비스 신청 가능)</li>
<li>18세 미만의 몽골 국적 미성년자가 부모 이외 보호자와 몽골 출국 시 공증된 부모 동의서(위임장)를 준비하셔야 합니다 (몽골어 혹은 영어).<br>부모 동의서(위임장)는 필수 사항이며, 공증이 안된 부모 동의서(위임장) 지참 시 출국이 불허될 수 있으니 이점 유의하시기 바랍니다.</li>
</ul></div></div></div>
<!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
