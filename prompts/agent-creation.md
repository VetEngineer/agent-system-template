# Agent Creation Prompt Template

## 작업 개요
새로운 서브에이전트를 생성하는 프롬프트 템플릿입니다.

## 입력 변수
- `{TASK_DESCRIPTION}`: 에이전트가 수행할 작업 설명
- `{AGENT_NAME}`: 에이전트 이름 (kebab-case)
- `{COMPLEXITY_LEVEL}`: 작업 복잡도 (simple/medium/complex)

## 프롬프트 템플릿

```
다음 조건에 맞는 Claude Code 서브에이전트를 생성해주세요:

작업 설명: {TASK_DESCRIPTION}
에이전트명: {AGENT_NAME}
복잡도: {COMPLEXITY_LEVEL}

생성 요구사항:
1. 마크다운 형식의 에이전트 정의 파일
2. Name, Description, Tools, Model, Instructions 섹션 포함
3. 작업 복잡도에 맞는 모델 선택:
   - simple: claude-3-haiku-20240307
   - medium: claude-3-sonnet-20240229
   - complex: claude-3-opus-20240229

4. 필요한 도구만 선택 (최소화 원칙)
5. 명확한 입력/출력 형식 정의
6. 실행 가능한 상세 지침

검증 항목:
- [ ] 단일 책임 원칙 준수
- [ ] 명확한 인터페이스 정의
- [ ] 적절한 모델 선택
- [ ] 필수 도구만 포함
- [ ] 재사용 가능한 구조
```

## 에이전트 정의 템플릿
```markdown
# {AGENT_NAME}

## Name
{AGENT_NAME}

## Description
{작업 설명}

## Tools
- Tool1
- Tool2

## Model
{선택된 모델}

## Instructions
{상세 지침}
```