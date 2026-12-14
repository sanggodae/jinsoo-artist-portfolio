# 빌드 준비 점검 보고서 (v16 기준)

점검 기준: v15 작업본

## 확인 완료
- 프로젝트 압축 해제 및 `bun.lock`, `package.json`, `tsconfig.json`, `vite.config.ts` 확인
- TypeScript 5.8.3의 `transpileModule`로 TS/TSX 54개 파일 구문 변환 검사: 오류 0건, 예외 0건
- Firestore 규칙에서 `salesRecords/{artworkId}` 읽기/쓰기 권한은 관리자 이메일 및 이메일 인증 완료 조건(`isAdmin`)으로 제한됨
- 비공개 거래정보는 `salesRecords` 컬렉션에 별도 저장하며, 공개 작품 문서에 구매자 정보/실제 거래금액을 저장하는 코드는 확인되지 않음
- 공개 가격 설정은 WORK LIST, 개별 WORK, 제출용 WORK LIST, A4 캡션의 UI 조건에 반영되어 있음

## 전체 빌드가 완료되지 않은 이유
- 프로젝트에는 `bun.lock`이 있으며 현재 실행 환경에 Bun CLI가 설치되어 있지 않음
- `node_modules`가 없음
- `tsc --noEmit` 실행 시 React, Firebase, Vite, Express 및 Node 타입 패키지 부재로 모듈/타입 선언 오류가 발생함
- 이전 의존성 설치 시도에서 패키지 레지스트리 DNS 오류(`EAI_AGAIN`) 및 시간 초과가 보고되어 이번 점검에서는 네트워크 설치를 반복하지 않음
- 따라서 Vite 앱 빌드, 서버 번들 빌드, 브라우저 구동은 미검증

## 인쇄 관련 미검증 사항
- A4 세로, 2열 캡션과 가격 행 조건 및 인쇄 CSS를 코드에서 확인함
- 실제 브라우저의 인쇄 미리보기, PDF 페이지 분할, 프린터 출력물의 여백/잘림/글꼴은 아직 확인하지 못함
- WORK LIST PDF의 실제 인쇄 결과도 브라우저 테스트 전까지 확정할 수 없음

## 다음 단계
1. Bun 또는 프로젝트가 지원하는 패키지 매니저로 잠금파일 기준 의존성을 설치
2. `bun run lint` 또는 동등한 전체 타입 검사 수행
3. `bun run build` 수행 후 Vite 및 서버 번들 산출물 확인
4. 관리자/일반 방문자 화면에서 가격 공개 ON/OFF 확인
5. A4 캡션 및 제출용 WORK LIST를 가격 공개 ON/OFF 각각 PDF로 출력해 페이지 나눔과 레이아웃 확인
6. Firestore Rules Emulator에서 일반 사용자와 관리자 권한 테스트

운영 Firebase, GitHub, Vercel에는 어떠한 변경도 수행하지 않았음.

## 2026-12-09 추가 재확인

- 기존 Firebase 설정이 작업본에 포함되어 있음을 재확인했다. 프로젝트 ID는 `gen-lang-client-0635539736`이며, Firestore 데이터베이스 ID도 `firebase-applet-config.json`에 설정되어 있다.
- `src/services/firebase.ts`는 위 기존 프로젝트를 사용하고 서울 Storage 버킷 URI를 지정한다.
- 별도 Firebase 프로젝트 생성은 불필요하다. `firebase.json`과 `.firebaserc`는 작업본에서 발견되지 않았으므로 Firebase CLI 배포 설정은 아직 준비되지 않은 상태다. 기존 AI Studio/Firebase 연결을 유지하며, 무심코 `firebase init`을 재실행하지 않는다.
- 작업 컨테이너에는 Bun 및 Firebase CLI가 없고 `node_modules`도 없다. `npm install --no-package-lock --no-audit --no-fund --prefer-offline` 시도는 실행 제한 시간 초과로 종료되었다. 전체 빌드와 실제 Firebase 접속은 미검증이다.
- `.gitignore`를 추가하여 `.env`, 서비스 계정 키, `node_modules`, 빌드 산출물, 로컬 Firebase 상태가 저장소에 들어가지 않도록 했다.
- 기존 운영 Firebase 데이터, Authentication, Storage 및 배포 상태는 변경하지 않았다.
