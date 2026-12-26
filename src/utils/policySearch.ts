import type { Policy, RecruitmentStatus } from '../types/policy';
import type { UserProfile } from '../types/profile';
import type { PolicyFilters, PolicyResult } from '../types/search';
import { checkEligibility, getMatchLevel } from './eligibility';
import { getRecruitmentStatus } from './recruitment';

/** 지금 신청할 수 있는 정책이 먼저 나오도록 하는 정렬 순서 */
const STATUS_ORDER: Record<RecruitmentStatus, number> = {
  open: 0,
  upcoming: 1,
  always: 2,
  closed: 3,
};

function normalize(text: string): string {
  return text.toLowerCase().replaceAll(/\s/g, '');
}

function matchesKeyword(policy: Policy, keyword: string): boolean {
  const searchableText = normalize(`${policy.title}${policy.summary}${policy.benefit}`);
  return searchableText.includes(normalize(keyword));
}

function matchesFilters(
  { policy, status }: PolicyResult,
  filters: PolicyFilters,
  savedIds: readonly string[],
): boolean {
  return (
    matchesKeyword(policy, filters.keyword) &&
    (filters.category === null || policy.category === filters.category) &&
    (filters.agency === null || policy.agency === filters.agency) &&
    (!filters.hideClosed || status !== 'closed') &&
    (!filters.savedOnly || savedIds.includes(policy.id))
  );
}

function evaluatePolicy(policy: Policy, profile: UserProfile, today: string): PolicyResult {
  const currentYear = Number(today.slice(0, 4));
  const checks = checkEligibility(policy.rules, profile, currentYear);
  return {
    policy,
    status: getRecruitmentStatus(policy.period, today),
    checks,
    level: getMatchLevel(checks),
  };
}

interface SearchParams {
  policies: readonly Policy[];
  profile: UserProfile;
  filters: PolicyFilters;
  savedIds: readonly string[];
  today: string;
}

export function searchPolicies(params: SearchParams): PolicyResult[] {
  const { policies, profile, filters, savedIds, today } = params;
  return policies
    .map((policy) => evaluatePolicy(policy, profile, today))
    .filter((result) => matchesFilters(result, filters, savedIds))
    .sort((a, b) => STATUS_ORDER[a.status] - STATUS_ORDER[b.status]);
}
