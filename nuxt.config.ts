import navigation from './app/data/navigation.json'

const isGithubPages = process.env.NITRO_PRESET === 'github_pages'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',
  builder: 'vite',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],
  css: ['~/assets/styles/main.scss'],
  components: [{ path: '~/components', pathPrefix: false }],
  runtimeConfig: { public: { siteUrl: 'https://yheun03.github.io/cloneAsiana/' } },
  typescript: {
    strict: true,
    nodeTsConfig: { include: ['../scripts/**/*.ts'], compilerOptions: { types: ['node'] } },
  },
  nitro: {
    prerender: {
      crawlLinks: !isGithubPages,
      routes: isGithubPages
        ? [
            '/',
            '/booking',
            '/booking/passengers',
            '/booking/payment',
            '/booking/complete',
            '/my-asiana',
            '/login',
            ...navigation
              .filter((item) => item.path.startsWith('/guide/'))
              .map((item) => item.path),
          ]
        : [],
    },
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ko' },
      meta: [{ name: 'robots', content: 'noindex,nofollow' }],
    },
  },
})
