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
    <h3>신용카드 혜택</h3>
    <div class="visual_banner small_type credit_benefit">
      <div class="banner_cont">
        아시아나항공권을 구입하시는 경우 제공되는 신용카드무이자 할부에 대해 <br />
        안내 드립니다.
      </div>
    </div>
    <div class="title_wrap_type4">
      <h4><em>2026년 12월</em> 신용카드 무이자 할부 안내</h4>
    </div>

    <div class="creditcard_benefit_wrap">
      <ul class="card_list">
        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="국민카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180308/d36717fd-2fcf-48f3-85e7-fad72f50c3d9.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>6개월 부분 무이자할부 (1~3회차 본인 부담)</li>

              <li>10개월 부분 무이자할부 (1-5회차 본인 부담)</li>

              <li>12개월 부분 무이자할부 (1~5회차 본인 부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="비씨카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180315/0be0ef63-49d1-4ee6-9a4a-00191b759880.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~5</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>6개월 부분 무이자 할부 (1~3회차 본인부담)</li>

              <li>10개월 부분 무이자 할부 (1~4회차 본인부담)</li>

              <li>12개월 부분 무이자 할부 (1~5회차 본인부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="삼성카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180315/8f937bad-213b-4600-805b-378d73159a58.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>7개월 부분 무이자할부 (1~3회차 본인 부담)</li>

              <li>11개월 부분 무이자할부 (1~5회차 본인 부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="롯데카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180308/25603b07-545a-44f2-ba35-7b2e76577570.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>10개월 부분 무이자 할부(1~5회차 본인 부담)</li>

              <li>12개월 부분 무이자 할부(1~6회차 본인 부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="NH농협카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180315/77826bd5-584f-4a38-94e6-cab6ba4e1aad.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~6</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>7~10개월 부분 무이자 할부 (1~3회차 본인 부담)</li>

              <li>12개월 부분 무이자 할부 (1~4회차 본인 부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="하나카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180315/efc10148-bec9-4817-8774-e1f0cee9adc9.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>6개월 부분 무이자 할부 (1~3회차 본인 부담)</li>

              <li>10개월 부분 무이자할부 (1~4회차 본인부담)</li>

              <li>12개월 부분 무이자할부 (1~5회차 본인부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="현대카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180315/d92b6150-324d-40a7-af94-06fad1f05cec.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>8개월 부분 무이자 할부(1~4회차 본인 부담)</li>

              <li>10개월 부분 무이자 할부(1~5회차 본인 부담)</li>

              <li>12개월 부분 무이자 할부(1~6회차 본인 부담)</li>
            </ul>
          </div>
        </li>

        <li>
          <div class="card_box">
            <div class="img_box">
              <img
                alt="신한카드 CI 이미지"
                :src="
                  image(
                    'https://ozimg.flyasiana.com/temp/image/20180404/98916df0-2885-491a-98d8-1cdb68e7613c.png',
                  )
                "
              />
            </div>
            <span class="txt_desc"> <em>2~3</em>개월 무이자할부 </span>

            <ul class="list_type3">
              <li>7개월 부분 무이자 할부(1~3회차 본인 부담)</li>

              <li>9개월 부분 무이자 할부(1~4회차 본인 부담)</li>

              <li>11개월 부분 무이자 할부(1~5회차 본인 부담)</li>
            </ul>
          </div>
        </li>
      </ul>
    </div>

    <div class="gray_box mar_to0">
      <h5>안내사항</h5>
      <dl class="list_type9">
        <dt>적용 대상</dt>
        <dd>모든 무이자 할부는 한화(KRW) 결제 시에 한하며, 5만원 이상 결제 시 적용</dd>
        <dt>구입처</dt>
        <dd>아시아나항공 직판</dd>
        <dd>아시아나항공 기내 면세품 구입</dd>
        <dt>제외 신용카드</dt>
        <dd>모든 법인/체크/gift카드</dd>
        <dt>안내사항</dt>
        <dd>
          BC 계열 카드는 BC 카드 무이자 기준 적용 (신한 BC 카드, KB 비씨 카드 등 BC 브랜드 전체)
        </dd>
        <dd>
          신용카드 무이자 할부 거래 시 무이자 할부 금액은 신용카드사로부터 이용금액에 따라 적립되는
          마일리지 실적에 포함되지 않습니다.
        </dd>
        <dd>
          단, 항공 탑승 마일리지는 무이자 할부 거래 유무와 무관하게 정상적으로 적립 가능<br />
          <span style="color: red">
            &nbsp;&nbsp;※ 간편결제의 신용카드 무이자 할부 혜택은 각 간편결제사의 규정을 따릅니다.<br />
            &nbsp;&nbsp;※ 상기 혜택은 카드사의 영업정책에 따라 사전고지 없이 변경 또는 중단 될 수
            있으며, 자세한 사항은 카드사 홈페이지 및 콜센터로 문의하시기 바랍니다.
          </span>
        </dd>
        <dd>
          <a
            id="btn_customerCenter"
            class="btn_arrow"
            href="#"
            @click.prevent="popup = 'customerCenter'"
            >카드사별 고객상담센터 안내</a
          >
        </dd>
      </dl>
    </div>

    <div
      v-if="popup === 'customerCenter'"
      id="customerCenter"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="카드사별 고객상담센터 안내"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 800px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>카드사별 고객상담센터 안내</h4>
          <p class="pop_tit st3 mar_b20">
            신용카드 관련 상담은 해당 카드사의 고객상담센터를 이용해주시기 바랍니다.
          </p>
          <table class="table_list">
            <caption>
              <strong>카드사별 고객상담센터 표</strong>

              <p>카드사,홈페이지,전화번호로 구성된 표입니다.</p>
            </caption>
            <colgroup>
              <col style="width: 180px" />
              <col style="width: auto" />
              <col style="width: 180px" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">카드사</th>
                <th scope="col">홈페이지</th>
                <th scope="col">전화번호</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>국민카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.kbcard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.kbcard.com
                  </a>
                </td>
                <td>1588-1688</td>
              </tr>

              <tr>
                <td>씨티카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.citibank.co.kr/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.citibank.co.kr
                  </a>
                </td>
                <td>1566-1000</td>
              </tr>

              <tr>
                <td>비씨카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.bccard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.bccard.com
                  </a>
                </td>
                <td>1588-4000</td>
              </tr>

              <tr>
                <td>삼성카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.samsungcard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.samsungcard.com
                  </a>
                </td>
                <td>1588-8700</td>
              </tr>

              <tr>
                <td>롯데카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.lottecard.co.kr/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.lottecard.co.kr
                  </a>
                </td>
                <td>1588-8100</td>
              </tr>

              <tr>
                <td>NH농협카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://card.nonghyup.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://card.nonghyup.com
                  </a>
                </td>
                <td>1588-2100</td>
              </tr>

              <tr>
                <td>하나카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.hanaskcard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.hanaskcard.com
                  </a>
                </td>
                <td>1599-1155</td>
              </tr>

              <tr>
                <td>현대카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.hyundaicard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.hyundaicard.com
                  </a>
                </td>
                <td>1577-6000</td>
              </tr>

              <tr>
                <td>신한카드</td>
                <td>
                  <a
                    title="새창으로 이동"
                    class="link_popup"
                    href="http://www.shinhancard.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    http://www.shinhancard.com
                  </a>
                </td>
                <td>1544-7000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
  </AppOriginalGuide>
</template>
