<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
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
    <h3>내 마일리지 찾기</h3>
    <div class="visual_banner small_type findMileage">
      <div class="banner_cont">
        <p class="title">
          회원번호를 통합하고 연락처 정보를<br />
          관리할 수 있습니다.
        </p>
      </div>
    </div>
    <div class="mar_to50">
      <ul class="table_form">
        <li class="flex_area align_center justify_between border_bottom pad_top40 pad_bottom40">
          <div class="flex_area align_center">
            <div class="pad_right20 alC">
              <img
                alt=""
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20250915/5f64fccd-5ed2-4609-a843-71743652acb6.png',
                  )
                "
              />
            </div>
            <div>
              <p class="fsz_23 fo_bol">회원번호 통합 신청</p>
              <p class="mar_to10 mar_b15">
                여러 개의 회원번호를 통합하고 내 숨은 마일리지를 찾아 보세요.
              </p>
              <div>
                <a
                  class="link_popup"
                  href="#"
                  @click.prevent="popup = 'membershipNumber'"
                  >신청 절차 확인하기</a
                >
              </div>
            </div>
          </div>
          <div>
            <button
              class="btn_L red"
              type="button"
              @click.prevent="go('/I/KR/KO/AgreeMergeMember.do')"
            >
              신청하기
            </button>
          </div>
        </li>
        <li class="flex_area align_center justify_between border_bottom pad_top40 pad_bottom40">
          <div class="flex_area align_center">
            <div class="pad_right20 alC">
              <img
                alt=""
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20250915/1cc8ffab-bfe6-416a-b251-e630fc280af1.png',
                  )
                "
              />
            </div>
            <div>
              <p class="fsz_23 fo_bol">연락처 업데이트</p>
              <p class="mar_to10 mar_b15">
                홈페이지 회원이 아니어도 최신 연락처를 업데이트 할 수 있어요.
              </p>
              <div>
                <a
                  class="link_popup"
                  href="#"
                  @click.prevent="popup = 'contactLookup'"
                  >연락처 조회 및 변경절차 자세히 보기</a
                >
              </div>
            </div>
          </div>
          <div>
            <button
              class="btn_L red"
              type="button"
              @click.prevent="go('/I/KR/KO/CheckHomepageMember.do')"
            >
              업데이트 하기
            </button>
          </div>
        </li>
      </ul>
    </div>

    <div
      v-if="popup === 'membershipNumber'"
      id="membershipNumber"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="회원번호 통합 신청 절차"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 700px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>회원번호 통합 신청 절차</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p>
              본인인증을 통해 다수(2개 이상)의 회원번호 보유 여부 확인 후, 각 회원번호에 적립된
              마일리지를 하나의 회원번호로 통합할 수 있습니다.
            </p>
            <div class="mar_to20">
              <img
                alt=""
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20250924/597955d5-e424-4010-a54f-4d1a307a4c6a.jpeg',
                  )
                "
              />
            </div>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
    <div
      v-if="popup === 'contactLookup'"
      id="contactLookup"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="연락처 조회 및 변경절차"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 700px; top: 464.5px"
        tabindex="0"
      >
        <div class="pop_cont">
          <h4>연락처 조회 및 변경절차</h4>
          <div
            class="scroll_cont"
            tabindex="0"
          >
            <p>
              본인인증을 통해 회원 여부를 확인 후, 회원정보를 조회하고 연락처 정보를 변경할 수
              있습니다.
            </p>
            <div class="mar_to20">
              <img
                alt=""
                :src="
                  image(
                    'https://ozimg.flyasiana.com/editor/image/20250915/ef1c82de-c5d1-403b-9d88-e2b6ecc3110c.jpeg',
                  )
                "
              />
            </div>
          </div>
        </div>
        <a
          class="dim_close"
          href="#"
          aria-label="닫기"
          @click.prevent="popup = ''"
        >
          <span class="hidden">닫기</span>
        </a>
      </div>
    </div>
  </AppOriginalGuide>
</template>
