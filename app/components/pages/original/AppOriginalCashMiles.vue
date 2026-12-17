<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'carousel-0': 0 })
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3 class="flex_area align_center justify_center">캐시 앤 마일즈</h3>
    <div class="textBox">
      <img
        alt=""
        :src="
          image(
            'https://ozimg.flyasiana.com/editor/image/20250905/54ba7d85-a05b-460c-88e9-a6c02e5de082.jpeg',
          )
        "
      />
    </div>
    <img
      alt=""
      class="mar_to10"
      :src="
        image(
          'https://ozimg.flyasiana.com/editor/image/20261209/dde8e43c-8eb0-40e7-96d9-ef0948ad35a4.jpeg',
        )
      "
    />
    <h4>캐시 앤 마일즈 서비스</h4>
    <p>
      <b class="fsz_18"
        >홈페이지/모바일 앱에서 일반 항공권을 예매할 때 최소 500마일부터 운임의 30% 까지 마일리지로
        결제할 수 있는 서비스</b
      >
    </p>
    <h4>이용방법</h4>
    <div class="mz_common_slick_frame bullettype mar_to30">
      <ul class="mz_slick1 mz_slick_common slick-initialized slick-slider slick-dotted">
        <div class="slick-list draggable">
          <div class="slick-track">
            <li
              v-show="selected['carousel-0'] === 0"
              id="slick-slide00"
              class="slick-slide"
              data-slick-index="0"
              role="tabpanel"
              aria-describedby="slick-slide-control00"
              :class="{
                'slick-current': selected['carousel-0'] === 0,
                'slick-active': selected['carousel-0'] === 0,
              }"
              :aria-hidden="selected['carousel-0'] !== 0"
              :tabindex="selected['carousel-0'] === 0 ? 0 : -1"
            >
              <div>
                <div><strong class="fsz_30 alC dis_block">01. 여정 및 운임 선택</strong></div>
                <div>
                  <div class="flex_area">
                    <div>
                      <b class="fsz_23 mar_b20 dis_block">항공권 예매 단계</b>
                      <p>
                        로그인 후, 일반 항공권 예매를 위해<br />
                        여정과 운임을 선택
                      </p>
                    </div>
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250904/924a79b1-9662-458a-8e79-6b5a782133ea.png',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li
              v-show="selected['carousel-0'] === 1"
              id="slick-slide01"
              class="slick-slide"
              data-slick-index="1"
              role="tabpanel"
              aria-describedby="slick-slide-control01"
              :class="{
                'slick-current': selected['carousel-0'] === 1,
                'slick-active': selected['carousel-0'] === 1,
              }"
              :aria-hidden="selected['carousel-0'] !== 1"
              :tabindex="selected['carousel-0'] === 1 ? 0 : -1"
            >
              <div>
                <div><strong class="fsz_30 alC dis_block">02. 결제 방식 선택</strong></div>
                <div>
                  <div class="flex_area">
                    <div>
                      <b class="fsz_23 mar_b20 dis_block">결제 옵션 </b>
                      <p>
                        결제 단계에서 ‘캐시 앤 마일즈’<br />
                        옵션을 선택
                      </p>
                    </div>
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250904/ed0c0e78-cfbc-4a7e-9ff2-94e19778757f.png',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li
              v-show="selected['carousel-0'] === 2"
              id="slick-slide02"
              class="slick-slide"
              data-slick-index="2"
              role="tabpanel"
              aria-describedby="slick-slide-control02"
              :class="{
                'slick-current': selected['carousel-0'] === 2,
                'slick-active': selected['carousel-0'] === 2,
              }"
              :aria-hidden="selected['carousel-0'] !== 2"
              :tabindex="selected['carousel-0'] === 2 ? 0 : -1"
            >
              <div>
                <div><strong class="fsz_30 alC dis_block">03. 사용 마일리지 입력</strong></div>
                <div>
                  <div class="flex_area pad_bottom40 mar_b40 border_bottom">
                    <div>
                      <strong class="flex_area fsz_23">
                        <span class="col_red pad_right10">01</span> 혼자 여행하는 경우
                      </strong>
                      <p class="pad_top25">
                        나의 보유 마일리지와 <br />
                        최대 사용 가능 마일리지를 확인, <br />
                        사용할 마일리지 양을 입력
                      </p>
                    </div>
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250908/253cba39-6d32-4089-9c69-eb968d1538b7.jpeg',
                          )
                        "
                      />
                    </div>
                  </div>
                  <div class="flex_area pad_bottom40 mar_b40 border_bottom">
                    <div>
                      <strong class="flex_area fsz_23">
                        <span class="col_red pad_right10">02</span> 가족과 함께 <br />
                        여행하는 경우
                      </strong>
                      <p class="pad_top25">
                        로그인한 회원의 마일리지로 <br />
                        등록된 가족회원 구매도 가능
                      </p>
                    </div>
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250908/1e2a8786-9862-4ef6-8354-ba48f45ae3b2.png',
                          )
                        "
                      />
                    </div>
                  </div>
                  <div>
                    <p><b class="fsz_23">마일리지 입력 안내</b></p>
                    <ul class="list_type8 mar_to10">
                      <li>
                        최대 사용 가능 마일리지는 운임의 30% 또는 보유 마일리지 중 더 적은
                        마일리지를 의미합니다.
                      </li>
                      <li>
                        마일리지는 최소 500 마일부터 운임의 30%까지 사용할 수 있으며, 10마일 단위로
                        조정할 수 있습니다.
                      </li>
                      <li>
                        결제를 완료한 후에는 사용한 마일리지를 변경할 수 없으니, 마일리지 입력 시
                        다시 한번 확인 바랍니다.
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </li>
            <li
              v-show="selected['carousel-0'] === 3"
              id="slick-slide03"
              class="slick-slide"
              data-slick-index="3"
              role="tabpanel"
              aria-describedby="slick-slide-control03"
              :class="{
                'slick-current': selected['carousel-0'] === 3,
                'slick-active': selected['carousel-0'] === 3,
              }"
              :aria-hidden="selected['carousel-0'] !== 3"
              :tabindex="selected['carousel-0'] === 3 ? 0 : -1"
            >
              <div>
                <div><strong class="fsz_30 alC dis_block">04. 결제</strong></div>
                <div>
                  <div class="flex_area">
                    <div>
                      <b class="fsz_23 mar_b20 dis_block">최종 결제</b>
                      <p>
                        사용할 마일리지와 지불 필요 금액을<br />
                        확인 후 결제
                      </p>
                    </div>
                    <div>
                      <img
                        alt=""
                        :src="
                          image(
                            'https://ozimg.flyasiana.com/editor/image/20250904/675559dd-49e0-4991-ad0d-7ba342099ebd.png',
                          )
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
            </li>
          </div>
        </div>
      </ul>
      <div class="mz_slick_button">
        <a
          class="mz_slick_button-prev slick-arrow"
          role="button"
          style=""
          href="#"
          :class="{ 'slick-disabled': selected['carousel-0'] === 0 }"
          :aria-disabled="selected['carousel-0'] === 0"
          @click.prevent="selected['carousel-0'] = Math.max(0, selected['carousel-0']! - 1)"
          ><span class="hidden">이전 슬라이드</span></a
        ><a
          class="mz_slick_button-next slick-arrow"
          role="button"
          style=""
          href="#"
          :class="{ 'slick-disabled': selected['carousel-0'] === 3 }"
          :aria-disabled="selected['carousel-0'] === 3"
          @click.prevent="selected['carousel-0'] = Math.min(3, selected['carousel-0']! + 1)"
          ><span class="hidden">다음 슬라이드</span></a
        >
      </div>
      <div class="mz_slick_dots">
        <ul
          class="slick-dots"
          style=""
          role="tablist"
        >
          <li
            role="presentation"
            :class="{ 'slick-active': selected['carousel-0'] === 0 }"
          >
            <button
              id="slick-slide-control00"
              role="tab"
              aria-controls="slick-slide00"
              aria-label="1 of 4"
              type="button"
              :aria-selected="selected['carousel-0'] === 0"
              :tabindex="selected['carousel-0'] === 0 ? 0 : -1"
              @click="selected['carousel-0'] = 0"
            >
              <span class="hidden">총 4개 중 1번째 슬라이드</span>
            </button>
          </li>
          <li
            role="presentation"
            :class="{ 'slick-active': selected['carousel-0'] === 1 }"
          >
            <button
              id="slick-slide-control01"
              role="tab"
              aria-controls="slick-slide01"
              aria-label="2 of 4"
              type="button"
              :aria-selected="selected['carousel-0'] === 1"
              :tabindex="selected['carousel-0'] === 1 ? 0 : -1"
              @click="selected['carousel-0'] = 1"
            >
              <span class="hidden">총 4개 중 2번째 슬라이드</span>
            </button>
          </li>
          <li
            role="presentation"
            :class="{ 'slick-active': selected['carousel-0'] === 2 }"
          >
            <button
              id="slick-slide-control02"
              role="tab"
              aria-controls="slick-slide02"
              aria-label="3 of 4"
              type="button"
              :aria-selected="selected['carousel-0'] === 2"
              :tabindex="selected['carousel-0'] === 2 ? 0 : -1"
              @click="selected['carousel-0'] = 2"
            >
              <span class="hidden">총 4개 중 3번째 슬라이드</span>
            </button>
          </li>
          <li
            role="presentation"
            :class="{ 'slick-active': selected['carousel-0'] === 3 }"
          >
            <button
              id="slick-slide-control03"
              role="tab"
              aria-controls="slick-slide03"
              aria-label="4 of 4"
              type="button"
              :aria-selected="selected['carousel-0'] === 3"
              :tabindex="selected['carousel-0'] === 3 ? 0 : -1"
              @click="selected['carousel-0'] = 3"
            >
              <span class="hidden">총 4개 중 4번째 슬라이드</span>
            </button>
          </li>
        </ul>
      </div>
    </div>
    <h4>이용 안내</h4>
    <table class="table_list tb_type2">
      <caption>
        <strong>의료 서비스 – 스트레쳐 서비스, 산소 공급 서비스 표</strong>
        <p>
          이용 방법,사용 마일리지,구매처,이용 가능 조건 (하기 조건 모두 충족필요)로 구성된 표입니다.
        </p>
      </caption>
      <colgroup>
        <col style="width: 140px" />
        <col style="width: 100px" />
        <col style="width: auto" />
      </colgroup>
      <tbody>
        <tr>
          <th colspan="2"><strong>이용 방법</strong></th>
          <td><strong>유상 항공권 결제 시, 결제 수단 내 캐시 앤 마일즈 선택</strong></td>
        </tr>
        <tr>
          <th colspan="2"><strong>사용 마일리지</strong></th>
          <td>
            - 운임의 30%까지 사용 가능 (세금 및 유류세 제외)<br />
            - 최소 500 마일부터 10마일 단위로 입력 가능
          </td>
        </tr>
        <tr>
          <th colspan="2"><strong>구매처</strong></th>
          <td><strong>온라인 직판 구매만 가능 (홈페이지/모바일)</strong></td>
        </tr>
        <tr>
          <th
            style="
              border-bottom-width: medium;
              border-bottom-style: none;
              border-bottom-color: currentcolor;
            "
            colspan="2"
          >
            <strong>이용 가능 조건</strong><br />
            (하기 조건 모두 충족필요)
          </th>
          <td>아시아나 편명으로 판매되는 편도 또는 왕복 여정</td>
        </tr>
        <tr>
          <th rowspan="4"></th>
          <td class="bor_left bg_gray">통화</td>
          <td>원화 KRW 또는 달러 USD 결제</td>
        </tr>
        <tr>
          <td class="bor_left bg_gray">결제수단</td>
          <td>한국발행 신용카드, 해외발행 신용카드, 삼성페이, 애플페이</td>
        </tr>
        <tr>
          <td class="bor_left bg_gray">편명</td>
          <td>아시아나 편명 OZ 으로 판매되는 노선</td>
        </tr>
        <tr>
          <td class="bor_left bg_gray">여정</td>
          <td>
            <p>한국 출발 또는 한국 도착하는 단순 편도 및 왕복 여정</p>
            <p>(한국 경유, 다구간 여정, 국내-국제 연결 여정 제외)</p>
          </td>
        </tr>
      </tbody>
    </table>
    <ul class="list_type2 mar_to10">
      <li class="no_bullet">
        <span
          class="tit"
          style="line-height: 1.5"
          >예)
        </span>
        <span
          class="cont"
          style="line-height: 1.5"
        >
          인천 - 뉴욕 - 인천 (OZ 편명, 아시아나 운항) → 가능<br />
          인천 - 마카오 - 인천 (OZ 편명, 에어마카오 운항) → 가능<br />
          인천 - 하노이 - 마닐라 - 인천 (다구간 여정) → 불가<br />
          프랑크푸르트 - 인천 (EUR 결제) → 불가</span
        >
      </li>
    </ul>
    <h4>변경 및 환불 안내</h4>
    <p><b class="fsz_18">구매한 항공권의 운임 규정 그대로 적용</b></p>
    <ul class="list_type2 mar_to20">
      <li>항공권 여정 변경 및 환불 시 수수료는 구매하신 항공권의 운임 규정을 따릅니다.</li>
      <li>항공권 여정 변경 시 최초 사용된 마일리지의 공제량을 변경하거나 취소할 수 없습니다.</li>
      <li>
        항공권 부분 환불 시, 마일리지는 우선 사용 처리되며 환불 위약금 및 수수료는 카드/현금
        결제분에서 차감됩니다.
      </li>
      <li>
        항공권 환불 시, 동일하게 환불 위약금 및 수수료는 카드/현금 결제분에서 차감됩니다. 결제
        운임보다 환불 위약금 및 수수료가 큰 경우, 초과분은 추가 결제가 필요합니다.
      </li>
      <li>
        캐시 앤 마일즈로 사용된 마일리지는 최초 공제된 마일리지의 유효기간에 따라 환급되며,
        유효기간이 만료된 마일리지는 소멸되어 환급이 불가합니다.
      </li>
    </ul>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          마일리지 사용 가치는 시즌, 수요, 노선 예약 상황에 따라 상이하며 실제 구매 시점에
          결정됩니다.
        </li>
        <li>
          마일리지 좌석 상황과 보유한 마일리지를 고려하여 마일리지 항공권과 캐시 앤 마일즈 중
          본인에게 유리한 상품을 구매해 주시기 바랍니다.
        </li>
        <li>
          로그인한 회원의 마일리지를 사용하여 본인 혹은 등록된 가족의 항공권을 구매할 수 있습니다.
          (유아 제외) 단, 가족 마일리지 합산은 적용되지 않습니다.
        </li>
        <li>
          프로모션 쿠폰 및 기타 할인권, E-바우처와 중복으로 사용할 수 없으며 부가서비스 구매는
          불가합니다.
        </li>
        <li>UA 및 ET 공동운항(Codeshare)편은 캐시 앤 마일즈로 구매가 불가합니다.</li>
        <li>시범 운영 기간 : ~ 2026년 12월</li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
