import { MEDIAN_INCOME_BY_YEAR } from '../data/medianIncome';

const WON_PER_MANWON = 10_000;

/** 해당 연도 기준이 아직 없으면 가장 최근 연도의 기준을 사용합니다. */
export function getMedianIncomeYear(currentYear: number): number {
  const latestYear = Math.max(...Object.keys(MEDIAN_INCOME_BY_YEAR).map(Number));
  return currentYear in MEDIAN_INCOME_BY_YEAR ? currentYear : latestYear;
}

/** 가구 월소득(만원)이 기준 중위소득의 몇 %인지 계산합니다. */
export function getMedianIncomePercent(
  householdSize: number | null,
  monthlyIncome: number | null,
  currentYear: number,
): number | null {
  if (householdSize === null || monthlyIncome === null) return null;

  const medianIncome = MEDIAN_INCOME_BY_YEAR[getMedianIncomeYear(currentYear)]?.[householdSize];
  if (medianIncome === undefined) return null;

  return ((monthlyIncome * WON_PER_MANWON) / medianIncome) * 100;
}
