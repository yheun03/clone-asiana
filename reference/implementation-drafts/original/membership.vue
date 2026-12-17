<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="회원안내" :tabs='["회원제도/가입","우수회원 승급/자격 유지 기준","우수회원 등급별 혜택","우수회원 자격 유지기간","스타얼라이언스 회원안내","가족 마일리지 합산 및 마일리지 양도"]'>
<!--  CM201802220000728397 --><!--  [CMS] contents wrap -->

<h4 class="hidden">회원제도/가입</h4>
<ul class="list_type2"> 
<li>아시아나클럽은 아시아나항공의 상용 고객 우대 프로그램(Frequent Flyer Program)으로 아시아나클럽 회원이 되시면 아시아나항공 및 제휴사를 이용하실 때마다 마일리지를 적립하실 수 있으며 적립된 마일리지로 마일리지 항공권 이용 등이 가능합니다.</li> 
</ul>
<div class="title_wrap_type3"> 
<h4 class="fl">아시아나클럽 회원제도</h4> </div>
<ul class="list_type2"> 
<li>아시아나클럽에 신규 가입하시면 실버회원(일반회원)이 되며, 항공 탑승 및 아시아나 제휴카드 이용 실적에 따라 골드, 다이아몬드, 다이아몬드 플러스, 플래티늄 회원으로 승급됩니다.</li> 
</ul>
<div class="mar_to20 mar_b50"> <button type="button" class="btn_down">회원안내서 다운로드</button> <button type="button" class="btn_popup" id="btn_asiana_rule" @click.prevent="popup = &quot;asiana_rule&quot;">아시아나클럽 일반규정</button> </div>
<div class="tab_area pc_type02"> 
<div class="tab_indicator"> 
<ul class="col05"> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"> <a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">실버</a> </li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">골드</a> </li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">다이아몬드</a> </li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }"> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 3" :aria-selected="tabs[&quot;tab-0&quot;] === 3">다이아몬드 플러스</a> </li> 
<li class="" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }"> <a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 4" :aria-selected="tabs[&quot;tab-0&quot;] === 4">플래티늄</a> </li> 
</ul> </div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<h4 class="hidden">실버</h4> <dl class="line_row bg_gray"> <dt> <span class="ico_clubgrade_big silver">실버</span> </dt> <dd> 
<ul class="list_type2"> 
<li class="no_bullet">아시아나클럽 회원으로 신규 가입하시게 되면 실버회원 자격을 드립니다. <br> 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나 신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내 면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.</li> 
<li class="no_bullet"> <a href="/guide/membership" class="btn_arrow class_benefit" data-cms-url="CM201802220000728399" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)">등급별 혜택 자세히보기</a> </li> 
</ul> </dd> </dl> 
<div class="line_row_wrap bor_no"> <dl class="line_row"> <dt> <span class="tit">회원 조건</span> </dt> <dd> 
<ul class="list_type2"> 
<li class="no_bullet">연령제한 없이 누구나 가입 가능합니다. <br> 만 12세 미만 어린이는 매직마일즈 회원으로 가입되며, 만 12세가 되면 아시아나클럽 회원으로 자동전환됩니다.</li> 
</ul> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">혜택</span> </dt> <dd> 
<ul class="list_type2"> 
<li>적립된 마일리지로 마일리지 항공권 이용 및 좌석승급이 가능합니다.</li> 
<li>제휴사의 다양한 할인 혜택과 마일리지 적립이 가능합니다.</li> 
<li>아시아나클럽 e-newsletter를 통해 회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로 보내드립니다.</li> 
<li>홈페이지 또는 아시아나클럽 서비스센터를 통해 이메일을 등록해 주시기 바랍니다.</li> 
<li>마일리지 유효기간은 탑승일 또는 적립일로부터 10년입니다.</li> 
</ul> </dd> </dl> </div> 
<div class="title_wrap_type3"> 
<h4 class="fl">매직마일즈</h4> </div> 
<p class="txt_sub">만 12세 미만의 어린이를 위한 프로그램으로 아시아나항공 및 제휴항공사를 탑승하여 마일리지를 적립할 수 있으며 적립된 마일리지로 항공권을 발급하실 수 있습니다.</p> 
<h5 class="title_type1">회원안내</h5> 
<p class="txt_sub">매직마일즈 회원이 만 12세가 되면 아시아나클럽 회원으로 자동 전환됩니다.</p> 
<p class="txt_sub">매직마일즈 회원의 탑승실적은 우수회원승격에 반영되지 않으며 실버회원(만 12세)으로 전환 후 우수회원승격 대상에 포함됩니다.</p> 
<p class="txt_sub"> 소아할인 항공권으로 항공 탑승 시, 성인의 75%에 해당하는 마일리지가 적립되며, 마일리지 사용 시에도 성인의 75%에 해당하는 마일리지가 공제됩니다. <br> (단, 매직마일즈 회원이더라도 성인운임 항공권으로 탑승하는 경우, 구입한 항공권 기준으로 마일리지가 적립됩니다.) </p> 
<div class="title_wrap_type3"> 
<h4 class="fl">아시아나클럽 회원가입</h4> </div> 
<h5 class="title_type1">가입안내</h5> 
<p class="txt_sub">아시아나클럽은 연령제한 없이 누구나 가입 가능하며 가입비 및 연회비가 없습니다. 만 12세미만 어린이는 매직마일즈 회원으로 가입됩니다.</p> 
<p class="txt_sub">회원이 되시면 아시아나항공 및 제휴사를 이용하실 때마다 마일리지를 적립하실 수 있으며 적립된 마일리지로 마일리지 항공권 이용 등이 가능합니다.</p> 
<div class="join_info_wrap"> 
<div class="info_box"> 
<div class="txt_area"> <dl> <dt></dt> <dd>아시아나항공 홈페이지(flyasiana.com), 모바일 홈페이지(m.flyasiana.com), 아시아나항공 어플리케이션을 통해 회원가입 시 디지털 회원카드가 발급됩니다.</dd> <dd> <button type="button" class="btn_XS white" data-cms-url="CM201802220000728459" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)" href="/guide/membership">회원가입</button> </dd> </dl> </div> 
<div class="cont_area"> 
<ul class="icon_cont_list col3"> 
<li> 
<p class="icon homepage">홈페이지</p> </li> 
<li> 
<p class="icon mweb">아시아나항공 모바일웹</p> </li> 
<li> 
<p class="icon asiana_app">아시아나항공 App</p> </li> 
</ul> </div> </div> </div> </div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<h4 class="hidden">골드</h4> <dl class="line_row bg_gray"> <dt> <span class="ico_clubgrade_big gold">골드</span> </dt> <dd> 
<ul class="list_type2 mar_ri30"> 
<li class="no_bullet">아시아나클럽 골드회원이 되시면 스타얼라이언스 실버회원의 자격을 부여받으시게 되며, 전용 체크인 카운터 이용 등 특별한 혜택을 받으실 수 있습니다. 또한, 아시아나항공 및 스타얼라이언스 항공편을 탑승 하시거나 신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및 스타얼라이언스항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.</li> 
<li class="no_bullet"> <a href="/guide/membership" class="btn_arrow class_benefit" data-cms-url="CM201802220000728399" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)">등급별 혜택 자세히보기</a> </li> 
</ul> </dd> </dl> 
<div class="line_row_wrap bor_no"> <dl class="line_row"> <dt><span class="tit">회원 조건</span> </dt> <dd> 
<ul class="list_type2"> 
<li>자격조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 2만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 30회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 1만 5천 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 2만 마일 적립</li> 
</ul> </li> 
<li class="mar_to20">자격 유지 조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 1만 5천 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공편 20회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 1만 마일 이상 이면서 아시아나 제휴카드 이용 실적과 합하여 1만 5천 마일 적립</li> 
</ul> </li> 
<li class="no_bullet base_data"> * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원 자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다. </li> 
<li class="no_bullet base_data"> <dl> <dt>* 기준일 :</dt> <dd>2008년 09월 30일까지 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 매 짝수년 11월 1일 <br>
 2008년 10월 01일 이후 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 가입일</dd> </dl> </li> 
