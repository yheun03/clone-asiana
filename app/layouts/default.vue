<script setup lang="ts">
import { image } from '~/constants/assets'

const dialog = useState<string>('archive-dialog', () => '')
const route = useRoute()
</script>

<template>
  <div>
    <a
      class="skip-link"
      href="#main-content"
      >본문 바로가기</a
    >
    <AppBookingHeader v-if="route.path.startsWith('/booking')" />
    <AppSiteHeader v-else />
    <slot />
    <AppSiteFooter />
    <button
      class="chatbot"
      :class="{ 'chatbot--home': route.path === '/' }"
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
