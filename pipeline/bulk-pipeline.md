# Bulk Component Generation Pipeline

## 파이프라인 개요
여러 웹페이지를 일괄 처리하여 컴포넌트 라이브러리를 구축하는 파이프라인입니다.

## 실행 방법
1. URL 목록을 checklist.json 파일로 준비
2. 다음 프롬프트를 Claude Code에 입력:

```
checklist.json의 구현되지 않은 항목들에 대해서 최대 20개씩만 구현하고 다음 배치로 반복하세요.

구현 방법:
- url-to-component 에이전트 사용
- 각 URL별로 병렬 처리
- 완료 후 checklist.json 업데이트
```

## 체크리스트 형식
```json
{
  "project_name": "component_library",
  "urls": [
    {
      "url": "https://example.com",
      "status": "pending",
      "component_name": "ExampleComponent",
      "notes": ""
    },
    {
      "url": "https://another.com",
      "status": "completed",
      "component_name": "AnotherComponent",
      "notes": "Generated successfully"
    }
  ],
  "batch_size": 20,
  "total": 125,
  "completed": 1,
  "pending": 124
}
```

## 배치 처리 로직

### 1단계: 체크리스트 분석
- checklist.json 읽기
- pending 상태인 항목들 필터링
- batch_size만큼 선택

### 2단계: 병렬 처리
각 URL에 대해 동시 실행:
- webpage-scraper 에이전트 호출
- component-generator 에이전트 호출
- 결과물 통합 및 정리

### 3단계: 상태 업데이트
- 성공한 항목: status를 "completed"로 변경
- 실패한 항목: status를 "failed"로 변경하고 에러 메시지 기록
- 전체 진행 상황 업데이트

### 4단계: 다음 배치 준비
- 남은 pending 항목 확인
- 자동으로 다음 배치 시작 (선택적)

## 에이전트 호출 예시
```markdown
## URL to Component Agent 호출

**에이전트**: url-to-component
**입력**:
- url: {URL}
- component_name: {COMPONENT_NAME}
- output_path: ./output/{COMPONENT_NAME}

**기대 결과**:
- 컴포넌트 파일 생성
- 스타일 파일 생성
- 문서화 완료
```

## 모니터링 및 로깅
- 실시간 진행 상황 출력
- 에러 로그 별도 파일 저장
- 완료 통계 표시

## 최적화 전략
1. **컨텍스트 관리**: 각 배치마다 새로운 컨텍스트 시작
2. **리소스 절약**: 이미지 데이터는 파일로 저장 후 경로만 전달
3. **에러 복구**: 실패한 항목은 다음 배치에서 재시도
4. **중복 제거**: 유사한 디자인 패턴은 통합하여 처리

## 출력 구조
```
output/
├── batch_1/
│   ├── Component1/
│   ├── Component2/
│   └── ...
├── batch_2/
│   └── ...
├── logs/
│   ├── batch_1.log
│   └── batch_2.log
└── library/
    ├── index.ts
    └── components.json
```