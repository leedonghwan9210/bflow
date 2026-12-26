# 청년정책 찾기

나이, 소득, 주거 상황 등을 입력하면 맞는 청년 정책을 찾아주는 웹 앱입니다.
React와 TypeScript로만 만들었고 백엔드 서버는 없습니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm test         # 자격 판정 로직 테스트
npm run build    # 배포용 파일 생성 (dist/)
```

## 폴더 구조

```
src/
├─ types/        정책, 사용자 조건, 검색 결과의 타입
├─ constants/    화면에 표시할 이름
├─ data/         정책, 기준 중위소득, 경제 노트 (내용 수정은 여기서)
├─ utils/        자격 판정, 검색, 날짜 계산 (화면과 무관한 순수 함수)
├─ hooks/        브라우저 저장소
├─ components/   화면 (컴포넌트마다 .tsx와 .module.css)
└─ styles/       전체 공통 스타일과 색상
```

코드를 처음 읽는다면 `types/policy.ts` → `data/policies.ts` → `utils/eligibility.ts`
→ `utils/policySearch.ts` → `components/PolicyFinder` 순서를 권합니다.

## 자격 판정 방식

`utils/eligibility.ts`가 조건을 하나씩 비교해 세 가지 상태로 나눕니다.

- `met`: 충족
- `unmet`: 불일치
- `unknown`: 입력하지 않았거나 개인별 확인이 필요함

불일치가 하나라도 있으면 `mismatch`, 없지만 확인할 조건이 남았으면 `review`,
모두 충족하면 `match`입니다.

## 자주 하는 수정

- **정책 추가·수정**: `data/policies.ts`의 항목을 고치고 `POLICIES_CHECKED_AT` 날짜를 바꿉니다.
- **새 기준 중위소득 반영**: `data/medianIncome.ts`에 연도를 추가합니다.
- **새 자격 조건 추가**: `types/policy.ts`의 `EligibilityRules`에 항목을 넣고,
  `utils/eligibility.ts`에 판정 함수를 만들어 `CONDITION_CHECKERS`에 등록합니다.

정책 정보는 자동으로 갱신되지 않습니다. 새 공고가 나오면 직접 고쳐야 합니다.
