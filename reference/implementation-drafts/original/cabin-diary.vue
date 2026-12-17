<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
function go(target: string) { navigateTo(sourceRoute(target)) }
function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]' wide>
<div class="box_travel_info pad_bo0">
		<div class="wrap_cabin_title">
			<div class="cabin_title">
				<h4>취항지 정보</h4>
				<div class="tab_cabin">
					<ul>
						<li class="on"><a href="#" title="선택됨" @click.prevent="">여행 정보</a></li>
						<li><a href="#" @click.prevent="">운항 노선</a></li>
					</ul>
				</div>
			</div>
		</div>

		<div class="visual_banner cabin" style="background-image: url('/C/pc/image/sub/banner_cabin.jpg');">
			<div class="banner_cont">
				<p>아시아나항공 객실승무원의 색다른 여행 이야기</p>
				<p><strong>객실승무원 여행 일기</strong></p>
			</div>
		</div>

		<div class="cabin_list">
			<div class="cabin_sort cabin_flex">
    			<form id="condition" @submit.prevent="showNotice()">
					
					
					<select class="white" name="searchNationCd" title="국가/지역 선택" style="width: 240px">
						<option value="">국가/지역 전체</option>
						
							<option value="SG">싱가포르</option>
						
							<option value="TH">태국</option>
						
							<option value="VN">베트남</option>
						
							<option value="DE">독일</option>
						
							<option value="ES">스페인</option>
						
							<option value="FR">프랑스</option>
						
							<option value="GB">영국</option>
						
							<option value="IT">이탈리아</option>
						
							<option value="TR">튀르키예 (터키)</option>
						
							<option value="JP">일본</option>
						
							<option value="TW">대만</option>
						
							<option value="US">미국</option>
						
					</select>
					<select class="white" name="searchCityCd" title="도시선택" style="width: 240px;" disabled="disabled">
						<option value="">도시전체</option>
					</select>
				</form>		
				<button type="button" class="test_btn_a btn_S red mar_le10">조회하기</button>
			</div>
			<ul id="_cabinList">

			</ul>
		</div>

		<div class="paging">
			<a href="/guide/cabin-diary" class="btn_first" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)"><span class="hidden">처음</span></a>
			<a href="/guide/cabin-diary" class="btn_prev" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)"><span class="hidden">이전</span></a>
			<a href="/guide/cabin-diary" class="on" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">1</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">2</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">3</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">4</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">5</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">6</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">7</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">8</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">9</a>
			<a href="/guide/cabin-diary" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)">10</a>
			<a href="/guide/cabin-diary" class="btn_next" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)"><span class="hidden">다음</span></a>
			<a href="/guide/cabin-diary" class="btn_last" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary&quot;)"><span class="hidden">맨끝</span></a>
		</div>
	</div>
</AppOriginalGuide>
</template>
