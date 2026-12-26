import { describe, expect, it } from 'vitest';
import { ECONOMY_NOTES } from '../data/economyNotes';
import { POLICIES } from '../data/policies';
import { EMPTY_PROFILE, type UserProfile } from '../types/profile';
import { DEFAULT_FILTERS, type PolicyFilters } from '../types/search';
import { checkEligibility, getMatchLevel } from './eligibility';
import { getMedianIncomePercent, getMedianIncomeYear } from './medianIncome';
import { searchPolicies } from './policySearch';
import { getRecruitmentStatus } from './recruitment';

const TODAY = '2026-12-26';

const RENTER: UserProfile = {
  ...EMPTY_PROFILE,
  age: 26,
  region: 'seoul',
  employment: 'employed',
  isEnrolled: false,
  personalIncome: 3000,
  householdSize: 1,
  householdMonthlyIncome: 250,
  ownsHome: false,
  housingType: 'monthlyRent',
};

function search(profile: UserProfile, filters: Partial<PolicyFilters> = {}, savedIds: string[] = []) {
  return searchPolicies({
    policies: POLICIES,
    profile,
    filters: { ...DEFAULT_FILTERS, ...filters },
    savedIds,
    today: TODAY,
  });
}

function levelOf(profile: UserProfile, policyId: string) {
  return search(profile).find(({ policy }) => policy.id === policyId)?.level;
}

describe('자격 판정', () => {
  it('모든 조건을 충족하면 match', () => {
    expect(levelOf(RENTER, 'seoul-monthly-rent')).toBe('match');
  });

  it('하나라도 어긋나면 mismatch', () => {
    expect(levelOf({ ...RENTER, region: 'other' }, 'seoul-monthly-rent')).toBe('mismatch');
    expect(levelOf(RENTER, 'seoul-youth-allowance')).toBe('mismatch');
  });

  it('입력하지 않은 조건이 있으면 review', () => {
    expect(levelOf({ ...RENTER, ownsHome: null }, 'seoul-monthly-rent')).toBe('review');
  });

  it('나이는 양 끝 값을 포함한다', () => {
    const levelAt = (age: number) =>
      getMatchLevel(checkEligibility({ minAge: 19, maxAge: 34 }, { ...EMPTY_PROFILE, age }, 2026));
    expect([18, 19, 34, 35].map(levelAt)).toEqual(['mismatch', 'match', 'match', 'mismatch']);
  });

  it('제대군인은 연장 가능한 나이까지 확인 필요로 표시한다', () => {
    const rules = { minAge: 19, maxAge: 34, veteranMaxAge: 37 };
    const levelAt = (age: number, isVeteran: boolean) =>
      getMatchLevel(checkEligibility(rules, { ...EMPTY_PROFILE, age, isVeteran }, 2026));
    expect(levelAt(36, true)).toBe('review');
    expect(levelAt(36, false)).toBe('mismatch');
    expect(levelAt(38, true)).toBe('mismatch');
  });

  it('중위소득 하한 이하이면 제외한다', () => {
    expect(levelOf({ ...RENTER, householdMonthlyIncome: 100 }, 'seoul-monthly-rent')).toBe(
      'mismatch',
    );
  });
});

describe('기준 중위소득', () => {
  it('가구원 수와 연도에 맞는 비율을 계산한다', () => {
    expect(getMedianIncomePercent(1, 256.4238, 2026)).toBeCloseTo(100);
    expect(getMedianIncomePercent(4, 692.9885, 2027)).toBeCloseTo(100);
  });

  it('입력이 부족하면 null, 없는 연도면 최신 기준을 쓴다', () => {
    expect(getMedianIncomePercent(null, 200, 2026)).toBeNull();
    expect(getMedianIncomeYear(2030)).toBe(2027);
  });
});

describe('모집 상태', () => {
  const period = { type: 'fixed', start: '2027-01-04', end: '2027-01-22' } as const;

  it.each([
    ['2027-01-03', 'upcoming'],
    ['2027-01-04', 'open'],
    ['2027-01-22', 'open'],
    ['2027-01-23', 'closed'],
  ])('%s → %s', (today, expected) => {
    expect(getRecruitmentStatus(period, today)).toBe(expected);
  });
});

describe('필터', () => {
  it('검색어의 띄어쓰기를 무시한다', () => {
    expect(search(EMPTY_PROFILE, { keyword: '청년 수당' })[0]?.policy.id).toBe(
      'seoul-youth-allowance',
    );
  });

  it('분야, 마감, 저장 필터를 함께 적용한다', () => {
    const results = search(EMPTY_PROFILE, { category: 'housing', hideClosed: true });
    expect(results.length).toBeGreaterThan(0);
    expect(results.every((r) => r.policy.category === 'housing' && r.status !== 'closed')).toBe(true);
    expect(search(EMPTY_PROFILE, { savedOnly: true }, ['k-pass'])).toHaveLength(1);
  });
});

describe('데이터', () => {
  it('정책 id가 겹치지 않고 신청 기간의 순서가 올바르다', () => {
    expect(new Set(POLICIES.map(({ id }) => id)).size).toBe(POLICIES.length);
    for (const { period } of POLICIES) {
      if (period.type === 'fixed') expect(period.start <= period.end).toBe(true);
    }
  });

  it('경제 노트는 존재하는 정책만 연결한다', () => {
    const ids = new Set(POLICIES.map(({ id }) => id));
    const relatedIds = ECONOMY_NOTES.flatMap((note) => note.relatedPolicyIds);
    expect(relatedIds.filter((id) => !ids.has(id))).toEqual([]);
  });
});
