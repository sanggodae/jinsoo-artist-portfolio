# 박진수 아티스트 포트폴리오 소스 점검 보고서

기준 소스: `jinsoo-artist-portfolio (1).zip`
실제 콘텐츠 기준: `PARK_JIN_SOO_새_공모전_제출_포트폴리오_4.pdf` (38쪽)

## 이번 수정
- `src/components/ExportImportModal.tsx`: 실제로는 Firestore 작품 목록을 다시 읽는 기능인데 '가상 샘플로 강제 초기화'라고 잘못 표시되던 UI를 정확한 'Firestore 작품 목록 다시 불러오기'로 변경. 실제 작품을 삭제하거나 초기화하는 동작은 없음.
- `src/App.tsx`: CV 및 작가노트의 브라우저 캐시와 Firestore 자료를 PDF에서 확인된 실제 작가 정보(홍익대학교 회화과, To HeteroTopia, 「경계에서 바라본 풍경」)로 검증하도록 강화. 검증되지 않는 캐시/원격 CV·노트는 기본 실제 자료를 사용.
- 관리자 데이터 이전 UI의 오래된 13점 안내를 제거하고, 현재 검증된 기본 작품 33점과 혼동하지 않도록 문구 수정.

## 확인된 정적 테스트
- TypeScript/TSX 49개 파일 transpile 구문 검사: 오류 0건
- 작품 데이터: 33점, ID 중복 0건
- 작품 이미지: 33개 파일 모두 존재하며 JPEG 디코드 검사 통과
- CV: 6개 섹션, 총 24개 항목
- 작가노트: 실제 노트 1개 + 추가 입력용 빈 항목 1개
- 기본 게시판 샘플 글: 0개
- 수정된 UI의 잘못된 '샘플 회화로 초기화' 안내 제거 확인

## 추가 수정 및 재검증 (2026-12-07)
- 관리자 저장소 점검 기능이 과거 V1 IndexedDB/localStorage를 조회하던 부분을 현재 V2 저장소만 읽도록 변경. 과거 V1 샘플 데이터를 현재 저장소로 다시 불러오지 않음.
- 관리자 화면의 13점 고정 문구를 동적 작품 수 표시로 변경.
- 공모전 제출 안내의 13점 고정 문구 제거.
- 작품번호 안내의 과거 13점/014 시작번호 가정을 제거. 현재 포트폴리오의 최대 누적 작품번호는 040이며, 기본 다음 번호를 041로 설정.
- 코드 생성기는 기존 작품의 실제 코드에서 최대 누적번호를 찾아 다음 번호를 계산하도록 유지.
- 불필요한 `firebase-debug.log`를 배포용 소스 ZIP에서 제외.

## 확인된 테스트
- TypeScript/TSX 52개 파일 transpile 구문 검사: 오류 0건
- 작품 데이터: 33점, ID 중복 0건
- 작품 이미지: 33개 파일 모두 JPEG 디코드 검사 통과
- 모든 작품 이미지 경로가 ZIP 내부의 실제 이미지 파일과 일치
- 보조 작품 데이터 감사 파일(`portfolio_seed_audit.json`)의 이미지 확장자 참조도 실제 `.jpg` 파일명으로 정정
- 전체 누적 작품번호 최댓값 040 확인; 신규 기본 번호 041
- 소스 내 13점/13개 고정 문구 검색: 0건
- ZIP 압축파일 무결성 검사 통과

## 완료하지 못한 테스트
- `npm install --no-audit --no-fund --prefer-online`이 120초 제한 내 완료되지 않음.
- 실행 환경에 React, Firebase, Vite 등의 프로젝트 의존성이 설치되지 않아 `npm run build`, 의존성 기반 전체 TypeScript 타입 검사, Vite 로컬 서버 실행 및 Chromium 브라우저 UI 테스트는 완료하지 못함.
- 전역 TypeScript로 실행한 `tsc --noEmit`은 프로젝트 의존성 미설치로 모듈을 찾지 못해 실패함. 이는 현재 환경에서의 의존성 부재를 의미하며, 타입 오류가 없다는 검증 결과는 아님.
- 따라서 이 보고서의 구문 검사 통과는 전체 빌드/타입 검사/브라우저 테스트 통과를 의미하지 않음.

