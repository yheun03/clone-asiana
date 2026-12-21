<script setup lang="ts">
import navigation from '~/data/navigation.json'
import { getSitemapPages } from '../../shared/seo'

const config = useRuntimeConfig()
const pages = getSitemapPages()
const sections = [...new Set(navigation.map((item) => item.section))]
</script>

<template>
  <main
    id="main-content"
    class="guide-page sitemap-page"
  >
    <div class="guide-page__content page-width">
      <h1>아시아나항공 홈페이지 아카이브 사이트 맵</h1>
      <section
        aria-labelledby="archive-about"
        class="sitemap-page__about"
      >
        <h2 id="archive-about">어떤 사이트인가요?</h2>
        <p>
          아시아나항공 한국어 홈페이지의 디자인과 화면을 보존한 비공식 프로젝트입니다. 2026년 12월
          16일에 저장한 HTML, 이미지와 스타일을 바탕으로 Vue로 재현했습니다.
        </p>
        <p>
          공항, 수하물, 좌석과 기내 서비스의 보존된 안내를 살펴볼 수 있습니다. 예약과 마이페이지는
          화면 동작을 확인하는 데모이며 실제 로그인, 결제나 발권은 제공하지 않습니다. 보존 당시
          안내는 현재 서비스와 다를 수 있습니다.
        </p>
        <p>
          <a
            href="https://flyasiana.com/C/KR/KO/index"
            target="_blank"
            rel="noopener noreferrer"
            >원본 아시아나항공 웹사이트</a
          >와
          <a
            href="https://github.com/yheun03/clone-asiana"
            target="_blank"
            rel="noopener noreferrer"
            >프로젝트 저장소</a
          >를 참고해 주세요.
        </p>
        <p>
          <a :href="`${config.app.baseURL}sitemap.xml`">XML sitemap</a> /
          <a :href="`${config.app.baseURL}llms.txt`">텍스트 안내</a>
        </p>
      </section>
      <section
        v-for="section in sections"
        :key="section"
        class="sitemap-page__section"
      >
        <h2>{{ section }}</h2>
        <ul>
          <li
            v-for="page in pages.filter((item) => item.entry?.section === section)"
            :key="page.canonical"
          >
            <NuxtLink :to="page.path + (page.tab > 0 ? `?tab=${page.tab}` : '')">{{
              page.label
            }}</NuxtLink>
          </li>
        </ul>
      </section>
      <section class="sitemap-page__section">
        <h2>데모 화면</h2>
        <ul>
          <li><NuxtLink to="/booking">항공권 예약 화면 데모</NuxtLink></li>
          <li><NuxtLink to="/my-asiana">마이아시아나 화면 데모</NuxtLink></li>
        </ul>
      </section>
    </div>
  </main>
</template>
