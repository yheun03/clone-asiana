<script setup lang="ts">
import assets from '~/data/guide-assets.json'
import type { GuidePage, NavigationItem } from '~/types/guide'

const props = defineProps<{ page: GuidePage; navigation: NavigationItem[] }>()
const activeTab = ref(0)
const zoom = ref(false)
const sectionFilter = ref('전체')
const base = useRuntimeConfig().app.baseURL
const assetMap: Record<string, { path: string; source: string }> = assets
const asset = (file: string) => (assetMap[file] ? `${base}${assetMap[file].path}` : undefined)
const panel = computed(() => props.page.tabs[activeTab.value])
const sections = computed(
  () =>
    panel.value?.sections.filter(
      (section) => sectionFilter.value === '전체' || section.title === sectionFilter.value,
    ) ?? [],
)
</script>

<template>
  <main
    id="main-content"
    class="guide-page"
    :style="{ '--guide-tab-icon': `url(${asset('ico_tab_on.png')})` }"
  >
    <AppBreadcrumbs
      :section="page.section"
      :group="page.group"
      :slug="page.slug"
      :current="page.title"
    />
    <div class="guide-page__content page-width">
      <h1>{{ page.title }}</h1>
      <div
        v-if="page.tabs.length > 1"
        class="guide-page__tabs"
        role="tablist"
        :aria-label="`${page.title} 상세 안내`"
      >
        <button
          v-for="(tab, index) in page.tabs"
          :id="`tab-${index}`"
          :key="tab.label"
          role="tab"
          :aria-selected="activeTab === index"
          aria-controls="guide-panel"
          :class="{ 'is-active': activeTab === index }"
          @click="activeTab = index"
          @keydown.right.prevent="activeTab = (activeTab + 1) % page.tabs.length"
          @keydown.left.prevent="activeTab = (activeTab + page.tabs.length - 1) % page.tabs.length"
        >
          {{ tab.label }}
        </button>
      </div>
      <AppCheckInGuide
        v-if="page.slug === 'online-check-in'"
        :key="activeTab"
        :automatic="activeTab === 1"
      />
      <template v-else>
        <div
          v-if="page.hero"
          class="guide-page__hero"
          :class="{ 'guide-page__hero--image': page.hero && asset(page.hero) }"
          :style="
            page.hero && asset(page.hero)
              ? { backgroundImage: `url(${asset(page.hero)})` }
              : undefined
          "
        >
          <h2>{{ page.title }}</h2>
          <p>{{ page.intro }}</p>
        </div>
        <AppGuideTools
          v-if="page.widget"
          :key="`${page.slug}-${activeTab}`"
          :mode="page.widget"
          :slug="page.slug"
          @filter="sectionFilter = $event"
        />
        <div
          v-if="panel"
          id="guide-panel"
          :role="page.tabs.length > 1 ? 'tabpanel' : undefined"
          :aria-labelledby="page.tabs.length > 1 ? `tab-${activeTab}` : undefined"
        >
          <section
            v-for="(section, index) in sections"
            :key="`${activeTab}-${index}`"
            class="guide-page__section"
          >
            <h2>{{ section.title }}</h2>
            <p v-if="section.text">{{ section.text }}</p>
            <ul
              v-if="section.items"
              class="guide-page__list"
            >
              <li
                v-for="item in section.items"
                :key="item"
              >
                {{ item }}
              </li>
            </ul>
            <ol
              v-if="section.steps"
              class="guide-page__steps"
            >
              <li
                v-for="(step, stepIndex) in section.steps"
                :key="step"
              >
                <b>{{ String(stepIndex + 1).padStart(2, '0') }}</b><span>{{ step }}</span>
              </li>
            </ol>
            <div
              v-if="section.table"
              class="guide-page__table-scroll"
            >
              <table>
                <caption class="sr-only">
                  {{
                    section.title
                  }}
                </caption>
                <thead>
                  <tr>
                    <th
                      v-for="header in section.table.headers"
                      :key="header"
                      scope="col"
                    >
                      {{ header }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, rowIndex) in section.table.rows"
                    :key="rowIndex"
                  >
                    <th scope="row">{{ row[0] }}</th>
                    <td
                      v-for="(cell, cellIndex) in row.slice(1)"
                      :key="cellIndex"
                    >
                      {{ cell }}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div
              v-if="section.images"
              class="guide-page__gallery"
              :class="{ 'guide-page__gallery--map': page.group === '항공기 정보' }"
            >
              <figure
                v-for="picture in section.images.filter((item) => asset(item.file))"
                :key="picture.file"
              >
                <button
                  v-if="page.group === '항공기 정보' && picture === section.images[0]"
                  class="guide-page__button"
                  @click="zoom = !zoom"
                >
                  {{ zoom ? '축소하기' : '좌석 배치도 확대' }}
                </button>
                <div :class="{ 'is-zoomed': zoom && page.group === '항공기 정보' }">
                  <img
                    :src="asset(picture.file)"
                    :alt="picture.alt"
                    loading="lazy"
                  />
                </div>
                <figcaption>{{ picture.alt }}</figcaption>
              </figure>
            </div>
            <details
              v-for="faq in section.faq"
              :key="faq.question"
              class="guide-page__faq"
            >
              <summary><b>Q</b>{{ faq.question }}</summary>
              <p>{{ faq.answer }}</p>
            </details>
            <div
              v-if="section.links"
              class="guide-page__actions"
            >
              <NuxtLink
                v-for="link in section.links"
                :key="link.to"
                :to="link.to"
                class="guide-page__button"
                >{{ link.label }} <span aria-hidden="true">›</span></NuxtLink
              >
            </div>
          </section>
        </div>
      </template>
    </div>
  </main>
</template>