<li class="mar_to20">자격유지 기간 
<ul> 
<li>기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로 우수회원 자격을 부여합니다.</li> 
<li>24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기 승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.</li> 
<li>자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및 아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기 승급 기간 중의 탑승 및 아시아나 제휴카드 이용 실적은 회원 자격 평가에 반영되지 않습니다.</li> 
<li class="nobul">* 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’ 기준으로 회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한 다음날부터 적용됩니다.</li> 
</ul> </li> 
</ul> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">혜택</span> </dt> <dd> <dl> <dt class="fo_bol">여행 계획 시</dt> <dd> 
<ul class="list_type2"> 
<li>대기 예약시 우선권 부여</li> 
<li class="no_bullet">좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면 우선적으로 예약을 확정해 드립니다.</li> 
<li>아시아나클럽 e-newsletter</li> 
<li class="no_bullet">회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로 e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽 서비스센터로 이메일을 등록해 주시기 바랍니다.</li> 
</ul> </dd> </dl> <dl> <dt class="fo_bol">공항서비스</dt> <dd> 
<ul class="list_type2"> 
<li>체크인 카운터 이용</li> 
<li class="no_bullet">골드회원께서는 공항에서 골드회원 전용카운터를 이용하실 수 있습니다. 단, 골드회원 전용카운터가 있는 공항에 한합니다.</li> 
<li>수하물 우선처리</li> 
<li class="no_bullet">골드회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다. <br> 단, 골드회원 전용카운터가 있는 공항에 한합니다.</li> 
<li>수하물 무게 추가 허용(개수 추가 불가)</li> 
<li class="no_bullet">골드회원께서는 클래스별 수하물 허용량 외 9kg의 추가 수하물을 무료로 가지고 가실 수 있습니다. 단, 아시아나항공 탑승편에 한합니다. 자세한 사항은 예시 보기 란을 확인 부탁 드립니다. 
<div class="mar_to20"> <button type="button" class="btn_XS white" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage?tabId=tab_03&quot;)">회원등급별 무료수하물 허용량</button> </div> </li> 
<li class="mar_to30">대기 탑승 시 우선권 부여</li> 
<li class="no_bullet">골드회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유 좌석이 생기면 우선적으로 좌석을 배정해 드립니다. 단, 국제선 마일리지 항공권에는 해당하지 않습니다.</li> 
</ul> </dd> </dl> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">특별혜택</span> </dt> <dd> <dl> <dt>우수회원 탑승보너스 마일 제공 (5%)</dt> <dd> 
<ul class="list_type2"> 
<li>아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지 않습니다.</li> 
<li>아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는 마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사 이용 시에는 제공되지 않습니다.</li> 
<li>일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로 추가제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라 적립되는 마일리지를 기준으로 제공됩니다.</li> 
</ul> </dd> </dl> <dl> <dt>라운지 쿠폰 (2매)</dt> <dd> 
<ul class="list_type2"> 
<li>본인만 사용가능하나, 쿠폰을 추가 사용하실 경우 아시아나항공 정기 운항편으로 본인과 함께 동반여행하시는 1인에 한하여 라운지를 이용하실 수 있습니다.</li> 
<li>라운지 쿠폰의 유효기간은 승급일로부터 1년입니다.</li> 
</ul> </dd> </dl> <dl> <dt><b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b></dt> <dd> 
<ul class="list_type2"> 
<li>2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이 제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터 우수회원 고객님께서는 대한항공 프레스티지 라운지에서 쿠폰을 이용하실 수 있습니다. </li> 
</ul> </dd> </dl> </dd> </dl> </div> </div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2"> 
<h4 class="hidden">다이아몬드</h4> <dl class="line_row bg_gray"> <dt> <span class="ico_clubgrade_big diamond">다이아몬드</span> </dt> <dd> 
<ul class="list_type2 mar_ri30"> 
<li class="no_bullet">아시아나클럽 다이아몬드 회원이 되시면 스타얼라이언스 골드회원의 자격을 부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전 세계 스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수 있습니다. 또한, 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나 신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내 면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.</li> 
<li class="no_bullet"> <a href="/guide/membership" class="btn_arrow class_benefit" data-cms-url="CM201802220000728399" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)">등급별 혜택 자세히보기</a> </li> 
</ul> </dd> </dl> 
<div class="line_row_wrap bor_no"> <dl class="line_row"> <dt> <span class="tit">회원 조건</span> </dt> <dd> 
<ul class="list_type2"> 
<li>자격조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 4만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 50회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 3만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 4만 마일 적립</li> 
</ul> </li> 
<li class="mar_to20">자격 유지 조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 3만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 30회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 2만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 3만 마일 적립</li> 
</ul> </li> 
<li class="no_bullet base_data"> * BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원 자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다. </li> 
<li class="no_bullet base_data"> <dl> <dt>* 기준일 :</dt> <dd>2008년 09월 30일까지 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 매 짝수년 11월 1일 <br>
 2008년 10월 01일 이후 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 가입일</dd> </dl> </li> 
