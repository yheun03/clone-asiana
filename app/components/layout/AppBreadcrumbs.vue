<script setup lang="ts">
import navigation from '~/data/navigation.json'
import { image } from '~/constants/assets'
const props = defineProps<{ section: string; group?: string; slug?: string; current: string }>()
const open = ref('')
const sections = [...new Set(navigation.map((item) => item.section))]
const groups = computed(() => [
  ...new Set(navigation.filter((item) => item.section === props.section).map((item) => item.group)),
])
const pages = computed(() =>
  navigation.filter((item) => item.section === props.section && item.group === props.group),
)
const copied = ref(false)
async function copyLink() {
  await navigator.clipboard.writeText(location.href)
  copied.value = true
}
</script>
<template>
  <nav
    class="breadcrumbs-bar"
    aria-label="현재 위치"
    @keydown.esc="open = ''"
  >
    <div class="breadcrumbs-bar__inner">
      <NuxtLink
        to="/"
        class="breadcrumbs-bar__home"
        aria-label="메인으로 이동"
        ><img
          :src="image('ico_loca_home.png')"
          alt=""
      /></NuxtLink>
      <div class="breadcrumbs-bar__level">
        <button
          :aria-expanded="open === 'section'"
          @click="open = open === 'section' ? '' : 'section'"
        >
          {{ section
          }}<img
            :src="image('ico_loca_arrow.png')"
            alt=""
          />
        </button>
        <ul v-if="open === 'section'">
          <li
            v-for="name in sections"
            :key="name"
          >
            <NuxtLink
              :to="navigation.find((item) => item.section === name)?.path"
              @click="open = ''"
              >{{ name }}</NuxtLink
            >
          </li>
        </ul>
      </div>
      <div
        v-if="group"
        class="breadcrumbs-bar__level"
      >
        <button
          :aria-expanded="open === 'group'"
          @click="open = open === 'group' ? '' : 'group'"
        >
          {{ group
          }}<img
            :src="image('ico_loca_arrow.png')"
            alt=""
          />
        </button>
        <ul v-if="open === 'group'">
          <li
            v-for="name in groups"
            :key="name"
          >
            <NuxtLink
              :to="navigation.find((item) => item.section === section && item.group === name)?.path"
              @click="open = ''"
              >{{ name }}</NuxtLink
            >
          </li>
        </ul>
      </div>
      <div
        v-if="slug"
        class="breadcrumbs-bar__level"
      >
        <button
          :aria-expanded="open === 'page'"
          @click="open = open === 'page' ? '' : 'page'"
        >
          {{ current
          }}<img
            :src="image('ico_loca_arrow.png')"
            alt=""
          />
        </button>
        <ul v-if="open === 'page'">
          <li
            v-for="item in pages"
            :key="item.slug"
          >
            <NuxtLink
              :to="item.path"
              :aria-current="item.slug === slug ? 'page' : undefined"
              @click="open = ''"
              >{{ item.title }}</NuxtLink
            >
          </li>
        </ul>
      </div>
      <div
        v-if="group"
        class="breadcrumbs-bar__share"
      >
        <button
          aria-label="공유하기"
          :aria-expanded="open === 'share'"
          @click="open = open === 'share' ? '' : 'share'"
        >
          <img
            :src="image('btn_share_42x42_white.png')"
            alt=""
          />
        </button>
        <div v-if="open === 'share'">
          <button @click="copyLink">{{ copied ? '복사되었습니다.' : 'URL 복사' }}</button>
        </div>
      </div>
    </div>
  </nav>
</template>
