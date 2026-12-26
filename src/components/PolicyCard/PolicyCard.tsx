import { AGENCY_LABELS, CATEGORY_LABELS, STATUS_LABELS } from '../../constants/labels';
import type { PolicyResult } from '../../types/search';
import { formatPeriod } from '../../utils/recruitment';
import { ConditionList } from '../ConditionList/ConditionList';
import styles from './PolicyCard.module.css';

interface PolicyCardProps {
  result: PolicyResult;
  isSaved: boolean;
  onToggleSaved: (policyId: string) => void;
}

export function PolicyCard({ result, isSaved, onToggleSaved }: PolicyCardProps) {
  const { policy, status, checks } = result;

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <p className={styles.meta}>
          <span className={styles.status} data-status={status}>
            {STATUS_LABELS[status]}
          </span>
          {CATEGORY_LABELS[policy.category]}, {AGENCY_LABELS[policy.agency]}
        </p>
        <button
          type="button"
          className={styles.save}
          aria-pressed={isSaved}
          aria-label={`${policy.title} 저장`}
          onClick={() => onToggleSaved(policy.id)}
        >
          {isSaved ? '저장됨' : '저장'}
        </button>
      </div>

      <h3 className={styles.title}>{policy.title}</h3>
      <p className={styles.benefit}>{policy.benefit}</p>
      <p className={styles.summary}>{policy.summary}</p>

      <ConditionList checks={checks} />

      <p className={styles.period}>
        신청 기간: {formatPeriod(policy.period)}
        {status === 'closed' && ' (다음 모집 공고를 확인하세요)'}
      </p>

      <details className={styles.details}>
        <summary>직접 확인할 내용 {policy.notes.length}가지</summary>
        <ul>
          {policy.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </details>

      <div className={styles.links}>
        <a className={styles.official} href={policy.officialUrl} target="_blank" rel="noreferrer">
          공식 사이트
        </a>
        <a href={policy.sourceUrl} target="_blank" rel="noreferrer">
          조건 출처
        </a>
      </div>
    </article>
  );
}