<li class="mar_to20"> 자격유지 기간 
<ul> 
<li>기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로 우수회원 자격을 부여합니다. 단, 탑승실적 미충족 시 차 하위 등급으로 변경됩니다. (2014년 1월 1일부)</li> 
<li>24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기 승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.</li> 
<li>자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및 아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기 승급 기간 중의 탑승 및 제휴카드 이용 실적은 회원 자격 평가에 반영되지 않습니다.</li> 
<li class="nobul">* 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’ 기준으로 회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한 다음날부터 적용됩니다.</li> 
</ul> </li> 
</ul> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">혜택</span> </dt> <dd> <dl> <dt class="fo_bol">여행 계획 시</dt> <dd> 
<ul class="list_type2"> 
<li>대기 예약시 우선권 부여</li> 
<li class="no_bullet">좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면 우선적으로 예약을 확정해 드립니다.</li> 
<li>아시아나클럽 e-newsletter</li> 
<li class="no_bullet">회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로 e-newsletter를 통해 보내드립니다. <br> 홈페이지 또는 아시아나클럽 서비스센터로 이메일을 등록해 주시기 바랍니다.</li> 
<li>다이아몬드 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이 2014.11.07일부로 '양도 가능한 가족구성원 이내'로 그 범위가 변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서 적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및 해당 마일 소진시까지 타인명의 마일리지 양도 발급이 가능합니다.</li> 
</ul> </dd> </dl> <dl> <dt class="fo_bol">공항서비스</dt> <dd> 
<ul class="list_type2"> 
<li>체크인 카운터 이용</li> 
<li class="no_bullet">회원님의 이용좌석에 관계없이 다이아몬드회원께서는 공항에서 다이아몬드회원 전용카운터(없는 경우 비즈니스 클래스 카운터)를 이용하실 수 있습니다. 일부 공항의 경우 현지 사정상 비즈니스 클래스 카운터 이용이 제한될 수 있음을 양해해 주시기 바랍니다.</li> 
<li>수하물 우선처리</li> 
<li class="no_bullet">다이아몬드 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.</li> 
<li>무료 수하물 추가허용</li> 
<li class="no_bullet">다이아몬드 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은 탑승 클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수 있습니다. 단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편 탑승시에는 회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수 있습니다.</li> 
<li class="no_bullet">* 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능 <button type="button" class="btn_XS white" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage?tabId=tab_03&quot;)">회원등급별 무료수하물 허용량</button> </li> 
<li class="mar_to30">라운지 이용</li> 
<li class="no_bullet">국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외 스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해 이용하실 수 있습니다. 단, 회원 및 동반자 모두 아시아나항공&nbsp;동일 편명 또는 스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며 동반자 1인은 반드시 동행하셔야 합니다. 이용하실 때 다이아몬드 회원 카드와 아시아나항공 혹은 스타얼라이언스 회원사 탑승권을 제시해주시면 됩니다. 단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만 이용 가능하며 공항 사정에 따라 일부 공항에서는 라운지 서비스가 제공되지 않을 수 있습니다.</li> 
<li class="mar_to30"><b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b></li> 
<li class="no_bullet">2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이 제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터 우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수 있습니다. (동일 편명 탑승 동반자 1인 포함) 
<table class="table_list"> 
<colgroup> 
<col style="width: 32%;"> 
<col style="width: 32%;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col" class="alC">국내 아시아나 라운지</th> 
<th scope="col" class="alC">인천공항 제2여객터미널 대한항공 라운지</th> 
<th scope="col" class="alC">해외 라운지</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td scope="row">비즈니스 라운지</td> 
<td scope="row">프레스티지 라운지</td> 
<td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type3"> 
<li class="no_bullet">* 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스 라운지 이용</li> 
</ul> </li> 
<li>대기 탑승 시 우선권 부여</li> 
<li class="no_bullet">다이아몬드회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유 좌석이 생기면 우선적으로 좌석을 배정해 드립니다. 단, 국제선 마일리지 항공권에는 해당하지 않습니다.</li> 
</ul> </dd> </dl> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">특별혜택</span> </dt> <dd> <dl> <dt>우수회원 탑승보너스 마일 제공 (10%)</dt> <dd> 
<ul class="list_type2"> 
<li>아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지 않습니다.</li> 
<li>아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는 마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사 이용 시에는 제공되지 않습니다.</li> 
<li>일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로 추가제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라 적립되는 마일리지를 기준으로 제공됩니다.</li> 
<li>적립마일리지 유효기간 (12년)</li> 
<li class="no_bullet">항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타 마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.</li> 
</ul> </dd> </dl> </dd> </dl> </div> </div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }" v-show="tabs[&quot;tab-0&quot;] === 3"> 
<h4 class="hidden">다이아몬드 플러스</h4> <dl class="line_row bg_gray"> <dt> <span class="ico_clubgrade_big diamondP">다이아몬드 플러스</span> </dt> <dd> 
<ul class="list_type2 mar_ri30"> 
<li class="no_bullet">아시아나클럽 다이아몬드플러스 회원이 되시면 스타얼라이언스 골드회원으로서의 자격을 부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전세계 스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수 있습니다. 또한 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나 신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.</li> 
<li class="no_bullet"> <a href="/guide/membership" class="btn_arrow class_benefit" data-cms-url="CM201802220000728399" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)">등급별 혜택 자세히보기</a> </li> 
</ul> </dd> </dl> 
<div class="line_row_wrap bor_no"> <dl class="line_row"> <dt> <span class="tit">회원 조건</span> </dt> <dd> <dl> <dt>자격유지기간 - 24개월</dt> <dd> 
<ul class="list_type2"> 
<li>자격조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 10만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 100회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 7만 5천 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 10만 마일 적립</li> 
</ul> </li> 
<li class="mar_to20">자격 유지 조건</li> 
<li class="no_bullet"> <em class="col_brown">기준일로부터</em> 매 24개월간 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 7만 5천 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공편 60회 탑승</li> 
<li class="nobul" style="text-indent: -18px;">3) 아시아나항공편 및 스타얼라이언스 항공편 탑승 마일이 5만 마일 이상이면서 아시아나 제휴카드 이용 실적과 합하여 7만 5천 마일 적립</li> 
</ul> </li> 
<li class="no_bullet base_data"> <dl> <dt>* 기준일 :</dt> <dd>2008년 09월 30일까지 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 매 짝수년 11월 1일 <br>
 2008년 10월 01일 이후 가입한 회원 <span class="icon_arrow"> <span class="hidden"> 에서 </span> </span> 가입일</dd> </dl> </li> 