## 데이터 안전 범위
- Firebase/Firestore의 실제 원격 문서는 읽기 외에 수정·삭제·덮어쓰기하지 않음.
- 실제 브라우저의 localStorage/IndexedDB 데이터도 이 소스 점검 과정에서 변경하지 않음.
- 이 ZIP은 소스 변경본이며, 실제 서비스 배포본이 아님.


## 추가 점검 및 수정 (2026-12-07, Board/Firestore 및 작품 혼합 데이터 처리)
- Board는 Firestore `boardPosts` 컬렉션을 읽고, 공개 방문자에게는 `published` 상태의 글만 표시하며 관리자에게는 전체 상태를 반환하는 흐름을 확인.
- 기본 Board fallback은 `DEFAULT_BOARD_POSTS`이며 현재 빈 배열. 이 값은 Firestore에 글을 쓰거나 기존 글을 삭제하지 않음. 관련 주석을 실제 동작에 맞게 명확히 수정.
- 작품 Firestore 목록에 식별된 과거 샘플 레코드가 일부 섞여 있을 경우 전체 목록을 폐기하던 기존 로직을 개선. 식별된 과거 샘플 ID(`art-001`~`art-009`) 및 확인된 샘플 제목만 제외하고, 나머지 Firestore 작품은 유지하도록 변경.
- 이 변경은 브라우저에서 Firestore 자료를 읽어 화면에 반영하는 필터링 로직이며, Firestore 원격 문서의 삭제·수정 작업은 수행하지 않음.
- 표지 문구 저장 키는 `PARK_JINSOO_SITE_SETTINGS_V2`로 통일된 상태를 재확인.

## 추가 정적 검사 결과
- TypeScript 5.8.3 `transpileModule` 구문 검사: `src/` 내 TS/TSX 49개 파일, 진단 0건.
- 기본 작품 데이터: 33점, ID 중복 없음.
- 기본 작품 이미지 참조: 33개 모두 ZIP 내 `public/` 파일 존재.
- Board 기본 fallback: 빈 배열 확인.
- 전체 Vite 빌드, React/Firebase 의존성 기반 타입 검사, 실제 브라우저 테스트는 아직 미수행(의존성 설치 시간 초과).

## 추가 점검 및 수정 (2026-12-07, 표지 문구 저장 유지)
- `src/App.tsx`의 초기 localStorage 설정 로딩과 Firestore 설정 병합 과정에서 `portfolioStatement`를 기본 문구로 강제 덮어쓰던 두 부분을 수정.
- 이제 관리자가 표지에서 저장한 사용자 지정 Cover Statement가 localStorage 및 Firestore에서 읽힐 때 유지됨. 값이 없는 신규 설정은 `DEFAULT_SITE_SETTINGS`의 기본 문구를 사용.
- 이 수정은 앱 소스의 로딩/표시 동작만 변경하며 Firebase 원격 데이터는 수정하지 않음.

## 추가 점검 및 수정 (2026-12-07, CV 원격 데이터 검증 일관성)
- CV 화면(`CVView`)이 탭을 열 때 Firestore CV를 직접 다시 읽어 검증 없이 화면 상태를 덮어쓸 수 있는 경로를 확인.
- 기존 App 초기 로딩/탭 갱신 검증과 실시간 구독 검증이 서로 다른 기준을 사용하던 문제를 확인.
- 공통 검증 함수 `src/utils/portfolioDataValidation.ts`를 추가하고, 초기 로딩·실시간 구독·CV 화면 직접 갱신에서 동일한 작가 CV 검증을 거치도록 통일.
- 검증되지 않은 원격 CV 데이터는 화면/캐시에 반영하지 않으며, Firestore 원격 문서를 삭제·수정하지 않음.


## 추가 안정화 수정 (2026-12-07, 작품 ID 및 Board 공개 흐름)
- 작품 제외 조건에서 ID `art-001`~`art-009`를 샘플로 간주하던 조건을 제거. 2026-12-07 백업에서 해당 ID들이 진수형의 실제 작품에 사용되고 있음을 확인했으므로, ID가 아닌 확인된 샘플 제목만 제외하도록 변경.
- 백업의 작품 33점을 새 제외 조건에 대조한 결과, 제외된 작품 0점 / 유지된 작품 33점 / ID 중복 0건.
- Board 방문자 조회는 Firestore 보안 규칙과 일치하도록 `status == 'published'` 조건을 포함한 쿼리로 변경. 관리자는 기존처럼 전체 게시물을 조회.
- 방문자 게시물은 즉시 `published` 상태로 등록하도록 흐름을 명확히 정리. 관리자 게시물의 상태 변경 및 삭제 권한 흐름은 유지.
- TypeScript 5.8.3 `transpileModule` 구문 검사: src 내 TS/TSX 50개 파일, 진단 0건.

