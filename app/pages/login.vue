<script setup lang="ts">
import { image } from '~/constants/assets'

const tab = ref('login')
const method = ref('id')
const identifier = ref('')
const password = ref('')
const remember = ref(false)
const reservationNumber = ref('')
const departure = ref('')
const lastName = ref('')
const firstName = ref('')
const dialog = useState<string>('archive-dialog', () => '')
useSeoMeta({ title: '로그인 | 아시아나항공' })
function submitLogin() {
  if (!identifier.value.trim())
    return window.alert(
      method.value === 'id' ? '아이디를 입력해 주세요.' : '회원번호를 입력해 주세요.',
    )
  if (!password.value) return window.alert('비밀번호를 입력해 주세요.')
  password.value = ''
  window.alert(
    '현재 시스템 점검으로 항공권 예매 서비스가 중단되었습니다. 잠시 후 이용해 주시기 바랍니다.',
  )
}
function submitGuest() {
  if (!reservationNumber.value.trim()) return window.alert('예약번호를 입력해 주세요.')
  if (!departure.value) return window.alert('탑승일을 선택해 주세요.')
  if (!lastName.value.trim() || !firstName.value.trim())
    return window.alert('탑승객 영문 성명을 입력해 주세요.')
  window.alert('입력하신 예약 정보를 확인해 주세요.')
}
</script>

<template>
  <main
    id="main-content"
    class="login-page"
    :style="{ '--login-tab-icon': `url(${image('ico_tab_on.png')})` }"
  >
    <AppBreadcrumbs
      section="로그인"
      current="로그인"
    />
    <div class="page-width">
      <h1>로그인</h1>
      <section
        class="login-page__form"
        aria-label="로그인 및 비로그인 예약조회 폼"
      >
        <div
          class="login-page__tabs"
          role="tablist"
          aria-label="로그인 방식"
        >
          <button
            id="login-member-tab"
            role="tab"
            :aria-selected="tab === 'login'"
            :class="{ 'is-active': tab === 'login' }"
            @click="tab = 'login'"
          >
            로그인</button
          ><button
            id="login-guest-tab"
            role="tab"
            :aria-selected="tab === 'guest'"
            :class="{ 'is-active': tab === 'guest' }"
            @click="tab = 'guest'"
          >
            비로그인 예약조회
          </button>
        </div>
        <form
          v-if="tab === 'login'"
          role="tabpanel"
          aria-labelledby="login-member-tab"
          @submit.prevent="submitLogin"
        >
          <div class="login-page__methods">
            <label
              ><input
                v-model="method"
                type="radio"
                value="id"
                name="login-method"
                @change="identifier = ''"
              />아이디 로그인</label
            ><label
              ><input
                v-model="method"
                type="radio"
                value="member"
                name="login-method"
                @change="identifier = ''"
              />회원번호 로그인</label
            >
          </div>
          <div class="login-page__inputs">
            <input
              v-model="identifier"
              :placeholder="method === 'id' ? '아이디' : '회원번호'"
              :aria-label="method === 'id' ? '아이디 입력' : '회원번호 입력'"
              autocomplete="username"
            /><input
              v-model="password"
              type="password"
              placeholder="비밀번호"
              aria-label="비밀번호 입력"
              autocomplete="current-password"
            />
          </div>
          <label class="login-page__remember"
            ><input
              v-model="remember"
              type="checkbox"
            />{{ method === 'id' ? '아이디 저장' : '회원번호 저장' }}</label
          >
          <button class="login-page__submit">로그인</button>
          <div class="login-page__account">
            <div>
              <button
                v-for="item in ['아이디 찾기', '회원번호 찾기', '비밀번호 찾기']"
                :key="item"
                type="button"
                @click="dialog = item"
              >
                {{ item }}
              </button>
            </div>
            <button
              type="button"
              class="login-page__join"
              @click="dialog = '회원가입'"
            >
              회원가입
            </button>
          </div>
          <div class="login-page__social">
            <button
              v-for="[name, icon] in [
                ['네이버', 'naver'],
                ['카카오톡', 'kakao'],
                ['라인', 'line'],
                ['위챗', 'wechat'],
                ['페이스북', 'facebook'],
              ]"
              :key="name"
              type="button"
              :aria-label="`${name} 간편로그인`"
              @click="dialog = `${name} 간편로그인`"
            >
              <img
                :src="image(`btn_sns_${icon}.png`)"
                alt=""
              />
              <span
                ><strong>{{ name }}</strong
                ><br />간편로그인</span
              >
            </button>
          </div>
        </form>
        <form
          v-else
          role="tabpanel"
          aria-labelledby="login-guest-tab"
          class="login-page__guest"
          @submit.prevent="submitGuest"
        >
          <p>예약 시 입력하신 정보로 예약을 조회하실 수 있습니다.</p>
          <label
            >예약번호<input
              v-model="reservationNumber"
              aria-label="예약번호"
              placeholder="예약번호" /></label
          ><label
            >탑승일<input
              v-model="departure"
              type="date"
              aria-label="탑승일" /></label
          ><label
            >탑승객 영문 성<input
              v-model="lastName"
              aria-label="탑승객 영문 성"
              placeholder="성 (Last Name)" /></label
          ><label
            >탑승객 영문 이름<input
              v-model="firstName"
              aria-label="탑승객 영문 이름"
              placeholder="이름 (First Name)" /></label
          ><button class="login-page__submit">예약조회</button>
        </form>
      </section>
    </div>
  </main>
</template>