<li class="mar_to20">자격유지 기간 
<ul> 
<li>기준일로부터 매 24개월간의 탑승 및 아시아나 제휴카드 이용 실적으로 우수회원 자격을 부여합니다.</li> 
<li>24개월이 되기 전에 자격 기준 도달 시 조기 승급 혜택을 드리며, 조기 승급 시에는 ‘조기승급 기간+24개월’ 간 우수회원 자격이 유지됩니다.</li> 
<li>자격 유지 기간 만료 시에는 만료 시점부터 과거 24개월의 탑승 및 아시아나 제휴카드 이용 실적으로 새로운 회원 등급을 부여하고, 조기 승급 기간 중의 탑승 및 제휴카드 이용 실적은 회원 자격 평가에 반영되지 않습니다.</li> 
<li class="nobul">* 항공 탑승은 ‘탑승일’ 기준, 아시아나 제휴 카드는 ‘적립일’ 기준으로 회원 자격 평가에 반영되며, 우수회원 승급은 우수회원 승급 조건을 충족한 다음날부터 적용됩니다.</li> 
</ul> </li> 
</ul> </dd> </dl> <dl> <dt>자격유지기간 - 평생</dt> <dd> 
<ul class="list_type2"> 
<li>자격조건</li> 
<li class="no_bullet"> <em class="col_brown">최초 가입일로부터</em> 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 50만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 500회 탑승</li> 
</ul> </li> 
<li>자격유지 기간</li> 
<li class="no_bullet">평생</li> 
<li class="no_bullet">* BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원 자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다. </li> 
<li class="no_bullet">* 우수회원 승급은 탑승일 기준으로 우수회원 승격기준을 충족하신 다음 날에 반영됩니다.</li> 
</ul> </dd> </dl> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">혜택</span> </dt> <dd> <dl> <dt class="fo_bol">여행 계획 시</dt> <dd> 
<ul class="list_type2"> 
<li>대기 예약시 우선권 부여</li> 
<li class="no_bullet">좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면 우선적으로 예약을 확정해 드립니다.</li> 
<li>마일리지 성수기 추가 공제 면제</li> 
<li class="no_bullet">마일리지 성수기에 여행을 하실 경우에 별도의 추가 마일리지 공제 없이 여행하실 수 있습니다. 단, 다이아몬드플러스 회원 계좌에서 공제할 경우에만 적용됩니다.</li> 
<li>아시아나클럽 e-newsletter</li> 
<li class="no_bullet">회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로 e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽 서비스센터로 이메일을 등록해 주시기 바랍니다.</li> 
<li>다이아몬드플러스 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이 2014.11.07일부로 '양도 가능한 가족구성원 이내로 그 범위가 변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서 적립하신 마일리지에 대해서는 다이아몬드 등급 이상 유지 및 해당 마일 소진시까지 타인명의 마일리지 양도 발급이 가능합니다.</li> 
</ul> </dd> </dl> <dl> <dt class="fo_bol">공항서비스</dt> <dd> 
<ul class="list_type2"> 
<li>체크인 카운터 이용</li> 
<li class="no_bullet"> 
<ul> 
<li> 차상위 체크인 카운터 이용<br>
 다이아몬드플러스 회원께서는 소지하신 항공권의&nbsp;차상위 체크인&nbsp;카운터를 이용하실 수 있습니다.&nbsp;<br>
 일부 공항의 경우 현지 사정상&nbsp;비즈니스 클래스 카운터&nbsp;이용이 제한될 수 있음을 양해해 주시기 바랍니다.<br> </li> 
