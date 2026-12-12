# 한줄서재

React(Vite) + Firebase(Auth Google 로그인, Firestore) 모바일 웹앱.

## 시작하기

```
npm install
cp .env.example .env   # 값 채우기 (Windows: copy .env.example .env)
npm run dev
```

## Firebase 콘솔에서 할 일
- Authentication → 로그인 방법 → **Google** 사용 설정
- Firestore Database 생성 후 `firestore.rules` 내용을 규칙에 게시

## 구조
- `src/services/bookStore.js` — Firestore 접근은 여기서만
- `src/firebase.js` — 앱 초기화와 Auth
- `src/pages` — 목록(`/`), 추가(`/new`), 상세(`/books/:id`), 수정(`/books/:id/edit`), 로그인(`/login`)
- `books` 문서: `{ title, author, rating(1~5), line(≤60자), cardColor, uid, createdAt }`
