import navigation from './app/data/navigation.json'
import { siteUrl, getSitemapPages } from './shared/seo'

const isGithubPages = process.env.NITRO_PRESET === 'github_pages'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',
  builder: 'vite',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt', '@nuxt/eslint'],
  css: ['~/assets/styles/main.scss'],
  components: [{ path: '~/components', pathPrefix: false }],
  runtimeConfig: {
    public: {
      siteUrl,
      googleSiteVerification: '',
      bingSiteVerification: '',
      naverSiteVerification: '',
    },
  },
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
            ...getSitemapPages().map((page) => page.path),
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
    },
  },
})
