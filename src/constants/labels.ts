import type { PolicyAgency, PolicyCategory, RecruitmentStatus } from '../types/policy';
import type { EmploymentStatus, HousingType, Region } from '../types/profile';

export const CATEGORY_LABELS: Record<PolicyCategory, string> = {
  jobs: '일자리',
  housing: '주거',
  finance: '금융·자산',
  education: '교육',
  welfare: '복지·문화',
};

export const AGENCY_LABELS: Record<PolicyAgency, string> = {
  seoul: '서울시',
  national: '중앙정부',
};

export const STATUS_LABELS: Record<RecruitmentStatus, string> = {
  open: '모집 중',
  always: '상시·수시',
  upcoming: '모집 예정',
  closed: '마감',
};

export const REGION_LABELS: Record<Region, string> = {
  seoul: '서울',
  other: '서울 외 지역',
};

export const EMPLOYMENT_LABELS: Record<EmploymentStatus, string> = {
  employed: '재직자',
  selfEmployed: '자영업자',
  freelancer: '프리랜서',
  shortTerm: '단기·일용직',
  unemployed: '미취업자',
  founder: '(예비)창업자',
};

export const HOUSING_LABELS: Record<HousingType, string> = {
  monthlyRent: '월세',
  jeonse: '전세',
  withFamily: '가족과 거주',
};
