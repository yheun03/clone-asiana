<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
function showNotice() {
  archiveDialog.value = '조회 안내'
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <div class="box_travel_info pad_bo0">
      <div class="wrap_cabin_title">
        <div class="cabin_title">
          <h4>취항지 정보</h4>
          <div class="tab_cabin">
            <ul>
              <li class="on">
                <NuxtLink
                  title="선택됨"
                  to="/guide/destinations"
                  >여행 정보</NuxtLink
                >
              </li>
              <li>
                <NuxtLink to="/guide/routes">운항 노선</NuxtLink>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        class="visual_banner cabin"
        :style="{
          backgroundImage: `url(${image('https://flyasiana.com/C/pc/image/sub/banner_cabin.jpg')})`,
        }"
      >
        <div class="banner_cont">
          <p>아시아나항공 객실승무원의 색다른 여행 이야기</p>
          <p><strong>객실승무원 여행 일기</strong></p>
        </div>
      </div>

      <div class="cabin_list">
        <div class="cabin_sort cabin_flex">
          <form
            id="condition"
            @submit.prevent="showNotice()"
          >
            <select
              class="white"
              name="searchNationCd"
              title="국가/지역 선택"
              style="width: 240px"
            >
              <option value="">국가/지역 전체</option>

              <option value="SG">싱가포르</option>

              <option value="TH">태국</option>

              <option value="VN">베트남</option>

              <option value="DE">독일</option>

              <option value="ES">스페인</option>

              <option value="FR">프랑스</option>

              <option value="GB">영국</option>

              <option value="IT">이탈리아</option>

              <option value="TR">튀르키예 (터키)</option>

              <option value="JP">일본</option>

              <option value="TW">대만</option>

              <option value="US">미국</option>
            </select>
            <select
              class="white"
              name="searchCityCd"
              title="도시선택"
              style="width: 240px"
              :disabled="true"
            >
              <option value="">도시전체</option>
            </select>
          </form>
          <button
            class="test_btn_a btn_S red mar_le10"
            type="button"
            @click.prevent="archiveDialog = '조회하기'"
          >
            조회하기
          </button>
        </div>
        <ul id="_cabinList"></ul>
      </div>

      <div class="paging">
        <a
          href="#"
          class="btn_first"
          @click.prevent="archiveDialog = '처음'"
          ><span class="hidden">처음</span></a
        >
        <a
          href="#"
          class="btn_prev"
          @click.prevent="archiveDialog = '이전'"
          ><span class="hidden">이전</span></a
        >
        <a
          href="#"
          class="on"
          @click.prevent="archiveDialog = '1'"
          >1</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '2'"
          >2</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '3'"
          >3</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '4'"
          >4</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '5'"
          >5</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '6'"
          >6</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '7'"
          >7</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '8'"
          >8</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '9'"
          >9</a
        >
        <a
          href="#"
          @click.prevent="archiveDialog = '10'"
          >10</a
        >
        <a
          href="#"
          class="btn_next"
          @click.prevent="archiveDialog = '다음'"
          ><span class="hidden">다음</span></a
        >
        <a
          href="#"
          class="btn_last"
          @click.prevent="archiveDialog = '맨끝'"
          ><span class="hidden">맨끝</span></a
        >
      </div>
    </div>

    <div
      v-if="popup === 'layerSeatMap2'"
      id="layerSeatMap2"
      class="layer_wrap cabin_diary_layer _cabinLayerPopup"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="객실승무원 여행 일기"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop"
        style="width: 1000px; top: 464.5px"
      >
        <div class="pop_cont">
          <h4>객실승무원 여행 일기</h4>

          <div
            class="scroll_cont"
            tabindex="0"
          >
            <div class="title_cabin_title type02">
              <div class="sub_title_wrap">
                <div class="title _layer-data"><h5></h5></div>

                <div class="view_count">
                  <span class="view"
                    ><span class="hidden">조회수</span
                    ><span class="view_cnt _layer-data">0</span></span
                  >
                  <button
                    class="recommend"
                    type="button"
                    @click.prevent="archiveDialog = '추천 0'"
                  >
                    <span class="hidden">추천</span><span class="recommend_cnt _layer-data">0</span>
                  </button>
                </div>
              </div>
            </div>

            <div class="_cabinMemo _layer-data"></div>

            <div class="btn-like">
              <span class="hidden">추천하기</span>
              <a
                id="voteScrapLink"
                class="bg-like recommend"
                href="#"
                @click.prevent="archiveDialog = '현재 추천수 0'"
              >
                <span class="hidden">현재 추천수</span
                ><span
                  id="voteScrapCount"
                  class="num"
                  >0</span
                >
              </a>
            </div>
          </div>

          <a
            class="dim_close"
            href="#"
            aria-label="닫기"
            @click.prevent="popup = ''"
            ><span class="hidden">닫기</span></a
          >
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
