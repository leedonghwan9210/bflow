import type { EmploymentStatus, HousingType } from './profile';

export type PolicyCategory = 'jobs' | 'housing' | 'finance' | 'education' | 'welfare';

export type PolicyAgency = 'seoul' | 'national';

/** 날짜는 모두 'YYYY-MM-DD' 형식입니다. */
export type ApplicationPeriod =
  | { type: 'always' }
  | { type: 'fixed'; start: string; end: string };

export type RecruitmentStatus = 'open' | 'always' | 'upcoming' | 'closed';

/**
 * 프로그램이 자동으로 비교할 수 있는 자격 조건입니다.
 * 값이 없는 항목은 "해당 조건 없음"을 뜻합니다.
 */
export interface EligibilityRules {
  minAge?: number;
  maxAge?: number;
  /** 의무복무 제대군인이 복무기간에 따라 인정받을 수 있는 최대 나이 */
  veteranMaxAge?: number;
  seoulResidentOnly?: boolean;
  employment?: readonly EmploymentStatus[];
  enrollment?: 'enrolledOnly' | 'notEnrolled';
  /** 본인 연소득 상한(만원) */
  maxPersonalIncome?: number;
  /** 가구소득이 이 비율(기준 중위소득 대비 %)을 초과해야 함 */
  medianIncomeAbove?: number;
  /** 가구소득이 이 비율(기준 중위소득 대비 %) 이하여야 함 */
  medianIncomeUpTo?: number;
  noHomeOwnership?: boolean;
  housingTypes?: readonly HousingType[];
}

export interface Policy {
  id: string;
  title: string;
  category: PolicyCategory;
  agency: PolicyAgency;
  summary: string;
  /** 카드에서 가장 크게 보여줄 혜택 */
  benefit: string;
  period: ApplicationPeriod;
  rules: EligibilityRules;
  /** 자동 판정하지 않으므로 사용자가 직접 확인해야 하는 내용 */
  notes: readonly string[];
  /** 신청 또는 공식 안내 페이지 */
  officialUrl: string;
  /** 조건을 확인할 때 참고한 자료 */
  sourceUrl: string;
}
