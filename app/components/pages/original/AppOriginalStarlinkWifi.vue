<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const selected = ref<Record<string, number>>({
  'faq-0': 0,
  'faq-1': 0,
  'faq-2': 0,
  'faq-3': 0,
  'faq-4': 0,
  'faq-5': 0,
  'faq-6': 0,
  'faq-7': 0,
  'faq-8': 0,
  'faq-9': 0,
  'faq-10': 0,
  'faq-11': 0,
  'faq-12': 0,
  'page-13': 0,
})
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container apply"
    :popup="popup"
    @close="popup = ''"
  >
    <h3>스타링크 기내 Wi-Fi</h3>
    <div class="visual_banner small_type starlink">
      <div class="banner_cont">
        하늘에서도 소중한 일상은 이어지도록ㅡ<br />
        지상만큼 빠른 초고속 인터넷을 기내에서 무료로 즐겨보세요.
      </div>
    </div>
    <h4>이용 안내</h4>
    <ul class="list_type2">
      <li>대상 노선: A350-900, A330-300 기종으로 운항하는 일부 노선</li>
      <li>이용 가능 기기 : 스마트폰, 태블릿, 노트북 등 와이파이 연결이 가능한 개인 기기</li>
      <li>기내 준비물 : 개인 이어폰 또는 헤드폰</li>
    </ul>
    <h4>이용 방법</h4>
    <p class="fsz_16">기내 탑승 후 개인 기기를 연결하여 간편하게 와이파이를 이용할 수 있습니다.</p>
    <div
      class="alC pad_left50 pad_right50 pad_top60 pad_bottom35 mar_to25"
      style="border: 1px solid rgb(220, 220, 220)"
    >
      <div>
        <img
          alt=""
          :src="
            image(
              'https://ozimg.flyasiana.com/editor/image/20260902/beb5afb7-85f5-46d1-a048-ad832a3e21ae.png',
            )
          "
        />
      </div>
      <div>
        <ul class="flex_area">
          <li class="width_50 box_wrap_type10">
            <b>[STEP 1]</b>
            <p class="pad_top10">
              기기 설정에서 ‘비행기 모드’로 전환 후 와이파이를 켜주세요.<br />
              <b style="color: rgb(29, 157, 219)">wifi.flyasiana.com</b> 네트워크를 찾아 선택합니다.
            </p>
          </li>
          <li class="width_50 box_wrap_type10">
            <b>[STEP 2]</b>
            <p class="pad_top10">
              자동 팝업 화면이 뜨면 와이파이 연결(iOS) 또는<br />
              링크 복사(안드로이드) 버튼 클릭해주세요.<br />
              에티켓 동의 체크 및 필수 광고 시청 후 이용 가능합니다.
            </p>
          </li>
        </ul>
      </div>
    </div>
    <h4>이용 에티켓</h4>
    <p class="fsz_16">모두가 편안한 여행을 위해 기내 와이파이 에티켓을 지켜주시기 바랍니다.</p>
    <div>
      <ul class="flex_area wrap_wrap mar_to30">
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/afa6ea88-afa3-44a0-8d8f-765190fde676.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">이어폰 착용은 필수 </b>
            <p class="pad_top15">
              동영상 시청이나 게임 이용 시, <br />
              주변 승객을 위해 반드시 이어폰을 사용해 주세요.
            </p>
          </div>
        </li>
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/99b4bb13-aea3-499f-b4df-efa4a3233a47.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">음성 및 영상 통화 제한 </b>
            <p class="pad_top15">
              조용한 객실 환경을 위해 통화보다는 <br />
              메시지로 소중한 분들과 소통해 주세요.
            </p>
          </div>
        </li>
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/66b8ba86-97f4-4289-90ef-7193d8834e7c.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">콘텐츠 이용 매너 </b>
            <p class="pad_top15">
              모두가 함께 이용하는 공간인 만큼, <br />
              주변을 배려하는 마음으로 콘텐츠를 선택해 주세요. <br />
              보안상 위험한 일부 웹 사이트의 접속이 제한될 수 있습니다.
            </p>
          </div>
        </li>
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/f352f024-e97e-4132-bcb9-84310763a493.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">기내 무단 촬영 및 실시간 스트리밍 금지 </b>
            <p class="pad_top15">
              승객과 승무원의 초상권 보호를 위해, <br />
              동의 없는 타인의 촬영 및 녹음은 삼가해 주세요.
            </p>
          </div>
        </li>
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/8986c543-2cc0-4bb3-aa30-f89b6e15cd0a.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">보조배터리 이용/충전 금지 </b>
            <p class="pad_top15">
              기내 안전을 위해 Wi-Fi 서비스 이용 중 <br />
              휴대용 보조배터리를 사용하거나 기기를 <br />
              충전하는 행위는 엄격히 금지되어 있습니다.
            </p>
          </div>
        </li>
        <li class="flex_area align_center box_wrap_type9 width_50">
          <div>
            <img
              alt=""
              :src="
                image(
                  'https://ozimg.flyasiana.com/editor/image/20260902/710ed9f1-3d0b-4773-8cf2-7cd6a6da325d.png',
                )
              "
            />
          </div>
          <div class="pad_left25">
            <b class="fsz_18">거치대 사용 금지 </b>
            <p class="pad_top15">
              기내 좌석 구조물 파손 예방 및 비상 탈출 시 <br />
              승객 안전 확보를 위해, 앞 좌석이나 좌석 테이블 등에 <br />
              휴대폰/태블릿 거치대 부착 및 사용은 삼가해주세요.
            </p>
          </div>
        </li>
      </ul>
    </div>
    <h4>FAQ</h4>
    <div class="tab_page_wrap">
      <div
        v-show="selected['page-13'] === 0"
        class="page_cont"
        :class="{ on: selected['page-13'] === 0 }"
      >
        <div class="faq_acco_wrap">
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-0']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-0'])"
                @click.prevent="selected['faq-0'] = selected['faq-0'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 스타링크 기내 와이파이는 기존 유료 기내 와이파이와 무엇이 다른가요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-0'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-0'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  스타링크는 비행 중에도 마치 지상에서처럼 빠르고 안정적인 인터넷 환경을
                  제공합니다.<br />
                  탑승구에 들어설 때부터 목적지에 도착해 내릴 때까지, 모든 순간 끊김 없는 네트워크
                  연결을 경험해보세요. <br />
                  세계 최고 수준의 차세대 위성 네트워크를 바탕으로, 기내에서도 스트리밍, 온라인
                  게임, 인터넷 검색등을 제약 없이 쾌적하게 즐기실 수 있습니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-1']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-1'])"
                @click.prevent="selected['faq-1'] = selected['faq-1'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 스타링크 기내 와이파이 서비스 이용 요금은 얼마인가요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-1'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-1'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  스타링크 초고속 기내 와이파이는 당사 모든 탑승객들에게 무료로 제공됩니다. 별도의
                  결제없이 탑승하시는 동안 자유롭게 인터넷을 즐기실 수 있습니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-2']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-2'])"
                @click.prevent="selected['faq-2'] = selected['faq-2'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 스타링크 기내 와이파이는 언제부터 연결하여 이용할 수 있나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-2'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-2'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  항공기에 탑승한 순간부터 목적지 공항에 도착해 게이트에 정차할 때까지 이용이
                  가능합니다. 이륙 전 대기 시간이나 착륙 직후에도 끊김 없이 인터넷을 이용하실수
                  있습니다. 단, 일부 국가에서는 Gate-to-Gate 서비스 이용이 불가할 수 있습니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-3']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-3'])"
                @click.prevent="selected['faq-3'] = selected['faq-3'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 스타링크 기내 와이파이는 모든 항공기에서 이용 가능한가요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-3'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-3'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  2026년 11월 17일 기준 A350(14대) 및 A330(7대) 으로 운항하는 일부 노선에서 이용이
                  가능합니다. <br />추후 스타링크 기내 와이파이 이용이 가능한 항공기를 순차적으로
                  확대해 나갈 예정입니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-4']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-4'])"
                @click.prevent="selected['faq-4'] = selected['faq-4'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 국내선에서도 서비스를 이용할 수 있나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-4'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-4'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  해당 항공기에 스타링크가 장착되어 있다며 스타링크 기내 와이파이 서비스 이용이
                  가능합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-show="selected['page-13'] === 1"
        class="page_cont"
        :class="{ on: selected['page-13'] === 1 }"
      >
        <div class="faq_acco_wrap">
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-5']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-5'])"
                @click.prevent="selected['faq-5'] = selected['faq-5'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 어떻게 연결하나요? 별도의 앱 설치가 필요한가요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-5'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-5'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  별도의 앱 설치는 필요하지 않습니다. 기기 설정에서 비행기 모드를 켠 상태로
                  와이파이를 활성화한 뒤, 기내 네트워크 wifi.flyasiana.com에 접속하면 연결이
                  가능합니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-6']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-6'])"
                @click.prevent="selected['faq-6'] = selected['faq-6'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span> <span> 여러 기기를 동시에 이용 수 있나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-6'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-6'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  노트북, 태블릿, 스마트폰 등 와이파이를 지원하는 모든 개인 기기에서 이용하실 수
                  있습니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-7']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-7'])"
                @click.prevent="selected['faq-7'] = selected['faq-7'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 기내에서 보이스톡이나 페이스타임 같은 음성/영상 통화를 해도 되나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-7'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-7'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  스타링크는 영상 통화가 가능한 속도를 제공하지만, 쾌적하고 정숙한 기내 환경과 주변
                  승객의 휴식을 위해 기내에서의 음성 및 영상 통화 기능 이용은 엄격히 금지됩니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-8']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-8'])"
                @click.prevent="selected['faq-8'] = selected['faq-8'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 비행 중 인터넷이 잠시 끊기거나 안 되는 구간이 있나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-8'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-8'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  위성 통신 승인이 제한된 일부 국가(중국, 인도, 파키스탄 등)의 영공을 통과할 때는
                  서비스 이용이 불가합니다. 해당 영공을 벗어난 이후에는 다시 이용이 가능합니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-9']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-9'])"
                @click.prevent="selected['faq-9'] = selected['faq-9'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span> 기내에서 와이파이가 연결이 안될때는 어떻게 해야하나요? </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-9'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-9'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  기내 앞좌석 주머니에 비치된 ‘스타링크 이용 안내서’에서 자세한 이용 방법을 확인
                  하실 수 있습니다. 원활한 서비스를 이용을 위해 최신 OS 버전 및 브라우저 사용을
                  권장합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        v-show="selected['page-13'] === 2"
        class="page_cont"
        :class="{ on: selected['page-13'] === 2 }"
      >
        <div class="faq_acco_wrap">
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-10']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-10'])"
                @click.prevent="selected['faq-10'] = selected['faq-10'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span>
                  제가 탑승하는 비행기에 스타링크 기내 와이파이 이용이 가능한지 홈페이지에서 미리
                  확인할 수 있나요?
                </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-10'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-10'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  항공기 배정은 운항 스케줄 상황에 따라 변경될 수 있어 예약 시점이나 홈페이지에서는
                  스타링크 탑재 여부를 미리 확인하기 어렵습니다. 당일 탑승하신 비행기 좌석앞
                  주머니의 안내서나 기내 방송을 통해 스타링크 이용 가능 여부를 가장 정확하게
                  확인하실 수 있습니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-11']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-11'])"
                @click.prevent="selected['faq-11'] = selected['faq-11'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span>
                  기내에서 스타링크 와이파이를 이용하지 못했습니다. 보상을 받을 수 있나요?
                </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-11'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-11'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  스타링크 와이파이는 무상으로 제공되는 기본 서비스로 서비스 이용 제한에 따른 별도의
                  보상이 제공되지 않습니다. <br />
                  기체 결함, 항공기 변경, 위성통신 장애, 품질 저하 등의 사유로 전체 또는 일부 승객이
                  서비스를 이용하지 못한 모든 경우에 동일하게 적용됩니다.
                </p>
              </div>
            </div>
          </div>
          <div
            class="faq_wrap"
            :class="{ on: Boolean(selected['faq-12']) }"
          >
            <p class="acco_tit">
              <a
                href="#"
                :aria-expanded="Boolean(selected['faq-12'])"
                @click.prevent="selected['faq-12'] = selected['faq-12'] ? 0 : 1"
              >
                <span class="txt_ques">Q</span>
                <span>
                  스타링크가 탑재되지 않은 A350 항공기에서는 기내 와이파이를 이용할 수 없나요?
                </span>
                <span class="btn_faq_toggle">{{
                  selected['faq-12'] ? '내용 접기' : '내용 펼치기'
                }}</span>
              </a>
            </p>
            <div
              class="acco_cont"
              :style="{ display: selected['faq-12'] ? 'block' : 'none' }"
            >
              <span class="txt_answ">A</span>
              <div>
                <p>
                  스타링크 미탑재 A350 항공기에서도 기존의 기내 Wi-Fi 유료 서비스를 이용하실 수
                  있습니다.<br />
                  이 경우, 기내 와이파이 네트워크에 접속하신 후 원하시는 요금제를 선택하여 결제 후
                  이용이 가능합니다.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="paging">
        <button
          class="btn_prev"
          type="button"
          @click.prevent="selected['page-13'] = Math.max(0, selected['page-13']! - 1)"
        >
          <span class="hidden">이전</span>
        </button>
        <a
          href="#"
          class=""
          :class="{ on: selected['page-13'] === 0 }"
          :title="selected['page-13'] === 0 ? '선택됨' : undefined"
          @click.prevent="selected['page-13'] = 0"
          >1<span class="hidden">선택됨</span></a
        >
        <a
          href="#"
          class=""
          :class="{ on: selected['page-13'] === 1 }"
          :title="selected['page-13'] === 1 ? '선택됨' : undefined"
          @click.prevent="selected['page-13'] = 1"
          >2</a
        >
        <a
          href="#"
          class=""
          :class="{ on: selected['page-13'] === 2 }"
          :title="selected['page-13'] === 2 ? '선택됨' : undefined"
          @click.prevent="selected['page-13'] = 2"
          >3</a
        >
        <button
          class="btn_next"
          type="button"
          @click.prevent="selected['page-13'] = Math.min(2, selected['page-13']! + 1)"
        >
          <span class="hidden">다음</span>
        </button>
      </div>
    </div>
  </AppOriginalGuide>
</template>
