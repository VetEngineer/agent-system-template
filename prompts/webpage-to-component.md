# Webpage to Component Conversion Prompt

## 작업 개요
주어진 웹페이지 URL을 분석하여 재사용 가능한 React 컴포넌트로 변환하는 작업입니다.

## 입력 변수
- `{URL}`: 분석할 웹페이지 주소
- `{COMPONENT_NAME}`: 생성할 컴포넌트 이름
- `{OUTPUT_PATH}`: 결과물 저장 경로

## 프롬프트 템플릿

```
다음 웹페이지를 분석하여 React 컴포넌트로 변환해주세요:

URL: {URL}
컴포넌트명: {COMPONENT_NAME}
저장 경로: {OUTPUT_PATH}

작업 순서:
1. 웹페이지 스크린샷 생성
2. HTML 구조 및 CSS 분석
3. 주요 섹션별로 분할
4. React/TypeScript 컴포넌트 생성
5. 스타일링 적용 (CSS Module 사용)
6. Props 인터페이스 정의

요구사항:
- TypeScript 사용 필수
- 반응형 디자인 고려
- 재사용 가능한 구조
- 깔끔한 코드 구조
- 적절한 주석 작성
```

## 예상 결과물
- 컴포넌트 파일 (`ComponentName.tsx`)
- 스타일 파일 (`ComponentName.module.css`)
- 타입 정의 파일 (`types.ts`)
- 사용 예제 (`example.tsx`)