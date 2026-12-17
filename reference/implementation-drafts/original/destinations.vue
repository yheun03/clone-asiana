<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }
</script>

<template>
<AppOriginalGuide :page="page" title="여행지 선택" :tabs='[]' wide>
<form id="frmSearch" name="search" @submit.prevent="showNotice()">
		
	</form>
<div class="box_travel_info pad_bo0">
		<div class="setting_sail_banner" style="background-image: url('https://ozimg.flyasiana.com/temp/image/20180608/7cf4fece-601a-4560-8d17-e34bf2c72468.jpeg');">
			<div class="inner_container">
				<div class="cabin_title white">
					<h4>취항지 정보</h4>
					<div class="tab_cabin">
						<ul>
							<li class="on"><a href="#" title="선택됨" @click.prevent="">여행 정보</a></li>
							<li><a href="#" @click.prevent="">운항 노선</a></li>
						</ul>
					</div>
				</div>
				<div class="title">
					<span>아시아나항공과 함께 다양한 여행 정보를 만나보세요~</span>
					<strong>어디로 떠나고 싶으신가요?</strong>
				</div>
				<div class="search_airport">
					<a href="#" class="btn_airport02" id="btn_allAirport3" @click.prevent="popup = &quot;allAirport&quot;">여행지 선택</a>
				</div>
			</div>
		</div>

		<div class="box_ozpick_best">
			<div class="inner_container">
				
						<h4>OZ’s Pick! Best 여행지</h4>
					
				<div class="oz_best_list">
					<ul>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=PAR">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;a90920c4-10c2-4671-83d3-0fe5c975645d.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										프랑스/파리
										<em>Paris</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SYD">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;5158231f-9888-4331-b8d2-c24cfa4093f5.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										호주/시드니
										<em>Sydney</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CRK">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;e0df3b31-37c1-408d-9a2c-c8abc8f4eece.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										필리핀/클라크필드
										<em>Clark</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SEL">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;1e11d426-625d-4f3d-9c23-c2c806d3a8e5.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										대한민국/서울
										<em>Seoul</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=KMI">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;03b5563e-624b-4ead-8021-c2a12df68827.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										일본/미야자키
										<em>Miyazaki</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=ROM">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;07e5d1a9-b0b7-449a-a34b-9970f2036c82.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										이탈리아/로마
										<em>Rome</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=NYC">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;2489d21e-5fac-4aaf-bb45-f4800e24640d.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										미국/뉴욕
										<em>New York</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
							<li class="type01"><!-- [D] 설명 텍스트 있는경우 type01 클래스 추가-->
								<a href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CJU">
									<span class="thumb">
										
											<img alt="" :src="image(&quot;cef9bc27-b447-441b-94ae-a62bc80c425d.jpeg&quot;)">
										
									</span>

									<span class="sub_txt"></span>
									<span class="country">
										대한민국/제주
										<em>Jeju</em>
									</span><!-- .nameMap['EN']-->
								</a>
							</li>
						
					</ul>
				</div>
			</div>
		</div>

		
		<div class="inner_container">
			<h4 class="cabin_title_arrow">
				<a href="/guide/cabin-diary" target="_blank" @click.prevent="go(&quot;/C/KR/KO/booking/travel/cabin-crew-diary?menuId=CM201802220000728279&quot;)">객실승무원 여행 일기</a>
			</h4>
			<div class="cabin_list">
				<ul id="_cabinList">
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;48420a1b-ae42-485e-830a-3b2e54d1254b.jpeg&quot;)">
								<span class="title">다시, 바르셀로나</span>
								<span class="view"><span class="hidden">조회수</span>14,168</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;8646f6d3-a578-4953-b8ad-64e46e647517.jpeg&quot;)">
								<span class="title">싱가포르의 이국적인 거리들 </span>
								<span class="view"><span class="hidden">조회수</span>7,995</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;2d8709ff-80b2-4028-8522-fd6e8c9c7c53.jpeg&quot;)">
								<span class="title">뉴욕, 거리에서 만나는 예술작품들의 세계</span>
								<span class="view"><span class="hidden">조회수</span>5,550</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;14321914-f231-42d3-a603-b39af776ad0e.jpeg&quot;)">
								<span class="title">노스쇼어(North shore)로 떠나는 하루, 하와이</span>
								<span class="view"><span class="hidden">조회수</span>4,118</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;b85f438b-d0ed-469a-b32e-90bd1a0afc7d.jpeg&quot;)">
								<span class="title">친숙한 듯 낯선 그 신비로운 매력 속으로, 이스탄불</span>
								<span class="view"><span class="hidden">조회수</span>3,378</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;b751da0b-bc7d-4ddb-91d6-33422dd5fe70.jpeg&quot;)">
								<span class="title">로마의 골목 식당</span>
								<span class="view"><span class="hidden">조회수</span>4,153</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;37013062-7604-4b34-84b6-2d81c6dfd6e2.jpeg&quot;)">
								<span class="title">로맨틱 뉴욕</span>
								<span class="view"><span class="hidden">조회수</span>3,204</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;9194a818-fb6e-4e9b-9347-ad64115ba495.jpeg&quot;)">
								<span class="title">24시간 반짝이는 도시 'LA'</span>
								<span class="view"><span class="hidden">조회수</span>3,795</span>
							</a>
						</li>
					
						<li>
							<a href="/guide/destinations" @click.prevent="go(&quot;/C/KR/KO/booking/travel/main&quot;)">
								<img alt="" :src="image(&quot;5eed04a2-48e6-4883-9602-8f9f34262868.jpeg&quot;)">
								<span class="title">그들이 사랑했던 파리 </span>
								<span class="view"><span class="hidden">조회수</span>3,157</span>
							</a>
						</li>
					
				</ul>
			</div>
		</div>
		
	</div>
</AppOriginalGuide>
</template>
