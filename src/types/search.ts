import type { Policy, PolicyAgency, PolicyCategory, RecruitmentStatus } from './policy';

export type ConditionState = 'met' | 'unmet' | 'unknown';

export interface ConditionCheck {
  label: string;
  requirement: string;
  state: ConditionState;
}

/** match: 모두 충족 / review: 확인할 조건이 남음 / mismatch: 맞지 않는 조건이 있음 */
export type MatchLevel = 'match' | 'review' | 'mismatch';

export interface PolicyResult {
  policy: Policy;
  status: RecruitmentStatus;
  checks: ConditionCheck[];
  level: MatchLevel;
}

export interface PolicyFilters {
  keyword: string;
  category: PolicyCategory | null;
  agency: PolicyAgency | null;
  hideClosed: boolean;
  savedOnly: boolean;
}

export const DEFAULT_FILTERS: PolicyFilters = {
  keyword: '',
  category: null,
  agency: null,
  hideClosed: false,
  savedOnly: false,
};
