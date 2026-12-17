<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <div class="early_seat">
      <h3>유료 좌석</h3>
      <div class="visual_banner">
        <div class="banner_cont">
          <p class="title">
            작지만 스마트한 비용으로 <br />
            여행의 편안함을 높여보세요.
          </p>
          어린이 동반 가족, 커플 여행 등 나만의 맞춤형 좌석을 구매하고 <br />
          더욱 편안하고 여유로운 기내 여정을 경험하세요.
        </div>
      </div>
      <div style="text-align: center; margin-bottom: 30px">
        <button
          class="btn_L red _print"
          title="새 창 열림"
          type="button"
          @click.prevent="go('/C/KR/KO/contents/preferred-seat-assignment')"
        >
          다양한 좌석 옵션 한번에 보기
        </button>
      </div>
      <div class="early_seat__list">
        <div class="early_seat__item">
          <div class="card_top icon2"></div>
          <div class="card_con">
            <span class="txt_en">FRONT ZONE</span> <strong>프런트 존</strong>
            <p class="txt_desc">
              다른 승객보다 먼저 내리기 유리한<br />
              이코노미 클래스의 전면 좌석
            </p>
          </div>
          <div class="card_foot">
            <button
              class="btn_XS gray"
              title="새 창 열림"
              type="button"
              @click.prevent="go('/C/KR/KO/contents/front-zone')"
            >
              상세보기
            </button>
          </div>
        </div>
        <div class="early_seat__item early_seat__space"><br /></div>
        <div class="early_seat__item">
          <div class="card_top icon3"></div>
          <div class="card_con">
            <span class="txt_en">DUO SEAT</span> <strong>듀오 좌석</strong>
            <p class="txt_desc">
              혼자 또는 단둘이 여행하기 편리한<br />
              A380 2층 창가쪽 2명 착석좌석
            </p>
          </div>
          <div class="card_foot">
            <button
              class="btn_XS gray"
              title="새 창 열림"
              type="button"
              @click.prevent="go('/C/KR/KO/contents/duo-seat')"
            >
              상세보기
            </button>
          </div>
        </div>
      </div>
      <div class="early_seat__list">
        <div class="early_seat__item newflex">
          <div class="card_top icon4"></div>
          <div style="position: relative">
            <div class="card_con">
              <span class="txt_en">EXTRA LEGROOM SEAT</span> <strong>엑스트라 레그룸 좌석</strong>
              <p class="txt_desc">
                다리 공간이 일반석보다 더 넓어<br />
                더 여유로운 좌석
              </p>
            </div>
            <div class="card_foot">
              <button
                class="btn_XS gray"
                title="새 창 열림"
                type="button"
                @click.prevent="go('/C/KR/KO/contents/advanced-reservation-for-preferred-seating')"
              >
                상세보기
              </button>
            </div>
          </div>
        </div>
      </div>
      <div class="btn_wrap_ceType1">
        <button
          class="btn_L red _print"
          title="새 창 열림"
          type="button"
          @click.prevent="go('/I/KR/KO/RetrieveReservationList.do')"
        >
          서비스 신청/구매내역 확인 페이지 이동
        </button>
      </div>
    </div>
  </AppOriginalGuide>
</template>
