<script setup lang="ts">
import { getSeoPage, siteName, siteDescription } from '../shared/seo'
const route = useRoute()
const config = useRuntimeConfig()
const siteURL = config.public.siteUrl.replace(/\/?$/, '/')
const shareImage = `${siteURL}social/shareimage.jpg`
const seo = computed(() => getSeoPage(route.path, route.query, siteURL))
const canonicalURL = computed(() => seo.value.canonical)
const iconPath = (size: number) =>
  `${config.app.baseURL}icons/asiana_apple_icon-${size}X${size}.png`

useHead(() => ({
  meta: [
    { name: 'twitter:url', content: canonicalURL.value },
    ...[
      ['google-site-verification', config.public.googleSiteVerification],
      ['msvalidate.01', config.public.bingSiteVerification],
      ['naver-site-verification', config.public.naverSiteVerification],
    ]
      .filter(([, value]) => Boolean(value))
      .map(([name, content]) => ({ name: name!, content: content! })),
  ],
  link: [
    { rel: 'canonical', href: canonicalURL.value },
    { rel: 'sitemap', type: 'application/xml', href: `${siteURL}sitemap.xml` },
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
  title: () => seo.value.title,
  description: () => seo.value.description,
  robots: () =>
    seo.value.indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow',
  ogType: 'website',
  ogLocale: 'ko_KR',
  ogSiteName: 'ASIANA AIRLINES | 비공식 아카이브',
  ogTitle: () => seo.value.title,
  ogDescription: () => seo.value.description,
  ogUrl: () => canonicalURL.value,
  ogImage: shareImage,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 1200,
  ogImageAlt: '아시아나항공 공유 이미지',
  twitterCard: 'summary',
  twitterTitle: () => seo.value.title,
  twitterDescription: () => seo.value.description,
  twitterImage: shareImage,
  twitterImageAlt: '아시아나항공 공유 이미지',
})
useHead(() => {
  const websiteId = `${siteURL}#website`
  const pageId = `${canonicalURL.value}#webpage`
  const breadcrumbs = [
    { '@type': 'ListItem', position: 1, name: siteName, item: siteURL },
    ...(seo.value.path !== '/'
      ? [{ '@type': 'ListItem', position: 2, name: seo.value.label, item: canonicalURL.value }]
      : []),
  ]
  const graph = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: siteURL,
      name: `${siteName} (비공식)`,
      alternateName: ['cloneAsiana', 'ASIANA AIRLINES Archive'],
      description: siteDescription,
      inLanguage: 'ko-KR',
    },
    {
      '@type': seo.value.path === '/sitemap' ? 'CollectionPage' : 'WebPage',
      '@id': pageId,
      url: canonicalURL.value,
      name: seo.value.title,
      description: seo.value.description,
      inLanguage: 'ko-KR',
      isPartOf: { '@id': websiteId },
      isBasedOn: seo.value.original?.source ?? 'https://flyasiana.com/C/KR/KO/index',
      breadcrumb: { '@id': `${canonicalURL.value}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalURL.value}#breadcrumb`,
      itemListElement: breadcrumbs,
    },
  ]
  return {
    script: [
      {
        key: 'archive-structured-data',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
          '<',
          '\\u003c',
        ),
      },
    ],
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
