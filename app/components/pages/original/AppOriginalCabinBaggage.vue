<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({ 'tab-0': 0 })
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>휴대 수하물</h3>
    <div class="visual_banner baggage_carry small_type">
      <div class="banner_cont">
        편안한 여행과 안전운항을 위해 기내로 가져갈 수 있는 휴대 수하물의<br />
        종류와 규격 및 개수를 안내해드립니다. <br />
        휴대수하물 규정은 국내선과 국제선에 동일하게 적용됩니다.
      </div>
    </div>
    <h4>좌석 등급별 허용 기준</h4>
    <div class="tab_area pc_type02">
      <div class="tab_indicator">
        <ul>
          <li
            data-tabid="tab_01"
            class=""
            :class="{ on: selected['tab-0'] === 0 }"
          >
            <a
              href="#"
              :aria-selected="selected['tab-0'] === 0"
              :title="selected['tab-0'] === 0 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 0"
            >
              이코노미 클래스
            </a>
          </li>
          <li
            data-tabid="tab_02"
            class=""
            :class="{ on: selected['tab-0'] === 1 }"
          >
            <a
              href="#"
              :aria-selected="selected['tab-0'] === 1"
              :title="selected['tab-0'] === 1 ? '선택됨' : undefined"
              @click.prevent="selected['tab-0'] = 1"
            >
              비즈니스 클래스
            </a>
          </li>
        </ul>
      </div>
      <div class="tab_container">
        <div
          v-show="selected['tab-0'] === 0"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 0 }"
        >
          <table class="table_list mar_to0">
            <caption>
              이코노미 클래스 수하물
              <p>휴대용 가방 1개,개인 물품 1개로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 20%" />
              <col />
              <col style="width: 20%" />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th
                  colspan="2"
                  class="fsz_19 NamoSE_border_show"
                >
                  휴대용 가방 1개
                </th>
                <th
                  colspan="2"
                  class="fsz_19 NamoSE_border_show"
                >
                  개인 물품 1개
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colspan="2"
                  class="pad_top40 pad_bottom40"
                >
                  <img
                    alt=""
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20251001/4d83f524-80e8-487d-98cb-c1709cfca1e5.png',
                      )
                    "
                  />
                </td>
                <td
                  colspan="2"
                  class="pad_top40 pad_bottom40"
                >
                  <img
                    alt=""
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20251001/7e857eba-2235-4bef-b608-c66c9fc95d40.png',
                      )
                    "
                  />
                </td>
              </tr>
              <tr>
                <td class="bg_gray">보관 공간</td>
                <td>좌석 위 선반</td>
                <td class="bg_gray">보관 공간</td>
                <td>앞 좌석 하단</td>
              </tr>
              <tr>
                <td class="bg_gray">크기/무게</td>
                <td>
                  세변의 합이 115cm 이내/<br />
                  10kg 이내 (손잡이, 바퀴 포함)
                </td>
                <td class="bg_gray">크기</td>
                <td>40cm x 30cm x 20cm 이내</td>
              </tr>
              <tr>
                <td class="bg_gray">운송가능한 물품</td>
                <td>휴대용 캐리어, 배낭, 보스턴백 등</td>
                <td class="bg_gray">운송가능한 물품</td>
                <td>핸드백, 서류가방, 노트북 가방 등</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div
          v-show="selected['tab-0'] === 1"
          class="tab_cate"
          :class="{ on: selected['tab-0'] === 1 }"
        >
          <table class="table_list mar_to0">
            <caption>
              비즈니스 클래스 수하물
              <p>휴대용 가방 2개,개인 물품 1개로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 20%" />
              <col />
              <col style="width: 20%" />
              <col />
            </colgroup>
            <thead>
              <tr>
                <th
                  colspan="2"
                  class="fsz_19 NamoSE_border_show"
                >
                  휴대용 가방 2개
                </th>
                <th
                  colspan="2"
                  class="fsz_19 NamoSE_border_show"
                >
                  개인 물품 1개
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  colspan="2"
                  class="pad_top40 pad_bottom40"
                >
                  <img
                    alt=""
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20251001/4d83f524-80e8-487d-98cb-c1709cfca1e5.png',
                      )
                    "
                  />
                </td>
                <td
                  colspan="2"
                  class="pad_top40 pad_bottom40"
                >
                  <img
                    alt=""
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20251001/7e857eba-2235-4bef-b608-c66c9fc95d40.png',
                      )
                    "
                  />
                </td>
              </tr>
              <tr>
                <td class="bg_gray">보관 공간</td>
                <td>좌석 위 선반</td>
                <td class="bg_gray">보관 공간</td>
                <td>앞 좌석 하단</td>
              </tr>
              <tr>
                <td class="bg_gray">크기/무게</td>
                <td>
                  세변의 합이 115cm 이내/<br />
                  개당 10kg 이내 (손잡이, 바퀴 포함)
                </td>
                <td class="bg_gray">크기</td>
                <td>40cm x 30cm x 20cm 이내</td>
              </tr>
              <tr>
                <td class="bg_gray">운송가능한 물품</td>
                <td>휴대용 캐리어, 배낭, 보스턴백 등</td>
                <td class="bg_gray">운송가능한 물품</td>
                <td>핸드백, 서류가방, 노트북 가방 등</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          공동 운항편 이용 및 타 항공사로 연결 시 해당 항공사의 기내 휴대 수하물 허용량 기준이
          당사와 상이할 수 있습니다.
        </li>
        <li>
          기내 휴대 수하물 및 개인 물품의 경우 승객께서 기내에 휴대하여 전적으로 보관하고 책임진다는
          조건 하에 허용되오니 분실하지 않도록 주의하여 주시기 바랍니다.
        </li>
        <li>
          공항에서 인도받은 면세품을 포함하여 탑승구(Gate)에서는 수하물 위탁이 불가하오니, 기내 반입
          휴대 수하물 규정을 반드시 준수하여 주십시오.
        </li>
        <li>
          무게와 크기로 인해 기내 선반에 올리기 어려운 수하물은 공항 카운터에서 체크인 시 위탁하여
          부치시기 바랍니다.
        </li>
        <li>
          기내 휴대 수하물은 승객께서 직접 선반에 보관하셔야 하며, 반복적 도움 제공으로 인한 부상
          방지를 위해 승무원은 승객의 짐을 들어드릴 수 없음을 양해해 주시기 바랍니다. (단, 교통약자
          제외)
        </li>
        <li>
          규정 이내 무게와 크기인 수하물의 경우라도 기내 공간 부족, 항공사 사정 등에 따라 위탁
          수하물로 처리될 수 있습니다.
        </li>
        <li>
          아래 품목은 휴대 수하물 허용 개수 이외에 추가로 기내 휴대가 가능합니다.
          <ul>
            <li>
              지팡이, 목발 등 보행 보조 기구, 승객 개인 휠체어, 유아용 안전의자, Baby Bassinet,
              유아용 음식물 보관 가방, 소형 유모차 (단, 일자로 접히는 소형 유모차는 가로 115cm, 세로
              25cm, 높이 25cm 이내여야 합니다.)
            </li>
          </ul>
        </li>
        <li>
          별도의 좌석을 구매해야 운송이 가능한 물품
          <ul>
            <li>
              삼변의 합이 115 cm를 초과하는 첼로, 가야금, 거문고, 기타(Guitar) 등과 같은 대형 악기는
              별도의 좌석을 구입하여 기내로 안전하게 운송이 가능합니다.
            </li>
            <li>별도의 좌석을 구입하는 악기는 최대 높이 155cm까지 기내로 반입이 가능합니다.</li>
            <li>
              의료용 산소통을 사용하는 경우 별도 좌석 구매가 필요할 수 있습니다. (일부 비즈니스석
              해당)
            </li>
          </ul>
        </li>
        <li>
          기내 안전 및 승객 편의를 위해 비상구 또는 통로의 접근을 방해하거나 주변 승객에게 불편을 줄
          수 있는 여행편의 용품은 <span class="col_red">기내 사용이 불가</span>합니다. <br />
          다만, 기내 휴대 수하물 허용 규격인 경우
          <span class="col_red">기내 반입은 가능 하고,</span> 머리 위 선반이나&nbsp;앞 좌석 밑에
          안전하게 수납하여야 합니다.
          <ul>
            <li>
              (기내 사용 불가 예시)
              <div>
                <table class="table_list table_bag">
                  <caption>
                    <strong>기내 휴대 수하물 허용 규격 표</strong>
                    <p>기내 휴대 수하물 허용 규격</p>
                  </caption>
                  <colgroup>
                    <col
                      style="width: 10%"
                      span="5"
                    />
                  </colgroup>
                  <thead>
                    <tr style="text-align: center">
                      <th
                        scope="col"
                        class="NamoSE_border_show"
                      >
                        자세 교정 의자
                      </th>
                      <th
                        scope="col"
                        class="NamoSE_border_show"
                      >
                        Bed Box
                      </th>
                      <th
                        scope="col"
                        class="NamoSE_border_show"
                      >
                        Inflatable<br />Foot Leg Rest
                      </th>
                      <th
                        scope="col"
                        class="NamoSE_border_show"
                      >
                        Fly Legs Up
                      </th>
                      <th
                        scope="col"
                        class="NamoSE_border_show"
                      >
                        Inflatable<br />Air Pillow
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style="background-color: rgb(255, 255, 255)">
                      <td>
                        <img
                          alt="자세 교정 의자"
                          style="width: 80px"
                          :src="image('https://flyasiana.com/C/pc/image/sub/carry_img_1.jpg')"
                        />
                      </td>
                      <td>
                        <img
                          alt="Bed Box"
                          style="width: 80px"
                          :src="image('https://flyasiana.com/C/pc/image/sub/carry_img_2.jpg')"
                        />
                      </td>
                      <td>
                        <img
                          alt="Inflatable Foot Leg Rest"
                          style="width: 80px"
                          :src="image('https://flyasiana.com/C/pc/image/sub/carry_img_3.jpg')"
                        />
                      </td>
                      <td>
                        <img
                          alt="Fly Legs Up"
                          style="width: 80px"
                          :src="image('https://flyasiana.com/C/pc/image/sub/carry_img_4.jpg')"
                        />
                      </td>
                      <td>
                        <img
                          alt="Inflatable Air Pillow"
                          style="width: 80px"
                          :src="image('https://flyasiana.com/C/pc/image/sub/carry_img_5.jpg')"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </li>
          </ul>
        </li>
        <li>
          예외 사항
          <ul>
            <li>
              운항 항공기의 제약 및 운항 국가별 공항 규정 및 절차에 따라 기내 반입이 변경/제한되는
              경우도 있습니다.
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
