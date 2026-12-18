<script setup lang="ts">
import { image } from '~/constants/assets'
import navigation from '~/data/navigation.json'

const menus = [...new Set(navigation.map((item) => item.section))]
const groups = computed(() => [
  ...new Set(navigation.filter((item) => item.section === menu.value).map((item) => item.group)),
])
const menu = ref('')
const dialog = useState<string>('archive-dialog', () => '')
const archive = (title: string) => {
  dialog.value = title
}

function openMenu(title: string) {
  menu.value = ''
  if (['로그인', '마이 아시아나', '예약 조회', '예약 내역', '항공권 구매 내역'].includes(title)) {
    return navigateTo('/login')
  }
  if (title === '항공권 예약') return navigateTo('/booking')
  archive(title)
}
</script>

<template>
  <header class="site-header">
    <div class="site-header__utility page-width">
      <div>
        <button @click="navigateTo('/guide/duty-free')">기내 면세점</button><span>|</span
        ><button
          class="site-header__corporate"
          @click="archive('기업우대')"
        >
          기업우대
        </button>
      </div>
      <div>
        <button
          v-for="item in ['로그인', '이벤트', '고객서비스', '대한민국 | 한국어']"
          :key="item"
          @click="openMenu(item)"
        >
          <img
            v-if="item === '대한민국 | 한국어'"
            class="site-header__locale-icon"
            :src="image('ico_earth.png')"
            alt=""
          />
          {{ item }}
        </button>
      </div>
    </div>
    <div
      class="site-header__main page-width"
      @mouseleave="menu = ''"
      @keydown.esc="menu = ''"
    >
      <NuxtLink
        to="/"
        aria-label="아시아나항공 홈"
        ><img
          class="site-header__logo"
          :src="image('logo_header.svg')"
          alt="ASIANA AIRLINES"
      /></NuxtLink>
      <nav aria-label="주요 메뉴">
        <button
          v-for="name in menus"
          :key="name"
          :aria-expanded="menu === name"
          aria-controls="site-menu"
          @mouseenter="menu = name"
          @click="menu = name"
        >
          {{ name }}
        </button>
      </nav>
      <div class="site-header__icons">
        <button
          v-for="[icon, label] in [
            ['gnb_ico_chatbot.svg', '챗봇'],
            ['gnb_ico_myasiana_off.svg', '마이 아시아나'],
            ['gnb_ico_search_off.svg', '검색'],
          ]"
          :key="label"
          @click="label === '마이 아시아나' ? navigateTo('/login') : archive(label)"
        >
          <img
            :src="image(icon)"
            :alt="label"
          />
        </button>
      </div>
      <div
        v-if="menu"
        id="site-menu"
        class="site-header__dropdown"
      >
        <button
          class="site-header__menu-close"
          aria-label="주요 메뉴 닫기"
          @click="menu = ''"
        >
          닫기 ×
        </button>
        <div class="site-header__mega page-width">
          <section
            v-for="group in groups"
            :key="group"
            class="site-header__menu-group"
          >
            <h2>{{ group }}</h2>
            <NuxtLink
              v-for="item in navigation.filter(
                (item) => item.section === menu && item.group === group,
              )"
              :key="item.slug"
              :to="['reservations', 'purchases'].includes(item.slug) ? '/login' : item.path"
              @click="menu = ''"
              >{{ item.title }}</NuxtLink
            >
          </section>
        </div>
      </div>
    </div>
  </header>
</template>
