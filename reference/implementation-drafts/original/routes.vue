<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) { navigateTo(sourceRoute(target)) }
function showNotice() { window.alert('현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.') }
</script>

<template>
<AppOriginalGuide :page="page" title="공항 선택" :tabs='[]' wide>
<form id="frmSearch" name="search" @submit.prevent="showNotice()">
		
		
	</form>
<form name="frmFlightBooking" @submit.prevent="showNotice()">
		
		
		
	</form>
<form name="frmFlightSchedule" @submit.prevent="showNotice()">
		
		
		
	</form>
<div class="box_travel_info">
		<div class="setting_sail_banner" style="background-image: url('/C/pc/image/sub/bg_setting_sail02.jpg');">
			<div class="inner_container">
				<div class="cabin_title white">
					<h4>취항지 정보</h4>
					<div class="tab_cabin">
						<ul>
							<li><a href="#" @click.prevent="">여행 정보</a></li>
							<li class="on"><a href="#" title="선택됨" @click.prevent="">운항 노선</a></li>
						</ul>
					</div>
				</div>
				<div class="title">
					<strong>출발지를 선택해주세요.</strong>
				</div>
				<div class="search_airport">
					<a href="#" class="btn_airport02" id="btn_allAirport3" @click.prevent="popup = &quot;allAirport&quot;">서울(인천)(ICN)</a>
				</div>
			</div>
		</div>

		<div class="inner_container">
			<div class="box_navigqtion_route">
				<h4>
					<span class="col_red">서울(인천)(ICN)</span> 출발 운항 노선입니다.
				</h4>

				<div class="tab_wrap5">
					<div class="tab_head">
						<ul>
							<li class="on">
								<a href="#" title="선택됨" style="height: 46px;" @click.prevent="">아시아나항공</a>
							</li>						
						</ul>
					</div>
					<div class="tab_content">
						<div class="tab_cont on">
						
							<div class="inner">
								<h4 class="hidden">아시아나항공</h4>
								
									<div class="table_sub_info">
										<p>
											* 도착지를 클릭하시면 공항 정보, 스케줄 조회 등의 서비스로 이동하실 수 있습니다.
										</p>										
																		
										<p>
											* 아시아나항공 운항 노선만 안내되며, 공동운항 노선은 공동운항 제휴항공사 에서 확인하실 수 있습니다.
										</p>
										<ul class="new_mz_work_area">
											<li class="asiana">당사 국제선 연결 시 이용 가능</li>
											<li class="via">경유 노선</li>
											<li class="one_way">편도 운항 노선</li>
										</ul>
									</div>
									<table class="table_form3 tbl_type2">
										<caption>아시아나항공 운항노선표<p>동북아시아,동남아시아,미주,유럽,대양주,몽골/중앙아시아로 구성된 표입니다.</p></caption>
										<colgroup>
											<col style="width:364px;">
											<col style="width:auto;">
										</colgroup>
										<tbody>
											
													<tr>
														<th scope="row">
															동북아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">광저우(廣州)<span class="letter">CAN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CAN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CAN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CAN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">나고야<span class="letter">NGO</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="NGO" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=NGO&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="NGO" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">난징(南京)<span class="letter">NKG</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="NKG" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=NKG&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="NKG" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">다롄(大連)<span class="letter">DLC</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="DLC" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=DLC&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="DLC" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">도쿄(나리타)<span class="letter">NRT</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="NRT" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=NRT&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="NRT" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">도쿄(하네다)<span class="letter">HND</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HND" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HND&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HND" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">미야자키<span class="letter">KMI</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="KMI" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=KMI&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="KMI" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">베이징(北京)<span class="letter">PEK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="PEK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=PEK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="PEK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">삿포로(치토세)<span class="letter">CTS</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CTS" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CTS&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CTS" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">상하이(上海)/푸동<span class="letter">PVG</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="PVG" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=PVG&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="PVG" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">선전(深圳)<span class="letter">SZX</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SZX" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SZX&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SZX" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">센다이<span class="letter">SDJ</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SDJ" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SDJ&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SDJ" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">시안(西安)<span class="letter">XIY</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="XIY" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=XIY&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="XIY" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">옌지(延吉)<span class="letter">YNJ</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="YNJ" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=YNJ&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="YNJ" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">옌청(塩城)<span class="letter">YNZ</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="YNZ" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=YNZ&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="YNZ" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">오사카(간사이)<span class="letter">KIX</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="KIX" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=KIX&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="KIX" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">오키나와<span class="letter">OKA</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="OKA" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=OKA&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="OKA" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">창사(長沙)<span class="letter">CSX</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CSX" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CSX&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CSX" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">창춘(長春)<span class="letter">CGQ</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CGQ" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CGQ&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CGQ" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">청두(成都)/톈푸<span class="letter">TFU</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="TFU" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=TFU&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="TFU" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">타이베이<span class="letter">TPE</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="TPE" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=TPE&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="TPE" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">톈진(天津)<span class="letter">TSN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="TSN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=TSN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="TSN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">하얼빈(哈爾濱)<span class="letter">HRB</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HRB" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HRB&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HRB" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">항저우(杭州)<span class="letter">HGH</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HGH" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HGH&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HGH" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">홍콩<span class="letter">HKG</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HKG" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HKG&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HKG" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">후쿠오카<span class="letter">FUK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="FUK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=FUK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="FUK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">고베<span class="letter">UKB</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="UKB" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=UKB&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="UKB" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															동남아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">마닐라<span class="letter">MNL</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="MNL" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=MNL&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="MNL" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">방콕<span class="letter">BKK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="BKK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=BKK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="BKK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">싱가포르<span class="letter">SIN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SIN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SIN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SIN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">자카르타<span class="letter">CGK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CGK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CGK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CGK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">클라크필드<span class="letter">CRK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CRK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CRK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CRK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">푸껫<span class="letter">HKT</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HKT" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HKT&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HKT" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">프놈펜<span class="letter">KTI</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="KTI" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=KTI&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="KTI" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">하노이<span class="letter">HAN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="HAN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=HAN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="HAN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">호찌민<span class="letter">SGN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SGN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SGN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SGN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															미주
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">뉴욕(JFK)<span class="letter">JFK</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="JFK" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=JFK&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="JFK" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">로스앤젤레스<span class="letter">LAX</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="LAX" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=LAX&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="LAX" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">샌프란시스코<span class="letter">SFO</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SFO" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SFO&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SFO" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															유럽
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">런던(히드로)<span class="letter">LHR</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="LHR" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=LHR&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="LHR" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">로마(다빈치)<span class="letter">FCO</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="FCO" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=FCO&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="FCO" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">밀라노(말펜사)<span class="letter">MXP</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="MXP" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=MXP&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="MXP" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">바르셀로나<span class="letter">BCN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="BCN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=BCN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="BCN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">이스탄불<span class="letter">IST</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="IST" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=IST&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="IST" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">파리(샤를 드골)<span class="letter">CDG</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="CDG" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=CDG&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="CDG" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">프라하<span class="letter">PRG</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="PRG" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=PRG&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="PRG" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">프랑크푸르트<span class="letter">FRA</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="FRA" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=FRA&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="FRA" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															대양주
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">시드니<span class="letter">SYD</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="SYD" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=SYD&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="SYD" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<tr>
														<th scope="row">
															몽골/중앙아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				<a href="#" class="open_route" @click.prevent="">울란바타르<span class="letter">UBN</span>
																					
																				</a>
																				<div class="layer_route">
																					<ul>
																						<li class="schedule">
																						<a href="#" id="aSchedule" data-departureairport="ICN" data-arrivalairport="UBN" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="/guide/airport" target="_blank" rel="noopener noreferrer" @click.prevent="go(&quot;/C/KR/KO/travel/airport?airportCd=UBN&quot;)">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" id="aReserve" data-departureairport="ICN" data-arrivalairport="UBN" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
										</tbody>
									</table>
								
							</div>
						</div>
						<div class="tab_cont">
							<div class="inner">
								<h4 class="hidden">공동운항</h4>
								
									<div class="table_sub_info">
										<ul>
											<li class="asiana">당사 국제선 연결 시 이용 가능</li>
											<li class="via">경유 노선</li>
											<li class="one_way">편도 운항 노선</li>
										</ul>
									</div>
									<table class="table_form3 tbl_type2">
										<caption>경유 노선<p>한국,동북아시아,동남아시아,미주,유럽,중동/아프리카,대양주,몽골/중앙아시아로 구성된 표입니다.</p></caption>
										<colgroup>
											<col style="width:364px;">
											<col style="width:auto;">
										</colgroup>

										<tbody>
											
													<tr>
														<th scope="row">
															한국
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				부산
																				<span class="air_name">대한항공</span>
																				<span class="letter">PUS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				대구
																				<span class="air_name">대한항공</span>
																				<span class="letter">TAE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															동북아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				가오슝
																				<span class="air_name">에바항공</span>
																				<span class="letter">KHH</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				구마모토
																				<span class="air_name">대한항공</span>
																				<span class="letter">KMJ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				나고야
																				<span class="air_name">대한항공</span>
																				<span class="letter">NGO</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				도쿄(나리타)
																				<span class="air_name">대한항공</span>
																				<span class="letter">NRT</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				도쿄(하네다)
																				<span class="air_name">대한항공</span>
																				<span class="letter">HND</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				삿포로(치토세)
																				<span class="air_name">대한항공</span>
																				<span class="letter">CTS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				선양(瀋陽)
																				<span class="air_name">대한항공</span>
																				<span class="letter">SHE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				선전(深圳)
																				<span class="air_name">심천항공</span>
																				<span class="letter">SZX</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				오사카(간사이)
																				<span class="air_name">대한항공</span>
																				<span class="letter">KIX</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				오사카(간사이)
																				<span class="air_name">에어부산</span>
																				<span class="letter">KIX</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				오키나와
																				<span class="air_name">대한항공</span>
																				<span class="letter">OKA</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				칭다오(靑島)
																				<span class="air_name">산동항공</span>
																				<span class="letter">TAO</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				칭다오(靑島)
																				<span class="air_name">대한항공</span>
																				<span class="letter">TAO</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				타이베이
																				<span class="air_name">대한항공</span>
																				<span class="letter">TPE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				타이베이
																				<span class="air_name">에바항공</span>
																				<span class="letter">TPE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				홍콩
																				<span class="air_name">홍콩항공</span>
																				<span class="letter">HKG</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				후쿠오카
																				<span class="air_name">에어부산</span>
																				<span class="letter">FUK</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				후쿠오카
																				<span class="air_name">대한항공</span>
																				<span class="letter">FUK</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				나가사키
																				<span class="air_name">대한항공</span>
																				<span class="letter">NGS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				마카우
																				<span class="air_name">에어마카오</span>
																				<span class="letter">MFM</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				마카우
																				<span class="air_name">대한항공</span>
																				<span class="letter">MFM</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				지난(濟南)
																				<span class="air_name">산동항공</span>
																				<span class="letter">TNA</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				우시
																				<span class="air_name">심천항공</span>
																				<span class="letter">WUX</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				푸저우
																				<span class="air_name">대한항공</span>
																				<span class="letter">FOC</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				우한
																				<span class="air_name">대한항공</span>
																				<span class="letter">WUH</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				허페이
																				<span class="air_name">대한항공</span>
																				<span class="letter">HFE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				쿤밍
																				<span class="air_name">대한항공</span>
																				<span class="letter">KMG</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				샤먼
																				<span class="air_name">대한항공</span>
																				<span class="letter">XMN</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				정저우
																				<span class="air_name">대한항공</span>
																				<span class="letter">CGO</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				가고시마
																				<span class="air_name">대한항공</span>
																				<span class="letter">KOJ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				오카야마
																				<span class="air_name">대한항공</span>
																				<span class="letter">OKJ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				아오모리
																				<span class="air_name">대한항공</span>
																				<span class="letter">AOJ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				고마츠
																				<span class="air_name">대한항공</span>
																				<span class="letter">KMQ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				니가타
																				<span class="air_name">대한항공</span>
																				<span class="letter">KIJ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															동남아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				나트랑
																				<span class="air_name">에어부산</span>
																				<span class="letter">CXR</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				마닐라
																				<span class="air_name">대한항공</span>
																				<span class="letter">MNL</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				방콕
																				<span class="air_name">타이항공</span>
																				<span class="letter">BKK</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				방콕
																				<span class="air_name">대한항공</span>
																				<span class="letter">BKK</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				세부
																				<span class="air_name">대한항공</span>
																				<span class="letter">CEB</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				싱가포르
																				<span class="air_name">싱가포르항공</span>
																				<span class="letter">SIN</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				싱가포르
																				<span class="air_name">대한항공</span>
																				<span class="letter">SIN</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				자카르타
																				<span class="air_name">대한항공</span>
																				<span class="letter">CGK</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				덴파사르 발리
																				<span class="air_name">대한항공</span>
																				<span class="letter">DPS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				쿠알라룸푸르
																				<span class="air_name">대한항공</span>
																				<span class="letter">KUL</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				델리
																				<span class="air_name">에어인디아</span>
																				<span class="letter">DEL</span>
																				
																					<span class="icon asiana"><span class="hidden">당사 국제선 연결 시 이용 가능</span></span>
																				
																					<span class="icon via"><span class="hidden">경유 노선</span></span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																					<div class="tooltip_wrap">
																						<a href="#" class="btn_info" @click.prevent="">도움말</a>
																						<div class="layer_tooltip left type2" style="width: 290px;">
																							<!-- [D]삿포로↔오사카, 후쿠오카↔오사카-->
																							<div class="inner">
																								<p class="desc">홍콩(HKG) 경유 노선입니다.</p>
																							</div>
																							<a href="#" class="tooltip_close" @click.prevent=""><span class="hidden">닫기</span></a>
																						</div>
																					</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															미주
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				샌프란시스코
																				<span class="air_name">유나이티드항공</span>
																				<span class="letter">SFO</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				벤쿠버
																				<span class="air_name">에어캐나다</span>
																				<span class="letter">YVR</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				토론토
																				<span class="air_name">에어캐나다</span>
																				<span class="letter">YYZ</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															유럽
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				부다페스트
																				<span class="air_name">대한항공</span>
																				<span class="letter">BUD</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				이스탄불
																				<span class="air_name">터키항공</span>
																				<span class="letter">IST</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				파리(샤를 드골)
																				<span class="air_name">대한항공</span>
																				<span class="letter">CDG</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				프라하
																				<span class="air_name">대한항공</span>
																				<span class="letter">PRG</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				리스본
																				<span class="air_name">대한항공</span>
																				<span class="letter">LIS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				마드리드
																				<span class="air_name">대한항공</span>
																				<span class="letter">MAD</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															중동/아프리카
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				도하
																				<span class="air_name">카타르항공</span>
																				<span class="letter">DOH</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				아디스아바바
																				<span class="air_name">에티오피아항공</span>
																				<span class="letter">ADD</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				아부다비
																				<span class="air_name">에티하드</span>
																				<span class="letter">AUH</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															대양주
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				시드니
																				<span class="air_name">대한항공</span>
																				<span class="letter">SYD</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				오클랜드
																				<span class="air_name">에어뉴질랜드</span>
																				<span class="letter">AKL</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				브리즈번
																				<span class="air_name">대한항공</span>
																				<span class="letter">BNE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<tr>
														<th scope="row">
															몽골/중앙아시아
														</th>
														<td>
															<ul class="navigqtion_route_list">
																
																		<li>
																			<div class="route_wrap">
																				울란바타르
																				<span class="air_name">대한항공</span>
																				<span class="letter">UBN</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				알마티
																				<span class="air_name">에어아스타나</span>
																				<span class="letter">ALA</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				타슈켄트
																				<span class="air_name">우즈베키스탄항공</span>
																				<span class="letter">TAS</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
																		<li>
																			<div class="route_wrap">
																				아스타나
																				<span class="air_name">에어아스타나</span>
																				<span class="letter">TSE</span>
																				
																				<div class="layer_route">
																					<ul>
																						<li class="schedule"><a href="#" @click.prevent="">스케줄 조회하기</a></li>
																						<li class="airport"><a href="#" @click.prevent="">공항정보 보기</a></li>
																						<li class="reserve"><a href="#" @click.prevent="">항공권 예약하기</a></li>
																					</ul>
																				</div>
																				
																			</div>
																		</li>
																	
															</ul>
														</td>
													</tr>
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
													<!--  중복일 경우 패스 -->
												
										</tbody>
									</table>
								
							</div>
						</div>
					</div>
					<p>
						* 부산-김포/제주, 울산-김포/제주 노선은 에어부산(BX) 과 공동운항으로 운영됩니다.
					</p>					
					<div class="gray_box">
						<h5>안내사항</h5>
						<ul class="list_type3">
							<li>운항 노선은 불가피하게 변경될 수 있으며, 일정 기간 비운항 되는 노선은 실시간으로 반영되지 않으므로 항공권 예약 시 확인해 주십시오.</li>
							<li>일부 노선의 경우 홈페이지를 통한 온라인 스케줄 조회 및 예매가 제공되지 않을 수 있습니다.</li>
							<li>항공사별 공동운항 노선은 공동운항 안내에서 확인하실 수 있습니다.&nbsp;<a href="#" title="새창" class="btn_arrow" @click.prevent="">공동운항 안내</a></li>
							<li>스타얼라이언스 노선은 스타얼라이언스 홈페이지에서 확인하실 수 있습니다.&nbsp;<a href="http://www.staralliance.com/" target="_blank" rel="noopener noreferrer" title="새창" class="btn_arrow">스타얼라이언스</a></li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	</div>
</AppOriginalGuide>
</template>
