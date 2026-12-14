# 작품 수 / 출품 선택 동기화 수정 보고서

## 수정 사항
1. `src/services/firestoreService.ts`
   - 작품 컬렉션 조회에서 `orderBy('displayOrder')`를 제거했습니다.
   - Firestore의 `orderBy`는 정렬 필드가 없는 문서를 결과에서 제외할 수 있으므로, 컬렉션 전체를 읽은 뒤 클라이언트에서 정렬하도록 변경했습니다.
   - 문서 데이터에 `id`가 없을 때 Firestore 문서 ID를 보존하도록 했습니다.
   - 단건 조회와 실시간 구독 함수에 같은 원칙을 적용했습니다.
2. `src/components/portfolio/SubmissionView.tsx` 및 `src/App.tsx`
   - 작품 데이터가 `App`에서 최종 로드(`isHydrated`)되기 전에 저장된 출품 데이터를 읽지 않도록 했습니다.
   - 초기 작품 목록이 비어 있거나 오래된 상태에서 저장된 선택 ID를 잘못 제거할 수 있는 초기화 순서 문제를 방지합니다.

## 검증
- 수정한 TS/TSX 세 파일의 TypeScript transpile 구문 검사: 통과
- 변경 의도에 대한 정적 회귀 단언: 통과
- `public/artworks`의 JPG 파일: 33개 확인
- 전체 `tsc --noEmit`: 실행했으나 현재 검증 환경에 `node_modules`가 없어 React/Firebase/Vite 등 모듈을 찾지 못해 완료되지 않았습니다.
- 실제 Firebase 문서 수, 브라우저 실행, 출품 PDF 출력은 아직 검증하지 않았습니다.

## 안전 범위
- Firebase 원격 데이터 변경 없음
- GitHub main 변경 없음
- Vercel 배포 없음
