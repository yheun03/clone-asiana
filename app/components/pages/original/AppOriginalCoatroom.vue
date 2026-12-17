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
    <h3>코트룸 서비스</h3>
    <div class="visual_banner coatroom small_type">
      <div class="banner_cont">
        추운 겨울 따뜻한 여행지로 떠나시는 고객님의 편안한 여행을 위해<br />
        겨울 외투를 무료로 보관해 드립니다.
      </div>
    </div>
    <h4>코트룸 서비스</h4>
    <div class="line_row_wrap bor_gray">
      <dl class="line_row">
        <dt><span class="tit">운영 기간</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              접수 기간 : 2026년 12월 1일 (화) ~ 2026년 12월 16일 (수) 까지 (한국 시간 기준) <br />
              ※ 12월 16일 (수) 접수분은 12월 20일 (금) 까지 무료 보관 가능
            </li>
            <li>운영 시간 : 매일 24시간</li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">이용 대상</span></dt>
        <dd>
          <ul class="list_type2">
            <li>
              <b>아시아나항공 인천공항 출/도착 국제선 왕복편 이용하는</b>
              <ul>
                <li>아시아나클럽 및 스타얼라이언스 회원 (*비회원의 경우 신규 가입 후 이용 가능)</li>
                <li>비즈니스 승객의 경우 비회원도 가능</li>
              </ul>
            </li>
          </ul>
          <br />

          <p class="col_black">(※ 공동 운항편 승객 이용 불가)</p>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">이용 요금</span></dt>
        <dd>
          <ul class="list_type2">
            <li><b>접수일 포함 최장 5일, 1인 1벌 무료 보관</b></li>
            <li>보관 기간 (5일) 초과 시 추가 요금 발생 (업체 요율 적용)</li>
          </ul>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">위탁 및 수령 위치</span></dt>
        <dd>
          <ul class="list_type2">
            <li>접수 : T2 출발층 한진택배 (3층 1번 게이트 주변)</li>
            <li>수령 : T2 도착층 한진택배 (1층 1번 게이트 주변)</li>
          </ul>
          <br />

          <p class="col_black">※ 당사 통합 관련 12월 16일 출발편 승객까지 접수 가능</p>
        </dd>
      </dl>
      <dl class="line_row">
        <dt><span class="tit">이용 방법</span></dt>
        <dd>
          <img
            alt=""
            :src="
              image(
                'https://ozimg.flyasiana.com/editor/image/20261125/26ac076a-c196-4ae5-830f-014f8e90da3c.png',
              )
            "
          />
        </dd>
      </dl>
    </div>
    <div class="gray_box">
      <h5>유의사항</h5>
      <ul class="list_type2">
        <li>
          접수 및 수령에 시간이 다소 소요될 수 있으니 항공편 출/도착 시간에 충분한 여유를 두고
          서비스를 이용해 주시기 바랍니다.
        </li>
        <li>
          본 서비스는 ‘한진택배’에 일괄 위탁하여 제공되므로 운영상 책임은 위탁 업체에 있습니다. 의류
          관련 문제 발생 시 위탁업체로 문의 부탁 드립니다. <br />
          (찾으시는 곳 ☎ 032-743-5834 / 맡기시는 곳 ☎ 032-743-5836)
        </li>
      </ul>
    </div>
  </AppOriginalGuide>
</template>
