# Hakham Agents System 사용 가이드

## 빠른 시작

### 1. 프로젝트 설정
```bash
cd hakham_agents_system_mk1/scripts
npm install
```

### 2. 단일 페이지 컴포넌트 생성
Claude Code에서 다음 프롬프트 입력:

```
https://stripe.com을 참고해서 처리하세요.
```

### 3. 여러 페이지 일괄 처리
1. `examples/checklist.json`을 프로젝트 루트로 복사
2. Claude Code에서 다음 프롬프트 입력:

```
checklist.json의 구현되지 않은 항목들에 대해서 최대 3개씩만 구현하고 다음 배치로 반복하세요.

구현 방법은 url-to-component 에이전트를 사용하세요.
```

## 상세 사용법

### 서브에이전트 직접 호출

#### 웹페이지 스크래핑만 수행
```
webpage-scraper 에이전트를 사용해서 https://example.com을 분석해주세요.
출력 경로는 ./output/example로 설정해주세요.
```

#### 컴포넌트 생성만 수행
```
component-generator 에이전트를 사용해서 ./output/example/analysis.json을 기반으로 컴포넌트를 생성해주세요.
```

### 커스텀 체크리스트 생성

```json
{
  "project_name": "my_project",
  "urls": [
    {
      "url": "https://my-site.com",
      "status": "pending",
      "component_name": "MyComponent",
      "notes": "Custom component description"
    }
  ],
  "batch_size": 5,
  "settings": {
    "framework": "react",
    "styling": "css-modules"
  }
}
```

## 고급 활용

### 새로운 에이전트 생성
```
agent-creator 에이전트를 사용해서 다음 작업을 수행하는 에이전트를 만들어주세요:

작업 설명: 이미지에서 색상 팔레트를 추출하는 작업
에이전트명: color-palette-extractor
복잡도: medium
```

### 프롬프트 템플릿 활용
`prompts/` 폴더의 템플릿을 참조하여 일관된 명령어 사용:

```
prompts/webpage-to-component.md의 템플릿을 사용해서
URL: https://example.com
컴포넌트명: ExampleComponent
출력 경로: ./output/example
로 처리해주세요.
```

## 출력 구조 이해

### 단일 컴포넌트 출력
```
output/ComponentName/
├── analysis.json           # 웹페이지 분석 결과
├── full-page.png          # 전체 스크린샷
├── section-header-0.png   # 헤더 섹션 스크린샷
├── section-main-0.png     # 메인 섹션 스크린샷
└── components/            # 생성된 컴포넌트들
    ├── Header/
    │   ├── Header.tsx
    │   ├── Header.module.css
    │   ├── types.ts
    │   └── example.tsx
    └── index.ts           # 모든 컴포넌트 export
```

### 일괄 처리 출력
```
output/
├── StripeHero/
├── VercelHero/
├── NotionHero/
└── library/
    ├── index.ts           # 전체 라이브러리 export
    └── components.json    # 컴포넌트 메타데이터
```

## 문제 해결

### 스크래핑 실패
- 웹사이트가 봇을 차단하는 경우
- 네트워크 연결 문제
- JavaScript 로딩 지연

**해결법**: Playwright 설정 조정 또는 수동 스크린샷 제공

### 컴포넌트 생성 실패
- 분석 데이터 부족
- 복잡한 레이아웃
- 특수한 CSS 속성

**해결법**: 분석 결과를 수동으로 보완하거나 단순화

### 타입 에러
- TypeScript 컴파일 오류
- 인터페이스 정의 문제

**해결법**: `scripts/` 폴더에서 `npm run build`로 확인 후 수정

## 성능 최적화

### 컨텍스트 관리
- 큰 이미지는 파일로 저장 후 경로만 전달
- 분석 결과는 JSON으로 구조화하여 전달
- 불필요한 중간 단계 제거

### 배치 처리 최적화
- 배치 크기를 시스템 성능에 맞게 조정
- 실패한 항목은 별도로 재처리
- 우선순위가 높은 페이지부터 처리