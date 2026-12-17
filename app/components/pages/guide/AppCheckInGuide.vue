<script setup lang="ts">
import { image } from '~/constants/assets'
const props = defineProps<{ automatic: boolean }>()
const step = ref(0)
const airportTab = ref(0)
const faqPage = ref(0)
const dialog = useState<string>('archive-dialog', () => '')
const onlineSteps = [
  {
    title: '탑승일 입력',
    text: '홈페이지나 모바일의 “체크인” 메뉴에서\n예약번호 또는 항공권번호와 탑승일을 입력하세요.',
    notes: [
      '로그인이나 회원가입 없이 이용 가능합니다.',
      '예약 시 마일리지 번호를 입력한 경우 예약조회에서도 체크인을 시작할 수 있습니다.',
    ],
  },
  {
    title: '좌석/마일리지',
    text: '탑승할 여정과 탑승객을 확인하고\n좌석과 마일리지 정보를 입력하세요.',
    notes: ['배정 가능한 좌석은 항공편 상황에 따라 달라질 수 있습니다.'],
  },
  {
    title: '여행서류 입력(국제선)',
    text: '국제선 탑승에 필요한\n여권과 여행서류 정보를 입력하세요.',
    notes: ['여권에 기재된 정보와 동일하게 입력해 주세요.'],
  },
  {
    title: '체크인 완료',
    text: '체크인을 완료하고\n탑승권을 준비해 주세요.',
    notes: ['탑승권 발급이 제한되는 공항은 공항 카운터에서 수령하세요.'],
  },
]
const autoSteps = [
  {
    title: '시작',
    text: '오토체크인은 체크인/좌석배정 메뉴에서\n신청이 가능합니다.',
    notes: ['로그인 후 마이아시아나의 예약상세 화면 하단에서 좌석배정/체크인 메뉴를 클릭하세요.'],
  },
  {
    title: '좌석배정',
    text: '원하는 좌석을 선택하거나 변경하실 수 있습니다.',
    notes: ['좌석을 이미 지정한 경우 오토체크인 신청 버튼을 눌러 다음 페이지로 이동하세요.'],
  },
  {
    title: '연락처/여권정보',
    text: '연락처와 여권정보(국제선)를 입력해주세요.',
    notes: [
      '입력한 이메일 또는 휴대폰 번호로 탑승권이 전송됩니다.',
      '미주 도착편은 체류지 주소 또는 영주권 정보가 추가로 필요합니다.',
    ],
  },
  {
    title: '신청 완료',
    text: '신청을 마치면 출발 24시간 전\n자동으로 체크인이 완료됩니다.',
    notes: ['온라인 체크인 마감 전까지 탑승권 재발급, 좌석과 정보 변경, 체크인 취소가 가능합니다.'],
  },
]
const steps = computed(() => (props.automatic ? autoSteps : onlineSteps))
const currentStep = computed(() => steps.value[step.value]!)
const stepImage = computed(
  () => `checkin_${props.automatic ? 'auto' : 'online'}_step0${step.value + 1}_ko.png`,
)
const airports = [
  ['국내', '전 공항 (인천공항, 김포공항, 제주공항, 광주공항, 여수공항, 대구공항, 청주공항)'],
  [
    '유럽',
    '런던(LHR), 프랑크푸르트(FRA), 바르셀로나(BCN), 파리(CDG), 로마(FCO), 이스탄불(IST), 프라하(PRG), 밀라노(MXP), 부다페스트(BUD)',
  ],
  [
    '일본',
    '도쿄나리타(NRT), 도쿄하네다(HND), 오사카(KIX), 후쿠오카(FUK), 나고야(NGO), 삿포로치토세(CTS), 오키나와(OKA), 센다이(SDJ), 미야자키(KMI), 고베(UKB)',
  ],
  ['미주', '뉴욕(JFK), 로스앤젤레스(LAX)'],
  ['기타지역', '타이베이(TPE), 베이징(PEK), 시드니(SYD), 홍콩(HKG), 방콕(BKK)'],
]
const onlineFaq = [
  {
    question: '여행사에서 구입한 e-티켓도 온라인에서 체크인이 가능한가요?',
    answer:
      '전자항공권 결제가 완료되었고 이용 대상 조건을 충족하면 온라인 체크인을 이용할 수 있습니다.',
  },
  {
    question: '온라인 체크인 이용가능시간은 언제인가요?',
    answer:
      '국내선은 출발 24시간 전부터 30분 전까지, 국제선은 출발 48시간 전부터 1시간 전까지입니다. 미주노선은 출발 24시간 전부터 이용할 수 있습니다.',
  },
  {
    question: '온라인 체크인을 이용하려면 사전에 무엇을 준비해야 하나요?',
    answer:
      '예약번호 또는 항공권번호와 탑승일을 준비하세요. 국제선은 유효한 여권과 목적지에 필요한 여행서류 정보가 필요합니다.',
  },
]
const autoFaq = [
  {
    question: '오토체크인은 좌석배정 후에만 신청할 수 있나요?',
    answer: '사전좌석 지정 후에 오토체크인을 신청하시면 됩니다.',
  },
  {
    question: '오토체크인은 언제까지 신청할 수 있나요?',
    answer:
      '국제선은 출발 48시간 전까지, 국내선은 출발 24시간 전까지 신청할 수 있습니다. 출발 24시간 전에 신청한 연락처로 탑승권이 전송됩니다.',
  },
  {
    question: '여권정보와 연락처를 잘못 입력했는데 어떻게 해야 할까요?',
    answer:
      '유효하지 않은 여권정보로는 체크인이 되지 않습니다. 신청 마감 전 해당 메뉴에서 여권정보와 연락처를 수정해 주세요.',
  },
  {
    question: '여러 명과 같이 예약했는데 그 중 일부만 오토체크인을 신청할 수 있나요?',
    answer:
      '가능합니다. 함께 예약했더라도 여권정보와 연락처를 입력한 고객에 한해 오토체크인이 신청됩니다.',
  },
  {
    question: '여행사에서 예약한 단체 예약도 가능한가요?',
    answer: '단체예약은 오토체크인이 불가합니다. 온라인 체크인을 확인해 주세요.',
  },
  {
    question: '24개월 미만 유아를 동반하는 경우에도 오토체크인을 할 수 있나요?',
    answer:
      '국제선은 24개월 미만 유아 동반 시 오토체크인이 불가하며 온라인 체크인을 이용할 수 있습니다. 국내선은 오토체크인을 이용할 수 있습니다.',
  },
  {
    question: '예약센터를 통하여 사전에 좌석배정을 받았는데 따로 오토체크인을 신청할 수 있나요?',
    answer: '홈페이지나 모바일에서 동일하게 오토체크인을 신청할 수 있습니다.',
  },
  {
    question: '오토체크인을 이미 신청하였는데 온라인 체크인을 할 수 있나요?',
    answer:
      '가능합니다. 온라인 체크인을 완료하면 출발 24시간 전 오토체크인 탑승권은 별도로 전송되지 않습니다.',
  },
  {
    question:
      '코드쉐어(공동운항) 항공편을 예약하여 다른 항공사를 탑승하는데 오토체크인이 가능한가요?',
    answer: '아시아나항공으로 운항하는 항공편에 한해 오토체크인을 신청할 수 있습니다.',
  },
]
const faqs = computed(() => (props.automatic ? autoFaq : onlineFaq))
</script>

