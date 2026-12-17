<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }
</script>

<template>
<AppOriginalGuide :page="page" title="기내 유실물 조회" :tabs='[]'>

<form id="frmSearch" @submit.prevent="showNotice()">
		<!-- 필수값======================================================-->
		
		
		
		
		<!-- ==========================================================-->

		
		
		
		
		

		
	</form>

<div class="search_box">
		<div class="inner">
			<dl class="type2">
				<dt>날짜</dt>
				<dd>
					<div class="relative_calendar">
						<div class="calendar_wrap">
							<!--  [KWCAG] 웹접근성 수정사항 -->
							<input name="fromdate" type="text" id="sCalendar02" class="mar_ri0 datepicker calr white" placeholder="시작일 선택" title="시작일" data-dateformat="y.mm.dd D" style="width:190px;" data-type="single_searchOne" autocomplete="off">
							<!--  //[KWCAG] 웹접근성 수정사항 -->
							<a href="#" class="btn_airport type2 calendar_focus" @click.prevent=""><span class="hidden">시작일 선택 달력보기</span></a>
						</div>
						<!--  캘린더 시작 -->
						<div class="calendar_layer">
							<h4 class="hidden">달력</h4>
							<div class="calendar_top">
								<!--  [KWCAG] 웹접근성 수정사항 -->
								<select class="white" title="탑승연도및 월">
									<option value="">2017.08</option>
								</select>
								<!--  //[KWCAG] 웹접근성 수정사항 -->
							</div>
							<div class="compareCalendar"></div>
							<span class="cal_status02">시작일</span>
							<a href="#" class="cal_reset" @click.prevent=""><span class="hidden">달력 새로고침</span></a>
							<a href="#" class="btn_cal_close" @click.prevent=""><span class="hidden">닫기</span></a>
						</div>
						<!--  //캘린더 끝 -->
					</div>

					<div class="relative_calendar">
						<div class="calendar_wrap">
							<!--  [KWCAG] 웹접근성 수정사항 -->
							<input name="todate" type="text" id="sCalendar03" class="mar_ri0 datepicker calr white" placeholder="종료일 선택" title="종료일" data-dateformat="y.mm.dd D" style="width:190px;" data-type="single_searchOneLast" autocomplete="off">
							<!--  //[KWCAG] 웹접근성 수정사항 -->
							<a href="#" class="btn_airport type2 calendar_focus" @click.prevent=""><span class="hidden">종료일 선택 달력보기</span></a>

						</div>
						<!--  캘린더 시작 -->
						<div class="calendar_layer">
							<h4 class="hidden">달력</h4>
							<div class="calendar_top">
								<!--  [KWCAG] 웹접근성 수정사항 -->
								<select class="white" title="탑승 종료일">
									<option value="">2017.08</option>
								</select>
								<!--  //[KWCAG] 웹접근성 수정사항 -->
							</div>
							<div class="compareCalendar"></div>
							<span class="cal_status02">종료일</span>
							<a href="#" class="cal_reset" @click.prevent=""><span class="hidden">달력 새로고침</span></a>
							<a href="#" class="btn_cal_close" @click.prevent=""><span class="hidden">닫기</span></a>
						</div>
						<!--  //캘린더 끝 -->
					</div>
				</dd>
				<dt>물품종류</dt>

				<dd>
					<!--  [KWCAG] 웹접근성 수정사항 -->
					<select name="s1" title="대분류" style="width:188px;">
						<option value="">대분류</option>
					</select>
					<select name="sgroup" title="소분류" style="width:188px;">
						<option value="">소분류</option>
					</select>
					<!--  //[KWCAG] 웹접근성 수정사항 -->
				</dd>
			</dl>
			<dl class="type2">
				<!--  [KWCAG] 웹접근성 수정사항 -->
				<dt><label for="item_name">물품명</label></dt>
				<dd>
					<input name="s4" id="item_name" type="text" placeholder="물품명 입력" style="width:100%;" class="white" autocomplete="off">
				</dd>
				<dt><label for="item_place">보관장소</label></dt>
				<dd>
					<select name="s3" id="item_place" title="공항선택" style="width:100%;">
						<option value="">공항선택</option>
					</select>
				</dd>
				<!--  //[KWCAG] 웹접근성 수정사항 -->
			</dl>
			<dl class="type2">
				<dt>편명</dt>
				<dd class="wide">
					<label for="ozName" class="label_fight_name">
						<span>OZ</span>
						<!--  [KWCAG] 웹접근성 수정사항 -->
						<input name="s2" id="ozName" type="text" placeholder="편명 숫자" title="편명 숫자" style="width:148px;" autocomplete="off">
						<!--  //[KWCAG] 웹접근성 수정사항 -->
					</label>
					<button type="button" class="btn_M red _search">조회하기</button>
				</dd>
			</dl>
		</div>
	</div>
<div class="btn_wrap_riType1 mar_to40">
		<button type="button" class="btn_M white btn_popup" id="btn_Found" @click.prevent="popup = &quot;Found&quot;">습득물 이용안내</button>
	</div>
<table class="table_list mar_to20">
		<caption>
			<strong>기내 유실물 조회결과 표</strong>
			
		<p>번호,물품명,사진정보,습득 항공편,보관장소,등록일로 구성된 표입니다.</p></caption>
		<colgroup>
			<col style="width:157px;">
			<col style="width:178px;">
			<col style="width:125px;">
			<col style="width:183px;">
			<col style="width:auto;">
			<col style="width:160px;">
		</colgroup>
		<thead>
			<tr>
				<th scope="col">번호</th>
				<th scope="col">물품명</th>
				<th scope="col">사진정보</th>
				<th scope="col">습득 항공편</th>
				<th scope="col">보관장소</th>
				<th scope="col">등록일</th>
			</tr>
		</thead>
		<tbody class="_lostList">
			<tr>
				<td colspan="6">검색 결과가 없습니다.</td>
			</tr>
		</tbody>
	</table>
<div class="paging _lostList"></div>
</AppOriginalGuide>
</template>
