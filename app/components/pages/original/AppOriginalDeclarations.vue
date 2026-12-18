<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const country = ref('')
const category = ref('')
const appliedCountry = ref('KR')
const appliedCategory = ref('')
function search() {
  if (!country.value || !category.value) {
    window.alert('국가와 신고서를 선택해 주세요.')
    return
  }
  appliedCountry.value = country.value
  appliedCategory.value = category.value
}
function print() {
  window.print()
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>출입국 신고서</h3>

    <div class="tab_cate on">
      <h4 class="hidden">출입국 신고서</h4>
      <div class="visual_banner bg_declaration small_type">
        <div class="banner_cont">
          국가/지역 별 출입국/세관 신고서에 대한 상세한 정보와 기입방법을 알려드립니다.<br />
          취항지 별 신고서 작성방법을 여행하시기 전에 미리 확인하세요.
        </div>
      </div>

      <form
        id="frmSearch"
        name="search"
        @submit.prevent="search"
      >
        <div class="total_search_input alC">
          <div class="error_Msg_wrap alL">
            <select
              v-model="country"
              name="trgtNationCd"
              class="white _nationList"
              style="width: 290px"
              title="국가선택"
            >
              <option value="">선택하세요</option>

              <option
                value="TH"
                name="EA"
              >
                태국
              </option>

              <option
                value="JP"
                name="NA"
              >
                일본
              </option>

              <option
                value="KH"
                name="EA"
              >
                캄보디아
              </option>

              <option
                value="AU"
                name="AU"
              >
                호주
              </option>

              <option
                value="MN"
                name="RU"
              >
                몽골
              </option>

              <option
                value="PH"
                name="EA"
              >
                필리핀
              </option>

              <option
                value="KR"
                name="KR"
              >
                대한민국
              </option>

              <option
                value="TW"
                name="NA"
              >
                대만
              </option>

              <option
                value="KZ"
                name="RU"
              >
                카자흐스탄
              </option>

              <option
                value="UZ"
                name="RU"
              >
                우즈베키스탄
              </option>

              <option
                value="CN"
                name="NA"
              >
                중국
              </option>

              <option
                value="SG"
                name="EA"
              >
                싱가포르
              </option>
            </select>
            <p
              class="txt_error_Msg"
              style="display: none"
            >
              국가를 선택하세요
            </p>
          </div>

          <select
            v-model="category"
            name="categoryCd"
            class="white _categoryList"
            style="width: 290px"
            title="신고서선택"
          >
            <option value="">선택하세요</option>

            <option value="immgrtn03">세관신고서</option>

            <option value="immgrtn06">건강상태질문서</option>

            <option value="immgrtn01">입국신고서</option>
          </select>

          <button
            class="btn_S red _load"
            type="button"
            @click="search"
          >
            검색
          </button>
        </div>
      </form>

      <div
        v-show="appliedCountry === 'KR' && (!appliedCategory || appliedCategory === 'immgrtn01')"
        class="declaration_area"
      >
        <p class="total_search">
          <span class="\'col_red\'">대한민국</span>의 입국신고서 검색 결과입니다.
        </p>

        <div class="declaration_wrap col">
          <div class="declaration_img">
            <img
              alt="입국신고서 이미지 샘플"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_korea_disembarkation.jpg')"
            />
          </div>

          <div class="declaration">
            <h4 class="title">입국 신고서</h4>
            <ul class="declaration_list">
              <li>
                <span class="num">1</span>
                <span>성</span>
              </li>
              <li>
                <span class="num">2</span>
                <span>이름</span>
              </li>
              <li>
                <span class="num">3</span>
                <span>성별</span>
              </li>
              <li>
                <span class="num">4</span>
                <span>국적</span>
              </li>
              <li>
                <span class="num">5</span>
                <span>생년월일</span>
              </li>
              <li>
                <span class="num">6</span>
                <span>직업</span>
              </li>
              <li>
                <span class="num">7</span>
                <span>한국 내 체류예정지</span>
              </li>
              <li>
                <span class="num">8</span>
                <span>방문목적</span>
              </li>
              <li>
                <span class="num">9</span>
                <span>서명</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div
        v-show="appliedCountry === 'KR' && (!appliedCategory || appliedCategory === 'immgrtn03')"
        class="declaration_area"
      >
        <p class="total_search">
          <span class="\'col_red\'">대한민국</span>의 세관신고서 검색 결과입니다.
        </p>

        <div class="declaration_wrap col">
          <div class="declaration_img">
            <img
              alt="세관신고서 이미지 샘플"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_korea_customs_form1.jpg')"
            />
            <img
              alt="세관신고서 이미지 샘플"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_korea_customs_form2.jpg')"
            />
          </div>
          <div class="declaration">
            <h4 class="title">세관 신고서</h4>
            <ul class="declaration_list">
              <li><span class="num">1</span> <span>성명</span></li>
              <li><span class="num">2</span> <span>생년월일</span></li>
              <li><span class="num">3</span> <span>여권번호 (외국인에 한함)</span></li>
              <li><span class="num">4</span> <span>여행기간</span></li>
              <li><span class="num">5</span> <span>출발국가</span></li>
              <li><span class="num">6</span> <span>동반가족수 (본인 외)</span></li>
              <li><span class="num">7</span> <span>항공편명</span></li>
              <li><span class="num">8</span> <span>전화번호</span></li>
              <li><span class="num">9</span> <span>국내주소</span></li>
              <li>
                <span class="num">10</span> <span>휴대품 면세범위를 초과하는 품목 소지 여부</span>
              </li>
              <li><span class="num">11</span> <span>FTA 협정관세 적용 물품 소지 여부</span></li>
              <li>
                <span class="num">12</span>
                <span>미화 환산 $10,000달러 초과 지급 수단 소지 여부</span>
              </li>
              <li><span class="num">13</span> <span>반입 금지 및 제한 물품 소지 여부</span></li>
              <li><span class="num">14</span> <span>동·식물 검역 대상 물품 소지 여부</span></li>
              <li><span class="num">15</span> <span>세관 확인 필요 물품 소지 여부</span></li>
              <li><span class="num">16</span> <span>신고 년/월/일, 신고인, 서명 </span></li>
              <li><span class="num">17</span> <span>1인당 품목별 면세 범위</span></li>
              <li><span class="num">18</span> <span>면세범위 초과 품목 상세내역</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div
        v-show="appliedCountry === 'KR' && (!appliedCategory || appliedCategory === 'immgrtn06')"
        class="declaration_area"
      >
        <p class="total_search">
          <span class="\'col_red\'">대한민국</span>의 건강상태질문서 검색 결과입니다.
        </p>

        <div class="declaration_wrap col">
          <div class="declaration_img">
            <img
              alt="건강상태질문서이미지 샘플"
              :src="
                image('https://flyasiana.com/C/pc/image/sub/img_korea_health_questionnaire.jpg')
              "
            />
          </div>
          <div class="declaration">
            <h4 class="title">건강상태 질문서</h4>
            <ul class="declaration_list">
              <li><span class="num">1</span> <span>성명</span></li>
              <li><span class="num">2</span> <span>성별</span></li>
              <li><span class="num">3</span> <span>국적</span></li>
              <li><span class="num">4</span> <span>생년월일</span></li>
              <li><span class="num">5</span> <span>여권번호</span></li>
              <li><span class="num">6</span> <span>도착 연월일</span></li>
              <li><span class="num">7</span> <span>항공기 편명</span></li>
              <li><span class="num">8</span> <span>좌석번호</span></li>
              <li><span class="num">9</span> <span>한국 내 주소</span></li>
              <li><span class="num">10</span> <span>휴대전화</span></li>
              <li><span class="num">11</span> <span>최근 21일 동안 방문한 국가명</span></li>
              <li>
                <span class="num">12</span>
                <span>최근 21일 동안에 아래 증상이 있었거나 현재 있는 경우 해당란에 "✓"표시 </span>
              </li>
              <li>
                <span class="num">13</span>
                <span
                  >위의 증상 중 해당하는 증상 있는 경우 해당란에<br />
                  "✓"표시</span
                >
              </li>
              <li><span class="num">14</span> <span>작성일</span></li>
              <li><span class="num">15</span> <span>작성인</span></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="btn_wrap_ceType1">
        <button
          class="btn_L red _print"
          title="새창열림"
          type="button"
          @click="print"
        >
          인쇄
        </button>
      </div>
    </div>
    <p
      v-if="appliedCountry !== 'KR'"
      class="original-guide__unavailable"
    >
      선택한 국가의 신고서 본문은 보존되지 않았습니다.
    </p></AppOriginalGuide
  >
</template>
