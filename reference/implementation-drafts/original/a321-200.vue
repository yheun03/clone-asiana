<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0})
const popup = ref('')
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]' wide>
<div class="title_wrap_type7"> 
<h3>A321-200</h3> 
<div class="right" id="other_airplane_static"> 
<select title="다른 기종" class="white" style="width: 240px;"> 
<option value="0" data-language="com_selectModel">다른 기종 선택</option> 
<option value="CM201802220000728377">A380-800</option> 
<option value="CM201802220000728378">A350-900</option> 
<option value="CM201802220000728380">B777-200ER</option> 
<option value="CM201802220000728382">A330-300</option> 
<option value="CM201906120001140983">A321-neo</option> 
<option value="CM201802220000728383">A321-200</option> 
</select></div></div>
<div class="tab_area pc_type04 seatsMap seatsMap_ko"> 
<div class="tab_indicator"> 
<ul class=""> 
<li data-tabid="tab_01" class="on"><a href="#" title="선택됨" @click.prevent="">174<span data-language="com_seat">석</span></a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate on"> 
<h4 class="hidden">174<span data-language="com_seat">석</span></h4> 
<div class="tab_area pc_type02 mar_to40"> 
<div class="tab_indicator"> 
<ul class="col02"> 
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">2026년 12월 16일 출발편까지</a></li> 
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">2026년 12월 17일 이후 ~</a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A321-200 174석 정보 아래내용 참조" :src="image(&quot;145d5199-9504-40b8-8ec5-a7f9595be301.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A321_200_174_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 4개 전면 1개, 중간 2개,후면 1개</li><li>장애인화장실은 2개 전면 1개,중간 1개</li><li>갤리 4개로 전면 2개, 후면2개 </li><li>유아용 요람 4개 전면 2개, 중간 2개</li><li>아기기저귀 교환대는 4개이며, 전면1개로 중간2개,후면1개</li><li>좌석수는 비즈니스 클래스 12석, 이코노미 클래스 162석이 있다.</li><li>이코노미 엑스트라 레그룸 좌석은 10열 ABC석이 있다.</li><li>날개는 17열부터 25열까지 있다</li></ul></div></div></div> 
<div class="box_airplane_legend"> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="exit" data-language="com_exit">비상구</li> 
<li class="baby" data-language="com_baby">유아용 요람</li> 
<li class="toilet" data-language="com_toilet">화장실</li> 
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet">장애인용 화장실</li> 
<li class="gall" data-language="com_gall">갤리</li> 
<li class="diaper" data-language="com_diaper">아기 기저귀 교환대</li> 
</ul></div> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="business_b" data-language="com_business">비즈니스</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li> 
<li class="restricted_seat" data-language="com_restricted_seat">이용제한석</li> 
<li class="priority_assignment" data-language="com_priority_assignment">소방관,경찰관,군인 우선 배정석</li> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text4">해당 좌석 배치도는 국제선 기준 입니다. 국내선 좌석 배치도는 아래 별도 안내문을 참고해 주시기 바랍니다.</p> 
<p class="text_type2 gray col_gray55 mar_to10" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class"> 
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t3_layerSeatMap2" data-boxindex="0" @click.prevent="popup = &quot;after_A174_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A321_174seat_Business_Image_02.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_t3_layerSeatMap3" @click.prevent="popup = &quot;after_A174_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A321_174seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t3_layerSeatMap4" data-boxindex="1" @click.prevent="popup = &quot;after_A174_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A321_174seat_Economy_Image_02.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A174_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A321neo_188seat_Economy_Image_02.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A174_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap13" @click.prevent="popup = &quot;after_A174_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A321_200_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>5,415 km</em></li><li><span class="title">최대운항고도</span><em>12,131 m</em></li><li><span class="title">높이</span><em>11.76 m</em></li><li><span class="title">경제운항속도</span><em>841 km/h</em></li><li><span class="title">최대운항시간</span><em>6:41 hr:mn</em></li><li><span class="title">길이</span><em>44.51 m</em></li><li><span class="title">날개 폭</span><em>34.1/35.8 m</em></li></ul></div></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A321-200 174석 정보 아래내용 참조" :src="image(&quot;37678612-95e7-460c-839a-643a33f78c10.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a321-200_174.png" alt="A321-200 174석 정보 아래내용 참조" /> --> 
<div class="hidden"> 
<ul data-language="A321_200_174_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 4개 전면 1개, 중간 2개,후면 1개</li><li>장애인화장실은 2개 전면 1개,중간 1개</li><li>갤리 4개로 전면 2개, 후면2개 </li><li>유아용 요람 4개 전면 2개, 중간 2개</li><li>아기기저귀 교환대는 4개이며, 전면1개로 중간2개,후면1개</li><li>좌석수는 비즈니스 클래스 12석, 이코노미 클래스 162석이 있다.</li><li>이코노미 엑스트라 레그룸 좌석은 10열 ABC석이 있다.</li><li>날개는 17열부터 25열까지 있다</li></ul></div></div></div> 
<div class="box_airplane_legend"> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="exit" data-language="com_exit">비상구</li> 
<li class="baby" data-language="com_baby">유아용 요람</li> 
<li class="toilet" data-language="com_toilet">화장실</li> 
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet">장애인용 화장실</li> 
<li class="gall" data-language="com_gall">갤리</li> 
<li class="diaper" data-language="com_diaper">아기 기저귀 교환대</li> 
</ul></div> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="business_b" data-language="com_business">비즈니스</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li> 
<li class="restricted_seat" data-language="com_restricted_seat">이용제한석</li> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text4">해당 좌석 배치도는 국제선 기준 입니다. 국내선 좌석 배치도는 아래 별도 안내문을 참고해 주시기 바랍니다.</p> 
<p class="text_type2 gray col_gray55 mar_to10" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class"> 
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t3_layerSeatMap2" data-boxindex="2" @click.prevent="popup = &quot;after_A174_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A321_174seat_Business_Image_02.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_t3_layerSeatMap3" @click.prevent="popup = &quot;after_A174_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A321_174seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t3_layerSeatMap4" data-boxindex="3" @click.prevent="popup = &quot;after_A174_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A321_174seat_Economy_Image_02.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A174_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A321neo_188seat_Economy_Image_02.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A174_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap13" @click.prevent="popup = &quot;after_A174_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A321_200_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>5,415 km</em></li><li><span class="title">최대운항고도</span><em>12,131 m</em></li><li><span class="title">높이</span><em>11.76 m</em></li><li><span class="title">경제운항속도</span><em>841 km/h</em></li><li><span class="title">최대운항시간</span><em>6:41 hr:mn</em></li><li><span class="title">길이</span><em>44.51 m</em></li><li><span class="title">날개 폭</span><em>34.1/35.8 m</em></li></ul></div></div></div></div></div> 
<ul class="list_type3 mar_to20" data-language="com_notice"><li>최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질 수 있습니다.</li><li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li><li>일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.</li></ul></div></div></div>
</AppOriginalGuide>
</template>
