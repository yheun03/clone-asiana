<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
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
    <div class="careplus-wrap">
      <div class="article_sub">
        <div class="main_site">
          <h3>출입국 규정 정보</h3>
          <div class="visual_banner lines_info small_type">
            <ul class="boll_li">
              <li>방문하는 국가/지역에 대한 출입국 규정 확인은 필수입니다.</li>
              <li>여행하기 전에 해당 규정을 미리 확인하세요.</li>
              <li>
                최근 개정 사항이 일부 반영되지 않을 수 있으므로 상세 정보는 경유지/목적지 국가의
                공식 홈페이지 또는 해당 국가 대사관/영사관으로 문의해 주세요.
              </li>
            </ul>
          </div>
        </div>
        <div class="cms_wrap">
          <ul class="big_ularea">
            <li>
              <p class="big_text">
                <strong> 국가/지역별 출입국 규정 확인 (Travel Information System) </strong>
                <a
                  class="link-a"
                  href="https://www.iatatravelcentre.com/passport-visa-health-travel-document-requirements.htm"
                  target="_black"
                  title="새창"
                >
                  [바로가기]
                </a>
              </p>
              <p>ㆍ IATA (국제 항공 운송협회) 제공</p>
            </li>
            <li>
              <p class="big_text"><strong> 대한민국 입국 관련 주요 정보 </strong></p>
              <ul class="small_ularea">
                <li>
                  <p class="big_text">
                    <strong> K-ETA (전자여행허가제) 신청 </strong>
                    <a
                      class="link-a"
                      href="https://www.k-eta.go.kr/portal/apply/index.do?locale=EN"
                      target="_black"
                      title="새창"
                    >
                      [바로가기]
                    </a>
                  </p>
                  <p class="hyphen_area">
                    무사증 입국 가능 국가 국민은 사전에 K-ETA 허가를 받아야 항공기 탑승이
                    가능합니다.
                  </p>
                </li>
                <li>
                  <p class="big_text">
                    <strong> 검역관리지역 안내 </strong>
                    <a
                      class="link-a"
                      target="_black"
                      title="새창"
                      href="#"
                      @click.prevent="
                        go(
                          'https://flyasiana.com/C/KR/KO/common/file/download-url/14d02c79f0c04a729cb1575ca7664f74/1',
                        )
                      "
                    >
                      [바로가기]
                    </a>
                    <span>(최신 업데이트 : 2026년 10월 1일)</span>
                  </p>
                  <p class="hyphen_area">
                    검역관리지역을 방문한 승객들은 입국 시 Q-CODE 등록&nbsp;
                    <a
                      class="link-a"
                      href="http://cov19ent.kdca.go.kr/cpassportal/biz/beffatstmnt/main.do?lang=ko"
                      target="_black"
                      title="새창"
                      >[바로가기]</a
                    >&nbsp; 또는&nbsp;기내에 비치된 건강상태질문서 작성이 필요합니다.
                  </p>
                </li>
                <li>
                  <p class="big_text">
                    <strong>대한민국 입국 시 반입제한 품목 </strong>
                    <a
                      class="link-a"
                      href="https://ozimg.flyasiana.com/editor/image/20230410/5bc23d0d-18b5-4480-adf0-4592629c857d.pdf"
                      target="_black"
                      title="새창"
                    >
                      [바로가기]
                    </a>
                  </p>
                  <p class="hyphen_area">모든 농·축산물은 입국 전 신고하여 검역을 받아야 합니다.</p>
                </li>
                <li>
                  <p class="big_text">
                    <strong>수출입 휴대 반려동물(개, 고양이) 검역 안내 </strong>
                    <a
                      class="link-a"
                      href="https://www.apqa.go.kr/listindexWebAction.do"
                      target="_black"
                      title="새창"
                    >
                      [바로가기]
                    </a>
                  </p>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </AppOriginalGuide>
</template>