## 여전히 미완료인 검증
- 전체 의존성 기반 빌드/타입 검사 및 브라우저 테스트는 의존성 설치가 완료되지 않아 미수행.
- Firebase 원격 `cv`, `boardPosts`, `artworks` 문서의 실제 내용은 읽기 전용 내보내기 자료를 받지 못해 대조하지 못함. 따라서 원격 데이터의 실제 상태나 홈페이지 실화면 반영은 검증 완료로 간주하지 않음.
- Firebase 원격 문서 변경/삭제/덮어쓰기 및 실제 배포는 수행하지 않음.

## 추가 보완 (2026-12-07, 로컬 안정화 후속)
- IndexedDB fallback에도 남아 있던 `art-00*` ID 일괄 제외 조건을 제거. 이 ID 패턴은 실제 작가 작품에도 사용되므로, Firestore 경로와 동일하게 확인된 과거 샘플 제목만 제외하도록 수정.
- 방문자 Board 게시물은 기존 승인 대기 흐름(`pending`)으로 유지하도록 복원. 방문자 작성 자유는 유지하며, 공개 여부는 관리자가 기존 승인 기능으로 관리. 방문자 즉시 공개로 동작을 바꾸지 않음.
- Firestore rules는 변경하지 않음. 원격 Firebase 자료 및 실제 배포본에는 영향 없음.
- 후속 TypeScript 5.8.3 transpile 구문 검사: `src/` 내 TS/TSX 50개 파일, 진단 0건.
- CV 기본 데이터: 6개 섹션, 24개 항목 확인. 실제 Firestore CV 원격 문서는 제공된 내보내기 자료가 없어 대조 미완료.
- 전체 의존성 기반 빌드 및 브라우저 테스트는 미수행.


## 2026-12-07 게시판 공개 방식 변경(로컬 소스)
- 방문자 신규 게시물 상태를 `pending`에서 `published`로 변경하여 등록 즉시 공개하도록 수정.
- Firestore 보안 규칙에서 비관리자 신규 게시물은 `published`만 생성 가능하도록 제한.
- 관리자 신규 게시물은 기존처럼 즉시 공개, 관리자 수정/삭제 권한과 기존 게시물 상태 관리 UI는 유지.
- 변경은 로컬 소스에만 적용했으며 Firebase 원격 규칙 배포 및 홈페이지 배포는 하지 않음.

## 후속 안정화 점검 (2026-12-07, 방문자 즉시 공개 정책 재확인)
- 사용자의 최종 운영 방침에 따라 방문자 신규 게시물은 `published`로 저장하고 등록 즉시 공개하도록 유지.
- Firestore 규칙은 방문자 신규 생성에 `status == 'published'` 및 `isAdminPost == false`를 요구하며, 기존 문서의 수정·삭제는 관리자만 가능하도록 확인.
- 방문자 화면 조회는 `status == 'published'` 조건을 포함하고, 관리자 화면은 전체 상태의 게시물을 조회하는 기존 구조를 유지.
- 관리자 상태 변경 함수와 삭제 함수에 관리자 권한 확인이 남아 있음을 정적 검사로 확인.
- 방문자 성공 안내 문구가 즉시 공개 정책과 일치함을 확인.
- TypeScript 5.8.3 transpile 구문 검사: TS/TSX 50개 파일, 진단 0건.
- Board 공개 흐름 정적 검사 7개 항목 모두 통과.
- 전체 의존성 설치 재시도(`npm install --ignore-scripts --no-audit --no-fund`)도 실행 제한 시간 내 완료되지 않음. 따라서 전체 빌드, 의존성 기반 타입 검사 및 실제 브라우저 테스트는 여전히 미수행.
- Firebase 원격 규칙/데이터와 실제 배포 사이트는 변경하지 않음. 이 소스의 `firestore.rules`가 실제 프로젝트에 배포된 상태인지도 미확인.

