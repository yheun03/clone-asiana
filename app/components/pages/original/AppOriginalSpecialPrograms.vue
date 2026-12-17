<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const route = useRoute()
const activeTab = computed(() => Math.max(0, Math.min(1, Number(route.query.tab) || 0)))
function selectTab(index: number) {
  navigateTo({ path: route.path, query: index ? { tab: index } : {} })
}
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>특별 프로그램</h3>

    <div class="tab_area pc_type01">
      <div class="tab_indicator cms_tab">
        <ul class="col02">
          <li
            data-tabid="tab_01"
            class="loaded tab-inner"
            :class="{ on: activeTab === 0 }"
          >
            <NuxtLink
              class="loading-open"
              title="선택됨"
              style="height: 63px"
              :aria-selected="activeTab === 0"
              to="/guide/special-programs"
              @click.prevent="selectTab(0)"
              ><span>뉴스레터</span></NuxtLink
            >
          </li>

          <li
            class="tab-inner"
            :class="{ on: activeTab === 1 }"
          >
            <NuxtLink
              class="loading-open"
              style="height: 63px"
              :aria-selected="activeTab === 1"
              to="/guide/special-programs?tab=1"
              @click.prevent="selectTab(1)"
              ><span>한사랑회원</span></NuxtLink
            >
          </li>
        </ul>
      </div>

      <div class="tab_container">
        <div
          v-if="activeTab === 0"
          class="tab_cate on"
        >
          <h4 class="hidden">뉴스레터</h4>
          <ul class="list_type2">
            <li>
              e-Newsletter란 아시아나클럽 회원님께 매 달 마일리지 현황 및 다양한 혜택을 전해드리는
              이메일 서비스입니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">혜택 안내</h4>
          </div>
          <div class="icon_wrap type02 col3">
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_noti_01"></span></div>
                <p class="tit">적립 마일리지 안내</p>
              </dt>
              <dd class="desc">
                회원님의 매 달 변동되는 마일리지 현황을<br />
                뉴스레터로 보내드립니다.
              </dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_noti_02"></span></div>
                <p class="tit">이벤트 및 특가안내</p>
              </dt>
              <dd class="desc">
                이메일 특가 및 온라인 이벤트 소식도<br />
                가장 빠르게 받아보실 수 있습니다.
              </dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_noti_03"></span></div>
                <p class="tit">제휴사 할인쿠폰 제공</p>
              </dt>
              <dd class="desc">
                아시아나클럽 제휴사에서 할인혜택을<br />
                받아보실 수 있는 할인쿠폰을 제공합니다.
              </dd>
            </dl>
          </div>
          <div class="icon_wrap type02 col3 mar_to50">
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_noti_05"></span></div>
                <p class="tit">아시아나 취항지 배경화면 제공</p>
              </dt>
              <dd class="desc">
                매 달 바뀌는 아시아나 취항지 배경화면을<br />
                원하는 기기에 다운로드 할 수 있습니다.
              </dd>
            </dl>
          </div>
          <div class="title_wrap_type3">
            <h4 class="fl">e-Newsletter 신청방법</h4>
          </div>
          <div class="icon_wrap type01 col4">
            <ol>
              <li>
                <span class="label">01</span> <span class="icoset_m asianaclub ico_noti_01"></span>
                <p class="txt">
                  아시아나항공 홈페이지<br />
                  로그인
                </p>
              </li>
              <li>
                <span class="label">02</span> <span class="icoset_m asianaclub ico_noti_02"></span>
                <p class="txt">
                  마이 아시아나 메뉴에서<br />
                  개인정보 변경
                </p>
                <button
                  class="btn_XS white mar_to15 common_hideen1623"
                  data-cms-url="CM201803210000730440"
                  data-cms-target="_blank"
                  rel="noopener noreferrer"
                  title="새 창 열림"
                  type="button"
                  @click.prevent="go('CM201803210000730440')"
                >
                  회원정보 수정하기
                </button>
              </li>
              <li>
                <span class="label">03</span> <span class="icoset_m asianaclub ico_noti_04"></span>
                <p class="txt">이메일수신'동의함'체크</p>
              </li>
              <li>
                <span class="label">04</span> <span class="icoset_m asianaclub ico_noti_05"></span>
                <p class="txt">뉴스레터 신청완료</p>
              </li>
            </ol>
          </div>
          <div class="gray_box5 mar_to30">
            <p class="txt_sub fl mar_to10">회원님께 발송될 뉴스레터를 미리 체험해볼 수 있습니다.</p>
            <button
              title="새 창 열림"
              class="btn_M white fr"
              rel="noopener noreferrer"
              type="button"
              @click.prevent="
                go(
                  'https://flyasiana.com/C/KR/KO/newsletter/detail-popup?key=CM201810150001071542&amp;site_preference=normal',
                )
              "
            >
              미리보기
            </button>
          </div>
        </div>
        <div
          v-if="activeTab === 1"
          class="tab_cate on"
        >
          <h4 class="hidden">한사랑회원</h4>
          <ul class="list_type3">
            <li>
              아시아나항공은 신체적, 건강상의 이유로 장애를 가진 회원님을 대상으로 한사랑회원 혜택을
              제공하고 있습니다.
            </li>
          </ul>
          <div class="title_wrap_type3">
            <h4 class="fl">회원안내</h4>
          </div>
          <p class="txt_sub">
            장애인등록증 또는 복지카드를 소지하신 아시아나클럽 회원께서는 한사랑회원으로 등록
            가능하며 등록 후 국내선 이용 시 아래와 같은 혜택을 받으실 수 있습니다.
          </p>
          <h4>혜택</h4>
          <div class="icon_wrap type02 col4">
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_info_01"></span></div>
                <p class="tit">국내선 운임 최대 50% 할인</p>
              </dt>
              <dd class="desc">(장애등급에 따른 할인율 상이)</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_info_02"></span></div>
                <p class="tit">
                  국내선 여행 시 10kg 까지<br />
                  추가수하물 무료
                </p>
              </dt>
              <dd class="hidden">-</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_info_03"></span></div>
                <p class="tit">비행기 앞좌석 우선 배정</p>
              </dt>
              <dd class="desc">(요청 시)</dd>
            </dl>
            <dl>
              <dt>
                <div class="circle"><span class="icoset_s asianaclub ico_info_04"></span></div>
                <p class="tit">수하물 우선 처리</p>
              </dt>
              <dd class="hidden">-</dd>
            </dl>
          </div>
          <div class="title_wrap_type3">
            <h4 class="fl">등록방법</h4>
          </div>
          <p class="txt_sub">
            아시아나클럽 가입 시 또는 추가로 개인정보 변경 시 장애인등록증 또는 복지카드를 제출해
            주시면 한사랑 회원으로 등록이 가능합니다. 유효기간이 명시된 장애인등록증 또는 복지카드의
            경우 한사랑회원 가입은 불가하나 카드를 제시하시면 유효기간 종료일까지 국내선 운임할인을
            받으실 수 있습니다.
          </p>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
