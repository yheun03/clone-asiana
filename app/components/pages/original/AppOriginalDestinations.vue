<script setup lang="ts">
import type { GuidePage } from '~/types/guide'
import { image } from '~/constants/assets'
import { sourceRoute } from '~/utils/source-route'
defineProps<{ page: GuidePage }>()
const popup = ref('')
const archiveDialog = useState<string>('archive-dialog', () => '')
const region = ref(0)
function go(target: string) {
  const to = sourceRoute(target)
  navigateTo(to, { external: /^https?:/.test(to) })
}
function showNotice() {
  archiveDialog.value = '조회 안내'
}
</script>

<template>
  <AppOriginalGuide
    :page="page"
    container-class="container full_type02 apply"
    :popup="popup"
    @close="popup = ''"
  >
    <form
      id="frmSearch"
      name="search"
      @submit.prevent="showNotice()"
    ></form>
    <div class="box_travel_info pad_bo0">
      <div
        class="setting_sail_banner"
        :style="{
          backgroundImage: `url(${image('https://ozimg.flyasiana.com/temp/image/20180608/7cf4fece-601a-4560-8d17-e34bf2c72468.jpeg')})`,
        }"
      >
        <div class="inner_container">
          <div class="cabin_title white">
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
          <div class="title">
            <span>아시아나항공과 함께 다양한 여행 정보를 만나보세요~</span>
            <strong>어디로 떠나고 싶으신가요?</strong>
          </div>
          <div class="search_airport">
            <a
              id="btn_allAirport3"
              class="btn_airport02"
              href="#"
              @click.prevent="popup = 'allAirport'"
              >여행지 선택</a
            >
          </div>
        </div>
      </div>

      <div class="box_ozpick_best">
        <div class="inner_container">
          <h4>OZ’s Pick! Best 여행지</h4>

          <div class="oz_best_list">
            <ul>
              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=PAR')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/a90920c4-10c2-4671-83d3-0fe5c975645d.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    프랑스/파리
                    <em>Paris</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SYD')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/5158231f-9888-4331-b8d2-c24cfa4093f5.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    호주/시드니
                    <em>Sydney</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CRK')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/e0df3b31-37c1-408d-9a2c-c8abc8f4eece.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    필리핀/클라크필드
                    <em>Clark</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SEL')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/1e11d426-625d-4f3d-9c23-c2c806d3a8e5.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    대한민국/서울
                    <em>Seoul</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=KMI')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/03b5563e-624b-4ead-8021-c2a12df68827.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    일본/미야자키
                    <em>Miyazaki</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=ROM')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/07e5d1a9-b0b7-449a-a34b-9970f2036c82.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    이탈리아/로마
                    <em>Rome</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=NYC')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/2489d21e-5fac-4aaf-bb45-f4800e24640d.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    미국/뉴욕
                    <em>New York</em>
                  </span>
                </a>
              </li>

              <li class="type01">
                <a
                  href="#"
                  @click.prevent="
                    go('https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CJU')
                  "
                >
                  <span class="thumb">
                    <img
                      alt=""
                      :src="
                        image(
                          'https://ozimg.flyasiana.com/temp/image/20180525/cef9bc27-b447-441b-94ae-a62bc80c425d.jpeg',
                        )
                      "
                    />
                  </span>

                  <span class="sub_txt"></span>
                  <span class="country">
                    대한민국/제주
                    <em>Jeju</em>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div class="inner_container">
        <h4 class="cabin_title_arrow">
          <a
            target="_blank"
            href="/guide/cabin-diary"
            @click.prevent="
              go(
                'https://flyasiana.com/C/KR/KO/booking/travel/cabin-crew-diary?menuId=CM201802220000728279',
              )
            "
            >객실승무원 여행 일기</a
          >
        </h4>
        <div class="cabin_list">
          <ul id="_cabinList">
            <li>
              <a
                href="#CM202404250002495180"
                @click.prevent="archiveDialog = '다시, 바르셀로나 조회수 14,171'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20240425/48420a1b-ae42-485e-830a-3b2e54d1254b.jpeg',
                    )
                  "
                />
                <span class="title">다시, 바르셀로나</span>
                <span class="view"><span class="hidden">조회수</span>14,171</span>
              </a>
            </li>

            <li>
              <a
                href="#CM202002280001199238"
                @click.prevent="archiveDialog = '싱가포르의 이국적인 거리들 조회수 7,996'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20200228/8646f6d3-a578-4953-b8ad-64e46e647517.jpeg',
                    )
                  "
                />
                <span class="title">싱가포르의 이국적인 거리들 </span>
                <span class="view"><span class="hidden">조회수</span>7,996</span>
              </a>
            </li>

            <li>
              <a
                href="#CM202002270001198990"
                @click.prevent="
                  archiveDialog = '뉴욕, 거리에서 만나는 예술작품들의 세계 조회수 5,550'
                "
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20200227/2d8709ff-80b2-4028-8522-fd6e8c9c7c53.jpeg',
                    )
                  "
                />
                <span class="title">뉴욕, 거리에서 만나는 예술작품들의 세계</span>
                <span class="view"><span class="hidden">조회수</span>5,550</span>
              </a>
            </li>

            <li>
              <a
                href="#CM202001160001192508"
                @click.prevent="
                  archiveDialog = '노스쇼어(North shore)로 떠나는 하루, 하와이 조회수 4,118'
                "
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20200122/14321914-f231-42d3-a603-b39af776ad0e.jpeg',
                    )
                  "
                />
                <span class="title">노스쇼어(North shore)로 떠나는 하루, 하와이</span>
                <span class="view"><span class="hidden">조회수</span>4,118</span>
              </a>
            </li>

            <li>
              <a
                href="#CM202001160001192493"
                @click.prevent="
                  archiveDialog = '친숙한 듯 낯선 그 신비로운 매력 속으로, 이스탄불 조회수 3,378'
                "
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20200122/b85f438b-d0ed-469a-b32e-90bd1a0afc7d.jpeg',
                    )
                  "
                />
                <span class="title">친숙한 듯 낯선 그 신비로운 매력 속으로, 이스탄불</span>
                <span class="view"><span class="hidden">조회수</span>3,378</span>
              </a>
            </li>

            <li>
              <a
                href="#CM201912240001163077"
                @click.prevent="archiveDialog = '로마의 골목 식당 조회수 4,154'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20191224/b751da0b-bc7d-4ddb-91d6-33422dd5fe70.jpeg',
                    )
                  "
                />
                <span class="title">로마의 골목 식당</span>
                <span class="view"><span class="hidden">조회수</span>4,154</span>
              </a>
            </li>

            <li>
              <a
                href="#CM201912240001163070"
                @click.prevent="archiveDialog = '로맨틱 뉴욕 조회수 3,204'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20191224/37013062-7604-4b34-84b6-2d81c6dfd6e2.jpeg',
                    )
                  "
                />
                <span class="title">로맨틱 뉴욕</span>
                <span class="view"><span class="hidden">조회수</span>3,204</span>
              </a>
            </li>

            <li>
              <a
                href="#CM201911180001153320"
                @click.prevent="archiveDialog = '24시간 반짝이는 도시 LA 조회수 3,795'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20191118/9194a818-fb6e-4e9b-9347-ad64115ba495.jpeg',
                    )
                  "
                />
                <span class="title">24시간 반짝이는 도시 'LA'</span>
                <span class="view"><span class="hidden">조회수</span>3,795</span>
              </a>
            </li>

            <li>
              <a
                href="#CM201911180001153314"
                @click.prevent="archiveDialog = '그들이 사랑했던 파리 조회수 3,157'"
              >
                <img
                  alt=""
                  :src="
                    image(
                      'https://ozimg.flyasiana.com/temp/image/20191118/5eed04a2-48e6-4883-9602-8f9f34262868.jpeg',
                    )
                  "
                />
                <span class="title">그들이 사랑했던 파리 </span>
                <span class="view"><span class="hidden">조회수</span>3,157</span>
              </a>
            </li>
          </ul>
        </div>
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
    <div
      v-if="popup === 'allAirport'"
      id="allAirport"
      class="layer_wrap"
      style="display: block"
      role="dialog"
      aria-modal="true"
      aria-label="여행지 선택"
    >
      <div
        class="dim_layer"
        @click.prevent="popup = ''"
      ></div>
      <div
        class="layer_pop select_airport"
        style="top: 464.5px"
      >
        <div class="pop_header">
          <h3 class="tit">여행지 선택</h3>
        </div>
        <div class="pop_cont">
          <div class="flights_list national">
            <div class="list_nation">
              <ul>
                <li :class="{ active: region === 0 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="KR"
                    href="#"
                    :aria-selected="region === 0"
                    :title="region === 0 ? '선택됨' : undefined"
                    @click.prevent="region = 0"
                  >
                    한국
                  </a>
                </li>

                <li :class="{ active: region === 1 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="NA"
                    href="#"
                    :aria-selected="region === 1"
                    :title="region === 1 ? '선택됨' : undefined"
                    @click.prevent="region = 1"
                  >
                    동북아시아
                  </a>
                </li>

                <li :class="{ active: region === 2 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="EA"
                    href="#"
                    :aria-selected="region === 2"
                    :title="region === 2 ? '선택됨' : undefined"
                    @click.prevent="region = 2"
                  >
                    동남아시아
                  </a>
                </li>

                <li :class="{ active: region === 3 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="US"
                    href="#"
                    :aria-selected="region === 3"
                    :title="region === 3 ? '선택됨' : undefined"
                    @click.prevent="region = 3"
                  >
                    미주
                  </a>
                </li>

                <li :class="{ active: region === 4 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="EU"
                    href="#"
                    :aria-selected="region === 4"
                    :title="region === 4 ? '선택됨' : undefined"
                    @click.prevent="region = 4"
                  >
                    유럽
                  </a>
                </li>

                <li :class="{ active: region === 5 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="AU"
                    href="#"
                    :aria-selected="region === 5"
                    :title="region === 5 ? '선택됨' : undefined"
                    @click.prevent="region = 5"
                  >
                    대양주
                  </a>
                </li>

                <li :class="{ active: region === 6 }">
                  <a
                    id="cntnnt"
                    data-cntnnt="RU"
                    href="#"
                    :aria-selected="region === 6"
                    :title="region === 6 ? '선택됨' : undefined"
                    @click.prevent="region = 6"
                  >
                    몽골/중앙아시아
                  </a>
                </li>
              </ul>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 0 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="PUS"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=PUS"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">부산</span>
                      <span class="abbr">PUS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SEL"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SEL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">서울</span>
                      <span class="abbr">SEL</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CJU"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CJU"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">제주</span>
                      <span class="abbr">CJU</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 1 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="CAN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CAN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">광저우(廣州)</span>
                      <span class="abbr">CAN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="NGO"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=NGO"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">나고야</span>
                      <span class="abbr">NGO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="NKG"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=NKG"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">난징(南京)</span>
                      <span class="abbr">NKG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="DLC"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=DLC"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">다롄(大連)</span>
                      <span class="abbr">DLC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TYO"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TYO"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">도쿄</span>
                      <span class="abbr">TYO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="KMI"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=KMI"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">미야자키</span>
                      <span class="abbr">KMI</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="PEK"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=PEK"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">베이징(北京)</span>
                      <span class="abbr">PEK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CTS"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CTS"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">삿포로(치토세)</span>
                      <span class="abbr">CTS</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SHA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SHA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">상하이(上海)</span>
                      <span class="abbr">SHA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SHE"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SHE"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">선양(瀋陽)</span>
                      <span class="abbr">SHE</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SDJ"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SDJ"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">센다이</span>
                      <span class="abbr">SDJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="XIY"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=XIY"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">시안(西安)</span>
                      <span class="abbr">XIY</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="YNJ"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=YNJ"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">옌지(延吉)</span>
                      <span class="abbr">YNJ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="YNT"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=YNT"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">옌타이(煙臺)</span>
                      <span class="abbr">YNT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="OSA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=OSA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">오사카</span>
                      <span class="abbr">OSA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="OKA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=OKA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">오키나와</span>
                      <span class="abbr">OKA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="WEH"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=WEH"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">웨이하이(威海)</span>
                      <span class="abbr">WEH</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CGQ"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CGQ"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">창춘(長春)</span>
                      <span class="abbr">CGQ</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TFU"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TFU"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">청두(成都)/톈푸</span>
                      <span class="abbr">TFU</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TAO"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TAO"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">칭다오(靑島)</span>
                      <span class="abbr">TAO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TPE"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TPE"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">타이베이</span>
                      <span class="abbr">TPE</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TSN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TSN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">톈진(天津)</span>
                      <span class="abbr">TSN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="HRB"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=HRB"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">하얼빈(哈爾濱)</span>
                      <span class="abbr">HRB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="HGH"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=HGH"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">항저우(杭州)</span>
                      <span class="abbr">HGH</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="HKG"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=HKG"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">홍콩</span>
                      <span class="abbr">HKG</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="FUK"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=FUK"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">후쿠오카</span>
                      <span class="abbr">FUK</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 2 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="DAD"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=DAD"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">다낭</span>
                      <span class="abbr">DAD</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="MNL"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=MNL"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">마닐라</span>
                      <span class="abbr">MNL</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="BKK"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=BKK"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">방콕</span>
                      <span class="abbr">BKK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CEB"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CEB"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">세부</span>
                      <span class="abbr">CEB</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SIN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SIN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">싱가포르</span>
                      <span class="abbr">SIN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CGK"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CGK"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">자카르타</span>
                      <span class="abbr">CGK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="CRK"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=CRK"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">클라크필드</span>
                      <span class="abbr">CRK</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="HKT"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=HKT"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">푸껫</span>
                      <span class="abbr">HKT</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="KTI"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=KTI"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">프놈펜</span>
                      <span class="abbr">KTI</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="HAN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=HAN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">하노이</span>
                      <span class="abbr">HAN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SGN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SGN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">호찌민</span>
                      <span class="abbr">SGN</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 3 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="NYC"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=NYC"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">뉴욕</span>
                      <span class="abbr">NYC</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="LAX"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=LAX"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">로스앤젤레스</span>
                      <span class="abbr">LAX</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SFO"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SFO"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">샌프란시스코</span>
                      <span class="abbr">SFO</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="SEA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SEA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">시애틀</span>
                      <span class="abbr">SEA</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 4 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="LON"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=LON"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">런던</span>
                      <span class="abbr">LON</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="ROM"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=ROM"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">로마</span>
                      <span class="abbr">ROM</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="BCN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=BCN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">바르셀로나</span>
                      <span class="abbr">BCN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="IST"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=IST"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">이스탄불</span>
                      <span class="abbr">IST</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="PAR"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=PAR"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">파리</span>
                      <span class="abbr">PAR</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="FRA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=FRA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">프랑크푸르트</span>
                      <span class="abbr">FRA</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 5 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="SYD"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=SYD"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">시드니</span>
                      <span class="abbr">SYD</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div
              class="list_airport"
              :style="{ display: region === 6 ? 'block' : 'none' }"
            >
              <div class="national_listbox active">
                <h6>취항지</h6>
                <ul class="city_list">
                  <li>
                    <a
                      data-travelcd="ALA"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=ALA"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">알마티</span>
                      <span class="abbr">ALA</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="UBN"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=UBN"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">울란바타르</span>
                      <span class="abbr">UBN</span>
                    </a>
                  </li>

                  <li>
                    <a
                      data-travelcd="TAS"
                      href="https://flyasiana.com/C/KR/KO/booking/travel/sub?travelCd=TAS"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span class="cname">타슈켄트</span>
                      <span class="abbr">TAS</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <a
          class="dim_close white"
          href="#"
          @click.prevent="popup = ''"
          ><span class="hidden">닫기</span></a
        >
      </div>
    </div>
  </AppOriginalGuide>
</template>
