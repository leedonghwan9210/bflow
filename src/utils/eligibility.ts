import { EMPLOYMENT_LABELS, HOUSING_LABELS } from '../constants/labels';
import type { EligibilityRules } from '../types/policy';
import type { UserProfile } from '../types/profile';
import type { ConditionCheck, ConditionState, MatchLevel } from '../types/search';
import { getMedianIncomePercent } from './medianIncome';

/** 조건이 없는 정책이면 null을 돌려줍니다. */
type ConditionChecker = (
  rules: EligibilityRules,
  profile: UserProfile,
  currentYear: number,
) => ConditionCheck | null;

/** 아직 입력하지 않은 값(null)은 '확인 필요'로 처리합니다. */
function judge<T>(value: T | null, isSatisfied: (value: T) => boolean): ConditionState {
  if (value === null) return 'unknown';
  return isSatisfied(value) ? 'met' : 'unmet';
}

function formatAgeRange({ minAge, maxAge }: EligibilityRules): string {
  if (minAge !== undefined && maxAge !== undefined) return `만 ${minAge}~${maxAge}세`;
  return minAge !== undefined ? `만 ${minAge}세 이상` : `만 ${maxAge}세 이하`;
}

const checkAge: ConditionChecker = (rules, { age, isVeteran }) => {
  const { minAge = 0, maxAge = Infinity, veteranMaxAge } = rules;
  if (rules.minAge === undefined && rules.maxAge === undefined) return null;

  const label = '나이';
  const requirement = formatAgeRange(rules);
  const mayExtendAge =
    isVeteran &&
    age !== null &&
    veteranMaxAge !== undefined &&
    age > maxAge &&
    age <= veteranMaxAge;

  if (mayExtendAge) {
    return {
      label,
      requirement: `${requirement}, 복무기간에 따라 최대 ${veteranMaxAge}세`,
      state: 'unknown',
    };
  }
  return { label, requirement, state: judge(age, (value) => value >= minAge && value <= maxAge) };
};

const checkRegion: ConditionChecker = ({ seoulResidentOnly }, { region }) => {
  if (!seoulResidentOnly) return null;
  return {
    label: '거주지',
    requirement: '서울 거주',
    state: judge(region, (value) => value === 'seoul'),
  };
};

const checkEmployment: ConditionChecker = ({ employment }, profile) => {
  if (!employment) return null;
  return {
    label: '취업 상태',
    requirement: employment.map((status) => EMPLOYMENT_LABELS[status]).join(', '),
    state: judge(profile.employment, (value) => employment.includes(value)),
  };
};

const checkEnrollment: ConditionChecker = ({ enrollment }, { isEnrolled }) => {
  if (!enrollment) return null;
  const mustBeEnrolled = enrollment === 'enrolledOnly';
  return {
    label: '학적',
    requirement: mustBeEnrolled ? '대학 재학생' : '재학·휴학생 제외',
    state: judge(isEnrolled, (value) => value === mustBeEnrolled),
  };
};

const checkPersonalIncome: ConditionChecker = ({ maxPersonalIncome }, { personalIncome }) => {
  if (maxPersonalIncome === undefined) return null;
  return {
    label: '연소득',
    requirement: `${maxPersonalIncome.toLocaleString('ko-KR')}만원 이하`,
    state: judge(personalIncome, (value) => value <= maxPersonalIncome),
  };
};

const checkHouseholdIncome: ConditionChecker = (rules, profile, currentYear) => {
  const { medianIncomeAbove, medianIncomeUpTo } = rules;
  if (medianIncomeUpTo === undefined) return null;

  const percent = getMedianIncomePercent(
    profile.householdSize,
    profile.householdMonthlyIncome,
    currentYear,
  );
  const lowerBound = medianIncomeAbove === undefined ? '' : `${medianIncomeAbove}% 초과 `;
  return {
    label: '가구소득',
    requirement: `중위소득 ${lowerBound}${medianIncomeUpTo}% 이하`,
    state: judge(
      percent,
      (value) =>
        value <= medianIncomeUpTo &&
        (medianIncomeAbove === undefined || value > medianIncomeAbove),
    ),
  };
};

const checkHomeOwnership: ConditionChecker = ({ noHomeOwnership }, { ownsHome }) => {
  if (!noHomeOwnership) return null;
  return {
    label: '주택 소유',
    requirement: '무주택',
    state: judge(ownsHome, (value) => !value),
  };
};

const checkHousingType: ConditionChecker = ({ housingTypes }, { housingType }) => {
  if (!housingTypes) return null;
  return {
    label: '거주 형태',
    requirement: housingTypes.map((type) => HOUSING_LABELS[type]).join(', '),
    state: judge(housingType, (value) => housingTypes.includes(value)),
  };
};

/** 새 조건을 추가할 때는 위에 함수를 만들고 이 목록에 넣으면 됩니다. */
const CONDITION_CHECKERS: readonly ConditionChecker[] = [
  checkAge,
  checkRegion,
  checkEmployment,
  checkEnrollment,
  checkPersonalIncome,
  checkHouseholdIncome,
  checkHomeOwnership,
  checkHousingType,
];

export function checkEligibility(
  rules: EligibilityRules,
  profile: UserProfile,
  currentYear: number,
): ConditionCheck[] {
  return CONDITION_CHECKERS.map((check) => check(rules, profile, currentYear)).filter(
    (result) => result !== null,
  );
}

export function getMatchLevel(checks: readonly ConditionCheck[]): MatchLevel {
  if (checks.some(({ state }) => state === 'unmet')) return 'mismatch';
  if (checks.some(({ state }) => state === 'unknown')) return 'review';
  return 'match';
}