## 추가 보안 점검 (2026-12-07, Firestore 진단 컬렉션)
- `firestore.rules`의 `/migration-test/{docId}`가 `allow read, write: if true`로 설정되어 있어 인증되지 않은 누구나 진단 문서를 읽고 쓸 수 있는 상태임을 확인.
- 앱에서 이 경로는 관리자 패널의 Firestore 연결 테스트에 사용됨을 `src/services/firestoreService.ts`에서 확인.
- 진단 컬렉션 접근을 `isAdmin()`으로 제한하도록 로컬 `firestore.rules`를 수정. 일반 방문자 글 등록/공개 정책과는 별개이며 Board 규칙은 변경하지 않음.
- 이 규칙 수정은 로컬 소스에만 반영. 실제 Firebase 배포 규칙은 조회/변경하지 않음.
- `npm install --ignore-scripts --no-audit --no-fund --prefer-offline` 재시도도 실행 제한 시간 초과. `node_modules`가 생성되지 않아 전체 빌드 및 의존성 기반 타입 검사는 여전히 불가.

## 추가 보안 안정화 (2026-12-07, Firestore 읽기 규칙 범위 정리)
- 기존 전역 catch-all 규칙 `allow read: if true`가 `boardPosts`의 공개 글 전용 읽기 규칙과 OR로 결합되어 비공개/승인 대기 게시물도 일반 방문자에게 노출될 수 있는 구조를 확인.
- 전역 공개 읽기 허용을 제거하고, 실제 공개 포트폴리오 컬렉션(`artworks`, `exhibitions`, `awards`, `cv`, `artistNotes`, `siteSettings`)에만 방문자 읽기를 명시.
- `boardPosts`는 `status == 'published'`인 문서만 일반 방문자 읽기 허용. 방문자 신규 생성은 `published` 및 `isAdminPost == false` 조건으로 제한. 기존 게시물 수정/삭제는 관리자만 가능.
- `submissions`, `migration-test`, `_connection_test_`는 관리자만 읽고 쓸 수 있도록 명시. 미등록 컬렉션은 공개 읽기를 기본 허용하지 않음.
- 이 규칙은 로컬 `firestore.rules`에만 반영. 실제 Firebase 규칙은 조회 또는 배포하지 않음.
- 규칙 구조 점검 8개 항목 통과(전역 공개 읽기 제거, 게시판 공개 조건, 방문자 생성 조건, 관리자 수정/삭제, 제출/진단 컬렉션 제한, 중괄호 균형).
- TypeScript 5.8.3 transpile 구문 검사: `src/` 내 TS/TSX 50개 파일, 진단 0건.
- 프로젝트에 `firebase.json`, `.firebaserc`가 없고 `node_modules`도 없음. 패키지 레지스트리 DNS 연결 실패로 의존성 설치 불가하여 전체 빌드/Emulator 테스트 미수행.
- 실제 Firebase 규칙/데이터/호스팅 배포본은 변경하지 않음.


## 추가 보안 안정화 (2026-12-07, 게시판 파일 업로드 경로)
- `storage.rules`에서 기존 `/board/{allPaths=**}` 경로에 방문자가 파일 종류와 관계없이 50MB 미만 파일을 업로드할 수 있던 규칙을 확인.
- 앱의 실제 업로드 경로(`board/{postId}/images/{fileName}`, `board/{postId}/videos/{fileName}`)에 맞춰 규칙을 구체화.
- 방문자 이미지 업로드는 `image/*`, 동영상 업로드는 `video/*` MIME 유형으로 제한하고 각각 50MB 미만 조건을 유지. 관리자는 기존처럼 쓰기 가능.
- 게시판 파일 공개 읽기 및 기존 artwork/기타 파일 공개 읽기 동작은 변경하지 않음.
- 수정은 로컬 `storage.rules`에만 반영. Firebase Storage 원격 규칙은 조회/배포하지 않음.
- 참고: MIME 유형 검사는 업로드 메타데이터 기반이며, 악성 파일의 실제 내용까지 판별하는 바이러스 검사 기능은 아님.
- 방문자 업로드는 새 파일 생성만 허용(`resource == null`)하도록 추가 제한하여 기존 파일 덮어쓰기/삭제를 막음. 관리자 쓰기 권한은 유지.

