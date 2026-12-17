<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
</script>

<template>
<AppOriginalGuide :page="page" title="" :tabs='[]' wide>
<div class="magic_boarding_pass" style="background-image:url('/C/pc/image/sub/bg_magic_boarding_pass_visual.png');"><!-- [D] bg 변경부분-->
			<!--  상단 이벤트 띠배너 -->
			
			<div class="list_banner">
				<div class="inner">
					<div class="img_box">
						<a href="/guide/magic-pass" url="/C/KR/KO/customer/notice/detail?id=CM202207150001673497&amp;force=true" target="_self" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)">
							<img class="img_box" alt="모바일 탑승권으로 할인혜택을 더 간편하게! 모바일 탑승권 보관방법" :src="image(&quot;7081e98e-da33-4584-b7cf-c38ad6edb80c.jpeg&quot;)">
						</a>
					</div>
					<div class="checkbox_wrap">
						<input type="checkbox" id="banner_chk1">
						<label for="banner_chk1">오늘 하루 이 창을 열지 않기</label>
					</div>
					<a href="#" class="banner_close white" @click.prevent=""><span class="hidden">이벤트영역 닫기</span></a>
				</div>
			</div>
			
			<!--  //상단 이벤트 띠배너 -->

			

			<div class="tit_magic_box">
				<h2 class="tit_magic"><img alt="Magic Moarding_pass" :src="image(&quot;title_magic_boarding_pass.png&quot;)"></h2>
				<p class="txt_magic">
					<em>국내선/국제선 탑승권을 제시하시고 제휴사 할인 혜택 받으세요.</em>
					아시아나항공 국내선,국제선 이용 고객(공동운항 항공편 제외)께서는 탑승일 기준 7일~1개월 동안 제휴사에서 이용하실 수 있습니다.
				</p>
			</div>

			<div class="magic_utill change">
				<a href="#" @click.prevent="popup = &quot;layerMagicticket&quot;">탑승권 안내</a>
				<a href="#" @click.prevent="popup = &quot;layerMagickeep&quot;">모바일 탑승권 보관방법</a>
				<a href="#" @click.prevent="popup = &quot;layerMagicAgree&quot;">이용규정</a>
			</div>

			<!--  상단 노출 제휴사 -->
			<div class="magic_banner_box">
				
			</div>
			<!--  //상단 노출 제휴사 -->

			<div class="pass_area">
				<div class="inner">
					<div class="tab_wrap3">
						<ul class="tab_head t5" id="_tab-nation">
							
								<li class="on" id="KR"><a href="/guide/magic-pass" title="선택됨" style="height: 63px;" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)"><span>한국</span></a></li>
							
								<li id="NA"><a href="/guide/magic-pass" style="height: 63px;" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)"><span>동북아시아</span></a></li>
							
								<li id="EA"><a href="/guide/magic-pass" style="height: 63px;" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)"><span>동남아시아</span></a></li>
							
								<li id="US"><a href="/guide/magic-pass" style="height: 63px;" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)"><span>미주</span></a></li>
							
								<li id="EU"><a href="/guide/magic-pass" style="height: 63px;" @click.prevent="go(&quot;/C/KR/KO/travel/mbp/main&quot;)"><span>유럽</span></a></li>
							
						</ul>
						<div class="tab_content magic_off">
							<div class="tab_cont on">
								<div class="inner">
									<div class="dummy_box" id="_magic-job-area">
										<div class="magic_type_box">
											<div class="layer_fixed"><!--  스크롤시 type2 클래스 붙음 -->
												<div class="tit_magic"><!--  스크롤시에 보임 -->
													<div class="inner">
														<div class="fl">
															<img alt="Magic Boarding Pass" :src="image(&quot;tit_magic.png&quot;)">
														</div>
													</div>
												</div>
												<!--  [D] 한국만 제휴컨텐츠 활성화 -->
												<div class="magic_type_list">
													<ul class="_search-job">
														<li class="on" id="ALL" data-filter="*"><a href="#" title="선택됨" @click.prevent=""><span>전체</span></a></li>
														
														<li id="TOUR" data-filter=".TOUR"><a href="#" @click.prevent=""><span>관광</span></a></li>
														
														<li id="HOTEL" data-filter=".HOTEL"><a href="#" @click.prevent=""><span>호텔</span></a></li>
														
														<li id="RESTAURANT" data-filter=".RESTAURANT"><a href="#" @click.prevent=""><span>음식점</span></a></li>
														
														<li id="TRANSPORATION" data-filter=".TRANSPORATION"><a href="#" @click.prevent=""><span>교통</span></a></li>
														
														<li id="SHOPPING" data-filter=".SHOPPING"><a href="#" @click.prevent=""><span>쇼핑</span></a></li>
														
														<li id="THEATER" data-filter=".THEATER"><a href="#" @click.prevent=""><span>공연</span></a></li>
														
														<li id="EXHIBITION" data-filter=".EXHIBITION"><a href="#" @click.prevent=""><span>전시</span></a></li>
														
														<li id="ETC" data-filter=".ETC"><a href="#" @click.prevent=""><span>기타</span></a></li>
														
													</ul>
												</div>
											</div>
										</div>
									</div>

									<div class="magic_sorting_box">
										<strong class="total _total-count">
											전체 총 0개
										</strong>
										<div class="fr">
											<select title="도시/지역" class="white _search-city" style="width:296px;">
												<option value="ALL">도시/지역 전체</option>
												
											</select>
											<select title="유효기간" class="white _search-validity" style="width:185px;">
												<option value="ALL">유효기간 전체</option>
												
												<option value="1D">당일</option>
												
												<option value="7D">7일</option>
												
												<option value="15D">15일</option>
												
												<option value="21D">21일</option>
												
												<option value="1M">1개월</option>
												
												<option value="3M">3개월</option>
												
												<option value="1Y">1년</option>
												
												<option value="NONE">없음</option>
												
											</select>
											<button type="button" class="btn_S white _search-btn">적용</button>
										</div>
									</div>

									<!--  상품목록 -->
									<div class="magic_list_area" id="ALL" style="position: relative; height: 0px;">
										
									</div>
									<!--  //상품목록 -->
								</div>
							</div>
						</div>
					</div>
					<!--  // 매직보딩패스 컨텐츠 -->
				</div>
			</div>
		</div>
</AppOriginalGuide>
</template>
