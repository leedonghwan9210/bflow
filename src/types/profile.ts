export type Region = 'seoul' | 'other';

export type EmploymentStatus =
  | 'employed'
  | 'selfEmployed'
  | 'freelancer'
  | 'shortTerm'
  | 'unemployed'
  | 'founder';

export type HousingType = 'monthlyRent' | 'jeonse' | 'withFamily';

/** 사용자가 입력한 조건. null은 "아직 입력하지 않음"을 뜻합니다. */
export interface UserProfile {
  age: number | null;
  isVeteran: boolean;
  region: Region | null;
  employment: EmploymentStatus | null;
  isEnrolled: boolean | null;
  /** 세전 연소득(만원) */
  personalIncome: number | null;
  householdSize: number | null;
  /** 가구 전체의 세전 월소득(만원) */
  householdMonthlyIncome: number | null;
  ownsHome: boolean | null;
  housingType: HousingType | null;
}

export const EMPTY_PROFILE: UserProfile = {
  age: null,
  isVeteran: false,
  region: null,
  employment: null,
  isEnrolled: null,
  personalIncome: null,
  householdSize: null,
  householdMonthlyIncome: null,
  ownsHome: null,
  housingType: null,
};