<template>
  <div
    id="guide-panel"
    class="checkin-guide"
    role="tabpanel"
    :aria-labelledby="automatic ? 'tab-1' : 'tab-0'"
  >
    <div
      class="checkin-guide__visual"
      :style="{
        backgroundImage: `url(${image(automatic ? 'checkin_visual_autocheckin.png' : 'checkin_visual_online.png')})`,
      }"
    >
      <div>
        <h2>{{ automatic ? '오토체크인(Auto Check-in)이란?' : '온라인 체크인이란?' }}</h2>
        <p v-if="automatic">
          탑승수속 시간을 단축하고, 간편하게 여행 준비 하세요!<br />오토체크인 서비스를 신청하시면,
          출발 24시간 전 자동으로 체크인이 완료되며,<br />모바일 탑승권 허용 공항인 경우 탑승권까지
          전송해드립니다.
        </p>
        <p v-else>
          홈페이지나 모바일 앱에서<br />빠른 사전 수속이 가능합니다. 홈/모바일 탑승권 허용
          공항에서는,<br />사전에 발급받은 탑승권으로 바로 게이트로 가실 수 있습니다.
        </p>
      </div>
    </div>
    <div class="checkin-guide__callout">
      <p
        :class="{ 'is-automatic': automatic }"
        :style="{ '--checkin-icons': `url(${image('icoset_s_tourprepare.png')})` }"
      >
        {{
          automatic
            ? '탑승수속을 빠르고 간편하게, 편안하고 여유롭게 떠나세요!'
            : '공항 도착 전 체크인을 마치고, 편안하고 여유롭게 떠나세요!'
        }}
      </p>
      <NuxtLink
        :to="automatic ? '/login' : '/guide/check-in'"
        target="_blank"
        >{{ automatic ? '오토체크인 신청하기' : '지금 체크인하기'
        }}<img
          :src="image('icon_popup_white.png')"
          alt="새 창 열림"
      /></NuxtLink>
    </div>
    <section class="checkin-guide__section">
      <h2>이용 안내</h2>
      <table v-if="!automatic">
        <caption class="sr-only">
          온라인 체크인 이용안내
        </caption>
        <colgroup>
          <col style="width: 16%" />
          <col style="width: 34%" />
          <col style="width: 15%" />
          <col style="width: 35%" />
        </colgroup>
        <thead>
          <tr>
            <th>구분</th>
            <th>이용시간</th>
            <th>이용노선</th>
            <th>이용대상</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">국내선</th>
            <td>출발 24시간 ~ 30분 전까지</td>
            <td rowspan="2">전 노선</td>
            <td rowspan="2">항공권 결제가 완료된<br />전자항공권(E-Ticket)소지 고객</td>
          </tr>
          <tr>
            <th scope="row">국제선</th>
            <td>
              출발48시간 ~ 1시간 전까지<br /><span class="checkin-guide__red"
                >* 미주노선(사이판 포함)은 출발24시간 전부터</span
              >
            </td>
          </tr>
        </tbody>
      </table>
      <table v-else>
        <caption class="sr-only">
          오토체크인 이용안내
        </caption>
        <colgroup>
          <col style="width: 160px" />
          <col />
        </colgroup>
        <tbody>
          <tr>
            <th scope="row">이용 시간</th>
            <td>
              - 국제선: 항공권 결제 이후~출발 48시간 전까지<br />- 국내선: 출발 30일 전~출발 24시간
              전까지
            </td>
          </tr>
          <tr>
            <th scope="row">이용 대상</th>
            <td>
              - 항공권 결제가 완료된 모든 이용고객
              <button
                class="checkin-guide__text-button"
                @click="
                  dialog =
                    '모바일 탑승권 발급 가능한 노선은 온라인 체크인 안내에서 확인하실 수 있습니다.'
                "
              >
                모바일 탑승권 발급 가능한 노선 ›</button
              ><br />* 이용 제한 대상: 단체 예약, 유아 동반 국제선, 특별서비스 신청 고객,
              공동운항편과 비상구 좌석 고객 등
            </td>
          </tr>
        </tbody>
      </table>
      <ul
        v-if="!automatic"
        class="checkin-guide__bullets"
      >
        <li>이용 제한 노선 : 부산 출발 국내선 및 일부 부정기편</li>
        <li>
          이용 제한 대상 : 타사 항공기로 운항하는 공동운항편 이용 고객, 국내선 이용 시 성인을
          동반하지 않는 만13세 이상~만19세 미만의 단독 미성년자 고객
        </li>
      </ul>
    </section>
    <section
      v-if="!automatic"
      class="checkin-guide__section"
    >
      <h2>모바일 탑승권 예시</h2>
      <div class="checkin-guide__passes">
        <figure>
          <img
            :src="image('checkin_mobile_boardingpass1.png')"
            alt="모바일 탑승권 예시 화면"
          />
          <figcaption>모바일 탑승권 예시 화면</figcaption>
        </figure>
        <figure>
          <img
            :src="image('checkin_mobile_boardingpass2.png')"
            alt="모바일 탑승권으로 게이트 입장"
          />
          <figcaption>모바일 탑승권으로 게이트 입장</figcaption>
        </figure>
      </div>
    </section>
    <section class="checkin-guide__section">
      <h2>{{ automatic ? '이용 방법' : '체크인 이용 방법' }}</h2>
      <div class="checkin-guide__slider">
        <div
          class="checkin-guide__step-tabs"
          role="tablist"
          aria-label="체크인 이용 단계"
        >
          <button
            v-for="(item, index) in steps"
            :key="item.title"
            role="tab"
            :aria-selected="step === index"
            :class="{ 'is-active': step === index }"
            @click="step = index"
          >
            <span>{{ String(index + 1).padStart(2, '0') }}</span
            >{{ item.title }}
          </button>
        </div>
        <div class="checkin-guide__step-content">
          <button
            class="checkin-guide__previous"
            aria-label="이전으로"
            @click="step = (step + 3) % 4"
          >
            ‹
          </button>
          <div>
            <h3>
              <b>{{ String(step + 1).padStart(2, '0') }}</b
              >{{ currentStep.text }}
            </h3>
            <ul>
              <li
                v-for="note in currentStep.notes"
                :key="note"
              >
                {{ note }}
              </li>
            </ul>
          </div>
          <img
            :src="image(stepImage)"
            :alt="`${step + 1}단계 ${currentStep.title} 화면`"
          /><button
            class="checkin-guide__next"
            aria-label="다음으로"
            @click="step = (step + 1) % 4"
          >
            ›
          </button>
        </div>
      </div>
    </section>
    <template v-if="!automatic">
      <section class="checkin-guide__section">
        <h2>온라인 체크인 후 탑승권 발급 허용 공항</h2>
        <p>
          다음 공항을 출발하는 항공편은
          <strong>홈/모바일탑승권만으로 바로 출국장 입장이 가능</strong>합니다.
        </p>
        <table>
          <caption class="sr-only">
            탑승권 발급 허용 공항
          </caption>
          <colgroup>
            <col style="width: 160px" />
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>지역</th>
              <th>출발 공항</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="row in airports"
              :key="row[0]"
            >
              <th scope="row">{{ row[0] }}</th>
              <td>{{ row[1] }}</td>
            </tr>
          </tbody>
        </table>
        <p class="checkin-guide__note">
          ※ 각국 정부 정책 및 공항 상황에 따라 탑승권 발급이 중단 될 수 있습니다.
        </p>
      </section>
      <section class="checkin-guide__section">
        <h2>온라인 체크인 후 공항 이용 방법</h2>
        <div
          class="checkin-guide__airport-tabs"
          role="tablist"
          aria-label="공항 이용 구분"
        >
          <button
            v-for="(label, index) in ['국내선', '국제선']"
            :key="label"
            role="tab"
            :aria-selected="airportTab === index"
            :class="{ 'is-active': airportTab === index }"
            @click="airportTab = index"
          >
            {{ label }}
          </button>
        </div>
        <ol class="checkin-guide__airport-steps">
          <li
            v-for="(label, index) in [
              '온라인 체크인 및 탑승권 발급',
              '공항 도착',
              airportTab ? '보안검색 및 출국심사' : '보안검색',
              '항공기 탑승',
            ]"
            :key="label"
          >
            <b>{{ String(index + 1).padStart(2, '0') }}</b>
            <div>
              <h3>{{ label }}</h3>
              <p>
                {{
                  [
                    '체크인 최종 단계에서 편리한 발급 방법을 택하여 사전에 탑승권을 준비해주세요. (중복 및 재발급 가능)',
                    '부칠 짐이 없을 때에는 준비한 탑승권으로 출발장으로 이동합니다. 부칠 짐이 있으면 전용 카운터에서 수하물을 위탁하세요.',
                    '탑승권과 신분증을 제시하고 보안 검색 후 탑승구로 이동합니다.',
                    '탑승권을 개별 소지하고 탑승시각에 맞춰 해당 탑승구에서 대기하여 주시기 바랍니다.',
                  ][index]
                }}
              </p>
            </div>
          </li>
        </ol>
      </section>
    </template>
    <section
      v-else
      class="checkin-guide__section"
    >
      <h3 class="checkin-guide__scan-title">
        모바일 앱에서 신청하세요, 여권 스캔 기능으로 간편하게 여권정보를 입력할 수 있습니다.
      </h3>
      <div
        class="checkin-guide__scan"
        :style="{ backgroundImage: `url(${image('passport_scan.png')})` }"
      >
        <strong>여권스캔이란?</strong>
        <p>
          휴대폰 카메라로 여권 사진면의 판독란을 인식시켜 터치 한번으로 손쉽게 정보를<br />입력 할
          수 있는 기능입니다.
        </p>
      </div>
    </section>
    <section class="checkin-guide__section">
      <h2>FAQ</h2>
      <details
        v-for="faq in faqs.slice(faqPage * 3, faqPage * 3 + 3)"
        :key="faq.question"
        class="checkin-guide__faq"
      >
        <summary><span>Q</span>{{ faq.question }}<i /></summary>
        <div>
          <span>A</span>
          <p>{{ faq.answer }}</p>
        </div>
      </details>
      <div class="checkin-guide__paging">
        <button
          aria-label="이전 FAQ 페이지"
          :disabled="faqPage === 0"
          @click="faqPage--"
        >
          ‹</button
        ><button
          v-for="index in Math.ceil(faqs.length / 3)"
          :key="index"
          :class="{ 'is-active': faqPage === index - 1 }"
          :aria-label="`FAQ ${index} 페이지`"
          @click="faqPage = index - 1"
        >
          {{ index }}</button
        ><button
          aria-label="다음 FAQ 페이지"
          :disabled="faqPage + 1 >= Math.ceil(faqs.length / 3)"
          @click="faqPage++"
        >
          ›
        </button>
      </div>
    </section>
    <aside class="checkin-guide__notice">
      <h3>유의사항</h3>
      <ul>
        <template v-if="automatic"
          ><li>
            정확한 여권정보를 입력하지 않을 경우, 출발 24시간 전 체크인 실패로 탑승권이 전송되지
            않습니다.
          </li>
          <li>오토체크인은 로그인 및 사전 좌석 지정 완료 후 이용하실 수 있습니다.</li>
          <li>
            온라인 체크인 마감시간 전까지 좌석과 정보 변경, 체크인 취소가 가능합니다.
          </li></template
        ><template v-else
          ><li>
            공항사정, 항공기 교체 등의 부득이한 사유로 사전 예고 없이 예약하신 좌석이 변경될 수
            있습니다.
          </li>
          <li>
            원활한 탑승 확인을 위하여, 탑승권을 개별 소지하여 주십시오. (모바일 탑승권은 가급적 본인
            단말기에 저장)
          </li>
          <li>
            모바일 탑승권의 경우 화면밝기가 어두울 경우 탑승권 인식이 불가할 수 있습니다.
          </li></template
        >
      </ul>
    </aside>
  </div>
</template>
