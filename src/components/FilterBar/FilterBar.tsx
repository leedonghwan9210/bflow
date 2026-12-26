import { AGENCY_LABELS, CATEGORY_LABELS } from '../../constants/labels';
import type { PolicyFilters } from '../../types/search';
import { ChoiceGroup, toChoices } from '../ChoiceGroup/ChoiceGroup';
import styles from './FilterBar.module.css';

const CATEGORY_CHOICES = toChoices(CATEGORY_LABELS);
const AGENCY_CHOICES = toChoices(AGENCY_LABELS);

interface FilterBarProps {
  filters: PolicyFilters;
  onChange: (filters: PolicyFilters) => void;
}

export function FilterBar({ filters, onChange }: FilterBarProps) {
  const update = (changes: Partial<PolicyFilters>) => onChange({ ...filters, ...changes });

  return (
    <div className={styles.bar} role="search">
      <input
        className={styles.search}
        type="search"
        aria-label="정책 검색"
        placeholder="정책 이름이나 내용으로 검색 (예: 월세, 적금)"
        value={filters.keyword}
        onChange={(event) => update({ keyword: event.target.value })}
      />
      <div className={styles.groups}>
        <ChoiceGroup
          legend="분야"
          choices={CATEGORY_CHOICES}
          value={filters.category}
          onChange={(category) => update({ category })}
        />
        <ChoiceGroup
          legend="기관"
          choices={AGENCY_CHOICES}
          value={filters.agency}
          onChange={(agency) => update({ agency })}
        />
      </div>
      <div className={styles.toggles}>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={filters.hideClosed}
            onChange={(event) => update({ hideClosed: event.target.checked })}
          />
          마감된 정책 숨기기
        </label>
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={filters.savedOnly}
            onChange={(event) => update({ savedOnly: event.target.checked })}
          />
          저장한 정책만 보기
        </label>
      </div>
    </div>
  );
}
