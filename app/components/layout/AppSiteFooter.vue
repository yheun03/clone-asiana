<script setup lang="ts">
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
const tooltip = ref(false)
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
</script>
<template>
  <footer class="site-footer">
    <div class="inner">
      <div class="foot_menuwrap">
        <dl>
          <dt>
            <a
              href="#"
              @click.prevent=""
              >회사소개</a
            >
          </dt>
          <dd>
            <ul>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM201802220000728490')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM201802220000728490')"
                  >아시아나항공 소개</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM202203030001594809')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM202203030001594809')"
                  >ESG 경영</NuxtLink
                >
              </li>

              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/company/pr-channel/news-release/list')"
                  @click.prevent="go('/C/KR/KO/company/pr-channel/news-release/list')"
                  >홍보채널</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/contents/cm201803220000730526')"
                  @click.prevent="go('/C/KR/KO/contents/cm201803220000730526')"
                  >인재채용</NuxtLink
                >
              </li>
            </ul>
            <ul>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/company/joint-flight/staralliance')"
                  @click.prevent="go('/C/KR/KO/company/joint-flight/staralliance')"
                  >제휴 항공사</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM201802220000728506')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM201802220000728506')"
                  >사회공헌</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/contents/performance-results')"
                  @click.prevent="go('/C/KR/KO/contents/performance-results')"
                  >IR</NuxtLink
                >
              </li>
            </ul>
          </dd>
        </dl>
        <dl>
          <dt>
            <a
              href="#"
              @click.prevent=""
              >약관 및 규정</a
            >
          </dt>
          <dd>
            <ul>
              <li class="privacy_policy">
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/company/terms/personal/homepage')"
                  @click.prevent="go('/C/KR/KO/company/terms/personal/homepage')"
                  >개인정보처리방침</NuxtLink
                >

                <div class="tooltip_wrap">
                  <a
                    class="btn_info ico"
                    href="#"
                    @click.prevent="tooltip = !tooltip"
                  >
                    <span class="hidden"> 정보보호관리체계인증마크 ISMS-KISA-2020-098 (새창) </span>
                  </a>
                  <div
                    class="layer_tooltip"
                    :style="{ display: tooltip ? 'block' : 'none' }"
                  >
                    <div
                      class="inner"
                      style="width: auto; min-width: 300px"
                    >
                      <p class="title">정보보호 관리체계 인증</p>
                      <p class="desc">
                        인증범위 : 아시아나항공 대외서비스 운영<br />
                        (심사받지 않은 물리적 인프라 제외)
                      </p>
                      <p class="desc">유효기간 : 2026.06.10 ~ 2029.06.09</p>
                      <p
                        class="desc"
                        style="margin-top: 30px"
                      >
                        <a
                          href="https://ozimg.flyasiana.com/editor/image/20260706/6fd58bac-1991-406a-99cb-d55203e298c3.pdf"
                          target="blank"
                          title="정보보호관리체계인증마크 ISMS-KISA-2020-098 (새창)"
                          rel="noopener noreferrer"
                          class="link_popup"
                        >
                          인증서 보기
                        </a>
                      </p>
                    </div>
                    <a
                      class="tooltip_close"
                      href="#"
                      @click.prevent="tooltip = false"
                    >
                      <span class="hidden"> 닫기 </span>
                    </a>
                  </div>
                </div>
              </li>

              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM201802220000728522')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM201802220000728522')"
                  >운송 약관 및 고지사항</NuxtLink
                >
              </li>

              <li>
                <a
                  href="https://ozimg.flyasiana.com/pdf/Asiana_Airlines_Official_SNS_Operation_Policy_KO.pdf"
                  target="_blank"
                  >SNS 운영정책</a
                >
              </li>
            </ul>
            <ul>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/company/terms/terms')"
                  @click.prevent="go('/C/KR/KO/company/terms/terms')"
                  >이용약관</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="
                    sourceRoute(
                      '/C/KR/KO/cms/contents/menu/CM201802220000728397?layerId=asiana_rule',
                    )
                  "
                  @click.prevent="
                    go('/C/KR/KO/cms/contents/menu/CM201802220000728397?layerId=asiana_rule')
                  "
                  >아시아나클럽 규정</NuxtLink
                >
              </li>
            </ul>
          </dd>
        </dl>
        <dl>
          <dt>
            <a
              href="#"
              @click.prevent=""
              >기타안내</a
            >
          </dt>
          <dd>
            <ul>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM201802220000728527')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM201802220000728527')"
                  >항공교통이용자 서비스계획</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM201802220000728523')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM201802220000728523')"
                  >소비자 안전정보 안내</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/customer/mergerfaq')"
                  @click.prevent="go('/C/KR/KO/customer/mergerfaq')"
                  >통합 관련 자주 묻는 질문</NuxtLink
                >
              </li>
            </ul>
            <ul>
              <li>
                <a
                  :href="
                    sourceRoute(
                      '/C/KR/KO/common/file/download-static-file/damage-redress/pdf/Application_for_Damage_Redress',
                    )
                  "
                  @click.prevent="
                    go(
                      '/C/KR/KO/common/file/download-static-file/damage-redress/pdf/Application_for_Damage_Redress',
                    )
                  "
                  >항공교통이용자 피해 구제</a
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/cms/contents/menu/CM202406200002504930')"
                  @click.prevent="go('/C/KR/KO/cms/contents/menu/CM202406200002504930')"
                  >유료 부가서비스</NuxtLink
                >
              </li>
              <li>
                <NuxtLink
                  :to="sourceRoute('/C/KR/KO/etc/sitemap')"
                  @click.prevent="go('/C/KR/KO/etc/sitemap')"
                  >사이트 맵</NuxtLink
                >
              </li>
            </ul>
          </dd>
        </dl>
      </div>

      <address>
        <ul class="info_wrap">
          <li>
            <ul>
              <li><strong class="corp">아시아나항공㈜</strong> 대표이사 송보영</li>

              <li>사업자등록번호 104-81-17480</li>
              <li>통신판매업 신고 제 16-2822</li>
            </ul>
          </li>
          <li>
            <ul>
              <li>서울특별시 강서구 오정로 443-83</li>
              <li>예약 1588-8000 / 02-2669-8000</li>
              <li>아시아나클럽 1588-8180 / 02-2669-8180</li>
            </ul>
          </li>
          <li>
            <ul>
              <li>서버 위치 : 아시아나IDT㈜ 전산센터</li>
            </ul>
          </li>
        </ul>
        <div class="copy_area">
          <p class="copy">© ASIANA AIRLINES. All rights reserved.</p>
          <button
            class="btn_popup"
            :href="
              sourceRoute(
                '/C/KR/KO/cms/contents/menu/CM201802220000728520?menuId=CM201802220000728520',
              )
            "
            type="button"
            @click.prevent="
              go('/C/KR/KO/cms/contents/menu/CM201802220000728520?menuId=CM201802220000728520')
            "
          >
            지점연락처
          </button>
        </div>
        <div class="special_logo KR">
          <ul>
            <li class="star_men">
              <div class="fl">
                <a
                  class="star_members"
                  href="http://www.staralliance.com/ko/"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="새창"
                  ><span class="hidden">A STAR ALLIANCE MEMBER</span></a
                >
              </div>
            </li>
            <li class="skytrax">
              <span class="hidden">스카이트랙스 선정 16년 연속 5스타 항공사(2007~현재)</span>
            </li>

            <li class="saekDong">
              <NuxtLink
                :to="sourceRoute('/C/KR/KO/contents/introduction-saekdongcrew-characters')"
                title="페이지이동"
              >
                <img
                  alt="saek dong crew"
                  :src="
                    image(
                      'https://flyasiana.com/C/pc/image/main/renew2025/footer_saekdong_logo.png',
                    )
                  "
                />
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="sns_wrap">
          <div class="fr">
            <ul class="sns_list">
              <li>
                <a
                  class="youtube"
                  href="https://www.youtube.com/channel/UC4_LKvfpSNP9Ot-RX4J63Pg"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="새창"
                  ><span class="hidden">유튜브</span></a
                >
              </li>
              <li>
                <a
                  class="instagram"
                  href="https://www.instagram.com/flyasiana/"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="새창"
                  ><span class="hidden">아시아나항공 인스타그램</span></a
                >
              </li>
              <li>
                <a
                  class="facebook"
                  href="https://www.facebook.com/flyasiana"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="새창"
                  ><span class="hidden">아시아나항공 페이스북</span></a
                >
              </li>
              <li>
                <a
                  class="twitter"
                  href="https://twitter.com/FlyAsiana"
                  rel="noopener noreferrer"
                  target="_blank"
                  title="새창"
                  ><span class="hidden">아시아나항공 트위터</span></a
                >
              </li>
            </ul>
          </div>
          <div class="qrcode">
            <ul>
              <li class="m_app_Android">
                <div>
                  <span class="hidden">QR code</span>
                </div>
                <div>
                  <img
                    alt="Android APP QR code 모든 국가"
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20210609/ff9e7f99-1d87-443a-b384-531d246456cf.jpeg',
                      )
                    "
                  />
                </div>
              </li>

              <li class="m_app_ios">
                <div>
                  <span class="hidden">QR code</span>
                </div>
                <div>
                  <img
                    alt="IOS APP QR code 모든 국가"
                    :src="
                      image(
                        'https://ozimg.flyasiana.com/editor/image/20210609/bcbe6863-725d-4881-a161-ca9f6ce3d834.jpeg',
                      )
                    "
                  />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </address>
    </div>
  </footer>
</template>
