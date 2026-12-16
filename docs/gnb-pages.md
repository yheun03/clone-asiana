# GNB 상세 페이지 구현 기록

2026-12-16 기준 공개 아시아나항공 한국어 GNB를 참고했습니다. 기존 예약 페이지 1개와 신규 상세 페이지 72개를 연결합니다.

## 유지보수 위치

- 메뉴 순서와 경로: `app/data/navigation.json`
- 페이지별 본문과 탭: `app/data/guide/{slug}.json`
- 화면 구조: `app/components/project/AppGuidePage.vue`
- 데모 폼과 상호작용: `app/components/project/AppGuideTools.vue`
- SCSS: `app/assets/styles/pages/_guide.scss`
- 원본 이미지 경로와 출처: `app/data/guide-assets.json`

본문 JSON은 탭, 섹션, 표, 단계, 이미지와 링크를 구분합니다. 새로운 페이지는 같은 구조의 JSON을 추가하고 메뉴에 등록합니다. GitHub Pages 정적 경로는 메뉴 데이터에서 자동으로 생성합니다.

## 확인 범위와 제한

전체 73개 GNB 링크, 신규 72개 페이지의 데스크톱 렌더링과 390px 모바일 가로 넘침을 브라우저에서 확인했습니다. 수하물 계산, 좌석 선택, 탭 전환과 신고서 필터의 결과도 확인했습니다.

예약 관련 일부 원본 화면은 점검 알림으로 조작이 중단되었습니다. 추가 이미지의 대체 다운로드는 자동 승인에서 거절되어 이미 저장한 공개 자산만 사용했습니다. 미확보 자산은 `reference/gnb-audit.json`에 기록했습니다. A350 좌석 배치도는 공식 원본 이미지 링크로 제공합니다. 안내 본문은 요약이며 전체 규정이나 원본 페이지의 모든 하위 탭을 완전히 복제한 것은 아닙니다.

예약, 구매 내역과 체크인은 이 브라우저에서 만든 데모 예약을 사용합니다. 운임, 운항, 마일리지와 수하물 결과는 예제입니다. 의료, 검역과 출입국 조건은 공식 안내 확인 링크를 제공합니다. 신청이나 결제는 전송하지 않습니다. 여행일기는 원문 기고문 대신 도시별 예제 여행 노트로 구성했습니다.

## 페이지 목록

