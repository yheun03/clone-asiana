# 아시아나 원본 보존 자료

2026년 12월 16일 서비스 종료에 대비해 실제 브라우저에서 확보한 자료입니다.

- `screenshots/`: 전체 화면 JPEG 103장과 원본 주소 목록 `index.json`
- `native-screenshots/`: 점검 알림과 마일리지 화면의 추가 화면 캡처 2장
- `page-dom/`: 메인, 기본 화면, 하위 탭과 종료 안내의 HTML 또는 접근성 기록 102개
- `original-pages.json`: 앞서 확보한 55개 기본 화면의 마크업, 탭 주소와 자산 목록
- `raw-assets/`: 원본 이미지, 스타일, 글꼴 등 1,403개 파일
- `asset-index.json`: 원본 URL, 보존 경로와 SHA-256 대응표. 초기 번들 기록에는 같은 URL의 중복 기록이 있습니다.
- `asset-download-errors.json`: 내려받기에 실패한 원본 주소와 사유. 재시도 기록이 포함됩니다.
- `preservation-report.json`: 수집 수량과 한계
- `pending-tabs.json`: 수집 과정에서 확인한 탭 주소 목록. 이후 확보한 탭도 포함되며 최종 수집 여부는 `page-dom/`과 `screenshots/index.json`을 기준으로 확인합니다.
- `SHA256SUMS`: 이 폴더 전체 보존 파일의 무결성 확인값

모든 하위 탭, 모달 상태, 로그인 이후 화면을 확보한 것은 아닙니다. 기본 화면 중 메뉴 인덱스 34와 36은 캡처에 실패했으며, 기존 `original-pages.json`의 HTML은 남아 있습니다. 로그인과 실제 발권은 사이트 점검 또는 서비스 종료로 진행할 수 없었습니다. 메인 화면과 종료 안내는 보존 시점의 상태입니다.

HTML은 원본 스크립트와 숨김 입력 요소를 제외한 참고 자료입니다. 실행 가능한 오프라인 사이트 백업은 아닙니다. 폰트와 아이콘 원본도 `raw-assets/` 안에 있으며 URL 대응표로 찾을 수 있습니다.

프로젝트 루트에서 다음 명령으로 무결성을 확인할 수 있습니다.

```sh
cd reference/archive/2026-12-16
shasum -a 256 -c SHA256SUMS
```

로컬의 `.preservation-backups/`에는 작업 파일을 포함한 별도 압축 백업과 Git 복구용 bundle을 보관합니다. 자동 입력 내용이 보이는 기존 로그인 캡처는 이 로컬 폴더에만 보존하며 Git에는 포함하지 않습니다.
