export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',
  builder: 'vite',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],
  css: ['~/assets/styles/main.scss'],
  components: [{ path: '~/components', pathPrefix: false }],
  typescript: { strict: true },
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      meta: [
        { name: 'robots', content: 'noindex,nofollow' },
        {
          name: 'description',
          content:
            '아시아나항공 홈페이지의 비공식 퍼블리싱 데모입니다. 실제 예약과 결제는 제공하지 않습니다.',
        },
      ],
    },
  },
})
