# CV / Board Firebase Storage 이미지 URL 복구 보완 보고서 (2026-12-13)

## 이전 수정에서 확인한 결함
- 이전 `StorageImage`는 실패한 HTTPS 다운로드 URL 전체를 `ref(storage, originalUrl)`에 전달했습니다.
- Firebase Storage SDK에서 HTTPS 다운로드 URL 전체를 객체 참조 경로로 사용하는 방식은 올바른 객체 참조를 보장하지 않습니다. 따라서 기존 URL이 실패했을 때 새 다운로드 URL을 발급하는 복구 경로가 실제 객체를 정확히 찾지 못할 수 있었습니다.

## 이번 수정
- `src/components/common/StorageImage.tsx`에서 URL을 실제 Firebase Storage 버킷과 객체 경로로 먼저 해석하도록 수정했습니다.
- 지원 URL 형식:
  - Firebase HTTPS URL: `firebasestorage.googleapis.com/v0/b/{bucket}/o/{encodedObject}`
  - 공개 GCS URL: `storage.googleapis.com/{bucket}/{object}`
  - 네이티브 Storage URI: `gs://{bucket}/{object}`
- URL에 기록된 버킷을 기준으로 Storage 인스턴스를 만들고, URL 디코딩된 객체 경로로 `ref()`를 만든 뒤 `getDownloadURL()`을 요청합니다.
- 따라서 Seoul 버킷만 무조건 가정하지 않고, 저장된 원본 URL이 가리키는 실제 버킷을 사용합니다.
- 같은 이미지에 대해서는 원본 URL당 한 번만 재시도하며, 재발급 실패 시 버킷·객체 경로·오류를 콘솔에 남깁니다.
- CV 작가 사진, CV 편집 미리보기, 출품 PDF 작가 사진, Board 카드/상세 첨부/미리보기/라이트박스에서 기존 공통 `StorageImage`를 사용합니다.

## 데이터 안전
- Firestore 문서, Storage 객체, 게시글, CV 데이터에 업로드·수정·삭제를 수행하지 않습니다.
- 새 사진을 임의로 만들거나 작품 사진으로 대체하지 않습니다.
- 운영 GitHub main, Vercel 배포, 운영 Firebase 데이터는 변경하지 않습니다.

## 남은 한계
- ZIP에는 작가 프로필 사진과 Board 첨부 사진 원본이 포함되어 있지 않습니다.
- 원본 객체가 실제로 삭제되었거나 Storage 읽기 권한이 거부되거나 저장 URL 형식이 위 세 종류와 다르면 프런트엔드 URL 재발급만으로 복구할 수 없습니다.
- 이 수정은 이전 코드의 잘못된 URL→객체 참조 변환을 바로잡은 것이며, 실제 CV/Board 사진의 복구 성공은 사용자 로컬 브라우저에서 확인해야 합니다.

## 검증 상태
- ZIP 무결성 검사: 통과.
- URL 파서 정적 케이스 검사: Firebase HTTPS, GCS HTTPS, `gs://` 경로 형식 확인.
- 전체 TypeScript 검사 및 Vite/서버 빌드: 실행 환경의 의존성 설치가 시간 초과되어 미완료.
- Firebase Storage 실제 객체 존재 여부와 브라우저 이미지 런타임: 이 작업 환경에서 원격 Firebase에 접속하지 않아 미검증.
