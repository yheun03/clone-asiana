<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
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
    <h3>기내 Wi-Fi</h3>
    <button
      title="새창 열림"
      style="margin-bottom: 50px"
      type="button"
      @click.prevent="go('/C/KR/KO/customer/notice/detail?id=CM202606260002529561')"
    >
      <img
        alt="A350 기내 Wi-Fi 및 로밍 시스템 개선 작업 안내 (7월 18일 ~)"
        :src="
          image(
            'https://ozimg.flyasiana.com/editor/image/20260716/91e64454-8659-4ef2-bce1-97abe0c795a8.jpeg',
          )
        "
      />
    </button>
    <h4 class="mar_to0">기내 Wi-Fi 및 항공 로밍 서비스 안내</h4>
    <p class="sub_txt">
      기내에서 실시간 정보 검색은 물론 전화 통화까지 편리하게 이용하실 수 있습니다.
    </p>
    <h4>기내 Wi-Fi 사용 안내</h4>
    <ul class="list_type2">
      <li>기내 Wi-Fi 사용가능 기종 : A350</li>
      <li>기내 Wi-Fi 요금제 구매 : A350 탑승 후 개인 휴대전화 및 디바이스를 통해 구매 가능</li>
      <li>
        기내 Wi-Fi 요금제 : 1시간 이용 - USD 11.95 / 3시간 이용 - USD 16.95 / 비행 중 무제한 - USD
        21.95
      </li>
    </ul>
    <div class="info_cabin_wifi_wrap">
      <ul>
        <li>
          <span class="num">01</span>
          <p class="tit">[OZ Wi-Fi] 선택</p>
          <div class="img_box">
            <img
              alt="OZ Wi-Fi 선택"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_cabin_wifi_01.png')"
            />
          </div>
          <p class="txt">
            Wi-Fi가 가능한 개인 기기에서<br />
            “OZ Wi-Fi 선택하십시요.
          </p>
        </li>
        <li>
          <span class="num">02</span>
          <p class="tit">웹브라우저 실행</p>
          <div class="img_box">
            <img
              alt="웹브라우저 실행"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_cabin_wifi_02.png')"
            />
          </div>
          <p class="txt">
            웹브라우저를 실행하십시오.<br />
            자동으로 아시아나 포털사이트로 연결됩니다.
          </p>
        </li>
        <li>
          <span class="num">03</span>
          <p class="tit">[go online] 버튼 클릭</p>
          <div class="img_box">
            <img
              alt="go online 버튼 클릭"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_cabin_wifi_03.png')"
            />
          </div>
          <p class="txt">
            Asiana Portal 자동 연결 후<br />
            “go online” 버튼을 클릭하십시오.
          </p>
        </li>
        <li>
          <span class="num">04</span>
          <p class="tit">요금제 선택</p>
          <div class="img_box">
            <img
              alt="요금제 선택"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_cabin_wifi_04.png')"
            />
          </div>
          <p class="txt">요금제를 선택하여 주세요.</p>
        </li>
        <li>
          <span class="num">05</span>
          <p class="tit">로그인<em>(계정 없을 경우 신규 가입)</em></p>
          <div class="img_box">
            <img
              alt="로그인 (계정 없을 경우 신규 가입)"
              :src="image('https://flyasiana.com/C/pc/image/sub/img_cabin_wifi_05.png')"
            />
          </div>
          <p class="txt">
            로그인 후 사용할 수 있으며, 계정이 없을 경우<br />
            신규 가입하신 후 사용 가능합니다.
          </p>
        </li>
        <li>
          <span class="num">06</span>
          <p class="tit">요금결제<em>(신규 사용자)</em></p>
          <div class="img_box">
            <img
              alt="요금결제 (신규 사용자)"
              :src="image('https://flyasiana.com/C/pc//image/sub/img_cabin_wifi_06.png')"
            />
          </div>
          <p class="txt">
            파나스카이 계정이 없을 경우<br />
            신규 가입 하시기 바랍니다.
          </p>
        </li>
      </ul>
    </div>
    <p class="col_brown mar_to25">
      * 결제 완료 시점부터 사용 시간이 적용되며, 사용유무와 관계없이 시간 경과 후 종료
    </p>
    <p class="col_brown">
      * 해당 서비스는 위성의 서비스 가능 범위, 기상 등의 사유로 사용이 제한되거나, 원활하지 않을 수
      있습니다.<br />
      <span style="display: block; padding-left: 11px"
        >파일의 송수신 (동영상 콘텐츠 다운로드 포함), 온라인 게임 등을 이용하실 경우 예상하시는 통신
        환경에 미치지 못할 수 있습니다.</span
      >
    </p>
    <h4>기내 로밍(Roaming) 사용 안내</h4>
    <div class="cabin_roaming">
      <ol class="list_type2">
        <li>
          기내에서 휴대전화를 이용하실 수 있습니다. (음성 통화 및 문자 메시지) 이용을 원치 않으시면
          비행기 모드로 설정하십시오.
        </li>
        <li>기내 로밍 서비스를 이용하시려면 휴대폰을 켜고 비행기 모드를 해제하십시오.</li>
        <li>
          자동으로 연결되며, 안내 문자 메시지가 수신됩니다. 자동 연결이 안 될 경우, 휴대전화
          네트워크 설정에서 Aeromobile을 선택하십시오.
        </li>
        <li>
          이제 음성 통화와 문자 메시지 이용이 가능합니다. 기내 로밍 요금은 휴대전화 통신사에서
          부과합니다.
        </li>
      </ol>
    </div>
    <h5 class="mar_to30">기내 로밍 사용료(Roaming Fee)</h5>
    <p class="txt_sub mar_to20">휴대전화 통신사에서 별도 부과</p>
  </AppOriginalGuide>
</template>
