import type { ApplicationPeriod, RecruitmentStatus } from '../types/policy';

/** 사용자의 현지 시간 기준 'YYYY-MM-DD' */
export function toDateString(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/** 'YYYY-MM-DD' 형식은 문자열 비교만으로 날짜 순서를 알 수 있습니다. */
export function getRecruitmentStatus(
  period: ApplicationPeriod,
  today: string,
): RecruitmentStatus {
  if (period.type === 'always') return 'always';
  if (today < period.start) return 'upcoming';
  if (today > period.end) return 'closed';
  return 'open';
}

export function formatDate(date: string): string {
  return date.replaceAll('-', '.');
}

export function formatPeriod(period: ApplicationPeriod): string {
  if (period.type === 'always') return '정해진 마감일 없음';
  return `${formatDate(period.start)} ~ ${formatDate(period.end)}`;
}
