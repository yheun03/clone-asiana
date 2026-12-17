<script setup lang="ts">
const title = useState<string>('archive-dialog', () => '')
const element = ref<HTMLDialogElement>()
let previousFocus: HTMLElement | null = null
const coupon = computed(() => title.value === '쿠폰 조회')
const couponLogin = computed(() => title.value === '쿠폰 로그인')
const heading = computed(() =>
  coupon.value
    ? '쿠폰 할인가를 조회하시려면\n여정을 선택해주세요.'
    : couponLogin.value
      ? '쿠폰을 다운로드 하시려면 로그인을\n하셔야 합니다. 로그인하시겠습니까?'
      : title.value,
)
watch(title, async (value) => {
  if (!import.meta.client) return
  await nextTick()
  if (value) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    if (!element.value?.open) element.value?.showModal()
  } else {
    element.value?.close()
    previousFocus?.focus()
  }
})
function login() {
  title.value = ''
  navigateTo({ path: '/login', query: { return: '/my-asiana' } })
}
</script>

<template>
  <dialog
    ref="element"
    class="archive-modal"
    :class="{ 'archive-modal--coupon-login': couponLogin }"
    aria-labelledby="archive-title"
    @close="title = ''"
    @click="(event) => event.target === element && (title = '')"
  >
    <div class="archive-modal__content">
      <h2 id="archive-title">{{ heading }}</h2>
      <p v-if="coupon">
        항공권 조회가 아닌 단순 할인쿠폰 코드 저장은
        <strong>“마이아시아나 &gt; 쿠폰함”</strong> 에서 가능합니다.
      </p>
      <p v-else-if="couponLogin">
        로그인을 하시면, 페이지 이동없이 바로 쿠폰이 다운로드 가능하며<br />바로 이용하실 수
        있습니다.
      </p>
    </div>
    <div class="archive-modal__actions">
      <button
        v-if="coupon"
        @click="login"
      >
        쿠폰함 가기
      </button>
      <button
        v-else-if="couponLogin"
        @click="title = ''"
      >
        취소
      </button>
      <button
        class="archive-modal__confirm"
        @click="couponLogin ? login() : (title = '')"
      >
        확인
      </button>
    </div>
    <button
      class="archive-modal__close"
      aria-label="닫기"
      @click="title = ''"
    >
      <span />
    </button>
  </dialog>
</template>
