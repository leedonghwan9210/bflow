import { POLICIES, POLICIES_CHECKED_AT } from '../../data/policies';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useSavedPolicies } from '../../hooks/useSavedPolicies';
import { EMPTY_PROFILE, type UserProfile } from '../../types/profile';
import { DEFAULT_FILTERS, type PolicyFilters } from '../../types/search';
import { searchPolicies } from '../../utils/policySearch';
import { formatDate, toDateString } from '../../utils/recruitment';
import { FilterBar } from '../FilterBar/FilterBar';
import { PolicyResults } from '../PolicyResults/PolicyResults';
import { ProfileForm } from '../ProfileForm/ProfileForm';
import styles from './PolicyFinder.module.css';

function isEmptyProfile(profile: UserProfile): boolean {
  const keys = Object.keys(EMPTY_PROFILE) as (keyof UserProfile)[];
  return keys.every((key) => profile[key] === EMPTY_PROFILE[key]);
}

interface PolicyFinderProps {
  filters: PolicyFilters;
  onFiltersChange: (filters: PolicyFilters) => void;
}

export function PolicyFinder({ filters, onFiltersChange }: PolicyFinderProps) {
  const [profile, setProfile] = useLocalStorage('youth-policy:profile', EMPTY_PROFILE);
  const { savedIds, toggleSaved } = useSavedPolicies();

  const now = new Date();
  const results = searchPolicies({
    policies: POLICIES,
    profile,
    filters,
    savedIds,
    today: toDateString(now),
  });

  return (
    <main className={styles.layout}>
      <div className={styles.intro}>
        <h1>내 조건에 맞는 청년 정책을 찾아보세요</h1>
        <p>아는 항목만 입력해도 됩니다. 입력할수록 결과가 정확해집니다.</p>
      </div>

      <aside className={styles.sidebar}>
        <ProfileForm profile={profile} currentYear={now.getFullYear()} onChange={setProfile} />
      </aside>

      <div id="results" className={styles.content}>
        <FilterBar filters={filters} onChange={onFiltersChange} />
        <PolicyResults
          results={results}
          isProfileEmpty={isEmptyProfile(profile)}
          savedIds={savedIds}
          onToggleSaved={toggleSaved}
          onResetFilters={() => onFiltersChange(DEFAULT_FILTERS)}
        />
        <p className={styles.notice}>
          {formatDate(POLICIES_CHECKED_AT)}에 확인한 정보입니다. 결과는 참고용이며, 실제 자격은
          신청 기관이 심사합니다. 신청하기 전에 공식 공고를 꼭 확인하세요.
        </p>
      </div>
    </main>
  );
}
