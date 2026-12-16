<script setup lang="ts">
import { image } from '~/constants/assets'

const cookie = ref(true)
const route = useRoute()
const dialog = useState<string>('archive-dialog', () => '')
</script>

<template>
  <div>
    <a
      class="skip-link"
      href="#main-content"
      >본문 바로가기</a
    >
    <AppSiteHeader />
    <slot />
    <AppSiteFooter />
    <button
      class="chatbot"
      aria-label="챗봇"
      @click="dialog = '챗봇'"
    >
      <img
        :src="image('ico_chatbot.svg')"
        alt=""
      />
    </button>
    <aside
      v-if="cookie && route.path === '/'"
      class="cookie-banner"
      aria-label="쿠키 안내"
    >
      <div class="page-width">
        <p>이 사이트는 비공식 퍼블리싱 데모입니다. 실제 예약과 결제는 진행되지 않습니다.</p>
        <button
          class="cookie-banner__close"
          @click="cookie = false"
        >
          확인
        </button>
      </div>
    </aside>
    <AppArchiveDialog />
  </div>
</template>
