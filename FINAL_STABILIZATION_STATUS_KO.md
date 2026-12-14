# 홈페이지 안정화 최종 점검 현황

점검일: 2026-12-12
기준: integration-v21 재검토 ZIP

## 정적 확인 완료
- TypeScript/TSX 소스 54개 파일 중 선언 전용 `src/vite-env.d.ts`를 제외한 53개 파일을 TypeScript `transpileModule`로 구문 변환: 진단 0건.
- 기본 작품 33점, 작품 ID 중복 0건.
- 작품 이미지 참조 33개 모두 `public/` 내부 파일 존재.
- CV 6개 섹션, 24개 항목, CV ID 중복 0건.
- `migration_backups/`에 파일 없음.
- Board 기본 fallback은 빈 배열이며, 방문자 쿼리는 `status == published` 조건을 포함.
- CV 제출 PDF는 제출별 `selectedCvIds`만 기준으로 현재 CV 항목을 필터링. 체크 해제 항목을 일반 CV 기본 선택값으로 되살리는 fallback 없음.
- 캡션은 실제 `widthCm × heightCm cm`로 구성되고 A4 세로 인쇄 CSS가 정의됨.
- 가격 자동 산정 불가 작품은 `pj-025` 「명상」 1점. 개별 가격 입력 필드(`priceOverride`)가 코드에 존재함.
- ZIP 무결성 검사 통과. 프로젝트 루트의 JSON 설정 파일 파싱 통과.

## 미완료 / 실제 확인 필요
- `npm install`은 실행 제한 시간 내 완료되지 않음. `node_modules` 없음.
- `tsc --noEmit`은 React, Firebase, Vite, Express, Node 타입 등 프로젝트 의존성 부재로 실패. 소스 타입 오류가 없다는 뜻은 아님.
- Vite 클라이언트 및 서버 번들 전체 빌드 미실행.
- 실제 브라우저에서 관리자/방문자 권한, 가격 공개 ON/OFF, CV 체크박스와 제출 PDF 동기화 테스트 미실행.
- A4 캡션 및 제출용 PDF의 실제 인쇄 미리보기/페이지 분할 테스트 미실행.
- Firebase 운영 Board의 기존 게시글 10건은 원격 확인하지 않음.

## 데이터 및 배포 안전
- Firebase/Firestore/Storage, GitHub, Vercel 및 운영 홈페이지에 쓰기·삭제·배포하지 않음.
- 이 파일은 검토 기록이며, 이 ZIP은 운영 배포 승인본이 아님.
- 운영 반영 전 기존 Board 데이터 백업과 브라우저/인쇄 검증이 필요함.
