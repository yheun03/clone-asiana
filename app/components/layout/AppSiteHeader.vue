<script setup lang="ts">
import { image } from '~/constants/assets'
import home from '~/data/temp/home.json'

const menus: Record<string, string[]> = home.menus
const menu = ref('')
const dialog = useState<string>('archive-dialog', () => '')
const archive = (title: string) => {
  dialog.value = title
}

function openMenu(title: string) {
  menu.value = ''
  if (['로그인', '마이 아시아나', '예약 조회', '예약 내역', '항공권 구매 내역'].includes(title)) {
    return navigateTo('/my-asiana')
  }
  if (title === '항공권 예약') return navigateTo('/booking')
  archive(title)
}
</script>

<template>
  <header class="site-header">
    <div class="site-header__utility page-width">
      <div>
        <button @click="archive('기내 면세점')">기내 면세점</button><span>|</span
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
          v-for="(_, name) in menus"
          :key="name"
          :aria-expanded="menu === name"
          @mouseenter="menu = name"
          @click="menu = menu === name ? '' : name"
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
          @click="label === '마이 아시아나' ? navigateTo('/my-asiana') : archive(label)"
        >
          <img
            :src="image(icon)"
            :alt="label"
          />
        </button>
      </div>
      <div
        v-if="menu"
        class="site-header__dropdown"
      >
        <strong>{{ menu }}</strong><button
          v-for="item in menus[menu]"
          :key="item"
          @click="openMenu(item)"
        >
          {{ item }} <span>›</span>
        </button>
      </div>
    </div>
  </header>
</template>
