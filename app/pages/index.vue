<script setup lang="ts">
import { image } from '~/constants/assets'
import home from '~/data/temp/home.json'

const { banners, bannerLabels, notices } = home
const destinations = home.destinations as [string, string, string][]
const banner = ref(5)
const integration = ref(0)
const promotionPaused = ref(false)
const integrationPaused = ref(false)
const noticeVisible = ref(true)
const noticeExpanded = ref(false)
const hideNoticeToday = ref(false)
const hiddenNoticeDay = useCookie<string>('asiana_demo_notice_hidden', {
  maxAge: 86400,
  sameSite: 'lax',
})
function closeNotice() {
  if (hideNoticeToday.value)
    hiddenNoticeDay.value = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })
  noticeVisible.value = false
}
const dialog = useState<string>('archive-dialog', () => '')
const archive = (title: string | undefined) => {
  dialog.value = title ?? ''
}
let timer: ReturnType<typeof setInterval> | undefined

useSeoMeta({ title: '아시아나항공 | 항공권 예약' })
onMounted(() => {
  noticeVisible.value =
    hiddenNoticeDay.value !== new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' })
  timer = setInterval(() => {
    if (!promotionPaused.value) banner.value = (banner.value + 1) % banners.length
    if (!integrationPaused.value) integration.value = 1 - integration.value
  }, 6000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <main
    id="main-content"
    class="home-page"
  >
    <h1 class="sr-only">아시아나항공 홈페이지 아카이브</h1>
    <aside
      class="home-rail"
      aria-label="이번 주 인기조회"
    >
      <h2>
        <img
          :src="image('https://flyasiana.com/C/pc/image/main/renew2025/ico_pin.svg')"
          alt=""
        />이번 주 인기조회
      </h2>
      <NuxtLink
        v-for="[code, city] in [
          ['LHR', '런던'],
          ['CTS', '삿포로'],
          ['SYD', '시드니'],
          ['SIN', '싱가포르'],
          ['SZX', '선전'],
        ]"
        :key="code"
        :to="{ path: '/booking', query: { destination: code } }"
        >{{ city }} <span aria-label="신규">N</span></NuxtLink
      >
      <button
        class="home-rail__coupon"
        aria-label="쿠폰 다운로드"
        @click="dialog = '쿠폰 로그인'"
      >
        <img
          :src="image('https://flyasiana.com/C/pc/image/main/renew2025/ico_gift.svg')"
          alt=""
        />
      </button>
    </aside>
    <section
      class="booking-area"
      :style="{ '--main-background': `url(${image('img_main_bg.jpg')})` }"
    >
      <div class="page-width">
        <div
          v-if="noticeVisible"
          class="main-notice"
        >
          <strong aria-hidden="true">!</strong><b>홈페이지 서비스 종료 안내</b>
          <button
            :aria-expanded="noticeExpanded"
            @click="noticeExpanded = !noticeExpanded"
          >
            자세히보기⌄
          </button>
          <label
            ><input
              v-model="hideNoticeToday"
              type="checkbox"
            />
            오늘 하루 이 창을 열지 않기</label
          ><span>1/1</span>
          <button
            aria-label="공지영역 닫기"
            @click="closeNotice"
          >
            ⊗
          </button>
        </div>
        <section
          v-if="noticeVisible && noticeExpanded"
          class="main-notice__detail"
        >
          <h2>홈페이지 서비스 종료 안내</h2>
          <p>
            아시아나항공과 대한항공의 통합에 따라 아시아나항공 홈페이지 예매서비스 및 예약센터
            서비스가 종료되었습니다.
          </p>
          <p>
            문의 및 상담이 필요하신 고객께서는 대한항공 서비스센터 1588-2001로 연락주시기 바랍니다.
          </p>
          <button @click="noticeExpanded = false">닫기</button>
        </section>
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
          :aria-label="integrationPaused ? '재생' : '일시정지'"
          @click="integrationPaused = !integrationPaused"
        >
          <img
            :src="image(integrationPaused ? 'slide_play.png' : 'slide_pause.png')"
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
              :aria-label="promotionPaused ? '재생' : '일시정지'"
              @click="promotionPaused = !promotionPaused"
            >
              <img
                :src="image(promotionPaused ? 'slide_play.png' : 'slide_pause.png')"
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
              <h3>
                <img
                  :src="image('ico_airplane_b_02.svg')"
                  alt=""
                />{{ city }}
              </h3>
              <div class="fare-card__bottom">
                <span>왕복</span
                ><span class="fare-card__price"
                  >KRW <strong>{{ price }}~</strong></span
                >
              </div>
            </div>
          </button>
        </div>
      </section>
    </div>
    <div class="home-bottom">
      <div class="page-width">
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
    </div>
  </main>
</template>