<li> 최상위 체크인 카운터 이용<br> 다이아몬드플러스 회원 (유효기간 평생&nbsp;:&nbsp;가입일로부터 50만 마일/ 500회 이상 탑승하신 회원)께서는 최상위 카운터를&nbsp;이용하실 수 있습니다. 												일부 공항의 경우 현지 사정상 비즈니스 클래스 카운터 이용이 제한될 수 있음을 양해해 주시기&nbsp;바랍니다. </li> 
</ul> </li> 
<li>수하물 우선처리</li> 
<li class="no_bullet">다이아몬드플러스 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.</li> 
<li>무료 수하물 추가허용</li> 
<li class="no_bullet">다이아몬드플러스 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은 탑승 클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수 있습니다. 단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편 탑승시에는 회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수 있습니다.</li> 
<li class="no_bullet">* 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능 <button type="button" class="btn_XS white" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage?tabId=tab_03&quot;)">회원등급별 무료수하물 허용량</button> </li> 
<li class="mar_to30">라운지 이용</li> 
<li class="no_bullet">국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외 스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해 이용하실 수 있습니다. <br>
 단, 회원 및 동반자 모두 아시아나항공&nbsp;동일 편명 또는 스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며 동반자 1인은 반드시 동행하셔야 합니다. <br>
 이용하실 때 다이아몬드플러스 회원 카드와 아시아나항공 혹은 스타얼라이언스 회원사 탑승권을 제시해주시면 됩니다. <br> 단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만 이용 가능하며 공항 사정에 따라 일부 공항에서는라운지 서비스가 제공되지 않을 수 있습니다.</li> 