| 영역         | 그룹               | 페이지                             | 경로                           |
| ------------ | ------------------ | ---------------------------------- | ------------------------------ |
| 예약         | 항공권 예약        | 항공권 예약                        | `/booking`                     |
| 예약         | 항공권 예약        | 마일리지 좌석 조회                 | `/guide/mileage-seats`         |
| 예약         | 항공권 예약        | 최저가 간편조회                    | `/guide/low-fares`             |
| 예약         | 항공권 예약        | 신용카드 혜택                      | `/guide/credit-cards`          |
| 예약         | 항공권 예약        | 예약 안내                          | `/guide/ticket-information`    |
| 예약         | 항공권 예약        | 운임 안내                          | `/guide/fares`                 |
| 예약         | 예약 조회          | 예약 내역                          | `/guide/reservations`          |
| 예약         | 예약 조회          | 항공권 구매 내역                   | `/guide/purchases`             |
| 예약         | 체크인 하기        | 체크인 하기                        | `/guide/check-in`              |
| 예약         | 운항정보           | 스케줄 조회                        | `/guide/schedule`              |
| 예약         | 운항정보           | 출도착 조회                        | `/guide/flight-status`         |
| 예약         | 취항지정보         | 운항 노선                          | `/guide/routes`                |
| 예약         | 취항지정보         | 여행 정보                          | `/guide/destinations`          |
| 예약         | 취항지정보         | 객실승무원 여행일기                | `/guide/cabin-diary`           |
| 여행 준비    | 체크인 안내        | 사전 체크인                        | `/guide/online-check-in`       |
| 여행 준비    | 체크인 안내        | 공항 체크인                        | `/guide/airport-check-in`      |
| 여행 준비    | 체크인 안내        | 국내선 비상구 우선 배정            | `/guide/exit-seat`             |
| 여행 준비    | 좌석 배정          | 유료 좌석                          | `/guide/paid-seats`            |
| 여행 준비    | 좌석 배정          | 사전 좌석 배정                     | `/guide/advance-seats`         |
| 여행 준비    | 수하물             | 이용 안내                          | `/guide/baggage-guide`         |
| 여행 준비    | 수하물             | 위탁 수하물                        | `/guide/checked-baggage`       |
| 여행 준비    | 수하물             | 휴대 수하물                        | `/guide/cabin-baggage`         |
| 여행 준비    | 수하물             | 수하물 계산기                      | `/guide/baggage-calculator`    |
| 여행 준비    | 수하물             | 운송제한 물품                      | `/guide/restricted-items`      |
| 여행 준비    | 수하물             | 수하물 보상                        | `/guide/baggage-compensation`  |
| 여행 준비    | 도움이 필요한 고객 | 도움이 필요한 고객                 | `/guide/special-assistance`    |
| 여행 준비    | 도움이 필요한 고객 | 고령자 고객                        | `/guide/elderly-passenger`     |
| 여행 준비    | 도움이 필요한 고객 | 임신 중인 승객                     | `/guide/pregnant-passenger`    |
| 여행 준비    | 도움이 필요한 고객 | 유/소아 동반 고객                  | `/guide/traveling-with-minors` |
| 여행 준비    | 도움이 필요한 고객 | 혼자 여행하는 어린이/청소년        | `/guide/unaccompanied-minor`   |
| 여행 준비    | 도움이 필요한 고객 | 반려동물 동반                      | `/guide/pets`                  |
| 여행 준비    | 도움이 필요한 고객 | 의료도움이 필요한 고객             | `/guide/medical-assistance`    |
| 여행 준비    | 출입국 규정 안내   | 출입국 규정 정보                   | `/guide/immigration`           |
| 여행 준비    | 출입국 규정 안내   | 출입국 신고서                      | `/guide/declarations`          |
| 여행         | 공항에서           | 공항 안내                          | `/guide/airport`               |
| 여행         | 공항에서           | 탑승수속 절차                      | `/guide/boarding-procedure`    |
| 여행         | 공항에서           | 라운지 이용                        | `/guide/lounge`                |
| 여행         | 공항에서           | 인천공항 환승프로그램              | `/guide/incheon-transit`       |
| 여행         | 공항에서           | 코트룸 서비스                      | `/guide/coatroom`              |
| 여행         | 기내에서           | 클래스별안내                       | `/guide/cabin-classes`         |
| 여행         | 기내에서           | 기내식/음료                        | `/guide/meals`                 |
| 여행         | 기내에서           | 기내서비스순서                     | `/guide/service-order`         |
| 여행         | 기내에서           | 기내유실물조회                     | `/guide/lost-property`         |
| 여행         | 기내에서           | 기내 엔터테인먼트                  | `/guide/entertainment`         |
| 여행         | 기내에서           | 기내환경 및 에티켓                 | `/guide/cabin-etiquette`       |
| 여행         | 기내에서           | 국제선 기내면세품                  | `/guide/duty-free`             |
| 여행         | 기내에서           | 스타링크 기내 Wi-Fi                | `/guide/starlink-wifi`         |
| 여행         | 항공기 정보        | A380-800                           | `/guide/a380-800`              |
| 여행         | 항공기 정보        | A350-900                           | `/guide/a350-900`              |
| 여행         | 항공기 정보        | B777-200ER                         | `/guide/b777-200er`            |
| 여행         | 항공기 정보        | A330-300                           | `/guide/a330-300`              |
| 여행         | 항공기 정보        | A321-neo                           | `/guide/a321-neo`              |
| 여행         | 항공기 정보        | A321-200                           | `/guide/a321-200`              |
| 여행         | 유료 부가서비스    | A380 비즈니스 스위트 좌석          | `/guide/business-suite`        |
| 여행         | 유료 부가서비스    | 엑스트라 레그룸 좌석               | `/guide/extra-legroom`         |
| 여행         | 유료 부가서비스    | 듀오 좌석                          | `/guide/duo-seat`              |
| 여행         | 유료 부가서비스    | 프런트 존                          | `/guide/front-zone`            |
| 여행         | 유료 부가서비스    | 업그레이드 스탠바이                | `/guide/upgrade-standby`       |
| 여행         | 유료 부가서비스    | 기내 Wi-Fi                         | `/guide/cabin-wifi`            |
| 여행         | 유료 부가서비스    | 도움이 필요한 고객                 | `/guide/paid-assistance`       |
| 여행         | 매직보딩패스       | 매직보딩패스                       | `/guide/magic-pass`            |
| 아시아나클럽 | 회원제도           | 회원안내                           | `/guide/membership`            |
| 아시아나클럽 | 회원제도           | 특별 프로그램                      | `/guide/special-programs`      |
| 아시아나클럽 | 회원제도           | 내 마일리지 찾기                   | `/guide/find-mileage`          |
| 아시아나클럽 | 마일리지적립       | 아시아나항공                       | `/guide/earn-mileage`          |
| 아시아나클럽 | 마일리지적립       | 스타얼라이언스/제휴항공사          | `/guide/partner-mileage`       |
| 아시아나클럽 | 마일리지적립       | 마일리지 적립 제휴사               | `/guide/earn-partners`         |
| 아시아나클럽 | 마일리지적립       | 누락 마일리지 적립                 | `/guide/missing-mileage`       |
| 아시아나클럽 | 마일리지사용       | 아시아나항공                       | `/guide/mileage-tickets`       |
| 아시아나클럽 | 마일리지사용       | 대한항공/스타얼라이언스/제휴항공사 | `/guide/partner-awards`        |
| 아시아나클럽 | 마일리지사용       | 마일리지사용몰                     | `/guide/mileage-mall`          |
| 아시아나클럽 | 마일리지사용       | 캐시 앤 마일즈                     | `/guide/cash-miles`            |
| 아시아나클럽 | 마일리지사용       | 마일리지 나우                      | `/guide/mileage-now`           |
