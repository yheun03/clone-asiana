<script setup lang="ts">
import { image } from '~/constants/assets'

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
    <AppArchiveDialog />
  </div>
</template>
