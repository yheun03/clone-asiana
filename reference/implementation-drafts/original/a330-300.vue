<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0,"tab-1":0,"tab-2":0})
const popup = ref('')
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]' wide>
<div class="title_wrap_type7"> 
<h3>A330-300</h3> 
<div class="right" id="other_airplane_static"> 
<select title="다른 기종" class="white" style="width: 240px;"> 
<option value="0" data-language="com_selectModel">다른 기종 선택</option> 
<option value="CM201672220000728377">A380-800</option> 
<option value="CM201672220000728378">A350-900</option> 
<option value="CM201672220000728380">B777-200ER</option> 
<option value="CM201802220000728382">A330-300</option> 
<option value="CM201906120001140983">A321-neo</option> 
<option value="CM201672220000728383">A321-200</option> 
</select></div></div>
<div class="tab_area pc_type04 seatsMap seatsMap_ko"> 
<div class="tab_indicator"> 
<ul class=""> 
<li data-tabid="tab_01" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">290<span data-language="com_seat">석</span></a></li> 
<li data-tabid="tab_02" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">298<span data-language="com_seat">석</span></a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0"> 
<h4 class="hidden">290<span data-language="com_seat">석</span></h4> 
<div class="tab_area pc_type02 mar_to40"> 
<div class="tab_indicator"> 
<ul class="col02"> 
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-1&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-1&quot;] = 0" :aria-selected="tabs[&quot;tab-1&quot;] === 0">2026년 12월 16일 출발편까지</a></li> 
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-1&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-1&quot;] = 1" :aria-selected="tabs[&quot;tab-1&quot;] === 1">2026년 12월 17일 이후 ~</a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-1&quot;] === 0 }" v-show="tabs[&quot;tab-1&quot;] === 0"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A330-300 290석 정보 아래내용 참조" :src="image(&quot;bcf69b8d-9725-444d-a032-c143d569d2d6.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A330_300_290_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 9개로 전면 2개, 중간 5개, 후면2개</li><li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li><li>갤리6개로 전면 2개, 중간 2개, 후면2개</li><li>유아용 요람 8개 전면 3개, 중간 3개, 후면2개</li><li>아기기저귀교환대는 5개로 중간2개,중간3개</li><li>좌석수는 비즈니스 클래스 30석, 이코노미 클래스 260석이 있다.</li><li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li><li>날개는 14열부터 28열까지 있다</li></ul></div></div></div> 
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
<div class="airplane_seat_class"> 
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t2_layerSeatMap2" data-boxindex="0" @click.prevent="popup = &quot;after_A290_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A330_290seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t2_layerSeatMap3" data-boxindex="1" @click.prevent="popup = &quot;after_A290_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A330_290seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t2_layerSeatMap4" data-boxindex="2" @click.prevent="popup = &quot;after_A290_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A290_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A290_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;A330_298seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A290_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A330_300_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>9,445 km</em></li><li><span class="title">최대운항고도</span><em>12,634 m</em></li><li><span class="title">높이</span><em>16.83 m</em></li><li><span class="title">경제운항속도</span><em>876 km/h</em></li><li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li><li><span class="title">길이</span><em>63.69 m</em></li><li><span class="title">날개 폭</span><em>60.3 m</em></li></ul></div></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-1&quot;] === 1 }" v-show="tabs[&quot;tab-1&quot;] === 1"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A330-300 290석 정보 아래내용 참조" :src="image(&quot;dd6a4d19-9a3e-48e0-ac19-c60d54b2532c.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a330-300_290.png" alt="A330-300 290석 정보 아래내용 참조"> --> 
<div class="hidden"> 
<ul data-language="A330_300_290_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 9개로 전면 2개, 중간 5개, 후면2개</li><li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li><li>갤리6개로 전면 2개, 중간 2개, 후면2개</li><li>유아용 요람 8개 전면 3개, 중간 3개, 후면2개</li><li>아기기저귀교환대는 5개로 중간2개,중간3개</li><li>좌석수는 비즈니스 클래스 30석, 이코노미 클래스 260석이 있다.</li><li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li><li>날개는 14열부터 28열까지 있다</li></ul></div></div></div> 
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
<div class="airplane_seat_class"> 
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t2_layerSeatMap2" data-boxindex="3" @click.prevent="popup = &quot;after_A290_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A330_290seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t2_layerSeatMap3" data-boxindex="4" @click.prevent="popup = &quot;after_A290_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A330_290seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t2_layerSeatMap4" data-boxindex="5" @click.prevent="popup = &quot;after_A290_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A290_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A290_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;A330_298seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A290_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A330_300_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>9,445 km</em></li><li><span class="title">최대운항고도</span><em>12,634 m</em></li><li><span class="title">높이</span><em>16.83 m</em></li><li><span class="title">경제운항속도</span><em>876 km/h</em></li><li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li><li><span class="title">길이</span><em>63.69 m</em></li><li><span class="title">날개 폭</span><em>60.3 m</em></li></ul></div></div></div></div></div> 
<ul class="list_type3 mar_to20" data-language="com_notice"><li>최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질 수 있습니다.</li><li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li><li>일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.</li></ul></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<h4 class="hidden">298<span data-language="com_seat">석</span></h4> 
<div class="tab_area pc_type02 mar_to40"> 
<div class="tab_indicator"> 
<ul class="col02"> 
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-2&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-2&quot;] = 0" :aria-selected="tabs[&quot;tab-2&quot;] === 0">2026년 12월 16일 출발편까지</a></li> 
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-2&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-2&quot;] = 1" :aria-selected="tabs[&quot;tab-2&quot;] === 1">2026년 12월 17일 이후 ~</a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-2&quot;] === 0 }" v-show="tabs[&quot;tab-2&quot;] === 0"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A330-300 298석 정보 아래내용 참조" :src="image(&quot;cecbba9a-4555-41c2-b918-4f04065f6794.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A330_300_298_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 9개 전면 4개,중간 3개,후면 2개</li><li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li><li>갤리 7개로 전면 3개, 중간 1개, 후면3개</li><li>유아용 요람 6개 전면3개 중간 1개, 후면2개</li><li>아기기저귀교환대는 5개로 전면 2개,중간3개</li><li>좌석수는 비즈니스 클래스 30석, 이코노미클래스 268석.</li><li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li><li>날개는 15열부터 29열</li></ul></div></div></div> 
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
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t2_layerSeatMap5" data-boxindex="6" @click.prevent="popup = &quot;after_A298_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A330_290seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t2_layerSeatMap6" data-boxindex="7" @click.prevent="popup = &quot;after_A298_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A330_290seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t2_layerSeatMap7" data-boxindex="8" @click.prevent="popup = &quot;after_A298_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A298_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A298_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;A330_298seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap8" @click.prevent="popup = &quot;after_A298_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A330_300_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>9,445 km</em></li><li><span class="title">최대운항고도</span><em>12,634 m</em></li><li><span class="title">높이</span><em>16.83 m</em></li><li><span class="title">경제운항속도</span><em>876 km/h</em></li><li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li><li><span class="title">길이</span><em>63.69 m</em></li><li><span class="title">날개 폭</span><em>60.3 m</em></li></ul></div></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-2&quot;] === 1 }" v-show="tabs[&quot;tab-2&quot;] === 1"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A330-300 298석 정보 아래내용 참조" :src="image(&quot;7a6a2630-0d73-4f50-a197-01e8f3bdacb9.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a330-300_298.png" alt="A330-300 298석 정보 아래내용 참조"> --> 
<div class="hidden"> 
<ul data-language="A330_300_298_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개</li><li>화장실 9개 전면 4개,중간 3개,후면 2개</li><li>장애인화장실은 4개 전면 2개,중간 1개,후면 1개</li><li>갤리 7개로 전면 3개, 중간 1개, 후면3개</li><li>유아용 요람 6개 전면3개 중간 1개, 후면2개</li><li>아기기저귀교환대는 5개로 전면 2개,중간3개</li><li>좌석수는 비즈니스 클래스 30석, 이코노미클래스 268석.</li><li>이코노미클래스 엑스트라 레그룸 좌석은 10열 AC,DEFG,HK</li><li>날개는 15열부터 29열</li></ul></div></div></div> 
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
<div class="box_seat_class business yellow"><a href="#" class="thumb" id="btn_t2_layerSeatMap5" data-boxindex="9" @click.prevent="popup = &quot;after_A298_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A330_290seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t2_layerSeatMap6" data-boxindex="10" @click.prevent="popup = &quot;after_A298_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A330_290seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t2_layerSeatMap7" data-boxindex="11" @click.prevent="popup = &quot;after_A298_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A298_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A330_290seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A298_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;A330_298seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat">국내선 좌석 안내</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap8" @click.prevent="popup = &quot;after_A298_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A330_300_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>9,445 km</em></li><li><span class="title">최대운항고도</span><em>12,634 m</em></li><li><span class="title">높이</span><em>16.83 m</em></li><li><span class="title">경제운항속도</span><em>876 km/h</em></li><li><span class="title">최대운항시간</span><em>11:04 hr:mn</em></li><li><span class="title">길이</span><em>63.69 m</em></li><li><span class="title">날개 폭</span><em>60.3 m</em></li></ul></div></div></div></div></div> 
<ul class="list_type3 mar_to20" data-language="com_notice"><li>최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질 수 있습니다.</li><li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li><li>일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.</li></ul></div></div></div>
</AppOriginalGuide>
</template>
