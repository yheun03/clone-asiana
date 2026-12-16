<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()
const siteURL = config.public.siteUrl.replace(/\/?$/, '/')
const shareImage = `${siteURL}social/shareimage.jpg`
const description =
  '아시아나항공 한국어 홈페이지의 비공식 퍼블리싱 아카이브입니다. 실제 예약, 결제와 발권은 제공하지 않습니다.'
const canonicalURL = computed(() => `${siteURL}${route.path.replace(/^\/+/, '')}`)
const iconPath = (size: number) =>
  `${config.app.baseURL}icons/asiana_apple_icon-${size}X${size}.png`

useHead(() => ({
  meta: [{ name: 'twitter:url', content: canonicalURL.value }],
  link: [
    { rel: 'canonical', href: canonicalURL.value },
    ...[16, 32].map((size) => ({
      rel: 'icon' as const,
      type: 'image/png',
      sizes: `${size}x${size}`,
      href: iconPath(size),
    })),
    ...[57, 60, 72, 76, 114, 120, 144, 152, 180].map((size) => ({
      rel: 'apple-touch-icon' as const,
      sizes: `${size}x${size}`,
      href: iconPath(size),
    })),
  ],
}))
useSeoMeta({
  description,
  ogType: 'website',
  ogLocale: 'ko_KR',
  ogSiteName: 'ASIANA AIRLINES | 비공식 아카이브',
  ogTitle: 'ASIANA AIRLINES | 홈페이지 아카이브',
  ogDescription: description,
  ogUrl: () => canonicalURL.value,
  ogImage: shareImage,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  ogImageAlt: '아시아나항공 공유 이미지',
  twitterCard: 'summary',
  twitterTitle: 'ASIANA AIRLINES | 홈페이지 아카이브',
  twitterDescription: description,
  twitterImage: shareImage,
  twitterImageAlt: '아시아나항공 공유 이미지',
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
