<script setup lang="ts">
import navigation from '~/data/navigation.json'
import type { GuidePage } from '~/types/guide'
import type { Component } from 'vue'

const route = useRoute()
const pages = import.meta.glob<{ default: GuidePage }>('../../data/guide/*.json', { eager: true })
const page = computed(() => pages[`../../data/guide/${String(route.params.slug)}.json`]?.default)
const originals = import.meta.glob<{ default: Component }>('../../components/pages/original/*.vue')
const original = computed(() => {
  const name = String(route.params.slug)
    .split('-')
    .map((part) => part[0]!.toUpperCase() + part.slice(1))
    .join('')
  const load = originals[`../../components/pages/original/AppOriginal${name}.vue`]
  return load ? defineAsyncComponent(load) : null
})
if (!page.value) throw createError({ statusCode: 404, statusMessage: '페이지를 찾을 수 없습니다.' })
useSeoMeta({
  title: () => `${page.value?.title}│아시아나항공`,
  description: () => page.value?.intro,
})
</script>

<template>
  <component
    :is="original"
    v-if="page && original"
    :key="page.slug"
    :page="page"
  />
  <AppGuidePage
    v-else-if="page"
    :key="page.slug"
    :page="page"
    :navigation="navigation"
  />
</template>
