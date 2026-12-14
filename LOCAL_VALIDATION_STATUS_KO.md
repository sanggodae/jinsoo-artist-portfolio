# 2026-12-14 로컬 검증 후보 점검

## 기준
- 2026-12-13 `storage-image-recovery-fix2` ZIP
- 운영 홈페이지 및 Firebase 원격 데이터는 수정하지 않음

## 이번에 추가 반영한 수정
- `ArtworkImage.tsx`: Firestore 작품의 `imageUrl`이 비어 있는 경우 브라우저별 빈 `img src` 처리에 의존하지 않고, 작품 코드와 일치하는 번들 이미지(`/artworks/01.jpg`~`33.jpg`)를 즉시 표시하도록 보완.
- 기존 원격 이미지 URL이 존재하면 먼저 원격 이미지를 표시하고, 로드 실패 시에만 해당 작품의 번들 이미지로 대체하는 동작은 유지.

## 정적 검증
- TypeScript/TSX/JS 소스 56개 파일을 TypeScript `transpileModule`로 구문 변환: 오류 0건.
- `public/artworks` JPG 33개 확인, JPEG 디코드 오류 0건.
- ZIP은 이 문서 작성 이후 생성하며, 압축 무결성을 별도 검사할 것.

## 아직 검증하지 못한 항목
- `npm install --no-package-lock --no-audit --no-fund --prefer-offline` 실행이 120초 제한 내 완료되지 않음.
- 따라서 Vite 전체 빌드, React/Firebase 의존성 타입 검사, 브라우저 구동은 이 실행 환경에서 미완료.
- Firebase Storage의 실제 원본 파일 존재 여부 및 CV/Board 이미지의 실제 복구 여부는 운영 Firebase에 읽기 검증을 수행하지 않아 미확인.
- 로컬 브라우저에서 33개 작품, CV 사진, Board 11개 게시글/첨부 이미지, 제출용 PDF 이미지를 직접 확인해야 함.

## 배포 안전
- GitHub `main`, Vercel, 운영 Firebase/Firestore/Storage에 쓰기·수정·삭제·배포하지 않음.
- 이 ZIP은 로컬 검증 후보이며, 로컬 브라우저 검증과 사용자 승인 전에는 운영 배포본이 아님.
