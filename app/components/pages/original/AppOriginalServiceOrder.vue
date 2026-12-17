<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>기내서비스 순서</h3>
    <div class="visual_banner cabin_service_order small_type">
      <div class="banner_cont">
        아시아나항공에서 준비한 기내서비스 순서를 확인 할 수 있습니다.<br />
        기내식과 다양한 엔터테인먼트를 통해 즐겁고 편안한 여행이 되시기 바랍니다.
      </div>
    </div>
    <ul class="cabin_service_wrap">
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_01"></span></div>
        <p class="tit">식사 <em>Meal</em></p>
      </li>
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_02"></span></div>
        <p class="tit">간단한 식사 <em>Light Snack</em></p>
      </li>
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_03"></span></div>
        <p class="tit">간식 <em>Refreshment</em></p>
      </li>
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_04"></span></div>
        <p class="tit">식전 음료 <em>Aperitif</em></p>
      </li>
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_05"></span></div>
        <p class="tit">음료 <em>Beverages</em></p>
      </li>
      <li class="cabin_service_cont">
        <div class="circle"><span class="service_06"></span></div>
        <p class="tit">면세품 판매 <em>Flight Sales</em></p>
      </li>
    </ul>
    <table class="table_list cabin_service_type">
      <caption>
        <strong>기내서비스 순서 표</strong>
        <p>
          구분,기내서비스 순서,지역,도시,1h ~ 2h,3h,4h,5h,6h ~ 7h,8h ~ 9h,10h,11h ~ 12h,13h ~
          14h,동북아시아,전편 (광저우, 심천, 창사, 청두, 충칭, 홍콩 제외),광저우, 심천, 창사, 청두,
          충칭, 홍콩,동남아시아, 서남아시아,마닐라, 방콕, 클라크필드, 프놈펜, 하노이,
          호찌민,싱가포르, 자카르타, 푸껫,몽골,울란바타르,중앙아시아,알마티, 타슈켄트,미국,뉴욕,
          로스앤젤레스, 샌프란시스코, 시애틀,인천/뉴욕(OZ222), 뉴욕/인천(OZ221),유럽,로마, 밀라노,
          부다페스트, 이스탄불 , 프라하, 프랑크푸르트, 런던/인천, 바르셀로나/인천,
          파리/인천,인천/런던, 인천/바르셀로나, 인천/파리,대양주,시드니로 구성된 표입니다.
        </p>
      </caption>
      <colgroup>
        <col style="width: auto" />
        <col style="width: 225px" />
        <col style="width: 170px" />
        <col style="width: 72px" />
        <col style="width: 72px" />
        <col style="width: auto" />
        <col style="width: 72px" />
        <col style="width: auto" />
        <col style="width: 72px" />
        <col style="width: 72px" />
        <col style="width: 72px" />
      </colgroup>
      <thead>
        <tr>
          <th
            scope="col"
            colspan="2"
          >
            구분
          </th>
          <th
            scope="col"
            colspan="9"
          >
            기내서비스 순서
          </th>
        </tr>
        <tr>
          <th scope="col">지역</th>
          <th scope="col">도시</th>
          <th scope="col">1h ~ 2h</th>
          <th scope="col">3h</th>
          <th scope="col">4h</th>
          <th scope="col">5h</th>
          <th scope="col">6h ~ 7h</th>
          <th scope="col">8h ~ 9h</th>
          <th scope="col">10h</th>
          <th scope="col">11h ~ 12h</th>
          <th scope="col">13h ~ 14h</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            동북아시아
          </th>
          <th class="bg_gray taL">전편 <br />(광저우, 심천, 창사, 청두, 충칭, 홍콩 제외)</th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="1시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="2시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th class="bg_gray taL bor_left">광저우, 심천, 창사, 청두, 충칭, 홍콩</th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="1시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="2시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            동남아시아,<br />
            서남아시아
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            마닐라, 방콕, 클라크필드, 프놈펜, 하노이, 호찌민
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="1시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="last">
              <img
                alt="2시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray taL bor_left"
          >
            싱가포르, 자카르타, 푸껫
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="center type01">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="center">
              <img
                alt="5시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
              <img
                alt="5시간 이후 간단한 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_lightmeal.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray"
          >
            몽골
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            울란바타르
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="1시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="center type01">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="last">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray"
          >
            중앙아시아
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            알마티, 타슈켄트
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="center">
              <img
                alt="5시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
              <img
                alt="5시간 이후 간단한 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_lightmeal.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            미국
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            뉴욕, 로스앤젤레스,<br />
            샌프란시스코, 시애틀
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="5시간 이후 간식"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_snack.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="6시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="8시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray taL bor_left"
          >
            인천/뉴욕(OZ222), <br />
            뉴욕/인천(OZ221)
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="5시간 이후 간식"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_snack.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="6시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="8시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="center type01">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
        </tr>
        <tr>
          <th
            scope="row"
            rowspan="2"
            class="bg_gray"
          >
            유럽
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            로마, 밀라노, 부다페스트, 이스탄불 , 프라하, 프랑크푸르트, 런던/인천, 바르셀로나/인천,
            파리/인천
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="5시간 이후 간식"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_snack.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="6시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="8시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <th
            scope="row"
            class="bg_gray taL bor_left"
          >
            인천/런던, <br />
            인천/바르셀로나, <br />
            인천/파리
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="5시간 이후 간식"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_snack.png')"
              />
            </div>
          </td>
          <td>
            <div class="center type01">
              <img
                alt="6시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="8시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td>
            <div class="center type01">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
        </tr>
        <tr>
          <th
            scope="row"
            rowspan="1"
            class="bg_gray"
          >
            대양주
          </th>
          <th
            scope="row"
            class="bg_gray taL"
          >
            시드니
          </th>
          <td>
            <div class="first">
              <img
                alt="1시간 이후 식전 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_cocktail.png')"
              />
            </div>
            <div class="center pad_le12">
              <img
                alt="1시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="2시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="3시간 이후 면세품 판매"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_duty.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="4시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="5시간 이후 간식"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_snack.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="6시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td>
            <div class="first">
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
            <div class="center pad_le33">
              <img
                alt="8시간 이후 식사"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_meal.png')"
              />
              <img
                alt="8시간 이후 음료"
                :src="image('https://flyasiana.com/C/pc/image/sub/img_service_drink.png')"
              />
            </div>
          </td>
          <td></td>
          <td></td>
          <td></td>
        </tr>
      </tbody>
    </table>
    <ul class="list_type3 mar_to20">
      <li>
        운항 기종, 구간, 시간에 따라&nbsp;&nbsp;기내식 및 음료 서비스 내용이 일부 달라질 수
        있습니다.
      </li>
    </ul>
  </AppOriginalGuide>
</template>
