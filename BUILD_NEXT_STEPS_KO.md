# 기존 Firebase 환경 연결 및 빌드 진행 메모

## 확인된 기존 환경
- Firebase 프로젝트 ID: `gen-lang-client-0635539736`
- Firestore 데이터베이스 ID: `ai-studio-artworkmanagemen-3dc860c2-f0d3-49b5-8f1b-ae981ebb9a15`
- Firebase Storage 코드상 지정 버킷: `gs://gen-lang-client-0635539736-artworks-seoul`
- 클라이언트 설정: `firebase-applet-config.json`
- Firebase 초기화 코드: `src/services/firebase.ts`
- Firestore 규칙 파일: `firestore.rules`
- Storage 규칙 파일: `storage.rules`

새 Firebase 프로젝트를 만들거나 `firebase init`을 다시 실행하지 않는다. 기존 Google AI Studio/Firebase 프로젝트 연결을 유지한다.

## 현재 검증 한계
- 작업 컨테이너에 Bun 및 Firebase CLI가 설치되어 있지 않음.
- `node_modules`가 없고, npm 설치 시도는 실행 제한 시간 초과로 종료됨.
- Firebase 실제 접속/인증/Firestore 읽기 테스트는 수행하지 못함.
- 운영 Firestore 데이터, Authentication 설정, Storage, 보안 규칙은 변경하지 않음.
- `firebase.json` 및 `.firebaserc`는 작업본에 없음. Firebase CLI 배포가 필요한 경우 기존 프로젝트의 배포 설정을 확인한 뒤 별도로 준비해야 하며, 무심코 `firebase init`을 실행하지 않는다.

## 기존 프로젝트 환경에서 수행할 빌드 확인
프로젝트 루트에서 Bun이 설치된 환경으로 실행:

```bash
bun install --frozen-lockfile
bun run lint
bun run build
```

빌드가 통과한 뒤에만 브라우저에서 기존 Firebase 프로젝트의 로그인 및 읽기 연결을 확인한다. 첫 연결 검증은 읽기 전용으로 진행하고, 운영 데이터 쓰기·삭제·마이그레이션은 별도 백업과 명시적 승인 전에는 하지 않는다.

## Firebase 검증 순서
1. Firebase Console에서 기존 프로젝트 ID가 `gen-lang-client-0635539736`인지 확인한다.
2. Authentication의 기존 관리자 계정 및 승인 도메인을 확인한다. 계정/도메인 설정은 임의 변경하지 않는다.
3. Firestore의 지정 데이터베이스가 존재하고 기존 작품/CV/Board 데이터가 유지되는지 읽기 전용으로 확인한다.
4. Storage의 서울 버킷이 실제 존재하고 앱 설정과 일치하는지 확인한다.
5. 일반 사용자와 관리자 계정으로 읽기 권한을 테스트한다.
6. 보안 규칙은 Emulator 또는 별도 테스트 프로젝트에서 검증한 뒤 운영 반영 여부를 결정한다.

## 보안 주의
- `.env` 및 서비스 계정 키는 저장소에 커밋하지 않는다.
- Firebase 클라이언트 설정만으로 관리자 권한을 부여하지 않는다. 실제 권한은 인증 토큰 및 Firestore/Storage 규칙으로 강제해야 한다.
- `firebase deploy`는 운영 보안 규칙을 덮어쓸 수 있으므로 승인과 백업 없이 실행하지 않는다.
