# 사주로그 (sajulog)

사주 명리학의 기본 용어(천간·지지·오행·육십갑자, 총 87개)를 찾아보고(사전), 외웠는지 확인하는(플래시카드) 학습 도구. 사주풀이/운세 서비스가 아니라 학습 참고서.

**데모:** https://sso0o.github.io/sajulog/

## 기술 스택

React + TypeScript + Vite (SPA, 백엔드 없음) · localStorage(학습 진도) · GitHub Pages(배포, gh-pages)

## 프로젝트 구조

```
docs/       설계 문서, 구현 계획 (docs/superpowers/)
frontend/   앱 소스 (Vite 프로젝트 루트)
  src/      앱 코드
```

## 개발

```bash
cd frontend
npm install
npm run dev       # 개발 서버
npm run test      # 유닛 테스트 (src/lib/ 하위 순수 함수)
npm run build     # 프로덕션 빌드
```

## 배포

```bash
cd frontend
npm run deploy     # gh-pages 브랜치로 push
```
