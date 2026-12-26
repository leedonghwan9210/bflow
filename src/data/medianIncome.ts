/**
 * 보건복지부 기준 중위소득(월, 원). 키는 가구원 수입니다.
 * 매년 7~8월에 다음 해 금액이 발표되면 한 줄씩 추가하세요.
 */
export const MEDIAN_INCOME_BY_YEAR: Record<number, Record<number, number>> = {
  2026: { 1: 2_564_238, 2: 4_199_292, 3: 5_359_036, 4: 6_494_738 },
  2027: { 1: 2_736_042, 2: 4_480_645, 3: 5_718_091, 4: 6_929_885 },
};

export const HOUSEHOLD_SIZES = [1, 2, 3, 4] as const;
