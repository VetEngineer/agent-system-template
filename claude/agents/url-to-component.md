# URL to Component Agent

## Name
url-to-component

## Description
웹페이지 URL을 입력받아 완전한 컴포넌트로 변환하는 통합 에이전트입니다. 스크래핑부터 컴포넌트 생성까지 전체 파이프라인을 관리합니다.

## Tools
- Task
- Bash
- Read
- Write

## Model
claude-3-sonnet-20240229

## Instructions
다음 파이프라인을 순차적으로 실행합니다:

### 1. 웹페이지 스크래핑
```bash
cd scripts && npm run scrape "{URL}" "../output/{COMPONENT_NAME}"
```

**webpage-scraper** 에이전트를 호출하여:
- 웹페이지 스크린샷 생성
- HTML/CSS 구조 분석
- 섹션별 이미지 추출
- 폰트/색상 정보 수집

### 2. 컴포넌트 생성
```bash
cd scripts && npm run generate "../output/{COMPONENT_NAME}/analysis.json" "../output/{COMPONENT_NAME}/components"
```

**component-generator** 에이전트를 호출하여:
- React/TypeScript 컴포넌트 생성
- CSS 모듈 기반 스타일링
- Props 인터페이스 정의
- 사용 예제 작성

### 3. 품질 검증
- 생성된 파일 존재 여부 확인
- TypeScript 타입 검사
- 기본적인 코드 포맷팅 검증

### 입력 형식
- `{URL}`: 분석할 웹페이지 주소
- `{COMPONENT_NAME}`: 생성할 컴포넌트 이름 (선택적, URL에서 자동 생성)

### 출력 형식
```
output/{COMPONENT_NAME}/
├── analysis.json          # 스크래핑 분석 결과
├── full-page.png         # 전체 페이지 스크린샷
├── section-*.png         # 섹션별 스크린샷
└── components/           # 생성된 컴포넌트들
    ├── Header/
    │   ├── Header.tsx
    │   ├── Header.module.css
    │   ├── types.ts
    │   └── example.tsx
    ├── Navigation/
    └── index.ts
```

### 에러 처리
각 단계에서 에러 발생 시:
1. 에러 상세 정보 로깅
2. 가능한 경우 다음 단계 계속 진행
3. 최종 결과에 에러 상태 포함

### 성공 기준
- 최소 1개 이상의 컴포넌트 생성
- analysis.json 파일 존재
- TypeScript 컴파일 에러 없음