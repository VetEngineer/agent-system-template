# Bulk Component Generation Prompt

## 작업 개요
여러 웹페이지를 일괄적으로 분석하여 컴포넌트 라이브러리를 구축하는 작업입니다.

## 입력 변수
- `{URL_LIST}`: 분석할 웹페이지 URL 목록 (JSON 배열)
- `{BATCH_SIZE}`: 한 번에 처리할 개수 (기본값: 20)
- `{PROJECT_NAME}`: 프로젝트 이름

## 프롬프트 템플릿

```
다음 웹페이지 목록을 일괄 처리하여 컴포넌트 라이브러리를 생성해주세요:

URL 목록: {URL_LIST}
배치 크기: {BATCH_SIZE}
프로젝트명: {PROJECT_NAME}

처리 방식:
1. URL 목록을 배치 크기만큼 분할
2. 각 배치별로 병렬 처리
3. 웹페이지별 컴포넌트 생성
4. 중복 제거 및 최적화
5. 컴포넌트 카탈로그 생성

체크리스트:
- [ ] 구현되지 않은 페이지 확인
- [ ] 최대 {BATCH_SIZE}개씩 처리
- [ ] 각 컴포넌트 검증
- [ ] 다음 배치로 자동 진행
- [ ] 전체 완료 시 레포트 생성

주의사항:
- 에러 발생 시 해당 URL 스킵하고 계속 진행
- 중복 디자인 패턴은 통합하여 처리
- 컴포넌트명 충돌 방지
```

## 배치 처리 로직
```typescript
// 의사코드
for (const batch of splitArray(urlList, batchSize)) {
  await Promise.all(batch.map(url => processUrl(url)));
  updateProgress(batch.length);
}
```