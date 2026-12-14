# Firebase 설정 정합성 점검 — v18

## 이번 수정
- `src/server/firebaseAdmin.ts`의 Admin SDK Firestore getter가 기본 DB를 사용하던 부분을 Named Database ID로 명시하도록 수정했습니다.
- `firebase-applet-config.json`의 `storageBucket`을 앱 런타임에서 실제 사용하는 서울 버킷 `gen-lang-client-0635539736-artworks-seoul`로 맞췄습니다.
- 기존 프로젝트 ID와 Firestore Database ID는 변경하지 않았습니다.

## 확인 결과
- Project ID: `gen-lang-client-0635539736`
- Firestore Database ID: `ai-studio-artworkmanagemen-3dc860c2-f0d3-49b5-8f1b-ae981ebb9a15`
- Storage bucket: `gen-lang-client-0635539736-artworks-seoul`
- TS/TSX 구문 변환 검사: 53개 파일, 진단 0건
- Firebase 설정 JSON 파싱: 통과

## 남은 검증 및 주의
- 전체 `tsc --noEmit`, Vite 및 서버 번들 빌드는 의존성 설치가 안 되어 미실행입니다.
- Admin SDK의 Named Database 연결은 실제 서비스 계정/ADC가 있는 환경에서 런타임 검증이 필요합니다.
- Firebase Rules Emulator 검증과 실제 로그인/읽기/쓰기 테스트는 미실행입니다.
- `artworks` 문서의 `priceOverride` 및 `salesStatus`는 공개 읽기 허용 문서에 포함되어 있습니다. UI에서 숨겨도 Firestore 직접 조회를 막지는 못합니다. 실제 가격정보 비공개를 보장하려면 별도 공개 가격 문서/비공개 관리자 문서 구조 및 읽기 흐름을 설계하고 테스트해야 합니다. 이 데이터 구조 변경은 기존 데이터와 공개 기능에 영향이 있어 이번 버전에서는 실행하지 않았습니다.
- `storage.rules`의 `board/{allPaths=**}`는 방문자 쓰기를 크기 조건만으로 허용합니다. 게시판 업로드 요구사항과 일치하는지 별도 검토가 필요합니다.
- 운영 Firebase, GitHub, Vercel에는 변경을 수행하지 않았습니다.
