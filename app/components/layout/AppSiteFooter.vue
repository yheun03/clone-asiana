<script setup lang="ts">
import { image } from '~/constants/assets'
import home from '~/data/temp/home.json'

const footer = home.footer
const dialog = useState<string>('archive-dialog', () => '')
const archive = (title: string) => {
  dialog.value = title
}
</script>

<template>
  <footer class="site-footer">
    <div class="page-width">
      <div class="site-footer__links">
        <section
          v-for="(links, title) in footer"
          :key="title"
        >
          <h2>{{ title }}</h2>
          <div>
            <button
              v-for="item in links"
              :key="item"
              @click="archive(item)"
            >
              {{ item }}
            </button>
          </div>
        </section>
      </div>
      <div class="site-footer__company">
        <p>
          <strong>아시아나항공㈜</strong> 대표이사 송보영 | 사업자등록번호 104-81-17480 | 통신판매업
          신고 제 16-2822
        </p>
        <p>
          서울특별시 강서구 오정로 443-83 예약 1588-8000 / 02-2669-8000 아시아나클럽 1588-8180 /
          02-2669-8180
        </p>
        <p>서버 위치 : 아시아나IDT㈜ 전산센터</p>
        <p>© ASIANA AIRLINES. All rights reserved.</p>
      </div>
      <div class="site-footer__awards">
        <img
          :src="image('footer_star_logo.svg')"
          alt="A STAR ALLIANCE MEMBER"
        /><img
          :src="image('new_logo_skytrax_ko.png')"
          alt="스카이트랙스 선정 16년 연속 5스타 항공사"
        /><img
          :src="image('footer_saekdong_logo.png')"
          alt="saek dong crew"
        />
      </div>
      <p class="site-footer__archive">
        2026.12.16 한국어 메인 페이지 보존본 | 비공식 정적 아카이브
      </p>
    </div>
  </footer>
</template>
