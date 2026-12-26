import type { MatchLevel, PolicyResult } from '../../types/search';
import { PolicyCard } from '../PolicyCard/PolicyCard';
import styles from './PolicyResults.module.css';

const LEVEL_TITLES: Record<MatchLevel, string> = {
  match: '입력한 조건과 맞아요',
  review: '조건을 더 확인해 보세요',
  mismatch: '조건과 달라요',
};

const VISIBLE_LEVELS: readonly MatchLevel[] = ['match', 'review'];

interface PolicyResultsProps {
  results: readonly PolicyResult[];
  /** 조건을 입력하기 전에는 구분 없이 전체 목록을 보여줍니다. */
  isProfileEmpty: boolean;
  savedIds: readonly string[];
  onToggleSaved: (policyId: string) => void;
  onResetFilters: () => void;
}

export function PolicyResults(props: PolicyResultsProps) {
  const { results, isProfileEmpty, savedIds, onToggleSaved, onResetFilters } = props;

  const renderCards = (items: readonly PolicyResult[]) => (
    <div className={styles.cards}>
      {items.map((result) => (
        <PolicyCard
          key={result.policy.id}
          result={result}
          isSaved={savedIds.includes(result.policy.id)}
          onToggleSaved={onToggleSaved}
        />
      ))}
    </div>
  );

  const renderGroup = (title: string, items: readonly PolicyResult[]) =>
    items.length > 0 && (
      <section key={title}>
        <h2 className={styles.heading}>
          {title} <span className={styles.count}>{items.length}개</span>
        </h2>
        {renderCards(items)}
      </section>
    );

  if (results.length === 0) {
    return (
      <div className={styles.empty}>
        <p>검색 조건에 맞는 정책이 없습니다.</p>
        <button type="button" onClick={onResetFilters}>
          검색 조건 지우기
        </button>
      </div>
    );
  }

  if (isProfileEmpty) {
    return <div className={styles.results}>{renderGroup('전체 정책', results)}</div>;
  }

  const getResultsOf = (level: MatchLevel) => results.filter((result) => result.level === level);
  const mismatched = getResultsOf('mismatch');

  return (
    <div className={styles.results}>
      {VISIBLE_LEVELS.map((level) => renderGroup(LEVEL_TITLES[level], getResultsOf(level)))}
      {mismatched.length > 0 && (
        <details>
          <summary className={styles.heading}>
            {LEVEL_TITLES.mismatch} <span className={styles.count}>{mismatched.length}개</span>
          </summary>
          {renderCards(mismatched)}
        </details>
      )}
    </div>
  );
}