## 추가 안정화 점검 (2026-12-07, Firebase 경로 및 보안 규칙 교차 확인)
- 앱에서 사용하는 Firestore 컬렉션/진단 경로 `artworks`, `exhibitions`, `awards`, `cv`, `artistNotes`, `siteSettings`, `boardPosts`, `submissions`, `migration-test`, `_connection_test_`를 추출해 로컬 `firestore.rules`와 대조. 누락된 명시 규칙 없음.
- Firestore catch-all 규칙은 관리자 쓰기만 허용하며 공개 읽기 허용은 없음. 공개 포트폴리오 컬렉션은 각 컬렉션별 `allow read: if true` 규칙으로, 게시판은 `published` 상태 문서만 방문자에게 공개하도록 구성됨.
- 게시판 방문자 신규 생성 조건(`status == published`, `isAdminPost == false`), 방문자 조회 쿼리의 `status == published` 제약, 게시물 수정/삭제 관리자 전용 조건을 소스와 규칙에서 교차 확인.
- 앱의 Storage 업로드 경로 `board/{postId}/images/{fileName}` 및 `board/{postId}/videos/{fileName}`와 Storage 규칙 경로가 일치함. 방문자 신규 파일만 허용, 이미지/동영상 MIME 유형 및 50MB 미만 조건 확인.
- TypeScript 5.8.3 `transpileModule` 검사 재실행: `src/` 내 TS/TSX 50개 파일, 진단 0건.
- `npm run build` 실제 실행 결과 `vite: not found`로 중단. 현재 `node_modules`가 없고 npm 캐시도 의존성 설치에 충분하지 않음. DNS에서 `registry.npmjs.org` 확인도 되지 않아 패키지 설치를 진행할 수 없는 환경임. 전체 빌드/타입 검사/브라우저 테스트는 미완료.
- Firebase 프로젝트 식별 정보는 `firebase-applet-config.json`에서 확인됨: project ID `gen-lang-client-0635539736`, Firestore database ID `ai-studio-artworkmanagemen-3dc860c2-f0d3-49b5-8f1b-ae981ebb9a15`. `src/services/firebase.ts`는 Storage 버킷 `gs://gen-lang-client-0635539736-artworks-seoul`을 명시적으로 사용함. 반면 `firebase.json`, `.firebaserc`는 소스에 없음. 따라서 프로젝트 식별자는 소스에서 확인되나 CLI 배포 구성은 미완료.
- 원격 Firestore 자료를 이 환경에서 직접 열람하거나 내보내지 않았음. 기존 작품 백업은 33점이며 ID 중복 없음. 원격 `cv`, `boardPosts`, `artistNotes`, `siteSettings` 문서의 실제 내용 및 보존 상태는 미확인.
- 실제 Firebase 규칙/Storage 규칙/문서 및 Hosting 배포는 수행하지 않음.

## 2026-12-07 추가 확인: 서울 Storage 버킷 및 배포 환경
- 사용자의 이전 설정 설명에 따라 Storage 초기화 코드를 재확인함. `src/services/firebase.ts`의 `getStorage(app, STORAGE_BUCKET_URI)`가 `gs://gen-lang-client-0635539736-artworks-seoul`을 명시적으로 사용하므로 앱의 실제 Storage 인스턴스 대상은 서울 버킷임. 기본 applet config의 `storageBucket` 값과 혼동해 불필요하게 버킷을 변경하지 않음.
- `npm install --no-package-lock --ignore-scripts --prefer-offline`을 재시도했으나 120초 제한으로 종료됨. `node_modules`는 생성되지 않았고 전체 빌드는 여전히 미수행.
- 앱 서버는 Express + Vite 구조이며 운영 모드에서 `dist`를 정적 제공하고 API를 함께 처리함. 배포 시 단순 정적 Hosting만으로는 API가 제공되지 않으므로 서버 런타임(예: Cloud Run)과 Hosting rewrite 구성을 함께 확인해야 함.
- 소스에서 사용하는 서버 환경변수는 `FIREBASE_PROJECT_ID`, `GEMINI_API_KEY`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_SECURE`, `SMTP_FROM` 등임. 실제 배포 환경에 설정되어 있는지는 미확인.
- `firebase.json` 및 `.firebaserc` 부재로 CLI 배포 대상과 Hosting/Cloud Run 연결 구성은 아직 확정할 수 없음. 원격 규칙/데이터/배포는 수행하지 않음.
