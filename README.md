# TIL (Today I Learned)

매일 배운 내용을 기록하는 저장소입니다.

- 🎓 **학습 이력:** 2026.09.01 ~ 2027.01.15 청년취업사관학교 동대문캠퍼스 4기 AI Agent 풀스택 과정 (운영사: 솔트룩스)
- 📒 **사이트에서 보기:** https://staytraveler.github.io/TIL/
- 🛠️ **과제/실습 결과물:** [learning-log](https://github.com/staytraveler/learning-log)

## 다루는 주제

| 대주제 | 소주제 |
|---|---|
| Git | Git & GitHub |
| Frontend | HTML & CSS, JavaScript, DOM, React, 상태 관리 |
| Java | Java 기초, 객체지향, Java API, JDBC |
| Database | SQL |
| Spring | Spring Core, Spring MVC, JPA, Spring Security |
| Python | Python 기초 |
| AI | 프롬프트 엔지니어링, LangChain, RAG |

## 폴더 구조

```text
YYMM/              월 (예: 2611)
└─ YYMM주차/       주차 (예: 26114444 = 11월 넷째 주)
   └─ YYMMDD.md    하루 기록 (예: 261123.md)
site/              TIL 사이트 (Vite + React)
```

## 글 작성 규칙

하루에 파일 하나, 맨 위에 frontmatter를 적습니다.

```md
---
title: DOM 요소 선택과 조작
date: 2026-09-14
category: Frontend
subject: DOM
tags: [JavaScript, DOM, querySelector]
---
```

## 사이트 로컬 실행

```bash
cd site
npm install
npm run dev
```
