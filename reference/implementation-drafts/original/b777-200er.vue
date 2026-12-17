<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const tabs = ref<Record<string, number>>({"tab-0":0,"tab-1":0,"tab-2":0,"tab-3":0,"tab-4":0})
const popup = ref('')
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]' wide>
<div class="title_wrap_type7">
<h3>B777-200ER</h3>
<div class="right" id="other_airplane_static">
<select title="다른 기종" class="white" style="width: 240px;"> 
<option value="0" selected="selected" data-language="com_selectModel">다른 기종 선택</option> 
<option value="CM201802220000728377">A380-800</option> 
<option value="CM201802220000728378">A350-900</option> 
<option value="CM201802220000728380">B777-200ER</option> 
<option value="CM201802220000728382">A330-300</option> 
<option value="CM201906120001140983">A321-neo</option> 
<option value="CM201802220000728383">A321-200</option> 
</select></div></div>
<div class="tab_area pc_type04 seatsMap">
<div class="tab_indicator">
<ul class="">
<li data-tabid="tab_01" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }"><a href="#" title="선택됨" @click.prevent="tabs[&quot;tab-0&quot;] = 0" :aria-selected="tabs[&quot;tab-0&quot;] === 0">300<span data-language="com_seat"></span></a></li>
<li data-tabid="tab_02" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 1" :aria-selected="tabs[&quot;tab-0&quot;] === 1">301<span data-language="com_seat"></span></a></li>
<li data-tabid="tab_03" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 2" :aria-selected="tabs[&quot;tab-0&quot;] === 2">302<span data-language="com_seat_01"></span></a></li>
<li data-tabid="tab_04" class="" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }"><a href="#" @click.prevent="tabs[&quot;tab-0&quot;] = 3" :aria-selected="tabs[&quot;tab-0&quot;] === 3">302<span data-language="com_seat_02"></span></a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 0 }" v-show="tabs[&quot;tab-0&quot;] === 0">
<h4 class="hidden">300<span data-language="com_seat"></span></h4>
<div class="tab_area pc_type02 mar_to40">
<div class="tab_indicator">
<ul class="col02">
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-1&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-1&quot;] = 0" :aria-selected="tabs[&quot;tab-1&quot;] === 0"></a></li>
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-1&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-1&quot;] = 1" :aria-selected="tabs[&quot;tab-1&quot;] === 1"></a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-1&quot;] === 0 }" v-show="tabs[&quot;tab-1&quot;] === 0">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 300석 정보 아래내용 참조" :src="image(&quot;7fbf5b01-38aa-41db-a387-7584081899ca.png&quot;)">
<div class="hidden">
<ul data-language="B777_200ER_300_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business_smartium"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="0" @click.prevent="popup = &quot;after_A300_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-300seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_layerSeatMap3" data-boxindex="1" @click.prevent="popup = &quot;after_A300_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-300seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="2" @click.prevent="popup = &quot;after_A300_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A300_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-1&quot;] === 1 }" v-show="tabs[&quot;tab-1&quot;] === 1">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 300석 정보 아래내용 참조" :src="image(&quot;f5921c61-c9bd-4361-8f0a-c775298ecd90.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_b777-200_c22.png" alt="B777-200 300석 정보 아래내용 참조" /> -->
<div class="hidden">
<ul data-language="B777_200ER_300_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_layerSeatMap2" data-boxindex="3" @click.prevent="popup = &quot;after_A300_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-300seat_Business_Image_01.jpg&quot;)"><span class="txt" data-language="com_business"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_layerSeatMap3" data-boxindex="4" @click.prevent="popup = &quot;after_A300_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-300seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_layerSeatMap4" data-boxindex="5" @click.prevent="popup = &quot;after_A300_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap5" @click.prevent="popup = &quot;after_A300_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div></div></div>
<ul class="list_type3 mar_to20" data-language="com_notice"></ul></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 1 }" v-show="tabs[&quot;tab-0&quot;] === 1">
<h4 class="hidden">301<span data-language="com_seat"></span></h4>
<div class="tab_area pc_type02 mar_to40">
<div class="tab_indicator">
<ul class="col02">
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-2&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-2&quot;] = 0" :aria-selected="tabs[&quot;tab-2&quot;] === 0"></a></li>
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-2&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-2&quot;] = 1" :aria-selected="tabs[&quot;tab-2&quot;] === 1"></a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-2&quot;] === 0 }" v-show="tabs[&quot;tab-2&quot;] === 0">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 301석 정보 아래내용 참조" :src="image(&quot;e82c7836-f2b3-4d55-b43d-7de1b0a76f57.png&quot;)">
<div class="hidden">
<ul data-language="B777_200ER_301_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business_smartium"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t3_layerSeatMap2" data-boxindex="6" @click.prevent="popup = &quot;after_A301_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-301seat_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium"></span> </a></div>
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_t3_layerSeatMap3" @click.prevent="popup = &quot;after_A301_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t3_layerSeatMap4" data-boxindex="7" @click.prevent="popup = &quot;after_A301_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-301seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A301_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap8" @click.prevent="popup = &quot;after_A301_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-2&quot;] === 1 }" v-show="tabs[&quot;tab-2&quot;] === 1">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 301석 정보 아래내용 참조" :src="image(&quot;93df3e75-0c05-4689-bc9c-090ff6b34ded.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_b777-200_301.png" alt="B777-200 301석 정보 아래내용 참조" /> -->
<div class="hidden">
<ul data-language="B777_200ER_301_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t3_layerSeatMap2" data-boxindex="8" @click.prevent="popup = &quot;after_A301_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-301seat_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business"></span> </a></div>
<div class="box_seat_class economy_preferred no_img"><a href="#" class="thumb" id="btn_t3_layerSeatMap3" @click.prevent="popup = &quot;after_A301_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t3_layerSeatMap4" data-boxindex="9" @click.prevent="popup = &quot;after_A301_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-301seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap6" @click.prevent="popup = &quot;after_A301_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap8" @click.prevent="popup = &quot;after_A301_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div></div></div>
<ul class="list_type3 mar_to20" data-language="com_notice"></ul></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 2 }" v-show="tabs[&quot;tab-0&quot;] === 2">
<h4 class="hidden">302<span data-language="com_seat_01"></span></h4>
<div class="tab_area pc_type02 mar_to40">
<div class="tab_indicator">
<ul class="col02">
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-3&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-3&quot;] = 0" :aria-selected="tabs[&quot;tab-3&quot;] === 0"></a></li>
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-3&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-3&quot;] = 1" :aria-selected="tabs[&quot;tab-3&quot;] === 1"></a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-3&quot;] === 0 }" v-show="tabs[&quot;tab-3&quot;] === 0">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 302석-I형 정보 아래내용 참조" :src="image(&quot;d2187767-22b3-4944-91c9-bea53f34455d.png&quot;)">
<div class="hidden">
<ul data-language="B777_200ER_302I_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business_smartium"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t4_layerSeatMap2" data-boxindex="10" @click.prevent="popup = &quot;after_A302I_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t4_layerSeatMap3" data-boxindex="11" @click.prevent="popup = &quot;after_A302I_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t4_layerSeatMap4" data-boxindex="12" @click.prevent="popup = &quot;after_A302I_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-3&quot;] === 1 }" v-show="tabs[&quot;tab-3&quot;] === 1">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 302석-I형 정보 아래내용 참조" :src="image(&quot;9547d0d5-619d-4a44-ad9f-7840d7c78d2e.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_b777-200_302_1.png" alt="B777-200 302석-I형 정보 아래내용 참조" /> -->
<div class="hidden">
<ul data-language="B777_200ER_302I_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t4_layerSeatMap2" data-boxindex="13" @click.prevent="popup = &quot;after_A302I_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t4_layerSeatMap3" data-boxindex="14" @click.prevent="popup = &quot;after_A302I_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t4_layerSeatMap4" data-boxindex="15" @click.prevent="popup = &quot;after_A302I_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-302seat_1_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div></div></div>
<ul class="list_type3 mar_to20" data-language="com_notice"></ul></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-0&quot;] === 3 }" v-show="tabs[&quot;tab-0&quot;] === 3">
<h4 class="hidden">302<span data-language="com_seat_02"></span></h4>
<div class="tab_area pc_type02 mar_to40">
<div class="tab_indicator">
<ul class="col02">
<li data-tabid="tab_01_01" class="" :class="{ on: tabs[&quot;tab-4&quot;] === 0 }"><a title="선택됨" data-language="big_tab_area_title1" @click.prevent="tabs[&quot;tab-4&quot;] = 0" :aria-selected="tabs[&quot;tab-4&quot;] === 0"></a></li>
<li data-tabid="tab_01_02" class="" :class="{ on: tabs[&quot;tab-4&quot;] === 1 }"><a data-language="big_tab_area_title2" @click.prevent="tabs[&quot;tab-4&quot;] = 1" :aria-selected="tabs[&quot;tab-4&quot;] === 1"></a></li>
</ul></div>
<div class="tab_container">
<div class="tab_cate" :class="{ on: tabs[&quot;tab-4&quot;] === 0 }" v-show="tabs[&quot;tab-4&quot;] === 0">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 302석-Ⅱ형 정보 아래내용 참조" :src="image(&quot;2f6bd90b-5c0e-4dd2-b5cc-977f3bdacdbc.png&quot;)">
<div class="hidden">
<ul data-language="B777_200ER_302II_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business_smartium"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t5_layerSeatMap2" data-boxindex="16" @click.prevent="popup = &quot;after_A302II_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business_smartium"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t5_layerSeatMap3" data-boxindex="17" @click.prevent="popup = &quot;after_A302II_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t5_layerSeatMap4" data-boxindex="18" @click.prevent="popup = &quot;after_A302II_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A302II_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div>
<div class="tab_cate" :class="{ on: tabs[&quot;tab-4&quot;] === 1 }" v-show="tabs[&quot;tab-4&quot;] === 1">
<div class="box_airplane_info">
<div class="airplane_view">
<div class="airplane_seat_info">
<div class="airplane_floor on"><img alt="B777-200 302석-Ⅱ형 정보 아래내용 참조" :src="image(&quot;9a96e572-dda3-4071-9070-ed8c056c931a.png&quot;)"><!--  <img src="/C/pc/image/sub/hidden_img_airplane_b777-200_302_2.png" alt="B777-200 302석-Ⅱ형 정보 아래내용 참조" /> -->
<div class="hidden">
<ul data-language="B777_200ER_302II_airplaneInformation"></ul></div></div></div>
<div class="box_airplane_legend">
<div class="airplane_seat_legend">
<ul>
<li class="exit" data-language="com_exit"></li>
<li class="baby" data-language="com_baby"></li>
<li class="toilet" data-language="com_toilet"></li>
<li class="disabled_person_toilet" data-language="com_disabled_person_toilet"></li>
<li class="gall" data-language="com_gall"></li>
<li class="diaper" data-language="com_diaper"></li>
</ul></div>
<div class="airplane_seat_legend">
<ul>
<li class="business_smartium_a" data-language="com_business"></li>
<li class="preferred" data-language="com_extraLegroom"></li>
<li class="economy" data-language="com_economy"></li>
<li class="front_a" data-language="com_frontZone"></li>
<li class="disabled_person" data-language="com_disabled_person"></li>
<li class="pet_a" data-language="com_pet_a"></li>
</ul></div>
<p class="text_type2 gray col_gray55" data-language="com_flights_text2"><br></p>
<div class="airplane_seat_class">
<div class="box_seat_class business_smartium yellow"><a href="#" class="thumb" id="btn_t5_layerSeatMap2" data-boxindex="19" @click.prevent="popup = &quot;after_A302II_layerSeatMap1&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_Business_Smartium_Image_01.jpg&quot;)"><span class="txt" data-language="com_business"></span> </a></div>
<div class="box_seat_class economy_preferred"><a href="#" class="thumb" id="btn_t5_layerSeatMap3" data-boxindex="20" @click.prevent="popup = &quot;after_A302II_layerSeatMap2&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_extraLegroom"></span> </a></div>
<div class="box_seat_class economy"><a href="#" class="thumb" id="btn_t5_layerSeatMap4" data-boxindex="21" @click.prevent="popup = &quot;after_A302II_layerSeatMap3&quot;"> <img alt="" :src="image(&quot;B777-302seat_2_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_economy"></span> </a></div>
<div class="box_seat_class front_zone no_img"><a href="#" class="thumb" id="btn_layerSeatMap10" @click.prevent="popup = &quot;after_A302II_layerSeatMap4&quot;"> <img alt="" :src="image(&quot;B777-300seat_Economy_Image_01.jpg&quot;)"><span class="txt" data-language="com_frontZone"></span> </a></div>
<div class="box_seat_class exmark no_img"><a href="#" class="thumb" id="btn_layerSeatMap9" @click.prevent="popup = &quot;after_A300_layerSeatMap5&quot;"> <img alt="" :src="image(&quot;B767-250seat_EconomyP_Image_01.jpg&quot;)"><span class="txt" data-language="com_domesticFlightsSeat"></span> </a></div>
<div class="box_seat_class pet no_img"><a href="#" class="thumb" id="btn_layerSeatMap7" @click.prevent="popup = &quot;after_A300_layerSeatMap6&quot;"> <img alt="" :src="image(&quot;img_airplane_economy01.jpg&quot;)"><span class="txt" data-language="com_pet_a"></span> </a></div></div></div></div>
<div class="airplane_info">
<ul data-language="B777_200ER_information"></ul></div></div></div></div></div>
<ul class="list_type3 mar_to20" data-language="com_notice"></ul></div></div></div>
</AppOriginalGuide>
</template>
