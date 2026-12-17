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
<h3>A380-800</h3> 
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
<li data-tabid="tab_01" class="on"><a href="#" title="선택됨" @click.prevent="">495<span data-language="com_seat">석</span></a></li> 
</ul></div> 
<div class="tab_container"> 
<div class="tab_cate on"> 
<h4 class="hidden">495<span data-language="com_seat">석</span></h4> 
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
<div class="box_toggle_btn"><button type="button" class="btn_toggle_square">2F</button><button type="button" class="btn_toggle_square on">1F<span class="hidden">선택됨</span></button></div> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"> 
<h5 class="hidden">1F</h5><img alt="A380-800 1층 정보 아래내용 참조" :src="image(&quot;391a3f3e-2745-4143-835d-a45802c59fcf.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A380_800_F1_airplaneInformation"><li>비상구 10개로 전면 2개,중간 4개,후면 4개가 있다.</li><li>화장실 10개로 전면 2개,중간 4개,후면 4개가 있다</li><li>갤리 8개로 중간4개,후면 4개가 있다.</li><li>유아용 요람은8개로 후면 6개, 후면 2개가 있다.</li><li>아기기저귀 교환대는 7개로 전면 1개, 중간3개, 후면 3개가 있다.</li><li>좌석수는 퍼스트 스위트 클래스 12석,이코노미 클래스 417석이 있다.</li><li>이코노미 클래스 엑스트라 레그룸 좌석은 30열 ABC,HJK,31열 DEFG 48열이 있다.</li><li>계단은 2개로 전면1개, 중간1개가 있다.</li><li>날개는1 30열부터 47열까지 있다</li></ul></div></div> 
<div class="airplane_floor"> 
<h5 class="hidden">2F</h5><img alt="A380-800 2층 정보 아래내용 참조" :src="image(&quot;adf704e9-7912-4e58-bce7-29c303e53a23.png&quot;)"> 
<div class="hidden"> 
<ul data-language="A380_800_F2_airplaneInformation"><li>비상구 6개로 전면 2개,중간 2개,후면 2개가 있다.</li><li>화장실 7개로 전면 2개,중간 4개,후면 1개가 있다</li><li>갤리 8개로 중간6개,후면 2개가 있다.</li><li>유아용 요람은2개로 후면 2개가 있다.</li><li>아기기저귀 교환대는 8개로 전면 3개, 중간4개, 후면 1개가 있다.</li><li>좌석수는 비즈니스 스마티움 클래스 66석이 있다.</li><li>이코노미 클래스 엑스트라 레그룸 좌석은 70열 DEFG석이 있다.</li></ul></div></div></div> 
<div class="box_airplane_legend"> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="exit" data-language="com_exit">비상구</li> 
<li class="baby" data-language="com_baby">유아용 요람</li> 
<li class="toilet" data-language="com_toilet">화장실</li> 
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet">장애인용 화장실</li> 
<li class="gall" data-language="com_gall">갤리</li> 
<li class="diaper" data-language="com_diaper">아기 기저귀 교환대</li> 
<li class="stairs" data-language="com_stairs">계단</li> 
</ul></div> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="business_sweet" data-language="com_business_suite">비즈니스 스위트</li> 
<li class="business_smartium" data-language="com_business_smartium">비즈니스 스마티움</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li> 
<li class="duo_a" data-language="com_duo_a">듀오 좌석</li> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class"> 
<div class="box_seat_class firstsuite"><a href="#" class="thumb" id="btn_layerSeatMap1" data-boxindex="0" @click.prevent="popup = &quot;after_A495_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A380-800_First_Suite_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_suite">비즈니스 스위트</span> </a></div> 
<div class="box_seat_class business_smartium"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="1" @click.prevent="popup = &quot;after_A495_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A380-800_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium">비즈니스 스마티움</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_layerSeatMap3" @click.prevent="popup = &quot;after_A495_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="2" @click.prevent="popup = &quot;after_A495_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A380-800_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A495_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div> 
<div class="box_seat_class duo"><a href="#" class="thumb" id="btn_layerSeatMap6" data-boxindex="3" @click.prevent="popup = &quot;after_A495_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy_duo.jpg&quot;)"><span class="txt" data-language="com_duo_a">듀오 좌석</span> </a></div> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A495_layerSeatMap7&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A380_800_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>12,949 km</em></li><li><span class="title">최대운항고도</span><em>13,136 m</em></li><li><span class="title">높이</span><em>24.09 m</em></li><li><span class="title">경제운항속도</span><em>907 km/h</em></li><li><span class="title">최대운항시간</span><em>14:31 hr:mn</em></li><li><span class="title">길이</span><em>72.73 m</em></li><li><span class="title">날개 폭</span><em>79.68 m</em></li></ul></div></div></div> 
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1"> 
<div class="box_airplane_info"> 
<div class="airplane_view"> 
<div class="box_toggle_btn"><button type="button" class="btn_toggle_square">2F</button><button type="button" class="btn_toggle_square on">1F<span class="hidden">선택됨</span></button></div> 
<div class="airplane_seat_info"> 
<div class="airplane_floor on"> 
<h5 class="hidden">1F</h5><img alt="A380-800 1층 정보 아래내용 참조" :src="image(&quot;11c677ba-22eb-48aa-a8fc-8ab7ec49097e.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a380800_1f.png" alt="A380-800 1층 정보 아래내용 참조" /> --> 
<div class="hidden"> 
<ul data-language="A380_800_F1_airplaneInformation"><li>비상구 10개로 전면 2개,중간 4개,후면 4개가 있다.</li><li>화장실 10개로 전면 2개,중간 4개,후면 4개가 있다</li><li>갤리 8개로 중간4개,후면 4개가 있다.</li><li>유아용 요람은8개로 후면 6개, 후면 2개가 있다.</li><li>아기기저귀 교환대는 7개로 전면 1개, 중간3개, 후면 3개가 있다.</li><li>좌석수는 퍼스트 스위트 클래스 12석,이코노미 클래스 417석이 있다.</li><li>이코노미 클래스 엑스트라 레그룸 좌석은 30열 ABC,HJK,31열 DEFG 48열이 있다.</li><li>계단은 2개로 전면1개, 중간1개가 있다.</li><li>날개는1 30열부터 47열까지 있다</li></ul></div></div> 
<div class="airplane_floor"> 
<h5 class="hidden">2F</h5><img alt="A380-800 2층 정보 아래내용 참조" :src="image(&quot;c7459411-e2c3-4817-a73e-338c47da93b1.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_a380800_2f.png" alt="A380-800 2층 정보 아래내용 참조" /> --> 
<div class="hidden"> 
<ul data-language="A380_800_F2_airplaneInformation"><li>비상구 6개로 전면 2개,중간 2개,후면 2개가 있다.</li><li>화장실 7개로 전면 2개,중간 4개,후면 1개가 있다</li><li>갤리 8개로 중간6개,후면 2개가 있다.</li><li>유아용 요람은2개로 후면 2개가 있다.</li><li>아기기저귀 교환대는 8개로 전면 3개, 중간4개, 후면 1개가 있다.</li><li>좌석수는 비즈니스 스마티움 클래스 66석이 있다.</li><li>이코노미 클래스 엑스트라 레그룸 좌석은 70열 DEFG석이 있다.</li></ul></div></div></div> 
<div class="box_airplane_legend"> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="exit" data-language="com_exit">비상구</li> 
<li class="baby" data-language="com_baby">유아용 요람</li> 
<li class="toilet" data-language="com_toilet">화장실</li> 
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet">장애인용 화장실</li> 
<li class="gall" data-language="com_gall">갤리</li> 
<li class="diaper" data-language="com_diaper">아기 기저귀 교환대</li> 
<li class="stairs" data-language="com_stairs">계단</li> 
</ul></div> 
<div class="airplane_seat_legend"> 
<ul> 
<li class="first" data-language="com_firstke">일등석</li> 
<li class="business_smartium" data-language="com_business">비즈니스</li> 
<li class="preferred" data-language="com_extraLegroom">엑스트라 레그룸</li> 
<li class="economy" data-language="com_economy">이코노미</li> 
<li class="front_a" data-language="com_frontZone">프런트 존</li><!--  <li class="duo_a" data-language="com_duo_a"></li> --> 
<li class="disabled_person" data-language="com_disabled_person">장애인 좌석</li> 
<li class="pet_a" data-language="com_pet_a">반려동물 지정좌석</li> 
</ul></div> 
<p class="text_type2 gray col_gray55" data-language="com_flights_text2">동일 기종 내에서도 좌석 수에 따라 내부 구조 및 시트 타입이 상이할 수 있습니다.</p> 
<div class="airplane_seat_class" style="display: none;"> 
<div class="box_seat_class firstsuite"><a href="#" class="thumb" id="btn_layerSeatMap1" data-boxindex="4" @click.prevent="popup = &quot;after_A495_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;A380-800_First_Suite_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_suite">비즈니스 스위트</span> </a></div> 
<div class="box_seat_class business_smartium"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="5" @click.prevent="popup = &quot;after_A495_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;A380-800_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium">비즈니스 스마티움</span> </a></div> 
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_layerSeatMap3" @click.prevent="popup = &quot;after_A495_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom">엑스트라 레그룸</span> </a></div> 
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="6" @click.prevent="popup = &quot;after_A495_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;A380-800_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy">이코노미</span> </a></div> 
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A495_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_frontZone">프런트 존</span> </a></div><!--  <div class="box_seat_class duo">                                              <a href="#none" class="thumb" id="btn_layerSeatMap6" onclick="openLayerPopup('A495_layerSeatMap6');">                                                  <img src="/C/pc/image/sub/img_airplane_economy_duo.jpg"><span class="txt" data-language="com_duo_a"></span>                                              </a>                                         </div> --> 
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A495_layerSeatMap7&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a">반려동물 지정좌석</span> </a></div></div></div></div> 
<div class="airplane_info"> 
<ul data-language="A380_800_information"><li><span class="title">제조사</span><em>에어버스</em></li><li><span class="title">최대운항거리</span><em>12,949 km</em></li><li><span class="title">최대운항고도</span><em>13,136 m</em></li><li><span class="title">높이</span><em>24.09 m</em></li><li><span class="title">경제운항속도</span><em>907 km/h</em></li><li><span class="title">최대운항시간</span><em>14:31 hr:mn</em></li><li><span class="title">길이</span><em>72.73 m</em></li><li><span class="title">날개 폭</span><em>79.68 m</em></li></ul></div></div></div></div></div> 
<ul class="list_type3 mar_to20" data-language="com_notice"><li>최대 운항거리 및 시간은 최대승객 탑승기준으로, 상층풍 및 당일 운항환경에 따라 달라질 수 있습니다.</li><li>예약편에 배정된 항공기는 부득이한 이유로 예고 없이 변경될 수 있습니다.</li><li>일부 좌석은 여유 공간 확보 등의 사유로 다른 좌석에 비해 좌석 공간이 좁을 수 있습니다.</li></ul></div></div></div>
</AppOriginalGuide>
</template>
