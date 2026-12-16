<script setup lang="ts">
import { image } from '~/constants/assets'
import home from '~/data/temp/home.json'

const { banners, bannerLabels, notices } = home
const destinations = home.destinations as [string, string, string][]
const banner = ref(0)
const integration = ref(0)
const paused = ref(false)
const dialog = useState<string>('archive-dialog', () => '')
const archive = (title: string | undefined) => {
  dialog.value = title ?? ''
}
let timer: ReturnType<typeof setInterval> | undefined

useSeoMeta({ title: '아시아나항공 | 홈페이지 아카이브' })
onMounted(() => {
  timer = setInterval(() => {
    if (paused.value) return
    banner.value = (banner.value + 1) % banners.length
    integration.value = 1 - integration.value
  }, 6000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <main id="main-content">
    <h1 class="sr-only">아시아나항공 홈페이지 아카이브</h1>
    <section
      class="booking-area"
      :style="{ backgroundImage: `url(${image('img_main_bg.jpg')})` }"
    >
      <div class="page-width">
        <AppBookingSearch />
        <div class="integration-banner">
          <button @click="archive('통합 안내')">
            <img
              :src="
                image(
                  integration === 0
                    ? '59eebe5d-6384-4e56-af67-4f832b4eb5db.png'
                    : '7006821d-70ba-45f3-81a1-7b7c4cc0419b.png',
                )
              "
              alt="통합 후 마일리지 제도 확인부터 회원 계정 사전 연결까지, 미리 준비하세요."
            />
          </button>
        </div>
      </div>
    </section>
    <div class="page-width">
      <div class="slider-controls">
        <b>0{{ integration + 1 }}</b> / 02
        <button
          aria-label="이전 통합 배너"
          @click="integration = 1 - integration"
        >
          <img
            :src="image('slide_prev.png')"
            alt=""
          /></button
        ><button
          aria-label="다음 통합 배너"
          @click="integration = 1 - integration"
        >
          <img
            :src="image('slide_next.png')"
            alt=""
          /></button
        ><button
          :aria-label="paused ? '재생' : '일시정지'"
          @click="paused = !paused"
        >
          <img
            :src="image(paused ? 'slide_play.png' : 'slide_pause.png')"
            alt=""
          />
        </button>
      </div>
      <section
        class="promotion"
        aria-label="이벤트 배너"
      >
        <button
          class="promotion__image"
          @click="archive(bannerLabels[banner])"
        >
          <img
            :src="image(banners[banner] ?? '')"
            :alt="bannerLabels[banner]"
          />
        </button>
        <div class="promotion__bottom">
          <div class="promotion__progress">
            <button
              v-for="(_, index) in banners"
              :key="index"
              :class="{ 'is-active': banner === index }"
              :aria-label="`${index + 1}번째 배너`"
              :aria-current="banner === index"
              @click="banner = index"
            ></button>
          </div>
          <div class="slider-controls">
            <b>0{{ banner + 1 }}</b> / 06
            <button
              aria-label="이전 배너"
              @click="banner = (banner + 5) % 6"
            >
              <img
                :src="image('slide_prev.png')"
                alt=""
              /></button
            ><button
              aria-label="다음 배너"
              @click="banner = (banner + 1) % 6"
            >
              <img
                :src="image('slide_next.png')"
                alt=""
              /></button
            ><button
              :aria-label="paused ? '재생' : '일시정지'"
              @click="paused = !paused"
            >
              <img
                :src="image(paused ? 'slide_play.png' : 'slide_pause.png')"
                alt=""
              />
            </button>
          </div>
        </div>
      </section>
      <section class="fares">
        <div class="section-heading">
          <h2>최저가 항공권</h2>
          <button @click="archive('최저가 항공권 전체보기')">전체보기 ›</button>
        </div>
        <div class="fares__grid">
          <button
            v-for="[photo, city, price] in destinations"
            :key="city"
            class="fare-card"
            @click="navigateTo({ path: '/booking', query: { destination: photo.split('_')[0] } })"
          >
            <img
              :src="image(`des_M_${photo}.jpg`)"
              :alt="city"
            />
            <div class="fare-card__body">
              <span class="fare-card__badge">이코노미</span>
              <p>서울 / 인천 / SEL <span>에서</span></p>
              <h3>{{ city }}</h3>
              <p>왕복</p>
              <div class="fare-card__price">
                KRW <strong>{{ price }}</strong> ~ <small>부터</small>
              </div>
            </div>
          </button>
        </div>
      </section>
      <section class="notices">
        <div class="section-heading">
          <h2>공지사항</h2>
          <button @click="archive('공지사항 전체보기')">전체보기 ›</button>
        </div>
        <ul>
          <li
            v-for="(notice, index) in notices"
            :key="notice"
          >
            <button @click="archive(notice)">
              <span
                v-if="index < 2"
                class="notices__badge"
                >공지</span
              >{{ notice }}</button
            ><time>{{
              ['2026.12.10', '2026.12.09', '2026.12.10', '2026.12.10', '2026.12.08'][index]
            }}</time>
          </li>
        </ul>
      </section>
      <section
        class="partners"
        aria-label="제휴 서비스"
      >
        <button
          class="partners__card"
          :style="{ backgroundImage: `url(${image('ext_bg_insurance.png')})` }"
          @click="archive('해외여행보험 알아보기')"
        >
          <img
            :src="image('img_kakaopay_logo.png')"
            alt="카카오페이손해보험"
          />
          <h2>해외여행보험 알아보기</h2>
          <p>
            QR 코드를 인식하면,<br />카카오페이손해보험 ‘해외여행보험<br />알아보기’ 화면으로
            연결됩니다.
          </p></button
        ><button
          class="partners__card"
          :style="{ backgroundImage: `url(${image('ext_bg_class.png')})` }"
          @click="archive('비즈니스 항공권 안내')"
        >
          <img
            :src="image('img_class_logo.png')"
            alt="비즈니스 클래스"
          />
          <h2>비즈니스 항공권 안내</h2>
          <p>가장 편안한 여행을 위한<br />특별한 가격을 만나보세요.</p>
          <span>자세히 보기 ›</span>
        </button>
      </section>
    </div>
  </main>
</template>
