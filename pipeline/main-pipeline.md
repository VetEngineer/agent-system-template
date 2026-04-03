# Main Component Generation Pipeline

## 파이프라인 개요
웹페이지 URL을 입력받아 자동으로 컴포넌트를 생성하는 메인 파이프라인입니다.

## 실행 방법
다음 프롬프트를 Claude Code에 입력하세요:

```
{URL}을 참고해서 처리하세요.
```

## 파이프라인 단계

### 1단계: 웹페이지 스크래핑
**에이전트**: webpage-scraper
**작업**:
- URL 접속 및 스크린샷 생성
- HTML/CSS 분석
- 섹션별 분할
- 폰트/색상 추출

**스크립트 실행**:
```bash
cd scripts && npm run scrape "{URL}" "../output/{PROJECT_NAME}"
```

### 2단계: 컴포넌트 생성
**에이전트**: component-generator
**작업**:
- 분석 데이터 기반 컴포넌트 생성
- TypeScript 인터페이스 정의
- 스타일링 적용
- 예제 코드 생성

**스크립트 실행**:
```bash
cd scripts && npm run generate "../output/{PROJECT_NAME}/analysis.json" "../output/{PROJECT_NAME}/components"
```

### 3단계: 품질 검증
**에이전트**: quality-checker (추후 구현)
**작업**:
- 생성된 컴포넌트 검증
- 타입 체크
- 스타일 일관성 확인
- 접근성 검토

### 4단계: 문서화 및 정리
**에이전트**: documentation-generator (추후 구현)
**작업**:
- 컴포넌트 카탈로그 생성
- 사용 가이드 작성
- README 업데이트

## 설정 변수
- `{URL}`: 분석할 웹페이지 주소
- `{PROJECT_NAME}`: 프로젝트 이름 (자동 생성)

## 출력 구조
```
output/
└── {PROJECT_NAME}/
    ├── analysis.json
    ├── full-page.png
    ├── section-*.png
    └── components/
        ├── Header/
        ├── Navigation/
        ├── MainContent/
        ├── Footer/
        └── index.ts
```

## 에러 처리
각 단계에서 에러 발생 시:
1. 에러 로그 기록
2. 다음 단계로 건너뛰기
3. 최종 보고서에 에러 상황 포함