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
<h3>A350-900</h3> 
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
<li data-tabid="tab_01" class="on"><a href="#" title="선택됨" @click.prevent="">311<span data-language="com_seat">석</span></a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate on"> 
<h4 class="hidden">311<span data-language="com_seat">석</span></h4> 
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
<div class="airplane_floor on"><img alt="A350-900 정보 아래내용 참조" :src="image(&quot;d46e6ea6-2133-48a1-bfa0-994fefa6bf1e.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A350_900_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개가 있다.</li><li>화장실 9개로 전면 2개,중간 5개,후면 2개가 있다.</li><li>갤리 10개로 전면 3개, 중간 3개,후면 4개가 있다.</li><li>유아용 요람은7개로 전면 2개, 후면 4개, 후면 1개가 있다.</li><li>아기기저귀교환대는 4개로 전면 1개, 중간3개가 있다.</li><li>장애인 화장실은 1개로 중간1개가 있다.</li><li>좌석수는 비즈니스 스마티움 클래스 28석,이코노미 스마티움 36석,이코노미,247석이 있다.</li><li>날개는 10열부터 27열까지 있다.</li></ul></div></div></div> 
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
<li class="business_smartium_a" data-language="com_business_smartium">비즈니스 스마티움</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class"> 
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="0" @click.prevent="popup = &quot;after_A311_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A350-900_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium">비즈니스 스마티움</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A311_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a> 
<p style="margin-top: 3px;" data-language="after_com_smartium_sub01">※ A350 기종 28~31열 좌석은 일반석보다 다리 공간이 4인치 더 넓습니다. (가격은 엑스트라 레그룸 동일)</p></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="1" @click.prevent="popup = &quot;after_A311_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A350-900_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A311_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A311_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A350_900_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>12,156 km</em></li><li><span class="title">최대운항고도</span><em>13,136 m</em></li><li><span class="title">높이</span><em>17.05 m</em></li><li><span class="title">경제운항속도</span><em>907 km/h</em></li><li><span class="title">최대운항시간</span><em>13:37 hr:mn</em></li><li><span class="title">길이</span><em>66.8 m</em></li><li><span class="title">날개 폭</span><em>64.75 m</em></li></ul></div></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"><img alt="A350-900 정보 아래내용 참조" :src="image(&quot;6bbc37cb-b254-43b6-a5ff-db45b492c4ba.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a350-900.png" alt="A350-900 정보 아래내용 참조"> --> 
<div class="hidden"> 
<ul data-language="A350_900_airplaneInformation"><li>비상구 8개로 전면 2개,중간 4개,후면 2개가 있다.</li><li>화장실 9개로 전면 2개,중간 5개,후면 2개가 있다.</li><li>갤리 10개로 전면 3개, 중간 3개,후면 4개가 있다.</li><li>유아용 요람은7개로 전면 2개, 후면 4개, 후면 1개가 있다.</li><li>아기기저귀교환대는 4개로 전면 1개, 중간3개가 있다.</li><li>장애인 화장실은 1개로 중간1개가 있다.</li><li>좌석수는 비즈니스 스마티움 클래스 28석,이코노미 스마티움 36석,이코노미,247석이 있다.</li><li>날개는 10열부터 27열까지 있다.</li></ul></div></div></div> 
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
<li class="business_smartium_a" data-language="com_business">비즈니스</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class"> 
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="2" @click.prevent="popup = &quot;after_A311_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;78d33eac-90f1-48e7-aa0f-23bb2d96ecb4.jpeg&quot;)"><span class="txt" data-language="com_business">비즈니스</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A311_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="3" @click.prevent="popup = &quot;after_A311_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A350-900_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A311_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A311_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A350_900_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>12,156 km</em></li><li><span class="title">최대운항고도</span><em>13,136 m</em></li><li><span class="title">높이</span><em>17.05 m</em></li><li><span class="title">경제운항속도</span><em>907 km/h</em></li><li><span class="title">최대운항시간</span><em>13:37 hr:mn</em></li><li><span class="title">길이</span><em>66.8 m</em></li><li><span class="title">날개 폭</span><em>64.75 m</em></li></ul></div></div></div></div></div> 
<ul class="list_type3 mar_to20" data-language="com_notice"><li>최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질 수 있습니다.</li><li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li><li>일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.</li></ul></div></div></div>
</AppOriginalGuide>
</template>
