<script setup lang="ts">
import navigation from '~/data/navigation.json'
import type { GuidePage } from '~/types/guide'

const route = useRoute()
const pages = import.meta.glob<{ default: GuidePage }>('../../data/guide/*.json', { eager: true })
const page = computed(() => pages[`../../data/guide/${String(route.params.slug)}.json`]?.default)
if (!page.value) throw createError({ statusCode: 404, statusMessage: '페이지를 찾을 수 없습니다.' })
useSeoMeta({
  title: () => `${page.value?.title} | 아시아나항공 데모`,
  description: () => page.value?.intro,
})
</script>

<template>
  <AppGuidePage
    v-if="page"
    :key="page.slug"
    :page="page"
    :navigation="navigation"
  />
</template>
