# 통합 검토 기록 v19 (2026-12-09)

## 기준
- 앱 기능 기준: v18
- 비교 대상: 사용자가 2026-12-09 업로드한 Google AI Studio ZIP
- 이 패키지는 검토용 통합 후보이며 운영 배포본이 아닙니다.

## 확인된 사항
- 업로드 ZIP: 80개 항목(파일 69개), 압축 무결성 정상.
- v18 ZIP: 126개 항목(파일 112개).
- 공통 파일 67개 중 23개 내용 차이 확인.
- 업로드 ZIP에는 v18의 가격 정책/판매상태/비공개 판매기록/A4 캡션 관련 코드가 빠져 있습니다.
- 업로드 ZIP은 초기 작품번호 및 로컬 저장소 V1, 13점 기준 문구를 사용하며, v18의 33점 포트폴리오와 V2 저장소 보호 로직을 되돌리는 변경이 다수 포함되어 있습니다.
- 업로드 ZIP의 firebase-applet-config.json은 기본 firebasestorage.app 버킷을 가리킵니다. v18은 프로젝트에서 지정했던 artworks-seoul 버킷을 사용합니다.
- 업로드 ZIP의 firestore.rules는 migration-test 공개 읽기/쓰기와 광범위한 공개 읽기를 허용하며, v18의 더 제한적인 규칙 및 salesRecords 관리자 전용 규칙을 포함하지 않습니다.
- Board 기본 데이터는 업로드 ZIP에 샘플이 있지만 v18은 기본 샘플을 비워둡니다. 운영 Firestore에 존재하는 게시글은 소스 ZIP의 기본값과 별개이며 이 작업에서 Firestore를 읽거나 수정하지 않았습니다.
- 업로드 ZIP에만 있는 cv_groupExhibitions_backup.json을 migration_backups에 원본 그대로 보존했습니다.

## 이번 후보에서 하지 않은 작업
- 업로드 ZIP의 23개 변경 파일을 무차별 덮어쓰지 않았습니다. 상당수는 v18의 33점 데이터/가격/보안/저장소 보호 기능을 되돌리는 변경입니다.
- Firebase, Firestore, Storage, GitHub, Vercel 및 실제 홈페이지에는 접근/쓰기/배포하지 않았습니다.
- Board 게시글 10개의 실재 여부/내용은 Firebase에서 직접 검증하지 않았습니다.

## 다음 검증이 필요한 사항
1. 23개 변경 파일 중 오늘 의도한 UI/콘텐츠 수정사항이 무엇인지 실제 화면/변경 이력과 대조.
2. Firestore에 저장된 10개 Board 게시글과 작품 33점의 백업을 별도로 확인.
3. 가격·판매정보 분리 구조와 Firestore/Storage Rules를 Emulator 또는 별도 테스트 프로젝트에서 검증.
4. 통합 후보 전체의 TypeScript lint, production build, 브라우저/인쇄 테스트 수행.