<li class="mar_to30"><b>[인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b></li> 
<li class="no_bullet">2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이 제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터 우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수 있습니다. (동일 편명 탑승 동반자 1인 포함)</li> 
</ul> 
<table class="table_list"> 
<colgroup> 
<col style="width: 32%;"> 
<col style="width: 32%;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col" class="alC">국내 아시아나 라운지</th> 
<th scope="col" class="alC">인천공항 제2여객터미널 대한항공 라운지</th> 
<th scope="col" class="alC">해외 라운지</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td scope="row">비즈니스 라운지</td> 
<td scope="row">프레스티지 라운지</td> 
<td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type3"> 
<li class="no_bullet">* 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스 라운지 이용</li> 
</ul> 
<ul class="list_type2 mar_to30"> 
<li>대기 탑승 시 우선권 부여</li> 
<li class="no_bullet">다이아몬드 플러스회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유 좌석이 생기면 우선적으로 좌석을 배정해 드립니다.<br> 단, 국제선 마일리지 항공권에는 해당하지 않습니다.</li> 
</ul> </dd> </dl> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">특별혜택</span> </dt> <dd> <dl> <dt>우수회원 탑승보너스 마일 제공 (15%)</dt> <dd> 
<ul class="list_type2"> 
<li>아시아나항공이 운항하는 정기편 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지 않습니다.</li> 
<li>아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는 마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사 이용 시에는 제공되지 않습니다.</li> 
<li>일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로 추가 제공되며, 일반석의 경우 항공권 요금 또는 예약 클래스에 따라 적립되는 마일리지를 기준으로 제공 됩니다.</li> 
</ul> </dd> </dl> <dl> <dt>공제마일 할인쿠폰 제공 (2매)</dt> <dd> 
<ul class="list_type2"> 
<li>다이아몬드플러스 회원(유효기간 평생)은 승급일 이후 매 24개월간 아시아나항공 및 스타얼라이언스 항공편 10만 탑승 마일 적립 또는 아시아나항공 100회 탑승시 공제마일 할인쿠폰 2매가 제공됩니다.</li> 
<li>아시아나항공이 운항하는 아시아나항공편의 마일리지 항공권 발권시 10,000마일 할인 또는 좌석 승급 시 50% 할인 중 선택하실 수 있으며 타인양도가 불가합니다.</li> 
<li>본인 마일리지 사용 시 또는 가족마일리지 합산을 통해 본인계좌에서 마일리지 공제 시 사용이 가능합니다.</li> 
<li>할인쿠폰의 유효기간은 승급일로부터 1년입니다.</li> 
</ul> </dd> </dl> <dl> <dt>적립마일리지 유효기간 (12년)</dt> <dd> 
<ul class="list_type2"> 
<li class="no_bullet">항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타 마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.</li> 
</ul> </dd> </dl> </dd> </dl> </div> </div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 4 }" v-show="tabs[&quot;tab-0&quot;] === 4"> 
<h4 class="hidden">플래티늄</h4> <dl class="line_row bg_gray"> <dt> <span class="ico_clubgrade_big platinum">플래티늄</span> </dt> <dd> 
<ul class="list_type2 mar_ri30"> 
<li class="no_bullet">아시아나클럽 플래티늄 회원이 되시면 스타얼라이언스 골드회원으로서의 자격을 부여받으시게 되며, 전용 체크인 카운터 이용, 수하물 우선 처리, 전세계 스타얼라이언스 항공사의 공항 라운지 이용 등 특별한 혜택을 받으실 수 있습니다. 또한 아시아나항공 및 스타얼라이언스 항공편을 탑승하시거나 신용카드, 호텔, 렌터카 등 제휴사를 이용하실 때마다 마일리지를 적립하여 아시아나항공 및 스타얼라이언스 항공 여행을 즐기실 수 있으며, 영화관, 리조트, 인터넷 기내면세점 이용 등 아시아나항공의 다양한 제휴 서비스를 이용하실 수 있습니다.</li> 
<li class="no_bullet"> <a href="/guide/membership" class="btn_arrow class_benefit" data-cms-url="CM201802220000728399" @click.prevent="go(&quot;/C/KR/KO/contents/membership-system-registration&quot;)">등급별 혜택 자세히보기</a> </li> 
</ul> </dd> </dl> 
<div class="line_row_wrap bor_no"> <dl class="line_row"> <dt> <span class="tit">회원 조건</span> </dt> <dd> 
<ul class="list_type2"> 
<li>자격조건</li> 
<li class="no_bullet"> <em class="col_brown">최초 가입일로부터</em> 다음의 어느 한 조건을 충족할 경우 
<ul class="mar_le5"> 
<li class="nobul" style="text-indent: -18px;">1) 아시아나항공편 및 스타얼라이언스 항공편 100만 탑승 마일 적립</li> 
<li class="nobul" style="text-indent: -18px;">2) 아시아나항공 1,000회 탑승</li> 
</ul> </li> 
<li class="no_bullet">* BX(에어부산), RS(에어서울)가 운항하는 아시아나항공 편명에 한해, 우수회원 자격을 위한 탑승 마일리지와 탑승 횟수에 반영됩니다. </li> 
<li>자격유지기간</li> 
<li class="no_bullet">평생</li> 
<li class="no_bullet">* 우수회원 승급은 탑승일 기준으로 우수회원 승격기준을 충족하신 다음 날에 반영됩니다.</li> 
</ul> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">혜택</span> </dt> <dd> <dl> <dt class="fo_bol">여행 계획 시</dt> <dd> 
<ul class="list_type2"> 
<li>개인용 안내 패키지</li> 
<li class="no_bullet">플래티늄회원이 되시면 스타얼라이언스 골드로고가 있는 플래티늄회원 카드와 수하물 우선 처리 서비스를 위한 백 태그 (Bag Tag)를 보내 드립니다.</li> 
<li>대기 예약시 우선권 부여</li> 
<li class="no_bullet">좌석이 만석이 되어 대기 예약을 하신 경우, 여유 좌석이 생기면 우선적으로 예약을 확정해 드립니다.</li> 
<li>마일리지 성수기 추가 공제 면제</li> 
<li class="no_bullet">마일리지 성수기에 여행을 하실 경우에 별도의 추가 마일리지 공제 없이 여행하실 수 있습니다. 단, 다이아몬드플러스 회원 계좌에서 공제할 경우에만 적용됩니다.</li> 
<li>아시아나클럽 e-newsletter</li> 
<li class="no_bullet">회원님의 마일리지 실적, 아시아나 뉴스 및 이벤트 소식 등을 정기적으로 e-newsletter를 통해 보내드립니다. 홈페이지 또는 아시아나클럽 서비스센터로 이메일을 등록해 주시기 바랍니다.</li> 
<li>플래티늄 회원님께 제공되는 타인명의 마일리지 양도 발급 혜택이 2014.11.07일부로 '양도 가능한 가족구성원 이내로 그 범위가 변경되었습니다. 단, 2014.11.06일 시점까지 다이아몬드 회원으로서 적립하신 마일리지에 대해서는 다이아몬드 등급이상 유지 및 해당 마일 소진시까지 타인명의 마일리지 양도 발급이 가능합니다.</li> 
</ul> </dd> </dl> <dl> <dt class="fo_bol">공항서비스</dt> <dd> 
<ul class="list_type2"> 
<li>최상위 체크인 카운터 이용 </li> 
<li class="no_bullet">회원님의 이용좌석에 관계없이 플래티늄 회원께서는 공항에서 최상위 체크인 카운터를 이용하실 수 있습니다.</li> 
<li>수하물 우선처리</li> 
<li class="no_bullet">플래티늄 회원의 수하물은 체크인 하실 때 우선 처리해 드리므로, 목적지에 도착하셨을 때 수하물을 신속히 찾으실 수 있습니다.</li> 
<li>무료 수하물 추가허용</li> 
<li class="no_bullet">플래티늄 회원께서는 클래스별 수하물 허용량 외 1개(최대 중량은 탑승 클래스에 따라 다름)의 추가 수하물을 무료로 가지고 가실 수 있습니다. 단, 아시아나항공 탑승편에 한하며 스타얼라이언스 항공편 탑승시에는 회원사의 규정에 따라 최대 허용 중량이 당사와 다를 수 있습니다.</li> 
<li class="no_bullet">* 이코노미 클래스 탑승 시 골드 혜택(1 Piece 중 9kg 무료) 선택 가능 <button type="button" class="btn_XS white" @click.prevent="go(&quot;/C/KR/KO/contents/free-baggage?tabId=tab_03&quot;)">회원등급별 무료수하물 허용량</button> </li> 
<li class="mar_to30">라운지 이용</li> 
<li class="no_bullet">국내 아시아나 라운지, 인천공항 제2여객터미널 대한항공 라운지, 국내외 스타얼라이언스 회원사 라운지 및 계약라운지를 본인 및 동반자 1인에 한해 이용하실 수 있습니다. 단, 회원 및 동반자 모두 아시아나항공&nbsp;동일 편명 또는 스타얼라이언스 동일 편명을 탑승하시는 경우에만 가능하며 동반자 1인은 반드시 동행하셔야 합니다. 이용하실 때 플래티늄 회원 카드와 아시아나항공 혹은 스타얼라이언스 회원사 탑승권을 제시해주시면 됩니다. 단, 아시아나항공 및 스타얼라이언스 회원사 탑승권 소지 시에만 이용 가능하며 공항 사정에 따라 일부 공항에서는 라운지 서비스가 제공되지 않을 수 있습니다.</li> 
<li class="mar_to30"><b>[아시아나항공 인천공항 제2여객터미널 이전에 따른 라운지 이용 안내]</b></li> 
<li class="no_bullet">2026년 1월 14일부터 아시아나항공의 인천국제공항 운영 터미널이 제2여객터미널로 변경됩니다. 이에 따라 제2여객터미널 이전 시점부터 우수회원 고객님께서는 대한항공 프레스티지 라운지를 이용하실 수 있습니다. (동일 편명 탑승 동반자 1인 포함)</li> 
</ul> 
<table class="table_list"> 
<colgroup> 
<col style="width: 32%;"> 
<col style="width: 32%;"> 
<col style="width: auto;"> 
</colgroup> 
<thead> 
<tr> 
<th scope="col" class="alC">국내 아시아나 라운지</th> 
<th scope="col" class="alC">인천공항 제2여객터미널 대한항공 라운지</th> 
<th scope="col" class="alC">해외 라운지</th> 
</tr> 
</thead> 
<tbody> 
<tr> 
<td scope="row">비즈니스 라운지</td> 
<td scope="row">프레스티지 라운지</td> 
<td>스타얼라이언스 골드(비즈니스) 라운지 및 계약라운지</td> 
</tr> 
</tbody> 
</table> 
<ul class="list_type3"> 
<li class="no_bullet">* 인천공항 제1여객터미널 : 스타얼라이언스 항공편 탑승 시 비즈니스 라운지 이용</li> 
</ul> 
<ul class="list_type2 mar_to30"> 
<li>우선 탑승</li> 
<li class="no_bullet">플래티늄 회원께서는 아시아나항공 이용 좌석에 관계없이 우선 탑승의 혜택을 받으시게 됩니다.</li> 
<li>대기 탑승 시 우선권 부여</li> 
<li class="no_bullet">플래티늄회원께서 예약을 하지 않고 공항에서 대기하시는 경우, 여유 좌석이 생기면 우선적으로 좌석을 배정해 드립니다.<br> 단, 국제선 마일리지 항공권에는 해당하지 않습니다.</li> 
</ul> </dd> </dl> </dd> </dl> <dl class="line_row"> <dt> <span class="tit">특별혜택</span> </dt> <dd> <dl> <dt>우수회원 탑승보너스 마일 제공 (20%)</dt> <dd> 
<ul class="list_type2"> 
<li>아시아나항공 탑승 시 추가 제공되며, 회원자격 평가에는 반영되지 않습니다.</li> 
<li>아시아나항공이 운항하는 아시아나항공편 탑승 시에만 추가로 제공되는 마일리지이며, 당사와 공동 운항하는 항공편 및 비정상 운항으로 타 항공사 이용 시에는 제공되지않습니다.</li> 
<li>일등석/비즈니스석으로 탑승하는 경우에도 실제 비행거리(TPM)를 기준으로 추가제공되며, 일반석의 경우 항공권 예약 클래스에 따라 적립되는 마일리지를 기준으로 제공 됩니다.</li> 
</ul> </dd> </dl> <dl> <dt>승급 후 아시아나항공 10만 마일 탑승시 마다 공제마일 할인쿠폰 제공(2매)</dt> <dd> 
<ul class="list_type2"> 
<li>아시아나항공이 운항하는 아시아나항공편의 마일리지 항공권 발권시 10,000마일 할인 또는 좌석 승급 시 50% 할인 중 선택하실 수 있으며 타인양도가 불가합니다.</li> 
<li>본인 마일리지 사용 시 또는 가족마일리지 합산을 통해 본인계좌에서 마일리지 공제 시 사용이 가능합니다.</li> 
<li>할인쿠폰의 유효기간은 승급일로부터 1년입니다.</li> 
<li>적립마일리지 유효기간 (12년)</li> 
<li class="no_bullet">항공 탑승 마일리지는 ‘탑승일’, 항공 탑승 마일리지를 제외한 기타 마일리지는 ‘적립일’로 부터 유효기간이 계산됩니다.</li> 
</ul> </dd> </dl> </dd> </dl> </div> </div> </div> </div>
<!--  //[CMS] contents wrap -->
</AppOriginalGuide>
</template>
